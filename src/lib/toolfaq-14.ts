import type { Lang } from './i18n'
import type { ToolFaqEntry } from './toolfaq-1'

/** FAQ de couper-en-deux, optimiser-web (PDF24) et pdf-vers-powerpoint (iLovePDF, Adobe), repris le 27.09.2026. */
export const toolFaq14: Record<string, Partial<Record<Lang, ToolFaqEntry[]>>> = {
  'couper-en-deux': {
    fr: [
      {
        q: 'La qualité baisse-t-elle quand on coupe une page en deux ?',
        a: 'Non. Aucune image n’est recalculée : chaque moitié est la page d’origine dont seule une partie est visible. Le texte d’un scan passé à l’OCR reste sélectionnable, et le fichier grossit à peine.',
      },
      {
        q: 'Comment garder la couverture entière ?',
        a: 'Laissez cochée « Ne couper que les pages doubles » : avec la coupe gauche/droite, seules les pages en paysage sont coupées, et une couverture scannée seule, en portrait, reste entière.',
      },
      {
        q: 'Et pour un manga ou un document en arabe ?',
        a: 'Choisissez « Droite puis gauche » : la moitié droite de chaque double page vient alors en premier, dans l’ordre de lecture du document.',
      },
    ],
    de: [
      {
        q: 'Sinkt die Qualität, wenn man eine Seite halbiert?',
        a: 'Nein. Kein Bild wird neu berechnet: Jede Hälfte ist die Originalseite, von der nur ein Teil sichtbar ist. Der Text eines OCR-bearbeiteten Scans bleibt markierbar, und die Datei wird kaum grösser.',
      },
      {
        q: 'Wie bleibt der Umschlag ganz?',
        a: 'Lassen Sie «Nur Doppelseiten teilen» aktiviert: Beim Teilen links/rechts werden nur Seiten im Querformat geteilt, und ein einzeln gescannter Umschlag im Hochformat bleibt ganz.',
      },
      {
        q: 'Und für ein Manga oder ein Dokument auf Arabisch?',
        a: 'Wählen Sie «Rechts, dann links»: Die rechte Hälfte jeder Doppelseite kommt dann zuerst, in der Leserichtung des Dokuments.',
      },
    ],
    it: [
      {
        q: 'La qualità peggiora quando si divide una pagina a metà?',
        a: 'No. Nessuna immagine viene ricalcolata: ogni metà è la pagina originale di cui è visibile solo una parte. Il testo di una scansione passata all’OCR resta selezionabile, e il file cresce appena.',
      },
      {
        q: 'Come lasciare intera la copertina?',
        a: 'Lasci attiva «Dividere solo le pagine doppie»: con il taglio sinistra/destra vengono divise solo le pagine orizzontali, e una copertina scansionata da sola, verticale, resta intera.',
      },
      {
        q: 'E per un manga o un documento in arabo?',
        a: 'Scelga «Destra poi sinistra»: la metà destra di ogni pagina doppia viene allora per prima, nell’ordine di lettura del documento.',
      },
    ],
    en: [
      {
        q: 'Does quality drop when a page is split in half?',
        a: 'No. No image is recomputed: each half is the original page with only part of it visible. The text of a scan that went through OCR stays selectable, and the file barely grows.',
      },
      {
        q: 'How do I keep the cover whole?',
        a: 'Leave “Only cut double pages” ticked: with the left/right cut, only landscape pages are cut, and a cover scanned on its own, in portrait, stays whole.',
      },
      {
        q: 'What about a manga or a document in Arabic?',
        a: 'Choose “Right then left”: the right half of each double page then comes first, in the document’s reading order.',
      },
    ],
    es: [
      {
        q: '¿Baja la calidad al dividir una página por la mitad?',
        a: 'No. No se recalcula ninguna imagen: cada mitad es la página original de la que solo se ve una parte. El texto de un escaneo pasado por OCR sigue siendo seleccionable, y el archivo apenas crece.',
      },
      {
        q: '¿Cómo dejar entera la portada?',
        a: 'Deje marcada «Cortar solo las páginas dobles»: con el corte izquierda/derecha solo se cortan las páginas horizontales, y una portada escaneada sola, vertical, queda entera.',
      },
      {
        q: '¿Y para un manga o un documento en árabe?',
        a: 'Elija «Derecha y luego izquierda»: la mitad derecha de cada página doble va entonces primero, en el orden de lectura del documento.',
      },
    ],
    pt: [
      {
        q: 'A qualidade diminui ao dividir uma página ao meio?',
        a: 'Não. Nenhuma imagem é recalculada: cada metade é a página original da qual só uma parte fica visível. O texto de uma digitalização que passou por OCR continua selecionável, e o arquivo quase não aumenta.',
      },
      {
        q: 'Como manter a capa inteira?',
        a: 'Deixe marcada «Cortar só as páginas duplas»: com o corte esquerda/direita só as páginas em paisagem são cortadas, e uma capa digitalizada sozinha, em retrato, fica inteira.',
      },
      {
        q: 'E para um mangá ou um documento em árabe?',
        a: 'Escolha «Direita depois esquerda»: a metade direita de cada página dupla vem então primeiro, na ordem de leitura do documento.',
      },
    ],
    hi: [
      {
        q: 'पृष्ठ को आधा काटने पर क्या गुणवत्ता घटती है?',
        a: 'नहीं। कोई इमेज दोबारा गणना नहीं की जाती: हर आधा हिस्सा मूल पृष्ठ ही है, जिसका सिर्फ़ एक भाग दिखता है। OCR से गुज़ारे गए स्कैन का टेक्स्ट चुनने योग्य रहता है, और फ़ाइल मुश्किल से ही बड़ी होती है।',
      },
      {
        q: 'कवर को पूरा कैसे रखें?',
        a: '“सिर्फ़ दोहरे पृष्ठ काटें” चुना हुआ रहने दें: बाएँ/दाएँ कटाई में सिर्फ़ लैंडस्केप पृष्ठ कटते हैं, और अकेले स्कैन किया गया, पोर्ट्रेट वाला कवर पूरा रहता है।',
      },
      {
        q: 'और मंगा या अरबी में लिखे दस्तावेज़ के लिए?',
        a: '“पहले दायाँ, फिर बायाँ” चुनें: तब हर दोहरे पृष्ठ का दायाँ आधा हिस्सा पहले आता है, दस्तावेज़ के पढ़ने के क्रम में।',
      },
    ],
    ar: [
      {
        q: 'هل تنخفض الجودة عند قص صفحة إلى نصفين؟',
        a: 'لا. لا تُعاد حساب أي صورة: كل نصف هو الصفحة الأصلية التي لا يظهر منها سوى جزء. ويبقى نص المسح الضوئي الذي مُرِّر على OCR قابلًا للتحديد، ولا يكبر الملف إلا قليلًا.',
      },
      {
        q: 'كيف أحتفظ بالغلاف كاملًا؟',
        a: 'أبقِ «قص الصفحات المزدوجة فقط» محدَّدة: ففي القص يسار/يمين، لا تُقص سوى الصفحات الأفقية، ويبقى غلاف ممسوح وحده، بشكل عمودي، كاملًا.',
      },
      {
        q: 'وماذا عن مانغا أو مستند بالعربية؟',
        a: 'اختر «اليمين ثم اليسار»: فيأتي النصف الأيمن من كل صفحة مزدوجة أولًا، بترتيب قراءة المستند.',
      },
    ],
    th: [
      {
        q: 'คุณภาพลดลงหรือไม่เมื่อตัดหน้าออกเป็นสองส่วน',
        a: 'ไม่ ไม่มีภาพใดถูกคำนวณใหม่ แต่ละครึ่งคือหน้าเดิมที่มองเห็นเพียงบางส่วน ข้อความของภาพสแกนที่ผ่าน OCR ยังเลือกได้ และไฟล์ใหญ่ขึ้นเพียงเล็กน้อย',
      },
      {
        q: 'จะเก็บปกให้เต็มหน้าได้อย่างไร',
        a: 'ปล่อยให้เลือก “ตัดเฉพาะหน้าคู่” ไว้ เมื่อตัดซ้าย/ขวา จะตัดเฉพาะหน้าแนวนอน และปกที่สแกนเดี่ยวในแนวตั้งจะคงเต็มหน้า',
      },
      {
        q: 'แล้วมังงะหรือเอกสารภาษาอาหรับล่ะ',
        a: 'เลือก “ขวาแล้วซ้าย” ครึ่งขวาของแต่ละหน้าคู่จะมาก่อน ตามลำดับการอ่านของเอกสาร',
      },
    ],
    ja: [
      {
        q: 'ページを半分に分割すると、画質は落ちますか？',
        a: 'いいえ。画像は一切再計算されません。各半分は、元のページの一部だけが見えるようにしたものです。OCRを通したスキャンのテキストは、選択できるままで、ファイルもほとんど増えません。',
      },
      {
        q: '表紙をそのまま残すには？',
        a: '「見開きのページだけを分割」のチェックを入れたままにしてください。左/右の分割では、横向きのページだけが分割され、単独でスキャンした縦向きの表紙は、そのまま残ります。',
      },
      {
        q: '漫画や、アラビア語のドキュメントの場合は？',
        a: '「右、次に左」を選んでください。見開きページの右半分が、ドキュメントの読む順序に沿って、先に来ます。',
      },
    ],
    uk: [
      {
        q: 'Чи якість погіршується, коли розрізаєш сторінку навпіл?',
        a: 'Ні. Жодне зображення не обчислюється заново: кожна половина — це початкова сторінка, з якої видима лише частина. Текст скану, пропущеного через OCR, залишається придатним для виділення, а файл ледве збільшується.',
      },
      {
        q: 'Як залишити обкладинку цілою?',
        a: 'Залиште позначеним «Розрізати лише розвороти»: за розрізання ліворуч/праворуч розрізаються лише альбомні сторінки, а окремо відсканована книжкова обкладинка залишається цілою.',
      },
      {
        q: 'А для манґи чи документа арабською?',
        a: 'Оберіть «Спершу права, потім ліва»: тоді права половина кожного розвороту йде першою, у порядку читання документа.',
      },
    ],
    ko: [
      {
        q: '페이지를 반으로 나누면 화질이 떨어지나요?',
        a: '아니요. 이미지는 어느 것도 다시 계산되지 않습니다. 각 절반은 일부만 보이도록 한 원래 페이지입니다. OCR을 거친 스캔본의 텍스트는 계속 선택할 수 있으며 파일은 거의 커지지 않습니다.',
      },
      {
        q: '표지는 어떻게 온전하게 유지하나요?',
        a: '「양면 페이지만 나누기」를 선택한 상태로 두세요. 왼쪽/오른쪽으로 나눌 때는 가로 방향 페이지만 나뉘며, 혼자 스캔된 세로 방향의 표지는 그대로 유지됩니다.',
      },
      {
        q: '만화책이나 아랍어 문서는 어떻게 하나요?',
        a: '「오른쪽, 그다음 왼쪽」을 선택하세요. 그러면 각 양면 페이지의 오른쪽 절반이 문서의 읽는 순서대로 먼저 옵니다.',
      },
    ],
    ru: [
      {
        q: 'Падает ли качество, когда страницу режут пополам?',
        a: 'Нет. Ни одно изображение не пересчитывается: каждая половина — это исходная страница, видимая лишь частично. Текст скана, пропущенного через OCR, остаётся выделяемым, а файл почти не вырастает.',
      },
      {
        q: 'Как сохранить обложку целой?',
        a: 'Оставьте отмеченным «Разрезать только развороты»: при разрезе слева/справа разрезаются только альбомные страницы, а отдельно отсканированная обложка, книжная, остаётся целой.',
      },
      {
        q: 'А как быть с мангой или документом на арабском?',
        a: 'Выберите «Сначала правая, потом левая»: тогда правая половина каждого разворота идёт первой — в порядке чтения документа.',
      },
    ],
    zh: [
      {
        q: '把一页对半切开，质量会下降吗？',
        a: '不会。没有任何图像被重新计算：每一半都是原始页面，只是只有一部分可见。做过 OCR 的扫描件，其文字仍然可以选中，文件也几乎不会变大。',
      },
      {
        q: '如何让封面保持完整？',
        a: '请保持勾选“只切开双页”：在左右切开的模式下，只有横向的页面会被切开，单独扫描的纵向封面，会保持完整。',
      },
      {
        q: '对于漫画或阿拉伯文的文档呢？',
        a: '请选择“先右后左”：这样，每个双页的右半边会排在前面，符合该文档的阅读顺序。',
      },
    ],
    pl: [
      {
        q: 'Czy jakość spada przy dzieleniu strony na pół?',
        a: 'Nie. Żaden obraz nie jest przeliczany: każda połowa to oryginalna strona, z której widoczna jest tylko część. Tekst skanu, który przeszedł przez OCR, pozostaje zaznaczalny, a plik niemal się nie powiększa.',
      },
      {
        q: 'Jak zachować okładkę w całości?',
        a: 'Zostaw zaznaczone „Przycinaj tylko strony podwójne”: przy cięciu lewa/prawa tylko strony poziome są przycinane, a samodzielna zeskanowana okładka, pionowa, pozostaje w całości.',
      },
      {
        q: 'A dla mangi albo dokumentu po arabsku?',
        a: 'Wybierz „Prawa, potem lewa”: prawa połowa każdej podwójnej strony pojawia się wtedy jako pierwsza, w kolejności czytania dokumentu.',
      },
    ],
    tr: [
      {
        q: 'Bir sayfa ikiye bölündüğünde kalite düşer mi?',
        a: 'Hayır. Hiçbir görsel yeniden hesaplanmaz: her yarı, yalnızca bir kısmı görünen orijinal sayfadır. OCR’dan geçmiş bir taramanın metni seçilebilir kalır ve dosya neredeyse hiç büyümez.',
      },
      {
        q: 'Kapağı bütün olarak nasıl tutarım?',
        a: '«Yalnızca çift sayfaları kes» işaretli kalsın: sol/sağ kesimle, yalnızca yatay sayfalar kesilir, ve tek başına taranmış, dikey bir kapak bütün kalır.',
      },
      {
        q: 'Peki bir manga veya Arapça bir belge için?',
        a: '«Önce sağ sonra sol»u seçin: her çift sayfanın sağ yarısı, belgenin okuma sırasına göre önce gelir.',
      },
    ],
    id: [
      {
        q: 'Apakah kualitas menurun saat halaman dipotong menjadi dua?',
        a: 'Tidak. Tidak ada gambar yang dihitung ulang: setiap separuh adalah halaman asli yang hanya sebagian saja yang ditampilkan. Teks hasil pindai yang telah di-OCR tetap dapat dipilih, dan ukuran berkas nyaris tidak bertambah.',
      },
      {
        q: 'Bagaimana cara mempertahankan sampul secara utuh?',
        a: 'Biarkan «Hanya potong halaman ganda» tercentang: dengan pemotongan kiri/kanan, hanya halaman berorientasi lanskap yang dipotong, dan sampul hasil pindai tunggal, dalam potret, tetap utuh.',
      },
      {
        q: 'Bagaimana dengan manga atau dokumen berbahasa Arab?',
        a: 'Pilih «Kanan lalu kiri»: separuh kanan setiap halaman ganda akan muncul lebih dahulu, sesuai urutan baca dokumen tersebut.',
      },
    ],
    nl: [
      {
        q: 'Neemt de kwaliteit af als een pagina in tweeën wordt gesplitst?',
        a: 'Nee. Er wordt geen enkele afbeelding herberekend: elke helft is de oorspronkelijke pagina waarvan slechts een deel zichtbaar is. De tekst van een scan die door OCR is gehaald, blijft selecteerbaar, en het bestand wordt nauwelijks groter.',
      },
      {
        q: 'Hoe blijft de omslag heel?',
        a: 'Laat “Alleen dubbele pagina’s splitsen” aangevinkt: bij het links/rechts splitsen worden alleen liggende pagina’s gesplitst, en een apart gescande omslag, staand, blijft heel.',
      },
      {
        q: 'En voor een manga of een document in het Arabisch?',
        a: 'Kies “Rechts dan links”: de rechterhelft van elke dubbele pagina komt dan eerst, in de leesvolgorde van het document.',
      },
    ],
    vi: [
      {
        q: 'Chất lượng có giảm khi cắt đôi một trang không?',
        a: 'Không. Không có hình ảnh nào bị tính toán lại: mỗi nửa chính là trang gốc mà chỉ một phần được hiển thị. Văn bản của một bản scan đã qua OCR vẫn có thể chọn được, và tệp hầu như không tăng dung lượng.',
      },
      {
        q: 'Làm sao để giữ nguyên trang bìa?',
        a: 'Giữ nguyên lựa chọn «Chỉ cắt các trang đôi»: với kiểu cắt trái/phải, chỉ những trang nằm ngang mới bị cắt, còn một trang bìa scan riêng lẻ, dạng dọc, vẫn được giữ nguyên vẹn.',
      },
      {
        q: 'Còn với truyện tranh Nhật Bản hay tài liệu tiếng Ả Rập thì sao?',
        a: 'Chọn «Phải rồi đến trái»: khi đó nửa phải của mỗi trang đôi sẽ đứng trước, theo đúng thứ tự đọc của tài liệu.',
      },
    ],
  },
  'optimiser-web': {
    fr: [
      {
        q: 'À quoi sert d’optimiser un PDF pour le web ?',
        a: 'Sur un site, un PDF non optimisé doit souvent être téléchargé en entier avant que la première page s’affiche. Linéarisé (« Fast Web View »), il montre sa première page dès les premiers octets reçus : c’est utile pour un règlement, un rapport annuel ou un bulletin communal mis en ligne.',
      },
      {
        q: 'Le contenu du PDF change-t-il ?',
        a: 'Non. Le texte, les images, les liens et les signets restent identiques ; seul l’ordre interne des objets change, et le fichier est compacté sans perte au passage.',
      },
      {
        q: 'Est-ce la même chose que compresser ?',
        a: 'Non. La compression réduit fortement le poids en recalculant les images ; l’optimisation pour le web ne touche à aucune image et vise la vitesse d’affichage. Les deux se combinent : compressez d’abord, optimisez ensuite.',
      },
    ],
    de: [
      {
        q: 'Wozu dient es, ein PDF fürs Web zu optimieren?',
        a: 'Auf einer Website muss ein nicht optimiertes PDF oft ganz heruntergeladen werden, bevor die erste Seite erscheint. Linearisiert («Fast Web View») zeigt es seine erste Seite schon mit den ersten empfangenen Bytes: nützlich für ein Reglement, einen Jahresbericht oder ein Gemeindeblatt online.',
      },
      {
        q: 'Ändert sich der Inhalt des PDF?',
        a: 'Nein. Text, Bilder, Links und Lesezeichen bleiben gleich; nur die interne Reihenfolge der Objekte ändert sich, und die Datei wird dabei verlustfrei verdichtet.',
      },
      {
        q: 'Ist das dasselbe wie Komprimieren?',
        a: 'Nein. Die Komprimierung verringert die Grösse deutlich, indem sie Bilder neu berechnet; die Web-Optimierung berührt kein Bild und zielt auf die Anzeigegeschwindigkeit. Beides lässt sich kombinieren: zuerst komprimieren, dann optimieren.',
      },
    ],
    it: [
      {
        q: 'A cosa serve ottimizzare un PDF per il web?',
        a: 'Su un sito, un PDF non ottimizzato spesso deve essere scaricato per intero prima che compaia la prima pagina. Linearizzato («Fast Web View»), mostra la prima pagina fin dai primi byte ricevuti: utile per un regolamento, un rapporto annuale o un bollettino comunale pubblicati online.',
      },
      {
        q: 'Il contenuto del PDF cambia?',
        a: 'No. Testo, immagini, link e segnalibri restano identici; cambia solo l’ordine interno degli oggetti, e il file viene compattato senza perdita.',
      },
      {
        q: 'È la stessa cosa che comprimere?',
        a: 'No. La compressione riduce molto il peso ricalcolando le immagini; l’ottimizzazione per il web non tocca alcuna immagine e mira alla velocità di visualizzazione. Si possono combinare: prima comprimere, poi ottimizzare.',
      },
    ],
    en: [
      {
        q: 'What is optimizing a PDF for the web for?',
        a: 'On a website, a non-optimized PDF often has to be downloaded in full before the first page appears. Linearized (“Fast Web View”), it shows its first page from the first bytes received: useful for regulations, an annual report or a newsletter published online.',
      },
      {
        q: 'Does the content of the PDF change?',
        a: 'No. Text, images, links and bookmarks stay identical; only the internal order of the objects changes, and the file is compacted losslessly along the way.',
      },
      {
        q: 'Is it the same as compressing?',
        a: 'No. Compression cuts the size sharply by recomputing images; web optimization touches no image and aims at display speed. The two combine: compress first, then optimize.',
      },
    ],
    es: [
      {
        q: '¿Para qué sirve optimizar un PDF para la web?',
        a: 'En un sitio, un PDF no optimizado suele tener que descargarse entero antes de que aparezca la primera página. Linealizado («Fast Web View»), muestra su primera página desde los primeros bytes recibidos: útil para un reglamento, un informe anual o un boletín publicado en línea.',
      },
      {
        q: '¿Cambia el contenido del PDF?',
        a: 'No. El texto, las imágenes, los enlaces y los marcadores siguen idénticos; solo cambia el orden interno de los objetos, y el archivo se compacta sin pérdida.',
      },
      {
        q: '¿Es lo mismo que comprimir?',
        a: 'No. La compresión reduce mucho el peso recalculando las imágenes; la optimización para la web no toca ninguna imagen y busca la velocidad de visualización. Se pueden combinar: primero comprimir, luego optimizar.',
      },
    ],
    pt: [
      {
        q: 'Para que serve otimizar um PDF para a web?',
        a: 'Num site, um PDF não otimizado costuma ter de ser baixado inteiro antes de a primeira página aparecer. Linearizado («Fast Web View»), ele mostra a primeira página desde os primeiros bytes recebidos: útil para um regulamento, um relatório anual ou um boletim publicado online.',
      },
      {
        q: 'O conteúdo do PDF muda?',
        a: 'Não. O texto, as imagens, os links e os marcadores ficam idênticos; só muda a ordem interna dos objetos, e o arquivo é compactado sem perda.',
      },
      {
        q: 'É o mesmo que comprimir?',
        a: 'Não. A compressão reduz bastante o tamanho recalculando as imagens; a otimização para a web não mexe em nenhuma imagem e visa a velocidade de exibição. As duas combinam-se: primeiro comprimir, depois otimizar.',
      },
    ],
    hi: [
      {
        q: 'PDF को वेब के लिए ऑप्टिमाइज़ करने से क्या फ़ायदा?',
        a: 'किसी साइट पर, बिना ऑप्टिमाइज़ की गई PDF को अक्सर पहला पृष्ठ दिखने से पहले पूरा डाउनलोड करना पड़ता है। लिनियराइज़ की हुई (“Fast Web View”) PDF पहले मिले बाइटों से ही अपना पहला पृष्ठ दिखा देती है: यह किसी नियमावली, वार्षिक रिपोर्ट या नगरपालिका बुलेटिन के लिए उपयोगी है जो ऑनलाइन डाली गई हो।',
      },
      {
        q: 'क्या PDF की सामग्री बदलती है?',
        a: 'नहीं। टेक्स्ट, इमेज, लिंक और बुकमार्क जस के तस रहते हैं; सिर्फ़ ऑब्जेक्ट का आंतरिक क्रम बदलता है, और इसी बीच फ़ाइल बिना किसी नुकसान के सघन कर दी जाती है।',
      },
      {
        q: 'क्या यह कंप्रेस करने जैसा ही है?',
        a: 'नहीं। कंप्रेशन इमेज को दोबारा गणना करके आकार काफ़ी घटाता है; वेब के लिए ऑप्टिमाइज़ेशन किसी इमेज को नहीं छूता और दिखने की रफ़्तार पर ध्यान देता है। दोनों साथ चल सकते हैं: पहले कंप्रेस करें, फिर ऑप्टिमाइज़ करें।',
      },
    ],
    ar: [
      {
        q: 'ما فائدة تحسين ملف PDF للويب؟',
        a: 'على موقع، كثيرًا ما يجب تنزيل ملف PDF غير محسَّن كاملًا قبل أن تظهر الصفحة الأولى. أما بعد جعله خطيًا («Fast Web View»)، فإنه يعرض صفحته الأولى منذ البايتات الأولى المتلقاة: وهذا مفيد للائحة أو لتقرير سنوي أو لنشرة بلدية منشورة على الإنترنت.',
      },
      {
        q: 'هل يتغير محتوى ملف PDF؟',
        a: 'لا. يبقى النص والصور والروابط والإشارات المرجعية متطابقة؛ ولا يتغير سوى الترتيب الداخلي للكائنات، ويُضغط الملف دون فقدان في أثنائه.',
      },
      {
        q: 'هل هذا هو الضغط نفسه؟',
        a: 'لا. يقلّل الضغط الوزن كثيرًا بإعادة حساب الصور؛ أما التحسين للويب فلا يمس أي صورة ويستهدف سرعة العرض. ويمكن الجمع بينهما: اضغط أولًا، ثم حسّن.',
      },
    ],
    th: [
      {
        q: 'การปรับ PDF ให้เหมาะกับเว็บมีประโยชน์อย่างไร',
        a: 'บนเว็บไซต์ PDF ที่ไม่ได้ปรับมักต้องดาวน์โหลดทั้งไฟล์ก่อนที่หน้าแรกจะแสดง เมื่อทำ Linearize (“Fast Web View”) จะแสดงหน้าแรกได้ตั้งแต่ไบต์แรก ๆ ที่ได้รับ มีประโยชน์กับระเบียบ รายงานประจำปี หรือจดหมายข่าวของเทศบาลที่เผยแพร่ออนไลน์',
      },
      {
        q: 'เนื้อหาของ PDF เปลี่ยนไปหรือไม่',
        a: 'ไม่ ข้อความ รูปภาพ ลิงก์ และบุ๊กมาร์กเหมือนเดิม มีเพียงลำดับภายในของวัตถุที่เปลี่ยน และไฟล์ถูกบีบให้กะทัดรัดโดยไม่สูญเสียคุณภาพ',
      },
      {
        q: 'เหมือนกับการบีบอัดหรือไม่',
        a: 'ไม่ การบีบอัดลดน้ำหนักลงมากโดยคำนวณรูปภาพใหม่ ส่วนการปรับให้เหมาะกับเว็บไม่แตะต้องรูปภาพใด และมุ่งที่ความเร็วในการแสดงผล ทั้งสองใช้ร่วมกันได้ บีบอัดก่อน แล้วค่อยปรับให้เหมาะกับเว็บ',
      },
    ],
    ja: [
      {
        q: 'PDFをWeb向けに最適化すると、何の役に立ちますか？',
        a: 'サイトでは、最適化されていないPDFは、最初のページが表示される前に、全体をダウンロードしなければならないことがよくあります。線形化（「Fast Web View」）すると、最初に受信した数バイトから、1ページ目が表示されます。規程、年次報告書、オンラインで公開する会報に役立ちます。',
      },
      {
        q: 'PDFの内容は変わりますか？',
        a: 'いいえ。テキスト、画像、リンク、しおりは同じままです。変わるのは、オブジェクトの内部の順序だけで、ファイルは、劣化なしで圧縮されます。',
      },
      {
        q: '圧縮と同じことですか？',
        a: 'いいえ。圧縮は、画像を再計算して、サイズを大きく減らします。Web向けの最適化は、画像には一切手を加えず、表示の速さを目的とします。この2つは組み合わせられます。先に圧縮し、そのあと最適化してください。',
      },
    ],
    uk: [
      {
        q: 'Навіщо оптимізувати PDF для вебу?',
        a: 'На сайті неоптимізований PDF часто треба завантажити повністю, перш ніж зʼявиться перша сторінка. Лінеаризований («Fast Web View»), він показує свою першу сторінку вже з перших отриманих байтів: це корисно для регламенту, річного звіту чи громадського бюлетеня, опублікованих онлайн.',
      },
      {
        q: 'Чи змінюється вміст PDF?',
        a: 'Ні. Текст, зображення, посилання та закладки залишаються ідентичними; змінюється лише внутрішній порядок обʼєктів, а файл попутно ущільнюється без втрат.',
      },
      {
        q: 'Це те саме, що стиснення?',
        a: 'Ні. Стиснення сильно зменшує вагу, перераховуючи зображення; оптимізація для вебу не торкається жодного зображення й націлена на швидкість показу. Обидва поєднуються: спершу стисніть, потім оптимізуйте.',
      },
    ],
    ko: [
      {
        q: 'PDF를 웹용으로 최적화하면 무엇에 좋은가요?',
        a: '웹사이트에서 최적화되지 않은 PDF는 첫 페이지가 나타나기 전에 전체를 내려받아야 하는 경우가 많습니다. 선형화(「Fast Web View」)하면 처음 받은 바이트부터 첫 페이지가 표시됩니다. 온라인에 게시한 규정, 연간 보고서, 소식지에 유용합니다.',
      },
      {
        q: 'PDF의 내용이 바뀌나요?',
        a: '아니요. 텍스트, 이미지, 링크, 책갈피는 그대로이며, 개체의 내부 순서만 바뀌고 파일은 손실 없이 압축됩니다.',
      },
      {
        q: '압축과 같은 건가요?',
        a: '아니요. 압축은 이미지를 다시 계산하여 크기를 크게 줄이고, 웹 최적화는 어떤 이미지도 건드리지 않고 표시 속도를 목표로 합니다. 둘은 함께 쓸 수 있습니다. 먼저 압축하고 그다음에 최적화하세요.',
      },
    ],
    ru: [
      {
        q: 'Зачем оптимизировать PDF для веб?',
        a: 'На сайте неоптимизированный PDF часто приходится загружать целиком, прежде чем отобразится первая страница. Линеаризованный («Fast Web View»), он показывает первую страницу уже с первых полученных байтов: это полезно для регламента, годового отчёта или коммунального бюллетеня, выложенного в интернет.',
      },
      {
        q: 'Изменяется ли содержимое PDF?',
        a: 'Нет. Текст, изображения, ссылки и закладки остаются прежними; меняется только внутренний порядок объектов, а файл заодно уплотняется без потерь.',
      },
      {
        q: 'Это то же самое, что сжатие?',
        a: 'Нет. Сжатие сильно уменьшает вес, пересчитывая изображения; оптимизация для веб не затрагивает ни одного изображения и нацелена на скорость отображения. Их можно сочетать: сначала сожмите, затем оптимизируйте.',
      },
    ],
    zh: [
      {
        q: '为网页优化 PDF 有什么用？',
        a: '在网站上，没有优化过的 PDF，往往要整个下载完，第一页才会显示。线性化（“Fast Web View”）之后，它在收到最初的几个字节时，就能显示第一页：这对于上传到网上的规章、年度报告或社区公报很有用。',
      },
      {
        q: 'PDF 的内容会改变吗？',
        a: '不会。文字、图片、链接和书签保持不变；只有对象的内部顺序改变，并且文件会被顺带无损地精简。',
      },
      {
        q: '这和压缩是一回事吗？',
        a: '不是。压缩通过重新计算图片来大幅缩小体积；为网页优化不触及任何图片，目标是显示速度。两者可以结合使用：先压缩，再优化。',
      },
    ],
    pl: [
      {
        q: 'Do czego służy optymalizacja pliku PDF pod kątem sieci?',
        a: 'Na stronie internetowej niezoptymalizowany plik PDF zwykle trzeba pobrać w całości, zanim pojawi się pierwsza strona. Zlinearyzowany („Fast Web View”) pokazuje pierwszą stronę już po odebraniu pierwszych bajtów: przydatne dla regulaminu, raportu rocznego albo biuletynu publikowanego online.',
      },
      {
        q: 'Czy treść pliku PDF się zmienia?',
        a: 'Nie. Tekst, obrazy, linki i zakładki pozostają identyczne; zmienia się tylko wewnętrzna kolejność obiektów, a plik jest kompresowany bezstratnie.',
      },
      {
        q: 'Czy to to samo co kompresja?',
        a: 'Nie. Kompresja znacznie zmniejsza rozmiar, przeliczając obrazy; optymalizacja pod sieć nie dotyka żadnego obrazu i ma na celu szybkość wyświetlania. Oba się uzupełniają: najpierw skompresuj, potem zoptymalizuj.',
      },
    ],
    tr: [
      {
        q: 'Bir PDF’i web için optimize etmek ne işe yarar?',
        a: 'Bir sitede, optimize edilmemiş bir PDF genellikle ilk sayfa görünmeden önce tamamen indirilmelidir. Doğrusallaştırılmış («Fast Web View»), alınan ilk baytlardan itibaren ilk sayfasını gösterir: bir yönetmelik, yıllık bir rapor veya çevrimiçi yayımlanan bir belediye bülteni için kullanışlıdır.',
      },
      {
        q: 'PDF’in içeriği değişiyor mu?',
        a: 'Hayır. Metin, görseller, bağlantılar ve yer imleri aynı kalır; yalnızca nesnelerin dahili sırası değişir ve dosya bu sırada kayıpsız olarak sıkıştırılır.',
      },
      {
        q: 'Sıkıştırmakla aynı şey mi?',
        a: 'Hayır. Sıkıştırma, görselleri yeniden hesaplayarak boyutu büyük ölçüde küçültür; web optimizasyonu hiçbir görsele dokunmaz ve görüntüleme hızını hedefler. İkisi birleştirilebilir: önce sıkıştırın, sonra optimize edin.',
      },
    ],
    id: [
      {
        q: 'Apa gunanya mengoptimalkan PDF untuk web?',
        a: 'Di sebuah situs, PDF yang belum dioptimalkan sering kali harus diunduh sepenuhnya sebelum halaman pertama ditampilkan. Setelah dilinierkan («Fast Web View»), halaman pertamanya langsung muncul begitu byte pertama diterima: berguna untuk peraturan, laporan tahunan, atau buletin komunal yang diunggah daring.',
      },
      {
        q: 'Apakah isi PDF berubah?',
        a: 'Tidak. Teks, gambar, tautan, dan markah tetap sama; hanya urutan internal objek yang berubah, dan berkas dipadatkan tanpa kehilangan apa pun.',
      },
      {
        q: 'Apakah ini sama dengan kompresi?',
        a: 'Tidak. Kompresi mengurangi ukuran secara signifikan dengan menghitung ulang gambar; optimasi untuk web tidak menyentuh gambar apa pun dan bertujuan pada kecepatan tampilan. Keduanya dapat digabungkan: kompresi terlebih dahulu, lalu optimalkan.',
      },
    ],
    nl: [
      {
        q: 'Waarvoor dient het optimaliseren van een PDF voor het web?',
        a: 'Op een website moet een niet-geoptimaliseerde PDF meestal helemaal worden gedownload voordat de eerste pagina verschijnt. Gelineariseerd (“Fast Web View”) toont de PDF de eerste pagina al vanaf de eerste ontvangen bytes: handig voor een reglement, een jaarverslag of een online gepubliceerde nieuwsbrief.',
      },
      {
        q: 'Verandert de inhoud van de PDF?',
        a: 'Nee. De tekst, de afbeeldingen, de links en de bladwijzers blijven identiek; alleen de interne volgorde van de objecten verandert, en het bestand wordt zonder kwaliteitsverlies gecomprimeerd.',
      },
      {
        q: 'Is dat hetzelfde als comprimeren?',
        a: 'Nee. Compressie verkleint het bestand aanzienlijk door de afbeeldingen opnieuw te berekenen; weboptimalisatie raakt geen enkele afbeelding aan en richt zich op de weergavesnelheid. De twee kunnen worden gecombineerd: eerst comprimeren, dan optimaliseren.',
      },
    ],
    vi: [
      {
        q: 'Tối ưu hóa PDF cho web dùng để làm gì?',
        a: 'Trên một trang web, một tệp PDF chưa tối ưu thường phải tải xuống toàn bộ trước khi trang đầu tiên hiện ra. Khi đã tuyến tính hóa («Fast Web View»), tệp hiển thị trang đầu tiên ngay từ những byte đầu tiên nhận được: hữu ích cho một quy chế, một báo cáo thường niên hay một bản tin của xã đăng trực tuyến.',
      },
      {
        q: 'Nội dung của PDF có thay đổi không?',
        a: 'Không. Văn bản, hình ảnh, liên kết và dấu trang vẫn giữ nguyên; chỉ thứ tự sắp xếp bên trong các đối tượng thay đổi, và tệp được nén gọn lại mà không mất chất lượng.',
      },
      {
        q: 'Việc này có giống với nén không?',
        a: 'Không. Nén làm giảm mạnh dung lượng bằng cách tính toán lại hình ảnh; tối ưu hóa cho web không đụng đến bất kỳ hình ảnh nào và nhắm đến tốc độ hiển thị. Hai việc này có thể kết hợp: nén trước, rồi tối ưu hóa sau.',
      },
    ],
  },
  'pdf-vers-powerpoint': {
    fr: [
      {
        q: 'Le texte des diapositives est-il modifiable ?',
        a: 'Non : chaque diapositive est une image fidèle de la page, ce qui garantit que polices, graphiques et mise en page sortent à l’identique, sans serveur. Le texte de la page est copié dans les notes du présentateur, où il reste lisible et cherchable. Pour retravailler le texte, « PDF vers Word » est l’outil adapté.',
      },
      {
        q: 'Quel format prennent les diapositives ?',
        a: 'Celui de la première page choisie : une présentation A4 paysage donne des diapositives A4 paysage. Une page d’un autre format est ajustée et centrée, sans déformation.',
      },
      {
        q: 'Mon PDF est-il envoyé quelque part ?',
        a: 'Non. Les pages sont rendues par votre navigateur et le fichier .pptx est assemblé sur votre appareil ; rien n’est téléversé.',
      },
    ],
    de: [
      {
        q: 'Ist der Text der Folien bearbeitbar?',
        a: 'Nein: Jede Folie ist ein originalgetreues Bild der Seite, damit Schriften, Grafiken und Layout ohne Server identisch bleiben. Der Seitentext wird in die Referentennotizen kopiert, wo er lesbar und durchsuchbar bleibt. Um den Text zu überarbeiten, ist «PDF in Word» das passende Werkzeug.',
      },
      {
        q: 'Welches Format haben die Folien?',
        a: 'Das der ersten gewählten Seite: Eine Präsentation im A4-Querformat ergibt Folien im A4-Querformat. Eine Seite in anderem Format wird angepasst und zentriert, ohne Verzerrung.',
      },
      {
        q: 'Wird mein PDF irgendwohin gesendet?',
        a: 'Nein. Die Seiten werden von Ihrem Browser gerendert und die .pptx-Datei wird auf Ihrem Gerät zusammengesetzt; nichts wird hochgeladen.',
      },
    ],
    it: [
      {
        q: 'Il testo delle diapositive è modificabile?',
        a: 'No: ogni diapositiva è un’immagine fedele della pagina, il che garantisce che caratteri, grafici e impaginazione escano identici, senza server. Il testo della pagina è copiato nelle note del relatore, dove resta leggibile e ricercabile. Per rielaborare il testo, lo strumento adatto è «PDF in Word».',
      },
      {
        q: 'Che formato hanno le diapositive?',
        a: 'Quello della prima pagina scelta: una presentazione A4 orizzontale dà diapositive A4 orizzontali. Una pagina di un altro formato viene adattata e centrata, senza deformazione.',
      },
      {
        q: 'Il mio PDF viene inviato da qualche parte?',
        a: 'No. Le pagine sono rese dal Suo browser e il file .pptx è assemblato sul Suo dispositivo; nulla viene caricato.',
      },
    ],
    en: [
      {
        q: 'Can I edit the text on the slides?',
        a: 'No: each slide is a faithful image of the page, which guarantees that fonts, charts and layout come out identical, without a server. The page text is copied into the speaker notes, where it stays readable and searchable. To rework the text, “PDF to Word” is the right tool.',
      },
      {
        q: 'What format are the slides?',
        a: 'That of the first chosen page: an A4 landscape presentation gives A4 landscape slides. A page in another format is fitted and centred, without distortion.',
      },
      {
        q: 'Is my PDF sent anywhere?',
        a: 'No. The pages are rendered by your browser and the .pptx file is assembled on your device; nothing is uploaded.',
      },
    ],
    es: [
      {
        q: '¿Se puede editar el texto de las diapositivas?',
        a: 'No: cada diapositiva es una imagen fiel de la página, lo que garantiza que fuentes, gráficos y maquetación salgan idénticos, sin servidor. El texto de la página se copia en las notas del orador, donde sigue siendo legible y buscable. Para retocar el texto, la herramienta adecuada es «PDF a Word».',
      },
      {
        q: '¿Qué formato tienen las diapositivas?',
        a: 'El de la primera página elegida: una presentación A4 horizontal da diapositivas A4 horizontales. Una página de otro formato se ajusta y se centra, sin deformación.',
      },
      {
        q: '¿Se envía mi PDF a algún sitio?',
        a: 'No. Las páginas las renderiza su navegador y el archivo .pptx se ensambla en su dispositivo; no se sube nada.',
      },
    ],
    pt: [
      {
        q: 'O texto dos slides é editável?',
        a: 'Não: cada slide é uma imagem fiel da página, o que garante que fontes, gráficos e diagramação saiam idênticos, sem servidor. O texto da página é copiado nas anotações do apresentador, onde continua legível e pesquisável. Para retrabalhar o texto, a ferramenta adequada é «PDF para Word».',
      },
      {
        q: 'Que formato têm os slides?',
        a: 'O da primeira página escolhida: uma apresentação A4 em paisagem dá slides A4 em paisagem. Uma página de outro formato é ajustada e centralizada, sem deformação.',
      },
      {
        q: 'O meu PDF é enviado para algum lugar?',
        a: 'Não. As páginas são renderizadas pelo seu navegador e o arquivo .pptx é montado no seu dispositivo; nada é enviado.',
      },
    ],
    hi: [
      {
        q: 'क्या स्लाइडों का टेक्स्ट संपादित किया जा सकता है?',
        a: 'नहीं: हर स्लाइड पृष्ठ की हू-ब-हू इमेज है, जो यह पक्का करती है कि फ़ॉन्ट, चार्ट और लेआउट बिना सर्वर के एक जैसे निकलें। पृष्ठ का टेक्स्ट प्रस्तुतकर्ता के नोट्स में कॉपी किया जाता है, जहाँ वह पढ़ने और खोजने योग्य रहता है। टेक्स्ट पर दोबारा काम करने के लिए “PDF से Word” उपयुक्त टूल है।',
      },
      {
        q: 'स्लाइडें किस आकार की बनती हैं?',
        a: 'चुने गए पहले पृष्ठ के आकार की: A4 लैंडस्केप प्रेज़ेंटेशन से A4 लैंडस्केप स्लाइडें बनती हैं। किसी और आकार का पृष्ठ बिना बिगाड़े बैठाया और बीच में रखा जाता है।',
      },
      {
        q: 'क्या मेरी PDF कहीं भेजी जाती है?',
        a: 'नहीं। पृष्ठ आपके ब्राउज़र में बनते हैं और .pptx फ़ाइल आपके डिवाइस पर जोड़ी जाती है; कुछ भी अपलोड नहीं होता।',
      },
    ],
    ar: [
      {
        q: 'هل نص الشرائح قابل للتعديل؟',
        a: 'لا: فكل شريحة صورة أمينة للصفحة، وهذا يضمن خروج الخطوط والرسوم والتنسيق متطابقة، دون خادم. ويُنسخ نص الصفحة إلى ملاحظات المقدِّم، حيث يبقى مقروءًا وقابلًا للبحث. ولإعادة العمل على النص، فإن «PDF إلى Word» هي الأداة المناسبة.',
      },
      {
        q: 'بأي مقاس تأتي الشرائح؟',
        a: 'بمقاس أول صفحة مختارة: فعرض تقديمي A4 أفقي يعطي شرائح A4 أفقية. أما الصفحة بمقاس آخر فتُضبط وتُوسَّط، دون تشويه.',
      },
      {
        q: 'هل يُرسل ملف PDF الخاص بي إلى مكان ما؟',
        a: 'لا. تُعرض الصفحات بواسطة متصفحك ويُجمَّع ملف .pptx على جهازك؛ ولا يُرفع شيء.',
      },
    ],
    th: [
      {
        q: 'ข้อความของสไลด์แก้ไขได้หรือไม่',
        a: 'ไม่ แต่ละสไลด์เป็นภาพที่ตรงกับหน้า ซึ่งรับประกันว่าแบบอักษร กราฟ และเลย์เอาต์ออกมาเหมือนเดิม โดยไม่ต้องใช้เซิร์ฟเวอร์ ข้อความของหน้าถูกคัดลอกไปไว้ในบันทึกย่อของผู้นำเสนอ ซึ่งยังอ่านและค้นหาได้ หากต้องการแก้ไขข้อความ “PDF เป็น Word” คือเครื่องมือที่เหมาะ',
      },
      {
        q: 'สไลด์มีขนาดเท่าใด',
        a: 'ตามหน้าแรกที่เลือก งานนำเสนอ A4 แนวนอนให้สไลด์ A4 แนวนอน หน้าที่มีขนาดอื่นจะถูกปรับและวางกึ่งกลางโดยไม่บิดเบี้ยว',
      },
      {
        q: 'PDF ของฉันถูกส่งไปที่ไหนหรือไม่',
        a: 'ไม่ เบราว์เซอร์ของคุณเรนเดอร์หน้า และไฟล์ .pptx ถูกประกอบบนอุปกรณ์ของคุณ ไม่มีสิ่งใดถูกอัปโหลด',
      },
    ],
    ja: [
      {
        q: 'スライドのテキストは、編集できますか？',
        a: 'いいえ。各スライドは、ページの忠実な画像で、フォント、グラフ、レイアウトが、サーバーなしで、そのまま同じになることを保証します。ページのテキストは、発表者ノートにコピーされ、そこでは、読めて、検索できるままです。テキストを直したいなら、適したツールは「PDFをWordに変換」です。',
      },
      {
        q: 'スライドは、どんな形式になりますか？',
        a: '選んだ最初のページの形式です。A4横のプレゼンテーションなら、A4横のスライドになります。別の形式のページは、変形されずに、収められて中央に配置されます。',
      },
      {
        q: 'PDFは、どこかに送られますか？',
        a: 'いいえ。ページは、お使いのブラウザーで描画され、.pptxファイルは、お使いのデバイス上で組み立てられます。何も送信されません。',
      },
    ],
    uk: [
      {
        q: 'Чи текст слайдів можна змінювати?',
        a: 'Ні: кожен слайд — це вірне зображення сторінки, що гарантує, що шрифти, графіки та верстка виходять ідентично, без сервера. Текст сторінки копіюється в нотатки доповідача, де залишається читабельним і придатним для пошуку. Щоб доопрацювати текст, відповідний інструмент — «PDF у Word».',
      },
      {
        q: 'Який формат мають слайди?',
        a: 'Формат першої обраної сторінки: презентація A4 альбомна дає слайди A4 альбомні. Сторінка іншого формату підганяється й центрується, без деформації.',
      },
      {
        q: 'Чи мій PDF кудись надсилається?',
        a: 'Ні. Сторінки відтворює Ваш браузер, а файл .pptx збирається на Вашому пристрої; нічого не завантажується.',
      },
    ],
    ko: [
      {
        q: '슬라이드의 텍스트를 편집할 수 있나요?',
        a: '아니요. 각 슬라이드는 페이지를 충실하게 담은 이미지이며, 이 덕분에 서버 없이도 글꼴, 그래프, 레이아웃이 똑같이 나옵니다. 페이지의 텍스트는 발표자 노트에 복사되어 읽고 검색할 수 있는 상태로 남습니다. 텍스트를 다시 손보려면 「PDF를 Word로」가 알맞은 도구입니다.',
      },
      {
        q: '슬라이드의 크기는 어떻게 되나요?',
        a: '선택한 첫 페이지의 크기입니다. 가로 A4 프레젠테이션은 가로 A4 슬라이드가 됩니다. 다른 크기의 페이지는 변형 없이 맞춰지고 가운데에 놓입니다.',
      },
      {
        q: 'PDF가 어딘가로 전송되나요?',
        a: '아니요. 페이지는 브라우저가 렌더링하고 .pptx 파일은 사용자의 기기에서 만들어지며, 아무것도 전송되지 않습니다.',
      },
    ],
    ru: [
      {
        q: 'Можно ли изменять текст на слайдах?',
        a: 'Нет: каждый слайд — это точное изображение страницы, что гарантирует идентичный вид шрифтов, диаграмм и вёрстки без сервера. Текст страницы копируется в заметки докладчика, где он остаётся читаемым и доступным для поиска. Чтобы дорабатывать текст, подходящий инструмент — «PDF в Word».',
      },
      {
        q: 'Какой формат получают слайды?',
        a: 'Формат первой выбранной страницы: презентация A4 альбомная даёт слайды A4 альбомные. Страница другого формата подгоняется и центрируется без искажений.',
      },
      {
        q: 'Отправляется ли мой PDF куда-либо?',
        a: 'Нет. Страницы отрисовываются вашим браузером, а файл .pptx собирается на вашем устройстве; ничего не загружается.',
      },
    ],
    zh: [
      {
        q: '幻灯片中的文字可以修改吗？',
        a: '不可以：每张幻灯片都是页面的忠实图像，这样就能保证字体、图表和版式原样输出，而且无需服务器。页面的文字会被复制到演讲者备注中，仍然可以阅读，也可以搜索。如果要重新编辑文字，“PDF 转 Word”才是合适的工具。',
      },
      {
        q: '幻灯片采用什么尺寸？',
        a: '采用所选的第一页的尺寸：A4 横向的演示文稿，得到的是 A4 横向的幻灯片。其他尺寸的页面，会被调整并居中，不会变形。',
      },
      {
        q: '我的 PDF 会被发送到什么地方吗？',
        a: '不会。页面由您的浏览器渲染，.pptx 文件在您的设备上组装；不会上传任何内容。',
      },
    ],
    pl: [
      {
        q: 'Czy tekst slajdów jest edytowalny?',
        a: 'Nie: każdy slajd to wierny obraz strony, co gwarantuje, że czcionki, wykresy i układ wychodzą identyczne, bez serwera. Tekst strony jest kopiowany do notatek prelegenta, gdzie pozostaje czytelny i przeszukiwalny. Aby przerobić tekst, właściwym narzędziem jest „PDF na Word”.',
      },
      {
        q: 'Jaki format mają slajdy?',
        a: 'Taki jak pierwsza wybrana strona: prezentacja A4 pozioma daje slajdy A4 poziome. Strona innego formatu jest dopasowywana i wyśrodkowywana, bez deformacji.',
      },
      {
        q: 'Czy mój plik PDF jest gdzieś wysyłany?',
        a: 'Nie. Strony są renderowane przez Twoją przeglądarkę, a plik .pptx jest składany na Twoim urządzeniu; nic nie jest wysyłane.',
      },
    ],
    tr: [
      {
        q: 'Slaytların metni düzenlenebilir mi?',
        a: 'Hayır: her slayt sayfanın sadık bir görüntüsüdür, bu da yazı tiplerinin, grafiklerin ve sayfa düzeninin bir sunucu olmadan birebir aynı çıkmasını garanti eder. Sayfa metni, okunabilir ve aranabilir kaldığı sunucu notlarına kopyalanır. Metni yeniden düzenlemek için doğru araç «PDF’ten Word’e»dir.',
      },
      {
        q: 'Slaytlar hangi biçimi alır?',
        a: 'Seçilen ilk sayfanınkini: yatay bir A4 sunum, yatay A4 slaytlar verir. Başka bir biçimdeki bir sayfa, bozulmadan sığdırılır ve ortalanır.',
      },
      {
        q: 'PDF’im bir yere mi gönderiliyor?',
        a: 'Hayır. Sayfalar tarayıcınız tarafından oluşturulur ve .pptx dosyası cihazınızda birleştirilir; hiçbir şey yüklenmez.',
      },
    ],
    id: [
      {
        q: 'Apakah teks pada slide dapat diedit?',
        a: 'Tidak: setiap slide adalah gambar setia dari halaman, yang menjamin font, grafik, dan tata letak keluar identik, tanpa server. Teks halaman disalin ke catatan presenter, tempatnya tetap dapat dibaca dan dicari. Untuk mengerjakan ulang teksnya, «PDF ke Word» adalah alat yang sesuai.',
      },
      {
        q: 'Format apa yang digunakan slide?',
        a: 'Format halaman pertama yang dipilih: presentasi A4 lanskap menghasilkan slide A4 lanskap. Halaman dengan format lain disesuaikan dan ditengahkan, tanpa distorsi.',
      },
      {
        q: 'Apakah PDF saya dikirim ke suatu tempat?',
        a: 'Tidak. Halaman dirender oleh peramban Anda dan berkas .pptx dirangkai di perangkat Anda; tidak ada yang diunggah.',
      },
    ],
    nl: [
      {
        q: 'Is de tekst van de slides bewerkbaar?',
        a: 'Nee: elke slide is een getrouwe afbeelding van de pagina, wat garandeert dat lettertypen, grafieken en opmaak identiek worden overgenomen, zonder server. De tekst van de pagina wordt gekopieerd naar de presentatornotities, waar hij leesbaar en doorzoekbaar blijft. Om de tekst te bewerken, is de tool “PDF naar Word” geschikt.',
      },
      {
        q: 'Welk formaat krijgen de slides?',
        a: 'Dat van de eerste gekozen pagina: een liggende A4-presentatie levert liggende A4-slides op. Een pagina met een ander formaat wordt aangepast en gecentreerd, zonder vervorming.',
      },
      {
        q: 'Wordt mijn PDF ergens naartoe verstuurd?',
        a: 'Nee. De pagina’s worden door uw browser gerenderd en het .pptx-bestand wordt op uw apparaat samengesteld; er wordt niets verzonden.',
      },
    ],
    vi: [
      {
        q: 'Văn bản trên các trang chiếu có chỉnh sửa được không?',
        a: 'Không: mỗi trang chiếu là một hình ảnh trung thực của trang gốc, điều này đảm bảo phông chữ, biểu đồ và bố cục ra giống hệt bản gốc, mà không cần máy chủ nào cả. Văn bản của trang được sao chép vào phần ghi chú của người thuyết trình, nơi nó vẫn đọc được và tìm kiếm được. Để chỉnh sửa văn bản, «PDF sang Word» mới là công cụ phù hợp.',
      },
      {
        q: 'Các trang chiếu có khổ gì?',
        a: 'Khổ của trang đầu tiên được chọn: một bản trình bày A4 nằm ngang sẽ cho ra các trang chiếu A4 nằm ngang. Một trang có khổ khác sẽ được canh chỉnh và căn giữa, không bị biến dạng.',
      },
      {
        q: 'Tệp PDF của tôi có bị gửi đi đâu không?',
        a: 'Không. Các trang được dựng hình ngay trong trình duyệt của bạn và tệp .pptx được lắp ráp trên thiết bị của bạn; không có gì được gửi đi cả.',
      },
    ],
  },
  'qr-facture': {
    fr: [
      {
        q: 'La QR-facture produite est-elle acceptée par les banques ?',
        a: 'Le code QR et la section paiement suivent les Swiss Payment Standards, version 2.3 en vigueur depuis le 21 novembre 2025 : adresses structurées, IBAN contrôlé, références avec chiffre de contrôle. Avant un premier envoi en nombre, scannez un justificatif avec l’application de votre banque : c’est le contrôle qui fait foi.',
      },
      {
        q: 'QR-IBAN ou IBAN : lequel utiliser ?',
        a: 'Le QR-IBAN (identifiant de banque entre 30000 et 31999) impose une référence QR de 27 chiffres, qui permet le rapprochement automatique des paiements. Avec votre IBAN ordinaire, la référence « RF… » est facultative. VellumPDF reconnaît le type de compte et vous dit laquelle est requise.',
      },
      {
        q: 'Mes coordonnées bancaires sont-elles envoyées quelque part ?',
        a: 'Non. Le justificatif est calculé dans votre navigateur. Si vous cochez « Mémoriser mes coordonnées sur cet appareil », elles sont gardées dans ce navigateur seulement, et décocher la case les efface.',
      },
      {
        q: 'Peut-on ajouter la section paiement à une facture déjà faite ?',
        a: 'Oui : choisissez « L’ajouter à ma facture PDF » et déposez votre facture. Le justificatif s’ajoute sur une nouvelle page, ou en bas de la dernière page si ses 105 mm du bas sont libres.',
      },
      {
        q: 'Peut-on créer un bulletin de versement vierge, sans montant ni payeur ?',
        a: 'Oui. Laissez le montant vide, et le payeur aussi : le justificatif imprime à leur place des cadres d’angle, où le payeur inscrit lui-même le montant et son adresse. Le code QR reste valable ; le montant se saisit alors dans l’application de la banque.',
      },
      {
        q: 'Faut-il un papier spécial pour imprimer une QR-facture ?',
        a: 'Non. Sur du papier blanc ordinaire, gardez « Lignes de découpe » coché : des filets et des ciseaux marquent où détacher la section paiement. Sur du papier perforé, ou pour un envoi en PDF, décochez la case.',
      },
    ],
    de: [
      {
        q: 'Wird die erstellte QR-Rechnung von den Banken akzeptiert?',
        a: 'QR-Code und Zahlteil folgen den Swiss Payment Standards, Version 2.3, gültig seit dem 21. November 2025: strukturierte Adressen, geprüfte IBAN, Referenzen mit Prüfziffer. Scannen Sie vor einem ersten Massenversand einen Beleg mit der App Ihrer Bank: Diese Prüfung ist massgebend.',
      },
      {
        q: 'QR-IBAN oder IBAN: welche verwenden?',
        a: 'Die QR-IBAN (Bankkennung zwischen 30000 und 31999) verlangt eine QR-Referenz mit 27 Ziffern, die den automatischen Abgleich der Zahlungen erlaubt. Mit Ihrer gewöhnlichen IBAN ist die Referenz «RF…» optional. VellumPDF erkennt die Kontoart und zeigt Ihnen, welche nötig ist.',
      },
      {
        q: 'Werden meine Bankangaben irgendwohin gesendet?',
        a: 'Nein. Der Beleg wird in Ihrem Browser berechnet. Wenn Sie «Meine Angaben auf diesem Gerät speichern» wählen, bleiben sie nur in diesem Browser, und das Abwählen löscht sie.',
      },
      {
        q: 'Kann man den Zahlteil einer bestehenden Rechnung hinzufügen?',
        a: 'Ja: Wählen Sie «Zu meiner PDF-Rechnung hinzufügen» und legen Sie Ihre Rechnung ab. Der Beleg kommt auf eine neue Seite oder unten auf die letzte Seite, wenn deren untere 105 mm frei sind.',
      },
      {
        q: 'Kann ich einen leeren Einzahlungsschein ohne Betrag und Zahlungspflichtigen erstellen?',
        a: 'Ja. Lassen Sie den Betrag leer, ebenso den Zahlungspflichtigen: Der Beleg druckt an ihrer Stelle Eckrahmen, in die der Zahlungspflichtige Betrag und Adresse selbst einträgt. Der QR-Code bleibt gültig; der Betrag wird dann in der App der Bank erfasst.',
      },
      {
        q: 'Braucht es spezielles Papier für eine QR-Rechnung?',
        a: 'Nein. Auf gewöhnlichem weissem Papier lassen Sie «Trennlinien» angekreuzt: Linien und Scheren zeigen, wo der Zahlteil abgetrennt wird. Auf perforiertem Papier oder für den Versand als PDF entfernen Sie das Häkchen.',
      },
    ],
    it: [
      {
        q: 'La QR-fattura prodotta è accettata dalle banche?',
        a: 'Il codice QR e la sezione pagamento seguono gli Swiss Payment Standards, versione 2.3 in vigore dal 21 novembre 2025: indirizzi strutturati, IBAN controllato, riferimenti con cifra di controllo. Prima di un primo invio in serie, scansioni una ricevuta con l’app della Sua banca: è il controllo che fa fede.',
      },
      {
        q: 'QR-IBAN o IBAN: quale usare?',
        a: 'Il QR-IBAN (identificativo della banca tra 30000 e 31999) impone un riferimento QR di 27 cifre, che permette l’abbinamento automatico dei pagamenti. Con il Suo IBAN ordinario il riferimento «RF…» è facoltativo. VellumPDF riconosce il tipo di conto e Le indica quale serve.',
      },
      {
        q: 'I miei dati bancari vengono inviati da qualche parte?',
        a: 'No. La ricevuta è calcolata nel Suo browser. Se seleziona «Memorizzare i miei dati su questo dispositivo», restano solo in questo browser, e deselezionare la casella li cancella.',
      },
      {
        q: 'Si può aggiungere la sezione pagamento a una fattura già fatta?',
        a: 'Sì: scelga «Aggiungerla alla mia fattura PDF» e depositi la fattura. La ricevuta si aggiunge su una nuova pagina, o in fondo all’ultima se i suoi 105 mm inferiori sono liberi.',
      },
      {
        q: 'Si può creare una polizza di versamento vuota, senza importo né pagatore?',
        a: 'Sì. Lasci vuoto l’importo, e anche il pagatore: la ricevuta stampa al loro posto dei riquadri ad angolo, dove il pagatore scrive di suo pugno importo e indirizzo. Il codice QR resta valido; l’importo si inserisce allora nell’app della banca.',
      },
      {
        q: 'Serve una carta speciale per stampare una QR-fattura?',
        a: 'No. Su carta bianca normale lasci spuntato «Linee di taglio»: filetti e forbici indicano dove staccare la sezione pagamento. Su carta perforata, o per un invio in PDF, tolga la spunta.',
      },
    ],
    en: [
      {
        q: 'Will banks accept the QR-bill produced?',
        a: 'The QR code and payment part follow the Swiss Payment Standards, version 2.3, in force since 21 November 2025: structured addresses, a checked IBAN, references with check digits. Before a first bulk mailing, scan a slip with your bank’s app: that is the check that counts.',
      },
      {
        q: 'QR-IBAN or IBAN: which should I use?',
        a: 'A QR-IBAN (bank identifier between 30000 and 31999) requires a 27-digit QR reference, which allows payments to be matched automatically. With your ordinary IBAN, the “RF…” reference is optional. VellumPDF recognises the account type and tells you which one is needed.',
      },
      {
        q: 'Are my bank details sent anywhere?',
        a: 'No. The slip is computed in your browser. If you tick “Remember my details on this device”, they are kept in this browser only, and unticking the box erases them.',
      },
      {
        q: 'Can I add the payment part to an invoice I already have?',
        a: 'Yes: choose “Add it to my PDF invoice” and drop your invoice. The slip is added on a new page, or at the bottom of the last page if its bottom 105 mm are free.',
      },
      {
        q: 'Can I create a blank payment slip, with no amount and no payer?',
        a: 'Yes. Leave the amount empty, and the payer too: the slip prints corner frames in their place, where the payer writes the amount and their address by hand. The QR code stays valid; the amount is then entered in the bank’s app.',
      },
      {
        q: 'Do I need special paper to print a QR-bill?',
        a: 'No. On ordinary white paper, keep “Cutting lines” ticked: lines and scissors show where to detach the payment part. On perforated paper, or when sending a PDF, untick the box.',
      },
    ],
    es: [
      {
        q: '¿Aceptan los bancos la factura QR producida?',
        a: 'El código QR y la sección de pago siguen los Swiss Payment Standards, versión 2.3 vigente desde el 21 de noviembre de 2025: direcciones estructuradas, IBAN comprobado, referencias con dígito de control. Antes de un primer envío masivo, escanee un justificante con la aplicación de su banco: es el control que cuenta.',
      },
      {
        q: 'QR-IBAN o IBAN: ¿cuál usar?',
        a: 'El QR-IBAN (identificador de banco entre 30000 y 31999) exige una referencia QR de 27 cifras, que permite conciliar los pagos automáticamente. Con su IBAN ordinario, la referencia «RF…» es opcional. VellumPDF reconoce el tipo de cuenta y le indica cuál se requiere.',
      },
      {
        q: '¿Se envían mis datos bancarios a algún sitio?',
        a: 'No. El justificante se calcula en su navegador. Si marca «Recordar mis datos en este dispositivo», se guardan solo en este navegador, y desmarcar la casilla los borra.',
      },
      {
        q: '¿Se puede añadir la sección de pago a una factura ya hecha?',
        a: 'Sí: elija «Añadirla a mi factura PDF» y suelte su factura. El justificante se añade en una página nueva, o al pie de la última página si sus 105 mm inferiores están libres.',
      },
    ],
    pt: [
      {
        q: 'A fatura QR produzida é aceite pelos bancos?',
        a: 'O código QR e a secção de pagamento seguem os Swiss Payment Standards, versão 2.3 em vigor desde 21 de novembro de 2025: endereços estruturados, IBAN verificado, referências com dígito de controlo. Antes de um primeiro envio em massa, digitalize um comprovativo com a aplicação do seu banco: é o controlo que conta.',
      },
      {
        q: 'QR-IBAN ou IBAN: qual usar?',
        a: 'O QR-IBAN (identificador de banco entre 30000 e 31999) exige uma referência QR de 27 dígitos, que permite reconciliar os pagamentos automaticamente. Com o seu IBAN comum, a referência «RF…» é opcional. O VellumPDF reconhece o tipo de conta e indica qual é necessária.',
      },
      {
        q: 'Os meus dados bancários são enviados para algum lugar?',
        a: 'Não. O comprovativo é calculado no seu navegador. Se marcar «Guardar os meus dados neste dispositivo», ficam só neste navegador, e desmarcar a caixa apaga-os.',
      },
      {
        q: 'É possível acrescentar a secção de pagamento a uma fatura já feita?',
        a: 'Sim: escolha «Acrescentá-la à minha fatura PDF» e solte a fatura. O comprovativo é acrescentado numa página nova, ou no rodapé da última página se os seus 105 mm inferiores estiverem livres.',
      },
    ],
    hi: [
      {
        q: 'क्या बैंक बनाए गए QR-बिल को स्वीकार करते हैं?',
        a: 'QR कोड और भुगतान भाग Swiss Payment Standards का पालन करते हैं, संस्करण 2.3, जो 21 नवंबर 2025 से लागू है: संरचित पते, जाँचा हुआ IBAN, जाँच-अंक वाले संदर्भ। थोक में पहली बार भेजने से पहले, किसी रसीद को अपने बैंक के ऐप से स्कैन करें: वही जाँच मान्य है।',
      },
      {
        q: 'QR-IBAN या IBAN: कौन-सा इस्तेमाल करें?',
        a: 'QR-IBAN (30000 और 31999 के बीच बैंक पहचानकर्ता) के साथ 27 अंकों का QR संदर्भ ज़रूरी है, जो भुगतानों का स्वचालित मिलान संभव करता है। आपके सामान्य IBAN के साथ “RF…” संदर्भ वैकल्पिक है। VellumPDF खाते का प्रकार पहचानता है और बताता है कि कौन-सा चाहिए।',
      },
      {
        q: 'क्या मेरा बैंक विवरण कहीं भेजा जाता है?',
        a: 'नहीं। रसीद आपके ब्राउज़र में बनती है। अगर आप “मेरा विवरण इस डिवाइस पर याद रखें” चुनते हैं, तो वह सिर्फ़ इसी ब्राउज़र में रखा जाता है, और विकल्प हटाने से वह मिट जाता है।',
      },
      {
        q: 'क्या बन चुके बिल में भुगतान भाग जोड़ा जा सकता है?',
        a: 'हाँ: “इसे मेरे PDF बिल में जोड़ें” चुनें और अपना बिल छोड़ें। रसीद एक नए पृष्ठ पर जुड़ती है, या आख़िरी पृष्ठ के नीचे, अगर उसके नीचे के 105 मिमी खाली हों।',
      },
    ],
    ar: [
      {
        q: 'هل تقبل المصارف فاتورة QR المنتَجة؟',
        a: 'يتبع رمز QR وقسم الدفع المعايير السويسرية للمدفوعات (Swiss Payment Standards)، الإصدار 2.3 الساري منذ 21 نوفمبر 2025: عناوين منظَّمة، وIBAN متحقَّق منه، ومراجع برقم تحقق. وقبل أول إرسال بكميات، امسح إيصالًا بتطبيق مصرفك: فهذا هو الفحص الذي يُعتدّ به.',
      },
      {
        q: 'QR-IBAN أم IBAN: أيهما أستخدم؟',
        a: 'يفرض QR-IBAN (معرّف المصرف بين 30000 و31999) مرجع QR من 27 رقمًا، يتيح المطابقة التلقائية للمدفوعات. ومع IBAN العادي، يكون المرجع «RF…» اختياريًا. ويتعرّف VellumPDF على نوع الحساب ويبيّن لك أيهما مطلوب.',
      },
      {
        q: 'هل تُرسل بياناتي المصرفية إلى مكان ما؟',
        a: 'لا. يُحسب الإيصال داخل متصفحك. وإذا حدّدت «حفظ بياناتي على هذا الجهاز»، فإنها تُحفظ في هذا المتصفح فقط، ويمحوها إلغاء تحديد الخانة.',
      },
      {
        q: 'هل يمكن إضافة قسم الدفع إلى فاتورة جاهزة؟',
        a: 'نعم: اختر «إضافتها إلى فاتورتي بصيغة PDF» وأفلت فاتورتك. يُضاف الإيصال على صفحة جديدة، أو في أسفل الصفحة الأخيرة إذا كانت الـ 105 مم السفلية منها فارغة.',
      },
    ],
    th: [
      {
        q: 'ธนาคารรับ QR-bill ที่สร้างหรือไม่',
        a: 'คิวอาร์โค้ดและส่วนการชำระเงินเป็นไปตาม Swiss Payment Standards เวอร์ชัน 2.3 ซึ่งมีผลตั้งแต่ 21 พฤศจิกายน 2025 ได้แก่ ที่อยู่แบบมีโครงสร้าง IBAN ที่ผ่านการตรวจสอบ เลขอ้างอิงพร้อมหลักตรวจสอบ ก่อนส่งจำนวนมากครั้งแรก ให้สแกนใบสำคัญด้วยแอปของธนาคารคุณ นี่คือการตรวจสอบที่เป็นที่ยอมรับ',
      },
      {
        q: 'ควรใช้ QR-IBAN หรือ IBAN',
        a: 'QR-IBAN (รหัสธนาคารระหว่าง 30000 ถึง 31999) ต้องใช้เลขอ้างอิง QR 27 หลัก ซึ่งช่วยให้จับคู่การชำระเงินอัตโนมัติได้ กับ IBAN ธรรมดา เลขอ้างอิง “RF…” ไม่บังคับ VellumPDF รู้จำประเภทบัญชีและบอกว่าต้องใช้แบบใด',
      },
      {
        q: 'ข้อมูลบัญชีธนาคารของฉันถูกส่งไปที่ไหนหรือไม่',
        a: 'ไม่ ใบสำคัญคำนวณในเบราว์เซอร์ของคุณ หากคุณเลือก “จดจำข้อมูลติดต่อของฉันไว้บนอุปกรณ์นี้” ข้อมูลจะถูกเก็บในเบราว์เซอร์นี้เท่านั้น และการยกเลิกการเลือกจะลบข้อมูลนั้น',
      },
      {
        q: 'เพิ่มส่วนการชำระเงินลงในใบแจ้งหนี้ที่ทำไว้แล้วได้หรือไม่',
        a: 'ได้ เลือก “เพิ่มลงในใบแจ้งหนี้ PDF ของฉัน” แล้ววางใบแจ้งหนี้ของคุณ ใบสำคัญจะถูกเพิ่มในหน้าใหม่ หรือที่ด้านล่างของหน้าสุดท้ายหาก 105 มม. ด้านล่างว่าง',
      },
    ],
    ja: [
      {
        q: '作成されたQR請求書は、銀行で受け付けられますか？',
        a: 'QRコードと支払部は、Swiss Payment Standards、2025年11月21日から有効なバージョン2.3に従います。構造化された住所、検証済みのIBAN、チェックディジット付きの参照番号です。最初の大量送付の前に、銀行のアプリで、受領証を1枚スキャンしてみてください。それが、いちばん確かな確認です。',
      },
      {
        q: 'QR-IBANとIBAN、どちらを使えばよいですか？',
        a: 'QR-IBAN（銀行識別子が30000〜31999）には、27桁のQR参照番号が必要で、入金の照合を自動で行えます。通常のIBANでは、「RF…」の参照番号は任意です。VellumPDFは、口座の種類を認識し、どちらが必要かを示します。',
      },
      {
        q: '銀行の情報は、どこかに送られますか？',
        a: 'いいえ。受領証は、お使いのブラウザー内で計算されます。「このデバイスに、入力内容を保存する」にチェックを入れると、このブラウザーの中にだけ保存され、チェックを外すと、消去されます。',
      },
      {
        q: 'すでに作成した請求書に、支払部を追加できますか？',
        a: 'はい。「お手持ちのPDF請求書に追加」を選び、請求書をドロップします。受領証は、新しいページに追加されるか、最後のページの下の105 mmが空いていれば、その下部に追加されます。',
      },
    ],
    uk: [
      {
        q: 'Чи банки приймають створений QR-рахунок?',
        a: 'QR-код і платіжна частина відповідають Swiss Payment Standards, версія 2.3, чинна з 21 листопада 2025 року: структуровані адреси, перевірений IBAN, референси з контрольною цифрою. Перш ніж надсилати вперше у великій кількості, відскануйте квитанцію застосунком Вашого банку: саме ця перевірка має силу.',
      },
      {
        q: 'QR-IBAN чи IBAN: який використовувати?',
        a: 'QR-IBAN (ідентифікатор банку від 30000 до 31999) вимагає 27-значного QR-референсу, що дає змогу автоматично зіставляти платежі. Зі звичайним IBAN референс «RF…» необовʼязковий. VellumPDF розпізнає тип рахунку й повідомляє, який потрібен.',
      },
      {
        q: 'Чи мої банківські дані кудись надсилаються?',
        a: 'Ні. Квитанцію обчислює Ваш браузер. Якщо Ви позначите «Зберегти мої дані на цьому пристрої», вони зберігаються лише в цьому браузері, а зняття позначки їх стирає.',
      },
      {
        q: 'Чи можна додати платіжну частину до вже готового рахунку?',
        a: 'Так: оберіть «Додати його до мого PDF-рахунку» й перетягніть Ваш рахунок. Квитанція додається на новій сторінці або внизу останньої сторінки, якщо її нижні 105 мм вільні.',
      },
    ],
    ko: [
      {
        q: '만든 QR 청구서를 은행에서 받아 주나요?',
        a: 'QR 코드와 결제 부분은 2025년 11월 21일부터 시행 중인 Swiss Payment Standards 2.3 버전을 따릅니다: 구조화된 주소, 검증된 IBAN, 검증 숫자가 있는 참조번호입니다. 처음 대량으로 보내기 전에 은행 앱으로 영수증을 스캔해 보세요. 그것이 중요한 확인입니다.',
      },
      {
        q: 'QR-IBAN과 IBAN 중 무엇을 써야 하나요?',
        a: 'QR-IBAN(은행 식별자가 30000에서 31999 사이)은 결제를 자동으로 대사할 수 있게 해 주는 27자리 QR 참조번호를 요구합니다. 일반 IBAN에서는 「RF…」 참조번호가 선택 사항입니다. VellumPDF는 계좌 유형을 인식하여 어느 것이 필요한지 알려 줍니다.',
      },
      {
        q: '은행 정보가 어딘가로 전송되나요?',
        a: '아니요. 영수증은 브라우저에서 계산됩니다. 「내 정보를 이 기기에 저장」을 선택하면 이 브라우저에만 보관되며, 선택을 해제하면 삭제됩니다.',
      },
      {
        q: '이미 만든 청구서에 결제 부분을 추가할 수 있나요?',
        a: '네. 「내 PDF 청구서에 추가하기」를 선택하고 청구서를 놓으세요. 영수증은 새 페이지에 추가되며, 마지막 페이지의 아래쪽 105 mm가 비어 있으면 그 하단에 들어갑니다.',
      },
    ],
    ru: [
      {
        q: 'Принимают ли банки созданный QR-счёт?',
        a: 'QR-код и платёжная часть следуют Swiss Payment Standards, версия 2.3, действующая с 21 ноября 2025 года: структурированные адреса, проверенный IBAN, референсы с контрольной цифрой. Перед первой массовой рассылкой отсканируйте квитанцию приложением вашего банка: именно эта проверка имеет значение.',
      },
      {
        q: 'QR-IBAN или IBAN: что использовать?',
        a: 'QR-IBAN (идентификатор банка от 30000 до 31999) требует QR-референс из 27 цифр, который позволяет автоматически сопоставлять платежи. С обычным IBAN референс «RF…» необязателен. VellumPDF распознаёт тип счёта и сообщает, какой из них требуется.',
      },
      {
        q: 'Отправляются ли мои банковские реквизиты куда-либо?',
        a: 'Нет. Квитанция вычисляется в вашем браузере. Если вы отметите «Запомнить мои данные на этом устройстве», они сохраняются только в этом браузере, а снятие отметки их стирает.',
      },
      {
        q: 'Можно ли добавить платёжную часть к уже готовому счёту?',
        a: 'Да: выберите «Добавить его к моему PDF-счёту» и загрузите ваш счёт. Квитанция добавляется на новую страницу или внизу последней, если её нижние 105 мм свободны.',
      },
    ],
    zh: [
      {
        q: '生成的 QR 账单会被银行接受吗？',
        a: '二维码和付款部分遵循 Swiss Payment Standards，2.3 版，自 2025 年 11 月 21 日起生效：结构化的地址，经过校验的 IBAN，带校验位的参考号。在第一次批量发送之前，请用您银行的应用扫描一份收据联：这才是具有权威性的检验。',
      },
      {
        q: '该用 QR-IBAN，还是 IBAN？',
        a: 'QR-IBAN（银行标识在 30000 至 31999 之间）要求填写 27 位数字的 QR 参考号，这使得付款可以自动对账。使用您的普通 IBAN 时，“RF…”参考号是可选的。VellumPDF 会识别账户的类型，并告诉您哪一种是必需的。',
      },
      {
        q: '我的银行信息会被发送到什么地方吗？',
        a: '不会。收据联在您的浏览器中计算。如果您勾选了“在此设备上记住我的联系信息”，它们只会保存在这个浏览器中，取消勾选，就会把它们清除。',
      },
      {
        q: '可以把付款部分添加到已经做好的账单上吗？',
        a: '可以：选择“添加到我的 PDF 账单”，并放入您的账单。收据联会添加在新的一页上，或者如果最后一页底部的 105 mm 是空白的，则添加在最后一页的底部。',
      },
    ],
    pl: [
      {
        q: 'Czy utworzona faktura QR jest akceptowana przez banki?',
        a: 'Kod QR i sekcja płatności są zgodne ze Swiss Payment Standards, wersja 2.3 obowiązująca od 21 listopada 2025: adresy strukturalne, zweryfikowany IBAN, referencje z cyfrą kontrolną. Przed pierwszą masową wysyłką zeskanuj potwierdzenie aplikacją swojego banku: to ten test się liczy.',
      },
      {
        q: 'QR-IBAN czy IBAN: którego użyć?',
        a: 'QR-IBAN (identyfikator banku między 30000 a 31999) wymaga 27-cyfrowej referencji QR, która pozwala automatycznie uzgadniać płatności. Przy zwykłym IBAN referencja „RF…” jest opcjonalna. VellumPDF rozpoznaje typ konta i wskazuje, która jest wymagana.',
      },
      {
        q: 'Czy moje dane bankowe są gdzieś wysyłane?',
        a: 'Nie. Potwierdzenie jest obliczane w Twojej przeglądarce. Jeśli zaznaczysz „Zapisz moje dane na tym urządzeniu”, pozostają tylko w tej przeglądarce, a odznaczenie pola je usuwa.',
      },
      {
        q: 'Czy można dodać sekcję płatności do już gotowej faktury?',
        a: 'Tak: wybierz „Dodaj ją do mojej faktury PDF” i umieść fakturę. Potwierdzenie jest dodawane na nowej stronie, albo w stopce ostatniej strony, jeśli jej dolne 105 mm jest wolne.',
      },
    ],
    tr: [
      {
        q: 'Oluşturulan QR fatura bankalar tarafından kabul ediliyor mu?',
        a: 'QR kodu ve ödeme bölümü, 21 Kasım 2025’ten beri yürürlükte olan 2.3 sürümü İsviçre Ödeme Standartlarını izler: yapılandırılmış adresler, kontrol edilmiş IBAN, kontrol rakamlı referanslar. İlk toplu gönderimden önce, bankanızın uygulamasıyla bir makbuzu tarayın: geçerli olan kontrol budur.',
      },
      {
        q: 'QR-IBAN mı yoksa IBAN mı kullanmalı?',
        a: 'QR-IBAN (30000 ile 31999 arasında banka tanımlayıcısı), ödemelerin otomatik olarak eşleştirilmesine izin veren 27 haneli bir QR referansı gerektirir. Sıradan IBAN’ınızla, «RF…» referansı isteğe bağlıdır. VellumPDF hesap türünü tanır ve hangisinin gerekli olduğunu size söyler.',
      },
      {
        q: 'Banka bilgilerim bir yere mi gönderiliyor?',
        a: 'Hayır. Makbuz tarayıcınızda hesaplanır. «Bilgilerimi bu cihazda sakla»yı işaretlerseniz, yalnızca bu tarayıcıda tutulur ve kutunun işaretini kaldırmak onları siler.',
      },
      {
        q: 'Ödeme bölümü zaten hazırlanmış bir faturaya eklenebilir mi?',
        a: 'Evet: «PDF faturama ekle»yi seçin ve faturanızı bırakın. Makbuz yeni bir sayfaya, veya son sayfanın alt 105 mm’si boşsa son sayfanın altına eklenir.',
      },
    ],
    id: [
      {
        q: 'Apakah QR-tagihan yang dihasilkan diterima oleh bank?',
        a: 'Kode QR dan bagian pembayaran mengikuti Swiss Payment Standards, versi 2.3 yang berlaku sejak 21 November 2025: alamat terstruktur, IBAN yang diverifikasi, referensi dengan digit kontrol. Sebelum pengiriman pertama dalam jumlah besar, pindai satu bukti dengan aplikasi bank Anda: itulah pemeriksaan yang menentukan.',
      },
      {
        q: 'QR-IBAN atau IBAN: mana yang digunakan?',
        a: 'QR-IBAN (pengenal bank antara 30000 dan 31999) mengharuskan referensi QR 27 digit, yang memungkinkan pencocokan pembayaran otomatis. Dengan IBAN biasa Anda, referensi «RF…» bersifat opsional. VellumPDF mengenali jenis rekening dan memberi tahu Anda mana yang diperlukan.',
      },
      {
        q: 'Apakah data rekening bank saya dikirim ke suatu tempat?',
        a: 'Tidak. Bukti pembayaran dihitung di peramban Anda. Jika Anda mencentang «Ingat data saya di perangkat ini», data itu hanya disimpan di peramban ini, dan membatalkan centangnya akan menghapusnya.',
      },
      {
        q: 'Bisakah bagian pembayaran ditambahkan ke faktur yang sudah dibuat?',
        a: 'Bisa: pilih «Tambahkan ke faktur PDF saya» dan unggah faktur Anda. Bukti pembayaran ditambahkan pada halaman baru, atau di bagian bawah halaman terakhir jika 105 mm bagian bawahnya kosong.',
      },
    ],
    nl: [
      {
        q: 'Wordt de gemaakte QR-factuur door de banken geaccepteerd?',
        a: 'De QR-code en het betaalgedeelte volgen de Swiss Payment Standards, versie 2.3, van kracht sinds 21 november 2025: gestructureerde adressen, gecontroleerd IBAN, referenties met controlecijfer. Scan vóór een eerste verzending in grote aantallen een bewijsstuk met de app van uw bank: die controle is doorslaggevend.',
      },
      {
        q: 'QR-IBAN of IBAN: welke moet u gebruiken?',
        a: 'De QR-IBAN (bankidentificatie tussen 30000 en 31999) vereist een QR-referentie van 27 cijfers, waarmee betalingen automatisch kunnen worden afgestemd. Met uw gewone IBAN is de referentie “RF…” optioneel. VellumPDF herkent het type rekening en geeft aan welke referentie nodig is.',
      },
      {
        q: 'Worden mijn bankgegevens ergens naartoe verstuurd?',
        a: 'Nee. Het bewijsstuk wordt in uw browser berekend. Vinkt u “Mijn gegevens op dit apparaat onthouden” aan, dan blijven ze alleen in deze browser bewaard, en door het vakje uit te vinken worden ze gewist.',
      },
      {
        q: 'Is het mogelijk om het betaalgedeelte aan een reeds gemaakte factuur toe te voegen?',
        a: 'Ja: kies “Toevoegen aan mijn PDF-factuur” en plaats de factuur. Het bewijsstuk wordt toegevoegd op een nieuwe pagina, of onderaan de laatste pagina als de onderste 105 mm daarvan vrij zijn.',
      },
    ],
    vi: [
      {
        q: 'Hóa đơn QR được tạo ra có được các ngân hàng chấp nhận không?',
        a: 'Mã QR và phần thanh toán tuân theo Swiss Payment Standards, phiên bản 2.3 có hiệu lực từ ngày 21 tháng 11 năm 2025: địa chỉ có cấu trúc, IBAN đã được kiểm tra, mã tham chiếu kèm chữ số kiểm tra. Trước lần gửi hàng loạt đầu tiên, hãy quét thử một chứng từ bằng ứng dụng ngân hàng của bạn: đó mới là cách kiểm tra đáng tin cậy.',
      },
      {
        q: 'QR-IBAN hay IBAN: nên dùng loại nào?',
        a: 'QR-IBAN (mã định danh ngân hàng nằm trong khoảng từ 30000 đến 31999) yêu cầu một mã tham chiếu QR gồm 27 chữ số, giúp đối chiếu thanh toán tự động. Với IBAN thông thường của bạn, mã tham chiếu «RF…» không bắt buộc. VellumPDF nhận diện loại tài khoản và cho bạn biết loại nào là cần thiết.',
      },
      {
        q: 'Thông tin ngân hàng của tôi có bị gửi đi đâu không?',
        a: 'Không. Chứng từ được tính toán ngay trong trình duyệt của bạn. Nếu bạn chọn «Ghi nhớ thông tin của tôi trên thiết bị này», thông tin chỉ được giữ trong trình duyệt này mà thôi, và bỏ chọn ô đó sẽ xóa thông tin.',
      },
      {
        q: 'Có thể thêm phần thanh toán vào một hóa đơn đã có sẵn không?',
        a: 'Có: chọn «Thêm vào hóa đơn PDF của tôi» rồi thả hóa đơn của bạn vào. Chứng từ sẽ được thêm vào một trang mới, hoặc ở cuối trang cuối cùng nếu 105 mm phía dưới của trang đó còn trống.',
      },
    ],
  },
}
