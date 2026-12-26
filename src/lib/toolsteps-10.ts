import type { StepsParOutil } from './toolsteps-types'
/**
 * Modes d'emploi, fichier 10 : compter-mots
 * — ajouté le 09.12.2026. Voir `toolsteps-types.ts` pour la règle de rédaction.
 */
export const toolSteps10: StepsParOutil = {
  'compter-mots': {
    fr: {
      titre: 'Comment compter les mots d’un PDF, étape par étape',
      intro:
        'L’outil lit le texte de chaque page et compte les mots et les caractères, sans rien envoyer.',
      steps: [
        {
          titre: 'Déposer le PDF',
          texte:
            'Glissez le fichier dans la zone prévue ou cliquez pour le choisir. Le décompte commence aussitôt, page par page.',
        },
        {
          titre: 'Lire les totaux',
          texte:
            'Les cartes affichent les mots, les caractères avec et sans espaces, les pages, le temps de lecture et le temps de parole.',
        },
        {
          titre: 'Choisir les pages à compter',
          texte:
            'Sous « Compter seulement certaines pages », indiquez la première et la dernière page : les totaux suivent, et le « Détail par page » grise les pages exclues.',
        },
        {
          titre: 'Garder le résultat',
          texte:
            '« Copier le résumé » place les totaux dans le presse-papiers ; « Télécharger le décompte (.csv) » donne le détail par page, à ouvrir dans Excel.',
        },
      ],
      note:
        'Une page scannée ne contient que des images : elle apparaît sous « Pages sans texte » et doit passer par la reconnaissance de texte (OCR) avant d’être comptée.',
    },
    de: {
      titre: 'Wörter in einem PDF zählen: Schritt für Schritt',
      intro:
        'Das Werkzeug liest den Text jeder Seite und zählt Wörter und Zeichen, ohne etwas zu senden.',
      steps: [
        {
          titre: 'PDF ablegen',
          texte:
            'Ziehen Sie die Datei in das vorgesehene Feld oder klicken Sie, um sie auszuwählen. Die Zählung beginnt sofort, Seite für Seite.',
        },
        {
          titre: 'Summen ablesen',
          texte:
            'Die Karten zeigen Wörter, Zeichen mit und ohne Leerzeichen, Seiten, Lesezeit und Sprechzeit.',
        },
        {
          titre: 'Zu zählende Seiten wählen',
          texte:
            'Geben Sie unter «Nur bestimmte Seiten zählen» die erste und die letzte Seite an: Die Summen passen sich an, und die «Aufstellung pro Seite» graut die ausgelassenen Seiten aus.',
        },
        {
          titre: 'Ergebnis behalten',
          texte:
            '«Zusammenfassung kopieren» legt die Summen in die Zwischenablage; «Zählung herunterladen (.csv)» liefert die Aufstellung pro Seite, die sich in Excel öffnen lässt.',
        },
      ],
      note:
        'Eine gescannte Seite enthält nur Bilder: Sie erscheint unter «Seiten ohne Text» und muss zuerst durch die Texterkennung (OCR), bevor sie gezählt werden kann.',
    },
    it: {
      titre: 'Come contare le parole di un PDF, passo dopo passo',
      intro:
        'Lo strumento legge il testo di ogni pagina e conta parole e caratteri, senza inviare nulla.',
      steps: [
        {
          titre: 'Depositare il PDF',
          texte:
            'Trascini il file nell’apposita area o clicchi per sceglierlo. Il conteggio inizia subito, pagina per pagina.',
        },
        {
          titre: 'Leggere i totali',
          texte:
            'Le schede mostrano parole, caratteri con e senza spazi, pagine, tempo di lettura e tempo di esposizione.',
        },
        {
          titre: 'Scegliere le pagine da contare',
          texte:
            'Sotto «Contare solo alcune pagine», indichi la prima e l’ultima pagina: i totali si adeguano, e il «Dettaglio per pagina» mette in grigio le pagine escluse.',
        },
        {
          titre: 'Conservare il risultato',
          texte:
            '«Copiare il riepilogo» mette i totali negli appunti; «Scaricare il conteggio (.csv)» fornisce il dettaglio per pagina, da aprire in Excel.',
        },
      ],
      note:
        'Una pagina scansionata contiene solo immagini: appare sotto «Pagine senza testo» e deve passare dal riconoscimento del testo (OCR) prima di essere contata.',
    },
    en: {
      titre: 'How to count the words in a PDF, step by step',
      intro:
        'The tool reads the text of each page and counts words and characters, without sending anything.',
      steps: [
        {
          titre: 'Drop the PDF',
          texte:
            'Drag the file into the upload area or click to choose it. Counting starts at once, page by page.',
        },
        {
          titre: 'Read the totals',
          texte:
            'The cards show words, characters with and without spaces, pages, reading time and speaking time.',
        },
        {
          titre: 'Choose the pages to count',
          texte:
            'Under “Count only some pages”, enter the first and last page: the totals follow, and the “Page-by-page breakdown” greys out the pages left out.',
        },
        {
          titre: 'Keep the result',
          texte:
            '“Copy summary” puts the totals on the clipboard; “Download the count (.csv)” gives the page-by-page breakdown, ready to open in Excel.',
        },
      ],
      note:
        'A scanned page holds only images: it appears under “Pages without text” and needs text recognition (OCR) before it can be counted.',
    },
    es: {
      titre: 'Cómo contar las palabras de un PDF, paso a paso',
      intro:
        'La herramienta lee el texto de cada página y cuenta las palabras y los caracteres, sin enviar nada.',
      steps: [
        {
          titre: 'Suelte el PDF',
          texte:
            'Arrastre el archivo a la zona de carga o haga clic para elegirlo. El recuento empieza al instante, página por página.',
        },
        {
          titre: 'Lea los totales',
          texte:
            'Las tarjetas muestran las palabras, los caracteres con y sin espacios, las páginas, el tiempo de lectura y el tiempo de exposición oral.',
        },
        {
          titre: 'Elija las páginas que contar',
          texte:
            'En «Contar solo algunas páginas», indique la primera y la última página: los totales se ajustan y «Detalle página por página» atenúa las páginas excluidas.',
        },
        {
          titre: 'Conserve el resultado',
          texte:
            '«Copiar el resumen» copia los totales al portapapeles; «Descargar el recuento (.csv)» ofrece el detalle página por página, listo para abrir en Excel.',
        },
      ],
      note:
        'Una página escaneada solo contiene imágenes: aparece en «Páginas sin texto» y necesita reconocimiento de texto (OCR) antes de poder contarse.',
    },
    pt: {
      titre: 'Como contar as palavras de um PDF, passo a passo',
      intro:
        'A ferramenta lê o texto de cada página e conta as palavras e os caracteres, sem enviar nada.',
      steps: [
        {
          titre: 'Solte o PDF',
          texte:
            'Arraste o arquivo para a área de envio ou clique para escolhê-lo. A contagem começa na hora, página a página.',
        },
        {
          titre: 'Leia os totais',
          texte:
            'Os cartões mostram as palavras, os caracteres com e sem espaços, as páginas, o tempo de leitura e o tempo de apresentação oral.',
        },
        {
          titre: 'Escolha as páginas a contar',
          texte:
            'Em «Contar apenas algumas páginas», indique a primeira e a última página: os totais acompanham e «Detalhe página a página» esmaece as páginas excluídas.',
        },
        {
          titre: 'Guarde o resultado',
          texte:
            '«Copiar o resumo» copia os totais para a área de transferência; «Baixar a contagem (.csv)» gera o detalhe página a página, pronto para abrir no Excel.',
        },
      ],
      note:
        'Uma página digitalizada contém apenas imagens: aparece em «Páginas sem texto» e precisa de reconhecimento de texto (OCR) antes de poder ser contada.',
    },
    hi: {
      titre: 'PDF में शब्द कैसे गिनें, चरण दर चरण',
      intro:
        'टूल हर पेज का पाठ पढ़कर शब्द और अक्षर गिनता है, कुछ भी भेजे बिना।',
      steps: [
        {
          titre: 'PDF छोड़ें',
          texte:
            'फ़ाइल को अपलोड क्षेत्र में खींचें या चुनने के लिए क्लिक करें। गिनती तुरंत शुरू हो जाती है, पेज दर पेज।',
        },
        {
          titre: 'कुल संख्या देखें',
          texte:
            'कार्ड शब्द, स्पेस सहित और स्पेस के बिना अक्षर, पेज, पढ़ने का समय और बोलने का समय दिखाते हैं।',
        },
        {
          titre: 'गिनने के पेज चुनें',
          texte:
            '“केवल कुछ पेज गिनें” में पहला और अंतिम पेज भरें: कुल संख्या उसी के अनुसार बदलती है, और “पेज-दर-पेज ब्योरा” छोड़े गए पेजों को धूसर कर देता है।',
        },
        {
          titre: 'नतीजा सहेजें',
          texte:
            '“सारांश कॉपी करें” कुल संख्या क्लिपबोर्ड पर रखता है; “गिनती डाउनलोड करें (.csv)” पेज-दर-पेज ब्योरा देता है, जो Excel में खोलने के लिए तैयार है।',
        },
      ],
      note:
        'स्कैन किए पेज में केवल चित्र होते हैं: वह “बिना पाठ वाले पेज:” में दिखता है और गिनने से पहले उसे पाठ-पहचान (OCR) की ज़रूरत होती है।',
    },
    ar: {
      titre: 'كيف تعدّ كلمات ملف PDF، خطوة بخطوة',
      intro:
        'تقرأ الأداة نص كل صفحة وتعدّ الكلمات والأحرف دون إرسال أي شيء.',
      steps: [
        {
          titre: 'أفلِت ملف PDF',
          texte:
            'اسحب الملف إلى منطقة الرفع أو انقر لاختياره. يبدأ العدّ فورًا، صفحةً صفحة.',
        },
        {
          titre: 'اقرأ المجاميع',
          texte:
            'تعرض البطاقات الكلمات والأحرف مع المسافات وبدونها والصفحات ووقت القراءة ووقت الإلقاء.',
        },
        {
          titre: 'اختر الصفحات المراد عدّها',
          texte:
            'ضمن «عدّ بعض الصفحات فقط» أدخل أول صفحة وآخر صفحة: تتبعها المجاميع، ويُظهر «التفاصيل صفحة بصفحة» الصفحات المستبعدة باللون الرمادي.',
        },
        {
          titre: 'احتفظ بالنتيجة',
          texte:
            '«نسخ الملخص» يضع المجاميع في الحافظة؛ و«تنزيل نتيجة العدّ بصيغة CSV» يعطيك التفصيل صفحة بصفحة، جاهزًا للفتح في Excel.',
        },
      ],
      note:
        'الصفحة الممسوحة ضوئيًا لا تحتوي إلا على صور: تظهر تحت «صفحات بلا نص:» وتحتاج إلى التعرّف على النص (OCR) قبل أن تُعدّ.',
    },
    th: {
      titre: 'วิธีนับคำใน PDF ทีละขั้นตอน',
      intro:
        'เครื่องมือจะอ่านข้อความของแต่ละหน้าแล้วนับคำและตัวอักษร โดยไม่ส่งอะไรออกไป',
      steps: [
        {
          titre: 'วาง PDF',
          texte:
            'ลากไฟล์มาวางในพื้นที่อัปโหลด หรือคลิกเพื่อเลือกไฟล์ การนับจะเริ่มทันที ทีละหน้า',
        },
        {
          titre: 'ดูยอดรวม',
          texte:
            'การ์ดแสดงจำนวนคำ ตัวอักษรทั้งแบบรวมและไม่รวมช่องว่าง จำนวนหน้า เวลาอ่าน และเวลาพูด',
        },
        {
          titre: 'เลือกหน้าที่จะนับ',
          texte:
            'ที่ “นับเฉพาะบางหน้า” ให้ใส่หน้าแรกและหน้าสุดท้าย ยอดรวมจะเปลี่ยนตาม และ “รายละเอียดทีละหน้า” จะแสดงหน้าที่ถูกข้ามเป็นสีเทา',
        },
        {
          titre: 'เก็บผลลัพธ์',
          texte:
            '“คัดลอกสรุป” จะนำยอดรวมไปไว้ในคลิปบอร์ด ส่วน “ดาวน์โหลดผลการนับ (.csv)” จะให้รายละเอียดทีละหน้า พร้อมเปิดใน Excel',
        },
      ],
      note:
        'หน้าที่สแกนมีเพียงรูปภาพ จะแสดงอยู่ใต้ “หน้าที่ไม่มีข้อความ:” และต้องจดจำข้อความ (OCR) ก่อนจึงจะนับได้',
    },
    ja: {
      titre: 'PDFの文字数をカウントする手順',
      intro:
        '各ページのテキストを読み取って、単語と文字を数えます。何も送信されません。',
      steps: [
        {
          titre: 'PDFをドロップする',
          texte:
            'ファイルをアップロード欄にドラッグするか、クリックして選びます。すぐにページごとのカウントが始まります。',
        },
        {
          titre: '合計を確認する',
          texte:
            'カードに、単語数、文字数（スペースを含む・除く）、ページ数、読む時間、話す時間が表示されます。',
        },
        {
          titre: '数えるページを選ぶ',
          texte:
            '「一部のページだけ数える」で最初と最後のページを入力すると、合計が連動して変わり、「ページごとの内訳」では除外したページがグレーになります。',
        },
        {
          titre: '結果を保存する',
          texte:
            '「結果をコピー」で合計をクリップボードにコピーできます。「カウント結果をダウンロード（.csv）」では、ページごとの内訳をExcelですぐ開ける形式で保存できます。',
        },
      ],
      note:
        'スキャンしたページには画像しか含まれません。「テキストのないページ：」に表示され、数えるにはテキスト認識（OCR）が必要です。',
    },
    uk: {
      titre: 'Як порахувати слова в PDF: покрокова інструкція',
      intro:
        'Інструмент читає текст кожної сторінки та рахує слова й символи, нічого не надсилаючи.',
      steps: [
        {
          titre: 'Перетягніть PDF',
          texte:
            'Перетягніть файл в область завантаження або натисніть, щоб його вибрати. Підрахунок почнеться одразу, сторінка за сторінкою.',
        },
        {
          titre: 'Перегляньте підсумки',
          texte:
            'Картки показують слова, символи з пробілами та без них, сторінки, час читання й час мовлення.',
        },
        {
          titre: 'Виберіть сторінки для підрахунку',
          texte:
            'У блоці «Рахувати лише деякі сторінки» вкажіть першу й останню сторінку: підсумки зміняться, а в розділі «Підрахунок по сторінках» виключені сторінки буде виділено сірим.',
        },
        {
          titre: 'Збережіть результат',
          texte:
            'Кнопка «Скопіювати підсумки» поміщає підсумки в буфер обміну, а «Завантажити підрахунок (.csv)» дає підрахунок по сторінках, готовий для відкриття в Excel.',
        },
      ],
      note:
        'Відсканована сторінка складається лише із зображень: вона потрапить у рядок «Сторінки без тексту:», і перед підрахунком її потрібно пропустити через розпізнавання тексту (OCR).',
    },
    ko: {
      titre: 'PDF 글자수 세는 방법, 단계별 안내',
      intro:
        '각 페이지의 텍스트를 읽어 단어와 글자를 세며, 아무것도 전송하지 않습니다.',
      steps: [
        {
          titre: 'PDF 놓기',
          texte:
            '파일을 업로드 영역으로 끌어다 놓거나 클릭해서 선택하세요. 곧바로 페이지별로 세기 시작합니다.',
        },
        {
          titre: '합계 확인하기',
          texte:
            '카드에 단어 수, 글자 수(공백 포함·제외), 페이지 수, 읽는 시간, 말하는 시간이 표시됩니다.',
        },
        {
          titre: '셀 페이지 고르기',
          texte:
            '「일부 페이지만 세기」에 첫 페이지와 마지막 페이지를 입력하면 합계가 따라 바뀌고, 「페이지별 내역」에서 제외된 페이지는 회색으로 표시됩니다.',
        },
        {
          titre: '결과 보관하기',
          texte:
            '「요약 복사」는 합계를 클립보드에 복사하고, 「집계 결과 다운로드(.csv)」는 페이지별 내역을 Excel에서 바로 열 수 있는 파일로 내려받습니다.',
        },
      ],
      note:
        '스캔한 페이지에는 이미지만 있습니다. 「텍스트가 없는 페이지:」에 표시되며, 세려면 먼저 텍스트 인식(OCR)이 필요합니다.',
    },
    ru: {
      titre: 'Как посчитать слова в PDF: пошаговая инструкция',
      intro:
        'Инструмент читает текст каждой страницы и считает слова и символы, ничего не отправляя.',
      steps: [
        {
          titre: 'Перетащите PDF',
          texte:
            'Перетащите файл в область загрузки или нажмите, чтобы выбрать его. Подсчёт начнётся сразу, страница за страницей.',
        },
        {
          titre: 'Посмотрите итоги',
          texte:
            'Карточки показывают слова, символы с пробелами и без них, страницы, время чтения и время речи.',
        },
        {
          titre: 'Выберите страницы для подсчёта',
          texte:
            'В блоке «Считать только некоторые страницы» укажите первую и последнюю страницу: итоги изменятся, а в разделе «Подсчёт по страницам» исключённые страницы будут выделены серым.',
        },
        {
          titre: 'Сохраните результат',
          texte:
            'Кнопка «Скопировать итоги» помещает итоги в буфер обмена, а «Скачать подсчёт (.csv)» даёт подсчёт по страницам, готовый для открытия в Excel.',
        },
      ],
      note:
        'Отсканированная страница состоит только из изображений: она попадёт в строку «Страницы без текста:», и перед подсчётом её нужно пропустить через распознавание текста (OCR).',
    },
    zh: {
      titre: '如何统计 PDF 的字数，分步说明',
      intro:
        '工具会读取每一页的文字，统计单词和字数，不发送任何内容。',
      steps: [
        {
          titre: '放入 PDF',
          texte:
            '将文件拖到上传区域，或点击选择文件。统计会立即开始，逐页进行。',
        },
        {
          titre: '查看合计',
          texte:
            '卡片会显示单词数、字数（含空格与不含空格）、页数、阅读时间和演讲时间。',
        },
        {
          titre: '选择要统计的页面',
          texte:
            '在“只统计部分页面”中输入起始页和结束页，合计随之变化，“逐页明细”中被排除的页面会变灰。',
        },
        {
          titre: '保存结果',
          texte:
            '“复制摘要”会把合计放入剪贴板；“下载统计结果（.csv）”会给出逐页明细，可直接用 Excel 打开。',
        },
      ],
      note:
        '扫描页面只包含图片：它会出现在“没有文字的页面：”之下，需要先做文字识别（OCR）才能统计。',
    },
    pl: {
      titre: 'Jak policzyć słowa w pliku PDF, krok po kroku',
      intro:
        'Narzędzie odczytuje tekst każdej strony i liczy słowa oraz znaki, niczego nie wysyłając.',
      steps: [
        {
          titre: 'Upuść plik PDF',
          texte:
            'Przeciągnij plik do pola przesyłania lub kliknij, aby go wybrać. Liczenie rozpoczyna się od razu, strona po stronie.',
        },
        {
          titre: 'Odczytaj sumy',
          texte:
            'Kafelki pokazują słowa, znaki ze spacjami i bez, strony, czas czytania oraz czas wystąpienia.',
        },
        {
          titre: 'Wybierz strony do policzenia',
          texte:
            'W sekcji „Policz tylko wybrane strony” wpisz pierwszą i ostatnią stronę: sumy się zmienią, a w zestawieniu „Zestawienie strona po stronie” pominięte strony zostaną wyszarzone.',
        },
        {
          titre: 'Zachowaj wynik',
          texte:
            'Przycisk „Kopiuj podsumowanie” kopiuje sumy do schowka, a „Pobierz wynik (.csv)” daje zestawienie strona po stronie, gotowe do otwarcia w Excelu.',
        },
      ],
      note:
        'Zeskanowana strona zawiera tylko obrazy: pojawia się w sekcji „Strony bez tekstu” i wymaga rozpoznania tekstu (OCR), zanim będzie można ją policzyć.',
    },
    tr: {
      titre: 'Bir PDF’teki kelimeler adım adım nasıl sayılır',
      intro:
        'Araç her sayfanın metnini okur ve hiçbir şey göndermeden kelimeleri ve karakterleri sayar.',
      steps: [
        {
          titre: 'PDF’i bırakın',
          texte:
            'Dosyayı yükleme alanına sürükleyin ya da seçmek için tıklayın. Sayım hemen, sayfa sayfa başlar.',
        },
        {
          titre: 'Toplamları okuyun',
          texte:
            'Kartlar kelime, boşluklu ve boşluksuz karakter, sayfa, okuma süresi ve konuşma süresini gösterir.',
        },
        {
          titre: 'Sayılacak sayfaları seçin',
          texte:
            '«Yalnızca belirli sayfaları sayın» bölümüne ilk ve son sayfayı yazın: toplamlar buna göre değişir ve «Sayfa sayfa döküm» dışarıda kalan sayfaları soluk gösterir.',
        },
        {
          titre: 'Sonucu saklayın',
          texte:
            '«Özeti kopyala» toplamları panoya kopyalar; «Sayımı indir (.csv)» sayfa sayfa dökümü verir ve Excel’de açılmaya hazırdır.',
        },
      ],
      note:
        'Taranmış bir sayfa yalnızca görüntü içerir: «Metni olmayan sayfalar» başlığı altında görünür ve sayılabilmesi için metin tanıma (OCR) gerekir.',
    },
    id: {
      titre: 'Cara menghitung kata di PDF, langkah demi langkah',
      intro:
        'Alat ini membaca teks setiap halaman dan menghitung kata serta karakter, tanpa mengirim apa pun.',
      steps: [
        {
          titre: 'Letakkan PDF',
          texte:
            'Seret file ke area unggah atau klik untuk memilihnya. Penghitungan langsung dimulai, halaman demi halaman.',
        },
        {
          titre: 'Baca totalnya',
          texte:
            'Kartu menampilkan kata, karakter dengan dan tanpa spasi, halaman, waktu baca, dan waktu bicara.',
        },
        {
          titre: 'Pilih halaman yang dihitung',
          texte:
            'Di bagian “Hitung hanya sebagian halaman”, isi halaman pertama dan terakhir: total ikut berubah, dan “Rincian per halaman” memberi warna abu-abu pada halaman yang dilewati.',
        },
        {
          titre: 'Simpan hasilnya',
          texte:
            '“Salin ringkasan” menaruh total di papan klip; “Unduh hasil hitung (.csv)” memberi rincian per halaman, siap dibuka di Excel.',
        },
      ],
      note:
        'Halaman hasil pindai hanya berisi gambar: halaman itu muncul di “Halaman tanpa teks:” dan perlu pengenalan teks (OCR) sebelum bisa dihitung.',
    },
    nl: {
      titre: 'Zo telt u de woorden in een PDF, stap voor stap',
      intro:
        'De tool leest de tekst van elke pagina en telt de woorden en tekens, zonder iets te versturen.',
      steps: [
        {
          titre: 'Sleep de PDF',
          texte:
            'Sleep het bestand naar het uploadvak of klik om het te kiezen. De telling begint direct, per pagina.',
        },
        {
          titre: 'Lees de totalen',
          texte:
            'De kaarten tonen de woorden, tekens met en zonder spaties, pagina’s, leestijd en spreektijd.',
        },
        {
          titre: 'Kies de pagina’s die meetellen',
          texte:
            'Vul onder „Alleen bepaalde pagina’s tellen” de eerste en de laatste pagina in: de totalen passen zich aan en in het „Overzicht per pagina” worden de buiten beschouwing gelaten pagina’s grijs.',
        },
        {
          titre: 'Bewaar het resultaat',
          texte:
            'Met „Samenvatting kopiëren” zet u de totalen op het klembord; met „Telling downloaden (.csv)” krijgt u het overzicht per pagina, klaar om in Excel te openen.',
        },
      ],
      note:
        'Een gescande pagina bevat alleen afbeeldingen: ze verschijnt onder „Pagina’s zonder tekst” en heeft tekstherkenning (OCR) nodig voordat ze kan worden geteld.',
    },
    vi: {
      titre: 'Cách đếm từ trong PDF, từng bước',
      intro:
        'Công cụ đọc văn bản của từng trang rồi đếm từ và ký tự, không gửi bất cứ thứ gì đi.',
      steps: [
        {
          titre: 'Thả tệp PDF',
          texte:
            'Kéo tệp vào khu vực tải lên hoặc bấm để chọn. Việc đếm bắt đầu ngay, từng trang một.',
        },
        {
          titre: 'Xem tổng số',
          texte:
            'Các thẻ hiển thị số từ, ký tự có và không có dấu cách, số trang, thời gian đọc và thời gian nói.',
        },
        {
          titre: 'Chọn các trang cần đếm',
          texte:
            'Trong mục “Chỉ đếm một số trang”, nhập trang đầu và trang cuối: tổng số thay đổi theo, và “Chi tiết theo từng trang” làm xám các trang bị bỏ qua.',
        },
        {
          titre: 'Lưu kết quả',
          texte:
            '“Sao chép tóm tắt” đưa các tổng số vào bộ nhớ tạm; “Tải kết quả đếm (.csv)” cho bảng chi tiết theo từng trang, sẵn sàng mở bằng Excel.',
        },
      ],
      note:
        'Trang quét chỉ gồm ảnh: trang đó xuất hiện ở mục “Trang không có văn bản:” và cần được nhận dạng văn bản (OCR) trước khi đếm.',
    },
  },
}
