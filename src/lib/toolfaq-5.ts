import type { Lang } from './i18n'

export interface ToolFaqEntry {
  q: string
  a: string
}

/** Cinquième fournée : les trois outils d'analyse de documents scannés. */
export const toolFaq5: Record<string, Partial<Record<Lang, ToolFaqEntry[]>>> = {
  'pages-blanches': {
    fr: [
      {
        q: 'Comment VellumPDF reconnaît-il une page blanche ?',
        a: 'Chaque page est rendue en petit format, en niveaux de gris, puis VellumPDF compte la proportion de pixels nettement plus sombres que le papier. Le ton du papier est estimé page par page : un scan au fond gris n’est donc pas compté comme entièrement encré. Une bande sur chaque bord est ignorée, car un chargeur laisse presque toujours une ombre ou une lisière sombre qui ferait passer une feuille vierge pour une page imprimée.',
      },
      {
        q: 'Une page qui ne porte qu’un en-tête ou un numéro sera-t-elle supprimée ?',
        a: 'Non, pas au réglage par défaut : celui-ci considère une page comme blanche en dessous de 0,15 % de surface encrée, de quoi absorber les poussières et le bruit d’un scanner, mais pas une ligne de texte. Si vous voulez au contraire écarter les pages qui ne portent qu’une mention isolée, montez le curseur de sensibilité — et vérifiez les vignettes, qui indiquent pour chaque page la quantité d’encre mesurée.',
      },
      {
        q: 'Les pages conservées perdent-elles en qualité ?',
        a: 'Non. VellumPDF recopie les pages gardées telles quelles dans le nouveau document : elles ne sont ni rastérisées, ni recompressées, ni réencodées. Le texte reste sélectionnable, les images gardent leur définition, et le poids du fichier baisse simplement de ce que pesaient les pages retirées.',
      },
      {
        q: 'Mes documents sont-ils envoyés quelque part pour être analysés ?',
        a: 'Non. L’analyse et l’export sont calculés par votre navigateur : aucun fichier n’est téléversé, rien n’est conservé, et l’outil est gratuit. C’est ce qui permet de l’utiliser sur des dossiers clients ou des pièces médicales sans démarche particulière.',
      },
    ],
    de: [
      {
        q: 'Wie erkennt VellumPDF eine leere Seite?',
        a: 'Jede Seite wird verkleinert in Graustufen gerendert; danach zählt VellumPDF den Anteil der Bildpunkte, die deutlich dunkler sind als das Papier. Der Papierton wird für jede Seite einzeln geschätzt, sodass ein Scan mit grauem Hintergrund nicht als vollständig bedruckt gilt. Ein Streifen an jedem Rand bleibt unberücksichtigt, denn ein Einzug hinterlässt fast immer einen Schatten oder eine dunkle Kante, die ein leeres Blatt wie eine bedruckte Seite aussehen liesse.',
      },
      {
        q: 'Wird eine Seite gelöscht, die nur einen Briefkopf oder eine Seitenzahl trägt?',
        a: 'In der Grundeinstellung nicht: Als leer gilt eine Seite unterhalb von 0,15 % bedruckter Fläche — genug für Staub und Scannerrauschen, aber nicht für eine Textzeile. Wollen Sie umgekehrt auch Seiten mit einer einzelnen Angabe aussortieren, erhöhen Sie den Empfindlichkeitsregler und prüfen Sie die Vorschaubilder, die für jede Seite den gemessenen Farbanteil anzeigen.',
      },
      {
        q: 'Verlieren die erhaltenen Seiten an Qualität?',
        a: 'Nein. VellumPDF übernimmt die behaltenen Seiten unverändert in das neue Dokument: Sie werden weder gerastert noch neu komprimiert oder neu kodiert. Der Text bleibt auswählbar, Bilder behalten ihre Auflösung, und die Dateigrösse sinkt genau um das Gewicht der entfernten Seiten.',
      },
      {
        q: 'Werden meine Dokumente zur Analyse irgendwohin gesendet?',
        a: 'Nein. Analyse und Export berechnet Ihr Browser: Keine Datei wird hochgeladen, nichts wird gespeichert, und das Werkzeug ist kostenlos. Deshalb lässt es sich ohne weitere Abklärungen auch für Klientendossiers oder medizinische Unterlagen einsetzen.',
      },
    ],
    it: [
      {
        q: 'Come fa VellumPDF a riconoscere una pagina bianca?',
        a: 'Ogni pagina viene resa in piccolo formato, in scala di grigi, poi VellumPDF conta la quota di pixel nettamente più scuri della carta. Il tono della carta è stimato pagina per pagina: una scansione dal fondo grigio non viene quindi contata come interamente inchiostrata. Una fascia lungo ciascun bordo è ignorata, perché un alimentatore lascia quasi sempre un’ombra o una striscia scura che farebbe passare un foglio vergine per una pagina stampata.',
      },
      {
        q: 'Una pagina che reca solo un’intestazione o un numero verrà eliminata?',
        a: 'No, non con l’impostazione predefinita: questa considera bianca una pagina al di sotto dello 0,15 % di superficie inchiostrata, quanto basta per assorbire polvere e rumore dello scanner, ma non una riga di testo. Se invece desidera scartare anche le pagine che recano una sola dicitura, alzi il cursore di sensibilità e verifichi le anteprime, che indicano per ogni pagina la quantità di inchiostro misurata.',
      },
      {
        q: 'Le pagine conservate perdono qualità?',
        a: 'No. VellumPDF ricopia le pagine mantenute tali e quali nel nuovo documento: non vengono rasterizzate, né ricompresse, né ricodificate. Il testo resta selezionabile, le immagini mantengono la loro definizione e il peso del file cala esattamente di quanto pesavano le pagine rimosse.',
      },
      {
        q: 'I miei documenti vengono inviati da qualche parte per essere analizzati?',
        a: 'No. L’analisi e l’esportazione sono calcolate dal Suo browser: nessun file viene caricato, nulla viene conservato e lo strumento è gratuito. È ciò che permette di usarlo su fascicoli di clienti o documenti sanitari senza formalità particolari.',
      },
    ],
    en: [
      {
        q: 'How does VellumPDF recognise a blank page?',
        a: 'Each page is rendered small and in grayscale, then VellumPDF counts the share of pixels clearly darker than the paper. The paper tone is estimated page by page, so a scan with a grey background is not counted as fully inked. A band along each edge is ignored, because a sheet feeder almost always leaves a shadow or a dark rim that would make an empty sheet look like a printed page.',
      },
      {
        q: 'Will a page carrying only a letterhead or a page number be removed?',
        a: 'Not at the default setting: it treats a page as blank below 0.15 % of inked surface, which absorbs dust and scanner noise but not a line of text. If on the contrary you want to discard pages carrying a single stray mention, raise the sensitivity slider and check the thumbnails, which show the measured ink for every page.',
      },
      {
        q: 'Do the pages that are kept lose any quality?',
        a: 'No. VellumPDF copies the kept pages into the new document exactly as they are: they are not rasterised, recompressed or re-encoded. Text stays selectable, images keep their resolution, and the file gets smaller by precisely what the removed pages weighed.',
      },
      {
        q: 'Are my documents sent anywhere to be analysed?',
        a: 'No. Both the analysis and the export are computed by your browser: no file is uploaded, nothing is kept, and the tool is free. That is what makes it usable on client files or medical records without any special clearance.',
      },
    ],
    es: [
      {
        q: '¿Cómo reconoce VellumPDF una página en blanco?',
        a: 'Cada página se renderiza en formato reducido, en escala de grises, y luego VellumPDF cuenta la proporción de píxeles claramente más oscuros que el papel. El tono del papel se estima página por página: un escaneo con fondo gris no se cuenta, por tanto, como totalmente entintado. Se ignora una franja en cada borde, porque un alimentador casi siempre deja una sombra o un borde oscuro que haría pasar una hoja en blanco por una página impresa.',
      },
      {
        q: '¿Se eliminará una página que solo lleva un encabezado o un número?',
        a: 'No, no con el ajuste predeterminado: este considera una página como en blanco por debajo del 0,15 % de superficie entintada, suficiente para absorber el polvo y el ruido de un escáner, pero no una línea de texto. Si, por el contrario, desea descartar las páginas que solo llevan una mención aislada, suba el control de sensibilidad — y compruebe las miniaturas, que indican para cada página la cantidad de tinta medida.',
      },
      {
        q: '¿Las páginas conservadas pierden calidad?',
        a: 'No. VellumPDF copia las páginas conservadas tal cual en el nuevo documento: no se rasterizan, ni se recomprimen, ni se recodifican. El texto sigue siendo seleccionable, las imágenes conservan su resolución, y el peso del archivo simplemente disminuye lo que pesaban las páginas retiradas.',
      },
      {
        q: '¿Se envían mis documentos a algún sitio para ser analizados?',
        a: 'No. El análisis y la exportación los calcula su navegador: ningún archivo se sube, nada se conserva, y la herramienta es gratuita. Esto es lo que permite usarla en expedientes de clientes o documentos médicos sin ninguna gestión especial.',
      },
    ],
    pt: [
      {
        q: 'Como o VellumPDF reconhece uma página em branco?',
        a: 'Cada página é renderizada em formato reduzido, em tons de cinza, e depois o VellumPDF conta a proporção de pixels claramente mais escuros que o papel. O tom do papel é estimado página por página: uma digitalização com fundo cinza não é contada, portanto, como totalmente tintada. Uma faixa em cada borda é ignorada, porque um alimentador quase sempre deixa uma sombra ou uma borda escura que faria uma folha em branco passar por uma página impressa.',
      },
      {
        q: 'Uma página que só tem um cabeçalho ou um número será excluída?',
        a: 'Não, não com o ajuste padrão: ele considera uma página em branco abaixo de 0,15 % de superfície tintada, o suficiente para absorver a poeira e o ruído de um scanner, mas não uma linha de texto. Se, ao contrário, você quiser descartar as páginas que só têm uma menção isolada, aumente o controle de sensibilidade — e confira as miniaturas, que indicam para cada página a quantidade de tinta medida.',
      },
      {
        q: 'As páginas mantidas perdem qualidade?',
        a: 'Não. O VellumPDF copia as páginas mantidas como estão para o novo documento: elas não são rasterizadas, nem recomprimidas, nem recodificadas. O texto continua selecionável, as imagens mantêm a resolução, e o peso do arquivo simplesmente diminui o que pesavam as páginas retiradas.',
      },
      {
        q: 'Os meus documentos são enviados a algum lugar para serem analisados?',
        a: 'Não. A análise e a exportação são calculadas pelo seu navegador: nenhum arquivo é enviado, nada é guardado, e a ferramenta é gratuita. É isso que permite usá-la em dossiês de clientes ou documentos médicos sem nenhuma formalidade especial.',
      },
    ],
    hi: [
      {
        q: 'VellumPDF खाली पृष्ठ कैसे पहचानता है?',
        a: 'हर पृष्ठ को छोटे आकार में, ग्रेस्केल में बनाया जाता है, फिर VellumPDF उन पिक्सेल का अनुपात गिनता है जो कागज़ से साफ़ तौर पर ज़्यादा गहरे हैं। कागज़ का रंग हर पृष्ठ के हिसाब से आँका जाता है: इसलिए भूरी पृष्ठभूमि वाले स्कैन को पूरी तरह स्याही वाला नहीं गिना जाता। हर किनारे की एक पट्टी छोड़ दी जाती है, क्योंकि फ़ीडर लगभग हमेशा एक छाया या गहरी किनारी छोड़ देता है जो कोरे पृष्ठ को छपा हुआ दिखा देती।',
      },
      {
        q: 'क्या सिर्फ़ हेडर या नंबर वाला पृष्ठ हटा दिया जाएगा?',
        a: 'नहीं, डिफ़ॉल्ट सेटिंग में नहीं: वह किसी पृष्ठ को तब खाली मानती है जब स्याही वाला क्षेत्र 0.15% से कम हो, जो स्कैनर की धूल और शोर को सोखने के लिए काफ़ी है, पर टेक्स्ट की एक पंक्ति को नहीं। अगर आप उलटे ऐसे पृष्ठ हटाना चाहते हैं जिन पर सिर्फ़ कोई अकेला उल्लेख है, तो संवेदनशीलता स्लाइडर बढ़ाएँ — और थंबनेल जाँचें, जो हर पृष्ठ के लिए नापी गई स्याही की मात्रा दिखाते हैं।',
      },
      {
        q: 'क्या रखे गए पृष्ठों की गुणवत्ता घटती है?',
        a: 'नहीं। VellumPDF रखे गए पृष्ठों को नए दस्तावेज़ में जस का तस कॉपी करता है: वे न रास्टराइज़ होते हैं, न दोबारा कंप्रेस, न दोबारा एन्कोड। टेक्स्ट चुनने योग्य रहता है, इमेज अपना रिज़ॉल्यूशन रखती हैं, और फ़ाइल का आकार बस उतना घटता है जितना हटाए गए पृष्ठों का था।',
      },
      {
        q: 'क्या मेरे दस्तावेज़ विश्लेषण के लिए कहीं भेजे जाते हैं?',
        a: 'नहीं। विश्लेषण और एक्सपोर्ट आपका ब्राउज़र करता है: कोई फ़ाइल अपलोड नहीं होती, कुछ भी रखा नहीं जाता, और टूल मुफ़्त है। इसी वजह से इसे बिना किसी ख़ास कार्यवाही के ग्राहक फ़ाइलों या चिकित्सा कागज़ात पर इस्तेमाल किया जा सकता है।',
      },
    ],
    ar: [
      {
        q: 'كيف يتعرّف VellumPDF على الصفحة الفارغة؟',
        a: 'تُعرض كل صفحة بحجم صغير، بتدرجات الرمادي، ثم يحسب VellumPDF نسبة البكسلات الأغمق بوضوح من الورق. ويُقدَّر لون الورق صفحة بصفحة: فالمسح الضوئي بخلفية رمادية لا يُحتسب إذن كأنه مغطى بالحبر بالكامل. ويُتجاهل شريط على كل حافة، لأن المغذّي يترك دائمًا تقريبًا ظلًا أو حافة داكنة قد تجعل ورقة فارغة تبدو صفحة مطبوعة.',
      },
      {
        q: 'هل تُحذف صفحة لا تحمل سوى ترويسة أو رقم؟',
        a: 'لا، ليس بالضبط الافتراضي: فهو يعدّ الصفحة فارغة دون 0.15% من مساحة الحبر، وهذا يكفي لاستيعاب الغبار وضجيج الماسح الضوئي، لا سطر نص. وإذا أردت على العكس استبعاد الصفحات التي لا تحمل سوى إشارة منفردة، فارفع منزلق الحساسية — وراجع الصور المصغّرة، التي تبيّن لكل صفحة كمية الحبر المقيسة.',
      },
      {
        q: 'هل تفقد الصفحات المحتفَظ بها جودتها؟',
        a: 'لا. ينسخ VellumPDF الصفحات المحتفَظ بها كما هي إلى المستند الجديد: فلا تُحوَّل إلى نقاط ولا يُعاد ضغطها ولا ترميزها. ويبقى النص قابلًا للتحديد، وتحتفظ الصور بدقتها، وينخفض وزن الملف ببساطة بقدر ما كانت تزنه الصفحات المحذوفة.',
      },
      {
        q: 'هل تُرسل مستنداتي إلى مكان ما لتحليلها؟',
        a: 'لا. يُحسب التحليل والتصدير بواسطة متصفحك: فلا يُرفع أي ملف، ولا يُحتفظ بشيء، والأداة مجانية. وهذا ما يتيح استخدامها على ملفات العملاء أو المستندات الطبية دون إجراء خاص.',
      },
    ],
    th: [
      {
        q: 'VellumPDF รู้จำหน้าว่างได้อย่างไร',
        a: 'แต่ละหน้าถูกเรนเดอร์เป็นขนาดเล็กในระดับสีเทา จากนั้น VellumPDF นับสัดส่วนของพิกเซลที่เข้มกว่ากระดาษอย่างชัดเจน สีของกระดาษถูกประมาณทีละหน้า ภาพสแกนที่พื้นเทาจึงไม่ถูกนับว่ามีหมึกทั้งหมด แถบที่ขอบแต่ละด้านถูกข้าม เพราะตัวป้อนกระดาษแทบทุกครั้งทิ้งเงาหรือขอบมืดไว้ ซึ่งจะทำให้แผ่นว่างดูเหมือนหน้าที่พิมพ์แล้ว',
      },
      {
        q: 'หน้าที่มีเพียงส่วนหัวหรือเลขหน้าจะถูกลบหรือไม่',
        a: 'ไม่ ไม่ใช่ที่การตั้งค่าเริ่มต้น ซึ่งถือว่าหน้าว่างเมื่อมีพื้นที่หมึกต่ำกว่า 0.15% พอรองรับฝุ่นและสัญญาณรบกวนของเครื่องสแกน แต่ไม่ใช่บรรทัดข้อความ หากคุณต้องการตัดหน้าที่มีเพียงข้อความเดี่ยว ๆ ให้เลื่อนแถบความไวขึ้น และตรวจดูภาพขนาดย่อ ซึ่งแสดงปริมาณหมึกที่วัดได้ของแต่ละหน้า',
      },
      {
        q: 'หน้าที่เก็บไว้สูญเสียคุณภาพหรือไม่',
        a: 'ไม่ VellumPDF คัดลอกหน้าที่เก็บไว้ลงในเอกสารใหม่ตามเดิม ไม่แรสเตอร์ไรซ์ ไม่บีบอัดซ้ำ และไม่เข้ารหัสใหม่ ข้อความยังเลือกได้ รูปภาพคงความละเอียด และน้ำหนักไฟล์ลดลงเท่ากับน้ำหนักของหน้าที่นำออกเท่านั้น',
      },
      {
        q: 'เอกสารของฉันถูกส่งไปที่ไหนเพื่อวิเคราะห์หรือไม่',
        a: 'ไม่ การวิเคราะห์และการส่งออกคำนวณโดยเบราว์เซอร์ของคุณ ไม่มีไฟล์ใดถูกอัปโหลด ไม่มีสิ่งใดถูกเก็บรักษา และเครื่องมือนี้ฟรี จึงใช้กับแฟ้มลูกค้าหรือเอกสารทางการแพทย์ได้โดยไม่ต้องมีขั้นตอนพิเศษ',
      },
    ],
    ja: [
      {
        q: 'VellumPDFは、白紙のページを、どうやって見分けますか？',
        a: '各ページを、縮小して、グレースケールで描画し、そのあと、紙よりはっきり暗いピクセルの割合を数えます。紙の色合いは、ページごとに推定されます。そのため、灰色の背景のスキャンが、全面にインクがあるものとして数えられることはありません。各縁の帯は無視されます。給紙装置が、ほとんど必ず影や暗い縁を残し、白紙が、印刷されたページに見えてしまうためです。',
      },
      {
        q: 'ヘッダーや番号しかないページは、削除されますか？',
        a: 'いいえ。既定の設定では、削除されません。既定では、インクのある面積が0.15％未満のページを白紙とみなします。スキャナーのほこりやノイズは吸収できますが、1行のテキストは吸収しません。逆に、孤立した記載しかないページも捨てたい場合は、感度のスライダーを上げてください。そして、サムネイルをご確認ください。各ページで測ったインクの量が示されています。',
      },
      {
        q: '残したページは、画質が落ちますか？',
        a: 'いいえ。VellumPDFは、残したページを、そのまま新しいドキュメントにコピーします。ラスター化も、再圧縮も、再エンコードもありません。テキストは選択できるままで、画像は解像度を保ち、ファイルの重さは、取り除いたページの分だけ、単純に減ります。',
      },
      {
        q: '解析のために、私のドキュメントはどこかに送られますか？',
        a: 'いいえ。解析と書き出しは、お使いのブラウザーが計算します。ファイルは送られず、何も保管されず、ツールは無料です。だからこそ、顧客の書類や医療の書類にも、特別な手続きなしで使えます。',
      },
    ],
    uk: [
      {
        q: 'Як VellumPDF розпізнає порожню сторінку?',
        a: 'Кожна сторінка відтворюється в малому форматі, у відтінках сірого, а потім VellumPDF підраховує частку пікселів, помітно темніших за папір. Тон паперу оцінюється для кожної сторінки окремо: скан із сірим тлом, отже, не вважається цілком зафарбованим. Смуга по кожному краю ігнорується, адже подавач майже завжди залишає тінь чи темний край, через що чистий аркуш мав би вигляд надрукованої сторінки.',
      },
      {
        q: 'Чи буде видалено сторінку, що має лише колонтитул чи номер?',
        a: 'Ні, не за налаштування за замовчуванням: воно вважає сторінку порожньою за частки зафарбованої поверхні нижче 0,15 %, достатньо, щоб поглинути пил і шум сканера, але не рядок тексту. Якщо Ви натомість хочете відкинути сторінки, що мають лише окрему позначку, збільште повзунок чутливості й перевірте мініатюри, які для кожної сторінки показують виміряну кількість фарби.',
      },
      {
        q: 'Чи збережені сторінки втрачають якість?',
        a: 'Ні. VellumPDF копіює збережені сторінки як є в новий документ: вони не растеризуються, не стискаються повторно й не перекодовуються. Текст залишається придатним для виділення, зображення зберігають свою роздільну здатність, а вага файлу просто зменшується на те, скільки важили прибрані сторінки.',
      },
      {
        q: 'Чи мої документи кудись надсилаються для аналізу?',
        a: 'Ні. Аналіз і експорт обчислює Ваш браузер: жоден файл не завантажується, нічого не зберігається, а інструмент безкоштовний. Саме це дає змогу користуватися ним для клієнтських досьє чи медичних документів без особливих формальностей.',
      },
    ],
    ko: [
      {
        q: 'VellumPDF는 빈 페이지를 어떻게 알아보나요?',
        a: '각 페이지를 축소하여 회색조로 렌더링한 다음, VellumPDF가 종이보다 눈에 띄게 어두운 픽셀의 비율을 셉니다. 종이의 색조는 페이지마다 추정하므로 배경이 회색인 스캔본이 전부 잉크로 채워진 것으로 계산되지는 않습니다. 가장자리마다 띠 하나는 무시하는데, 급지 장치가 거의 언제나 그림자나 어두운 테두리를 남겨 빈 용지를 인쇄된 페이지로 보이게 하기 때문입니다.',
      },
      {
        q: '머리글이나 번호만 있는 페이지도 삭제되나요?',
        a: '기본 설정에서는 삭제되지 않습니다. 기본 설정은 잉크가 칠해진 면적이 0.15 % 미만일 때 빈 페이지로 간주하며, 이는 스캐너의 먼지와 노이즈는 흡수하지만 텍스트 한 줄은 흡수하지 않을 만큼의 값입니다. 반대로 단 한 줄만 있는 페이지도 버리고 싶다면 민감도 조절을 높이세요. 그리고 축소판을 확인하세요. 축소판에는 페이지마다 측정된 잉크의 양이 표시됩니다.',
      },
      {
        q: '남겨진 페이지의 화질이 떨어지나요?',
        a: '아니요. VellumPDF는 남겨진 페이지를 있는 그대로 새 문서에 복사합니다. 래스터화도, 재압축도, 재인코딩도 하지 않습니다. 텍스트는 계속 선택할 수 있고 이미지는 해상도를 유지하며, 파일 용량은 제거한 페이지만큼 줄어들 뿐입니다.',
      },
      {
        q: '분석하기 위해 문서가 어딘가로 전송되나요?',
        a: '아니요. 분석과 내보내기는 브라우저가 계산합니다. 어떤 파일도 전송되지 않고 아무것도 보관되지 않으며 도구는 무료입니다. 그래서 고객 서류나 의료 문서에도 특별한 절차 없이 사용할 수 있습니다.',
      },
    ],
    ru: [
      {
        q: 'Как VellumPDF распознаёт пустую страницу?',
        a: 'Каждая страница отрисовывается в небольшом формате, в оттенках серого, а затем VellumPDF подсчитывает долю пикселей, заметно более тёмных, чем бумага. Тон бумаги оценивается для каждой страницы отдельно: поэтому скан с серым фоном не считается целиком покрытым чернилами. Полоса по каждому краю игнорируется, потому что автоподатчик почти всегда оставляет тень или тёмную кайму, из-за которой чистый лист сошёл бы за напечатанную страницу.',
      },
      {
        q: 'Будет ли удалена страница, на которой есть только колонтитул или номер?',
        a: 'Нет, не при настройке по умолчанию: она считает страницу пустой ниже 0,15 % закрашенной площади — этого достаточно, чтобы поглотить пыль и шум сканера, но не строку текста. Если вы, наоборот, хотите убрать страницы, на которых только отдельная пометка, поднимите ползунок чувствительности — и проверьте миниатюры, которые для каждой страницы показывают измеренное количество чернил.',
      },
      {
        q: 'Теряют ли оставшиеся страницы в качестве?',
        a: 'Нет. VellumPDF копирует сохраняемые страницы как есть в новый документ: они не растеризуются, не пережимаются и не перекодируются. Текст остаётся выделяемым, изображения сохраняют своё разрешение, а вес файла просто уменьшается на вес убранных страниц.',
      },
      {
        q: 'Отправляются ли мои документы куда-либо для анализа?',
        a: 'Нет. Анализ и экспорт вычисляются вашим браузером: ни один файл не загружается, ничего не хранится, а инструмент бесплатный. Именно это позволяет использовать его на делах клиентов или медицинских документах без особых формальностей.',
      },
    ],
    zh: [
      {
        q: 'VellumPDF 如何识别空白页？',
        a: '每一页都会被渲染成小尺寸的灰度图，然后 VellumPDF 会统计明显比纸张更暗的像素所占的比例。纸张的色调是逐页估算的：因此背景发灰的扫描件，不会被算作完全有墨迹。每条边上的一圈区域会被忽略，因为送纸器几乎总会留下阴影或深色边线，这会让一张空白纸看起来像是印过的页面。',
      },
      {
        q: '只有页眉或页码的页面，会被删除吗？',
        a: '不会，在默认设置下不会：默认设置把墨迹面积低于 0.15% 的页面视为空白，这足以吸收扫描仪的灰尘和噪点，但容不下一行文字。如果您想反过来，把只有孤零零一句标注的页面也排除掉，请调高灵敏度滑块——并检查缩略图，它们会为每一页标出所测得的墨迹量。',
      },
      {
        q: '保留的页面会损失质量吗？',
        a: '不会。VellumPDF 会把保留的页面原样复制到新文档中：不栅格化，不重新压缩，也不重新编码。文字仍可选中，图片保持其分辨率，文件体积只是减少了被移除页面原有的大小。',
      },
      {
        q: '我的文档会被发送到什么地方去分析吗？',
        a: '不会。分析和导出都由您的浏览器计算：不上传任何文件，不保留任何内容，而且这个工具免费。正因为如此，才能在客户案卷或医疗材料上使用它，而无需任何特别的手续。',
      },
    ],
    pl: [
      {
        q: 'Jak VellumPDF rozpoznaje pustą stronę?',
        a: 'Każda strona jest renderowana w zmniejszonym formacie, w skali szarości, a następnie VellumPDF liczy odsetek pikseli wyraźnie ciemniejszych niż papier. Odcień papieru jest szacowany strona po stronie: skan z szarym tłem nie jest więc liczony jako w pełni zadrukowany. Pasek przy każdej krawędzi jest pomijany, ponieważ podajnik niemal zawsze zostawia cień lub ciemną krawędź, która sprawiłaby, że pusta kartka uchodziłaby za zadrukowaną stronę.',
      },
      {
        q: 'Czy strona, która ma tylko nagłówek albo numer, zostanie usunięta?',
        a: 'Nie, nie przy domyślnym ustawieniu: uznaje ono za pustą stronę poniżej 0,15% zadrukowanej powierzchni, co wystarcza, by wchłonąć kurz i szum skanera, ale nie linijkę tekstu. Jeśli natomiast chcesz odrzucić strony mające tylko pojedynczą wzmiankę, zwiększ regulator czułości — i sprawdź miniatury, które wskazują dla każdej strony zmierzoną ilość tuszu.',
      },
      {
        q: 'Czy zachowane strony tracą jakość?',
        a: 'Nie. VellumPDF kopiuje zachowane strony bez zmian do nowego dokumentu: nie są rasteryzowane, ani rekompresowane, ani przekodowywane. Tekst pozostaje zaznaczalny, obrazy zachowują rozdzielczość, a waga pliku po prostu zmniejsza się o tyle, ile ważyły usunięte strony.',
      },
      {
        q: 'Czy moje dokumenty są gdzieś wysyłane do analizy?',
        a: 'Nie. Analiza i eksport są obliczane przez Twoją przeglądarkę: żaden plik nie jest wysyłany, nic nie jest przechowywane, a narzędzie jest darmowe. To właśnie pozwala używać go w aktach klientów albo dokumentach medycznych bez żadnych specjalnych formalności.',
      },
    ],
    tr: [
      {
        q: 'VellumPDF boş bir sayfayı nasıl tanır?',
        a: 'Her sayfa küçük boyutta, gri tonlamada oluşturulur, ardından VellumPDF kağıttan belirgin şekilde daha koyu piksellerin oranını sayar. Kağıdın tonu sayfa sayfa tahmin edilir: bu yüzden gri arka planlı bir tarama tamamen mürekkepli sayılmaz. Her kenar boyunca bir şerit göz ardı edilir, çünkü bir besleyici neredeyse her zaman boş bir yaprağı basılı bir sayfaya benzetecek bir gölge veya koyu bir kenar bırakır.',
      },
      {
        q: 'Yalnızca bir üst bilgi veya bir numara taşıyan bir sayfa silinir mi?',
        a: 'Hayır, varsayılan ayarda değil: bu ayar, toz ve tarayıcı gürültüsünü emmeye yeten ama bir metin satırını değil, %0,15 mürekkepli yüzeyin altındaki bir sayfayı boş sayar. Tam tersine yalnızca izole bir ifade taşıyan sayfaları da elemek istiyorsanız, duyarlılık kaydırıcısını yükseltin — ve her sayfa için ölçülen mürekkep miktarını gösteren küçük resimleri kontrol edin.',
      },
      {
        q: 'Tutulan sayfalar kalite kaybeder mi?',
        a: 'Hayır. VellumPDF, tutulan sayfaları yeni belgeye oldukları gibi kopyalar: ne rasterize edilir, ne yeniden sıkıştırılır, ne de yeniden kodlanır. Metin seçilebilir kalır, görseller çözünürlüklerini korur ve dosyanın ağırlığı yalnızca kaldırılan sayfaların ağırlığı kadar azalır.',
      },
      {
        q: 'Belgelerim analiz edilmek için bir yere mi gönderiliyor?',
        a: 'Hayır. Analiz ve dışa aktarma tarayıcınız tarafından hesaplanır: hiçbir dosya yüklenmez, hiçbir şey saklanmaz ve araç ücretsizdir. Bu, onu müvekkil dosyalarında veya tıbbi belgelerde hiçbir özel işlem yapmadan kullanmanızı sağlar.',
      },
    ],
    id: [
      {
        q: 'Bagaimana VellumPDF mengenali halaman kosong?',
        a: 'Setiap halaman dirender dalam format kecil, dalam skala abu-abu, lalu VellumPDF menghitung proporsi piksel yang jauh lebih gelap dari kertas. Warna kertas diperkirakan per halaman: hasil pindai dengan latar abu-abu karenanya tidak dihitung sebagai sepenuhnya bertinta. Sejalur di setiap tepi diabaikan, karena pengumpan kertas hampir selalu meninggalkan bayangan atau garis gelap yang bisa membuat lembar kosong terlihat seperti halaman tercetak.',
      },
      {
        q: 'Apakah halaman yang hanya memiliki header atau nomor akan dihapus?',
        a: 'Tidak, tidak dengan pengaturan baku: pengaturan ini menganggap halaman kosong jika di bawah 0,15 % area bertinta, cukup untuk menyerap debu dan bising pemindai, tetapi bukan satu baris teks. Jika sebaliknya Anda ingin menyingkirkan halaman yang hanya memiliki satu keterangan tunggal, naikkan penggeser sensitivitas — dan periksa miniatur, yang menunjukkan jumlah tinta terukur untuk setiap halaman.',
      },
      {
        q: 'Apakah halaman yang dipertahankan kehilangan kualitas?',
        a: 'Tidak. VellumPDF menyalin halaman yang dipertahankan apa adanya ke dalam dokumen baru: halaman tersebut tidak dirasterisasi, tidak dikompresi ulang, tidak dienkode ulang. Teks tetap dapat dipilih, gambar mempertahankan resolusinya, dan ukuran berkas hanya berkurang sebesar yang dibawa halaman yang dihapus.',
      },
      {
        q: 'Apakah dokumen saya dikirim ke suatu tempat untuk dianalisis?',
        a: 'Tidak. Analisis dan ekspor dihitung oleh peramban Anda: tidak ada berkas yang diunggah, tidak ada yang disimpan, dan alat ini gratis. Inilah yang memungkinkan penggunaannya pada berkas klien atau dokumen medis tanpa prosedur khusus.',
      },
    ],
    nl: [
      {
        q: 'Hoe herkent VellumPDF een blanco pagina?',
        a: 'Elke pagina wordt verkleind gerenderd, in grijstinten, waarna VellumPDF het aandeel pixels telt dat duidelijk donkerder is dan het papier. De papierkleur wordt per pagina geschat, zodat een scan met een grijze achtergrond niet als volledig bedrukt wordt geteld. Een strook langs elke rand wordt genegeerd, omdat een documentinvoer bijna altijd een schaduw of een donkere rand achterlaat waardoor een leeg vel op een bedrukte pagina zou lijken.',
      },
      {
        q: 'Wordt een pagina die alleen een briefhoofd of een paginanummer bevat, verwijderd?',
        a: 'Nee, niet bij de standaardinstelling: die beschouwt een pagina als blanco onder 0,15% bedrukt oppervlak, genoeg om stof en scannerruis te absorberen, maar niet een regel tekst. Wilt u juist ook pagina’s met slechts één losse vermelding verwijderen, verhoog dan de gevoeligheidsregelaar — en controleer de miniaturen, die voor elke pagina de gemeten hoeveelheid inkt tonen.',
      },
      {
        q: 'Verliezen de behouden pagina’s kwaliteit?',
        a: 'Nee. VellumPDF neemt de behouden pagina’s ongewijzigd over in het nieuwe document: ze worden niet gerasterd, niet opnieuw gecomprimeerd en niet opnieuw gecodeerd. De tekst blijft selecteerbaar, de afbeeldingen behouden hun resolutie, en het bestand wordt precies zoveel kleiner als het gewicht van de verwijderde pagina’s.',
      },
      {
        q: 'Worden mijn documenten ergens naartoe gestuurd om te worden geanalyseerd?',
        a: 'Nee. De analyse en de export worden door uw browser berekend: er wordt geen bestand geüpload, niets wordt bewaard, en de tool is gratis. Dat is wat het mogelijk maakt om de tool zonder speciale formaliteiten te gebruiken op klantdossiers of medische documenten.',
      },
    ],
    vi: [
      {
        q: 'VellumPDF nhận biết một trang trắng như thế nào?',
        a: 'Mỗi trang được dựng hình ở kích thước nhỏ, theo thang độ xám, rồi VellumPDF đếm tỷ lệ điểm ảnh rõ ràng sẫm màu hơn tờ giấy. Tông màu của giấy được ước lượng riêng cho từng trang, nên một bản scan có nền xám không bị tính là đã in kín mực. Một dải viền ở mỗi cạnh bị bỏ qua, vì bộ nạp giấy hầu như luôn để lại một vệt bóng hoặc viền sẫm màu, điều có thể khiến một tờ giấy trắng trông giống như một trang đã in.',
      },
      {
        q: 'Một trang chỉ có tiêu đề đầu trang hoặc số trang có bị xóa không?',
        a: 'Không, không phải với thiết lập mặc định: thiết lập này coi một trang là trắng khi diện tích in mực dưới 0,15%, đủ để bỏ qua bụi bẩn và nhiễu của máy scan, nhưng không bỏ qua một dòng văn bản. Nếu ngược lại bạn muốn loại cả những trang chỉ có một ghi chú lẻ loi, hãy tăng thanh trượt độ nhạy — và kiểm tra lại các hình thu nhỏ, vốn cho biết lượng mực đo được ở mỗi trang.',
      },
      {
        q: 'Các trang được giữ lại có giảm chất lượng không?',
        a: 'Không. VellumPDF sao chép nguyên trạng các trang được giữ lại vào tài liệu mới: chúng không bị rasterize, không bị nén lại, cũng không bị mã hóa lại. Văn bản vẫn có thể chọn được, hình ảnh vẫn giữ nguyên độ phân giải, và dung lượng tệp chỉ giảm đúng bằng phần các trang đã bị loại bỏ.',
      },
      {
        q: 'Tài liệu của tôi có được gửi đi đâu để phân tích không?',
        a: 'Không. Việc phân tích và xuất tệp đều được tính toán ngay trong trình duyệt của bạn: không có tệp nào được gửi lên, không có gì được lưu giữ, và công cụ này miễn phí. Chính điều đó cho phép sử dụng nó với hồ sơ khách hàng hay tài liệu y tế mà không cần thủ tục đặc biệt nào.',
      },
    ],
  },

  'pages-en-double': {
    fr: [
      {
        q: 'Comment VellumPDF compare-t-il deux pages ?',
        a: 'Il calcule une empreinte perceptuelle : la page est réduite à une imagette, transformée en fréquences, et seules les plus basses — la structure générale de la page, pas ses détails — donnent une signature de 64 bits. Deux pages sont réunies quand leurs signatures diffèrent de quelques bits seulement. Cette méthode ignore le bruit du scanner, un léger décalage ou un réglage de contraste différent, là où une comparaison octet par octet échouerait.',
      },
      {
        q: 'Deux formulaires remplis différemment risquent-ils d’être confondus ?',
        a: 'C’est la limite à connaître. Deux exemplaires d’un même formulaire se ressemblent presque pixel pour pixel, seules quelques valeurs manuscrites ou dactylographiées les séparent. Quand le PDF possède une couche texte, VellumPDF la compare aussi et refuse de grouper deux pages dont le texte diffère. Sur un scan qui n’a jamais été océrisé, cette sécurité n’existe pas : passez alors les vignettes en revue avant de valider la suppression.',
      },
      {
        q: 'Quelle page est conservée dans un groupe de doublons ?',
        a: 'La première occurrence, dans l’ordre du document. Les suivantes sont présentées cochées, prêtes à être retirées, et chaque case peut être décochée d’un clic si vous préférez garder deux exemplaires. Le curseur de tolérance permet en outre de resserrer ou d’élargir la notion de « pages identiques ».',
      },
      {
        q: 'L’analyse est-elle gratuite et confidentielle ?',
        a: 'Oui. Le calcul des empreintes, le regroupement et la création du PDF final ont lieu dans votre navigateur, sans qu’aucune page ne soit transmise à un serveur, et sans compte à créer.',
      },
    ],
    de: [
      {
        q: 'Wie vergleicht VellumPDF zwei Seiten?',
        a: 'Es berechnet eine wahrnehmungsbasierte Signatur: Die Seite wird auf ein Miniaturbild verkleinert, in Frequenzen zerlegt, und allein die tiefsten — die Grundstruktur der Seite, nicht ihre Details — ergeben eine Signatur von 64 Bit. Zwei Seiten werden zusammengefasst, wenn sich ihre Signaturen nur um wenige Bit unterscheiden. So spielen Scannerrauschen, ein leichter Versatz oder eine andere Kontrasteinstellung keine Rolle, an denen ein Byte-für-Byte-Vergleich scheitern würde.',
      },
      {
        q: 'Können zwei unterschiedlich ausgefüllte Formulare verwechselt werden?',
        a: 'Das ist die Grenze, die Sie kennen sollten. Zwei Exemplare desselben Formulars gleichen sich fast Pixel für Pixel, nur einzelne handschriftliche oder getippte Werte unterscheiden sie. Besitzt das PDF eine Textebene, vergleicht VellumPDF auch diese und fasst zwei Seiten mit abweichendem Text nicht zusammen. Bei einem nie mit Texterkennung bearbeiteten Scan fehlt diese Sicherung: Sehen Sie dann die Vorschaubilder durch, bevor Sie das Löschen bestätigen.',
      },
      {
        q: 'Welche Seite bleibt in einer Gruppe von Duplikaten erhalten?',
        a: 'Das erste Vorkommen in der Reihenfolge des Dokuments. Die weiteren erscheinen angekreuzt und zum Entfernen bereit; jedes Häkchen lässt sich mit einem Klick wieder lösen, wenn Sie zwei Exemplare behalten möchten. Der Toleranzregler erlaubt zudem, den Begriff «identische Seiten» enger oder weiter zu fassen.',
      },
      {
        q: 'Ist die Analyse kostenlos und vertraulich?',
        a: 'Ja. Die Berechnung der Signaturen, die Gruppierung und die Erstellung des fertigen PDF laufen in Ihrem Browser ab, ohne dass eine Seite an einen Server übermittelt wird und ohne Konto.',
      },
    ],
    it: [
      {
        q: 'Come confronta VellumPDF due pagine?',
        a: 'Calcola un’impronta percettiva: la pagina viene ridotta a una miniatura, trasformata in frequenze, e solo le più basse — la struttura generale della pagina, non i suoi dettagli — danno una firma di 64 bit. Due pagine vengono riunite quando le loro firme differiscono di pochi bit. Questo metodo ignora il rumore dello scanner, un leggero scarto o una diversa impostazione di contrasto, dove un confronto byte per byte fallirebbe.',
      },
      {
        q: 'Due moduli compilati in modo diverso rischiano di essere confusi?',
        a: 'È il limite da conoscere. Due esemplari dello stesso modulo si somigliano quasi pixel per pixel, li separano solo alcuni valori scritti a mano o a macchina. Quando il PDF possiede un livello di testo, VellumPDF confronta anche quello e rifiuta di raggruppare due pagine il cui testo differisce. Su una scansione mai passata all’OCR questa sicurezza non esiste: in tal caso esamini le anteprime prima di confermare l’eliminazione.',
      },
      {
        q: 'Quale pagina viene conservata in un gruppo di doppioni?',
        a: 'La prima occorrenza, nell’ordine del documento. Le successive sono presentate già selezionate, pronte per essere rimosse, e ogni casella può essere deselezionata con un clic se preferisce tenere due esemplari. Il cursore di tolleranza consente inoltre di restringere o allargare la nozione di «pagine identiche».',
      },
      {
        q: 'L’analisi è gratuita e riservata?',
        a: 'Sì. Il calcolo delle impronte, il raggruppamento e la creazione del PDF finale avvengono nel Suo browser, senza che alcuna pagina venga trasmessa a un server e senza creare un account.',
      },
    ],
    en: [
      {
        q: 'How does VellumPDF compare two pages?',
        a: 'It computes a perceptual fingerprint: the page is shrunk to a thumbnail, converted into frequencies, and only the lowest of them — the overall structure of the page, not its detail — produce a 64-bit signature. Two pages are grouped when their signatures differ by only a few bits. This shrugs off scanner noise, a slight offset or a different contrast setting, where a byte-for-byte comparison would fail.',
      },
      {
        q: 'Could two forms filled in differently be mistaken for duplicates?',
        a: 'That is the limitation to know about. Two copies of the same form look almost pixel for pixel alike; only a few handwritten or typed values set them apart. When the PDF has a text layer, VellumPDF compares that too and refuses to group two pages whose text differs. On a scan that was never run through OCR, that safeguard does not exist: review the thumbnails before confirming the removal.',
      },
      {
        q: 'Which page is kept in a group of duplicates?',
        a: 'The first occurrence, in document order. The later ones are shown ticked and ready to be removed, and any tick box can be cleared with a click if you would rather keep two copies. The tolerance slider also lets you tighten or loosen what counts as “identical pages”.',
      },
      {
        q: 'Is the analysis free and private?',
        a: 'Yes. Computing the fingerprints, grouping the pages and building the final PDF all happen in your browser, with no page sent to a server and no account to create.',
      },
    ],
    es: [
      {
        q: '¿Cómo compara VellumPDF dos páginas?',
        a: 'Calcula una huella perceptual: la página se reduce a una imagen en miniatura, se transforma en frecuencias, y solo las más bajas — la estructura general de la página, no sus detalles — dan una firma de 64 bits. Dos páginas se agrupan cuando sus firmas difieren en solo unos pocos bits. Este método ignora el ruido del escáner, un ligero desplazamiento o un ajuste de contraste distinto, casos en los que una comparación byte a byte fallaría.',
      },
      {
        q: '¿Se pueden confundir dos formularios rellenados de forma diferente?',
        a: 'Es el límite que conviene conocer. Dos ejemplares de un mismo formulario se parecen casi píxel por píxel, y solo algunos valores manuscritos o mecanografiados los diferencian. Cuando el PDF tiene una capa de texto, VellumPDF también la compara y se niega a agrupar dos páginas cuyo texto difiere. En un escaneo que nunca ha pasado por el OCR, esta protección no existe: revise entonces las miniaturas antes de confirmar la eliminación.',
      },
      {
        q: '¿Qué página se conserva en un grupo de duplicados?',
        a: 'La primera aparición, en el orden del documento. Las siguientes se muestran marcadas, listas para retirarse, y cada casilla puede desmarcarse con un clic si prefiere conservar dos ejemplares. El control de tolerancia permite además estrechar o ampliar la noción de «páginas idénticas».',
      },
      {
        q: '¿El análisis es gratuito y confidencial?',
        a: 'Sí. El cálculo de las huellas, la agrupación y la creación del PDF final tienen lugar en su navegador, sin que ninguna página se transmita a un servidor, y sin necesidad de crear una cuenta.',
      },
    ],
    pt: [
      {
        q: 'Como o VellumPDF compara duas páginas?',
        a: 'Ele calcula uma impressão perceptual: a página é reduzida a uma imagem em miniatura, transformada em frequências, e só as mais baixas — a estrutura geral da página, não os detalhes — dão uma assinatura de 64 bits. Duas páginas são agrupadas quando as assinaturas diferem em apenas alguns bits. Esse método ignora o ruído do scanner, um leve deslocamento ou um ajuste de contraste diferente, casos em que uma comparação byte a byte falharia.',
      },
      {
        q: 'Dois formulários preenchidos de forma diferente podem ser confundidos?',
        a: 'É o limite que vale conhecer. Dois exemplares de um mesmo formulário se parecem quase pixel a pixel, e só alguns valores manuscritos ou digitados os diferenciam. Quando o PDF tem uma camada de texto, o VellumPDF também a compara e se recusa a agrupar duas páginas cujo texto difere. Em uma digitalização que nunca passou pelo OCR, essa proteção não existe: confira então as miniaturas antes de confirmar a exclusão.',
      },
      {
        q: 'Qual página é mantida em um grupo de duplicatas?',
        a: 'A primeira ocorrência, na ordem do documento. As seguintes aparecem marcadas, prontas para serem retiradas, e cada caixa pode ser desmarcada com um clique se você preferir manter dois exemplares. O controle de tolerância permite, além disso, estreitar ou ampliar a noção de «páginas idênticas».',
      },
      {
        q: 'A análise é gratuita e confidencial?',
        a: 'Sim. O cálculo das impressões, o agrupamento e a criação do PDF final acontecem no seu navegador, sem que nenhuma página seja transmitida a um servidor, e sem precisar criar uma conta.',
      },
    ],
    hi: [
      {
        q: 'VellumPDF दो पृष्ठों की तुलना कैसे करता है?',
        a: 'वह एक परसेप्चुअल फ़िंगरप्रिंट निकालता है: पृष्ठ को एक छोटी इमेज में घटाया जाता है, आवृत्तियों में बदला जाता है, और सिर्फ़ सबसे निचली आवृत्तियाँ — पृष्ठ की सामान्य बनावट, उसके विवरण नहीं — 64 बिट का एक हस्ताक्षर देती हैं। दो पृष्ठ तब एक साथ रखे जाते हैं जब उनके हस्ताक्षर सिर्फ़ कुछ बिट से अलग हों। यह तरीका स्कैनर के शोर, हल्के खिसकाव या अलग कंट्रास्ट सेटिंग की अनदेखी करता है, जहाँ बाइट-दर-बाइट तुलना विफल हो जाती।',
      },
      {
        q: 'क्या अलग-अलग भरे दो फ़ॉर्म आपस में गडमड हो सकते हैं?',
        a: 'यही सीमा जाननी चाहिए। किसी एक फ़ॉर्म की दो प्रतियाँ लगभग पिक्सेल-दर-पिक्सेल एक जैसी दिखती हैं, उन्हें सिर्फ़ हाथ से या टाइप किए कुछ मान अलग करते हैं। जब PDF में टेक्स्ट परत हो, तो VellumPDF उसकी भी तुलना करता है और उन दो पृष्ठों को एक समूह में रखने से इनकार करता है जिनका टेक्स्ट अलग है। जिस स्कैन पर कभी OCR नहीं हुआ, उसमें यह सुरक्षा नहीं होती: ऐसे में हटाने की पुष्टि करने से पहले थंबनेल देख लें।',
      },
      {
        q: 'डुप्लिकेट के समूह में कौन-सा पृष्ठ रखा जाता है?',
        a: 'दस्तावेज़ के क्रम में पहला। बाद वाले चुने हुए दिखते हैं, हटाने के लिए तैयार, और अगर आप दो प्रतियाँ रखना चाहें तो हर खाने को एक क्लिक से हटा सकते हैं। सहनशीलता स्लाइडर “एक जैसे पृष्ठ” की धारणा को और कसने या ढीला करने देता है।',
      },
      {
        q: 'क्या विश्लेषण मुफ़्त और गोपनीय है?',
        a: 'हाँ। फ़िंगरप्रिंट की गणना, समूह बनाना और अंतिम PDF का निर्माण आपके ब्राउज़र में होते हैं, बिना कोई पृष्ठ किसी सर्वर को भेजे, और बिना खाता बनाए।',
      },
    ],
    ar: [
      {
        q: 'كيف يقارن VellumPDF بين صفحتين؟',
        a: 'يحسب بصمة إدراكية: تُصغَّر الصفحة إلى صورة مصغّرة، وتُحوَّل إلى ترددات، ولا تعطي توقيعًا من 64 بتًا إلا أخفضها — البنية العامة للصفحة، لا تفاصيلها. وتُجمَّع صفحتان حين تختلف توقيعاهما ببضعة بتات فقط. وتتجاهل هذه الطريقة ضجيج الماسح الضوئي وانزياحًا طفيفًا أو ضبط تباين مختلفًا، حيث تفشل مقارنة بايت ببايت.',
      },
      {
        q: 'هل يُخشى أن يُخلط بين نموذجين معبّأين بشكل مختلف؟',
        a: 'هذا هو الحد الذي ينبغي معرفته. فنسختان من النموذج نفسه تتشابهان تقريبًا بكسلًا ببكسل، ولا يفصل بينهما سوى بضع قيم مكتوبة بخط اليد أو بالآلة الكاتبة. وحين يملك ملف PDF طبقة نص، يقارنها VellumPDF أيضًا ويرفض تجميع صفحتين يختلف نصهما. وفي مسح ضوئي لم يُمرَّر أبدًا على OCR، لا يوجد هذا الأمان: فراجع الصور المصغّرة قبل تأكيد الحذف.',
      },
      {
        q: 'أي صفحة يُحتفَظ بها في مجموعة نسخ مكررة؟',
        a: 'أول ورود، بترتيب المستند. وتُعرض التالية محدَّدة، جاهزة للإزالة، ويمكن إلغاء تحديد كل خانة بنقرة إذا فضّلت الاحتفاظ بنسختين. ويتيح منزلق التسامح فوق ذلك تضييق مفهوم «الصفحات المتطابقة» أو توسيعه.',
      },
      {
        q: 'هل التحليل مجاني وسري؟',
        a: 'نعم. يجري حساب البصمات والتجميع وإنشاء ملف PDF النهائي داخل متصفحك، دون أن تُرسل أي صفحة إلى خادم، وبلا حساب يجب إنشاؤه.',
      },
    ],
    th: [
      {
        q: 'VellumPDF เปรียบเทียบสองหน้าอย่างไร',
        a: 'คำนวณลายนิ้วมือเชิงการรับรู้ หน้าถูกย่อเป็นภาพขนาดเล็ก แปลงเป็นความถี่ และเฉพาะความถี่ต่ำสุด ซึ่งเป็นโครงสร้างโดยรวมของหน้า ไม่ใช่รายละเอียด ให้ลายเซ็น 64 บิต สองหน้าถูกจัดรวมกันเมื่อลายเซ็นต่างกันเพียงไม่กี่บิต วิธีนี้ไม่สนใจสัญญาณรบกวนของเครื่องสแกน การเลื่อนเล็กน้อย หรือการตั้งค่าคอนทราสต์ที่ต่างกัน ซึ่งการเปรียบเทียบทีละไบต์จะล้มเหลว',
      },
      {
        q: 'แบบฟอร์มที่กรอกต่างกันสองฉบับมีความเสี่ยงที่จะถูกสับสนหรือไม่',
        a: 'นี่คือข้อจำกัดที่ควรรู้ แบบฟอร์มเดียวกันสองฉบับดูคล้ายกันเกือบทุกพิกเซล มีเพียงไม่กี่ค่าที่เขียนด้วยมือหรือพิมพ์ที่แยกสองฉบับออกจากกัน เมื่อ PDF มีชั้นข้อความ VellumPDF จะเปรียบเทียบชั้นนั้นด้วย และปฏิเสธที่จะจัดกลุ่มสองหน้าที่ข้อความต่างกัน กับภาพสแกนที่ไม่เคยผ่าน OCR หลักประกันนี้ไม่มี โปรดไล่ดูภาพขนาดย่อก่อนยืนยันการลบ',
      },
      {
        q: 'หน้าใดถูกเก็บไว้ในกลุ่มหน้าซ้ำ',
        a: 'หน้าที่พบก่อนตามลำดับของเอกสาร หน้าถัดไปแสดงเป็นติ๊กไว้พร้อมนำออก และแต่ละช่องยกเลิกการติ๊กได้ในคลิกเดียวหากคุณต้องการเก็บไว้สองฉบับ แถบเลื่อนความคลาดเคลื่อนยังช่วยทำให้ความหมายของ “หน้าที่เหมือนกัน” แคบลงหรือกว้างขึ้นได้',
      },
      {
        q: 'การวิเคราะห์ฟรีและเป็นความลับหรือไม่',
        a: 'ใช่ การคำนวณลายนิ้วมือ การจัดกลุ่ม และการสร้าง PDF สุดท้ายเกิดขึ้นในเบราว์เซอร์ของคุณ โดยไม่มีหน้าใดถูกส่งไปยังเซิร์ฟเวอร์ และไม่ต้องสร้างบัญชี',
      },
    ],
    ja: [
      {
        q: 'VellumPDFは、2つのページを、どうやって比べますか？',
        a: '知覚的な指紋を計算します。ページを縮小したサムネイル画像にし、周波数に変換し、いちばん低いもの（細部ではなく、ページの大まかな構造）だけから、64ビットの署名を作ります。署名の違いがわずか数ビットのとき、2つのページはまとめられます。この方法は、スキャナーのノイズ、わずかなずれ、コントラスト調整の違いを無視します。バイト単位の比較なら、失敗する場面です。',
      },
      {
        q: '記入内容の違う、同じフォームの2部は、混同されることがありますか？',
        a: 'これが、知っておく価値のある限界です。同じフォームの2部は、ほぼピクセル単位で似ていて、手書きや入力された少しの値だけが、それらを区別します。PDFにテキストレイヤーがある場合、VellumPDFはそれも比べ、テキストが違う2つのページは、まとめることを拒みます。OCRを一度も通していないスキャンでは、この保護はありません。その場合は、削除を確定する前に、サムネイルをご確認ください。',
      },
      {
        q: '重複のグループの中で、どのページが残されますか？',
        a: 'ドキュメントの順序で、最初に現れたものです。それ以降は、取り除く印が付いた状態で表示され、2部を残したいときは、各チェックボックスを、クリック1回で外せます。許容度のスライダーでは、さらに、「同一のページ」の範囲を、狭めたり広げたりできます。',
      },
      {
        q: '解析は、無料で、機密性が保たれますか？',
        a: 'はい。指紋の計算、グループ化、最終的なPDFの作成は、お使いのブラウザー内で行われ、どのページもサーバーに送られることはなく、アカウントの作成も不要です。',
      },
    ],
    uk: [
      {
        q: 'Як VellumPDF порівнює дві сторінки?',
        a: 'Він обчислює перцептивний відбиток: сторінка зменшується до мініатюри, перетворюється на частоти, і лише найнижчі з них (загальна структура сторінки, а не її деталі) дають 64-бітний підпис. Дві сторінки обʼєднуються, коли їхні підписи відрізняються лише кількома бітами. Цей метод ігнорує шум сканера, невеликий зсув чи інше налаштування контрасту там, де порівняння байт за байтом не спрацювало б.',
      },
      {
        q: 'Чи ризикують дві по-різному заповнені форми бути сплутаними?',
        a: 'Це обмеження, про яке слід знати. Два примірники однієї форми майже піксель у піксель схожі, їх розділяє лише кілька рукописних чи надрукованих значень. Коли PDF має текстовий шар, VellumPDF порівнює й його та відмовляється групувати дві сторінки, текст яких відрізняється. У скані, який ніколи не проходив OCR, такого захисту немає: тоді перегляньте мініатюри перед підтвердженням видалення.',
      },
      {
        q: 'Яка сторінка залишається в групі дублікатів?',
        a: 'Перше входження, у порядку документа. Наступні показуються позначеними, готовими до видалення, і кожен прапорець можна зняти одним натисканням, якщо Ви віддаєте перевагу залишити два примірники. Повзунок толерантності, крім того, дає змогу звузити чи розширити поняття «ідентичні сторінки».',
      },
      {
        q: 'Чи аналіз безкоштовний і конфіденційний?',
        a: 'Так. Обчислення відбитків, групування та створення остаточного PDF відбуваються у Вашому браузері, без передавання жодної сторінки на сервер і без облікового запису.',
      },
    ],
    ko: [
      {
        q: 'VellumPDF는 두 페이지를 어떻게 비교하나요?',
        a: '지각 지문을 계산합니다. 페이지를 작은 축소 이미지로 줄여 주파수로 변환하고, 가장 낮은 주파수, 즉 세부가 아니라 페이지의 전체 구조만으로 64비트 서명을 만듭니다. 두 서명이 몇 비트밖에 다르지 않으면 두 페이지가 묶입니다. 이 방식은 바이트 단위 비교로는 실패할 스캐너의 노이즈, 약간의 이동, 다른 대비 보정을 무시합니다.',
      },
      {
        q: '서로 다르게 작성된 두 양식이 혼동될 수 있나요?',
        a: '알아 두어야 할 한계입니다. 같은 양식의 두 사본은 픽셀 단위로 거의 똑같아 보이며, 손으로 쓰거나 입력한 몇몇 값만이 둘을 구별합니다. PDF에 텍스트 레이어가 있으면 VellumPDF는 그것도 비교하여, 텍스트가 다른 두 페이지는 묶기를 거부합니다. OCR을 거친 적이 없는 스캔본에서는 이 보호 장치가 없으므로, 삭제를 확정하기 전에 축소판을 확인하세요.',
      },
      {
        q: '중복 그룹에서는 어떤 페이지가 유지되나요?',
        a: '문서 순서상 첫 번째로 나오는 페이지입니다. 이후의 페이지는 제거 대상으로 표시되며, 두 사본을 모두 남기고 싶다면 각 체크 박스를 한 번 클릭하여 선택을 해제할 수 있습니다. 허용 오차 조절로 「동일한 페이지」의 범위를 좁히거나 넓힐 수도 있습니다.',
      },
      {
        q: '분석은 무료이며 비공개인가요?',
        a: '네. 지문 계산, 묶기, 최종 PDF 생성은 브라우저에서 이루어지며, 어떤 페이지도 서버로 전송되지 않고 계정을 만들 필요도 없습니다.',
      },
    ],
    ru: [
      {
        q: 'Как VellumPDF сравнивает две страницы?',
        a: 'Он вычисляет перцептивный отпечаток: страница сжимается до маленького изображения, преобразуется в частоты, и только самые низкие из них — общая структура страницы, а не её детали — дают 64-битную подпись. Две страницы объединяются, когда их подписи отличаются всего на несколько бит. Этот метод игнорирует шум сканера, лёгкий сдвиг или другую настройку контраста там, где побайтовое сравнение дало бы сбой.',
      },
      {
        q: 'Не рискуют ли две по-разному заполненные формы быть перепутаны?',
        a: 'Это ограничение, о котором нужно знать. Два экземпляра одной и той же формы почти пиксель в пиксель похожи; их различают лишь несколько рукописных или напечатанных значений. Когда у PDF есть текстовый слой, VellumPDF сравнивает и его и отказывается группировать две страницы с различающимся текстом. На скане, который никогда не распознавали, такой защиты нет: тогда просмотрите миниатюры перед подтверждением удаления.',
      },
      {
        q: 'Какая страница сохраняется в группе дубликатов?',
        a: 'Первое вхождение в порядке документа. Следующие показываются отмеченными, готовыми к удалению, и каждую отметку можно снять одним щелчком, если вы предпочитаете оставить два экземпляра. Кроме того, ползунок допуска позволяет сузить или расширить понятие «одинаковые страницы».',
      },
      {
        q: 'Анализ бесплатный и конфиденциальный?',
        a: 'Да. Вычисление отпечатков, группировка и создание итогового PDF происходят в вашем браузере, ни одна страница не передаётся на сервер, и аккаунт создавать не нужно.',
      },
    ],
    zh: [
      {
        q: 'VellumPDF 如何比较两个页面？',
        a: '它会计算一个感知指纹：页面被缩小成一张小图，转换为频率，只有最低的那些频率——页面的总体结构，而不是细节——才会得出一个 64 位的签名。当两个页面的签名只相差几位时，它们就被归在一起。这种方法会忽略扫描仪的噪点、轻微的偏移，或不同的对比度设置，而逐字节比较，在这些情形下会失败。',
      },
      {
        q: '填写内容不同的两份表格，有可能被混淆吗？',
        a: '这是需要了解的局限。同一份表格的两份副本，几乎逐像素都很相似，只有几个手写或打字的值把它们区分开来。当 PDF 有文字层时，VellumPDF 也会比较文字层，并拒绝把文字不同的两页归为一组。对于从未做过 OCR 的扫描件，就没有这道保险：这时，在确认删除之前，请逐一查看缩略图。',
      },
      {
        q: '在一组重复页中，会保留哪一页？',
        a: '保留第一次出现的页面，按文档中的顺序。其后的页面以已勾选的状态给出，随时可以移除，如果您更想保留两份，每个勾选框一次点击就能取消。此外，容差滑块可以收紧或放宽“相同页面”的概念。',
      },
      {
        q: '分析是免费且保密的吗？',
        a: '是的。指纹的计算、归组和最终 PDF 的生成，都在您的浏览器中进行，不会向服务器传输任何一页，也无需创建账号。',
      },
    ],
    pl: [
      {
        q: 'Jak VellumPDF porównuje dwie strony?',
        a: 'Oblicza odcisk percepcyjny: strona jest zmniejszana do miniaturowego obrazu, przekształcana na częstotliwości, a tylko najniższe z nich — ogólna struktura strony, a nie szczegóły — dają 64-bitową sygnaturę. Dwie strony są grupowane, gdy sygnatury różnią się o zaledwie kilka bitów. Ta metoda ignoruje szum skanera, lekkie przesunięcie albo inne ustawienie kontrastu, w przypadkach, w których porównanie bajt po bajcie by zawiodło.',
      },
      {
        q: 'Czy dwa formularze wypełnione w różny sposób mogą zostać pomylone?',
        a: 'To granica, o której warto wiedzieć. Dwa egzemplarze tego samego formularza wyglądają niemal identycznie piksel w piksel, a różnią je tylko niektóre odręczne albo wpisane wartości. Gdy plik PDF ma warstwę tekstu, VellumPDF porównuje też ją i odmawia zgrupowania dwóch stron, których tekst się różni. W skanie, który nigdy nie przeszedł przez OCR, tego zabezpieczenia nie ma: sprawdź więc miniatury przed zatwierdzeniem usunięcia.',
      },
      {
        q: 'Która strona jest zachowywana w grupie duplikatów?',
        a: 'Pierwsze wystąpienie, w kolejności dokumentu. Kolejne pojawiają się oznaczone, gotowe do usunięcia, a każde pole można odznaczyć jednym kliknięciem, jeśli wolisz zachować dwa egzemplarze. Regulator tolerancji pozwala ponadto zawęzić lub rozszerzyć pojęcie „identycznych stron”.',
      },
      {
        q: 'Czy analiza jest darmowa i poufna?',
        a: 'Tak. Obliczanie odcisków, grupowanie i tworzenie końcowego pliku PDF odbywają się w Twojej przeglądarce, bez przekazywania żadnej strony na serwer i bez konieczności zakładania konta.',
      },
    ],
    tr: [
      {
        q: 'VellumPDF iki sayfayı nasıl karşılaştırır?',
        a: 'Algısal bir parmak izi hesaplar: sayfa bir küçük resme indirgenir, frekanslara dönüştürülür ve yalnızca en düşük olanları — sayfanın ayrıntısı değil, genel yapısı — 64 bitlik bir imza üretir. İki sayfa, imzaları yalnızca birkaç bit farklıysa gruplanır. Bu yöntem, bayt bayt bir karşılaştırmanın başarısız olacağı tarayıcı gürültüsünü, hafif bir kaymayı veya farklı bir kontrast ayarını göz ardı eder.',
      },
      {
        q: 'Farklı doldurulmuş iki form karıştırılabilir mi?',
        a: 'Bilinmesi gereken sınır budur. Aynı formun iki nüshası neredeyse piksel piksel birbirine benzer, yalnızca birkaç elle yazılmış veya daktilo edilmiş değer onları ayırır. PDF’in bir metin katmanı olduğunda, VellumPDF bunu da karşılaştırır ve metni farklı olan iki sayfayı gruplamayı reddeder. Hiç OCR’den geçmemiş bir taramada bu güvence yoktur: silmeyi onaylamadan önce küçük resimleri gözden geçirin.',
      },
      {
        q: 'Bir kopya grubunda hangi sayfa tutulur?',
        a: 'Belgedeki sıraya göre ilk oluşum. Sonrakiler işaretli ve kaldırılmaya hazır olarak gösterilir, ve iki nüshayı tutmayı tercih ederseniz her kutu bir tıklamayla kaldırılabilir. Tolerans kaydırıcısı ayrıca «özdeş sayfalar» kavramını daraltmanıza veya genişletmenize olanak tanır.',
      },
      {
        q: 'Analiz ücretsiz ve gizli mi?',
        a: 'Evet. Parmak izlerinin hesaplanması, gruplama ve nihai PDF’in oluşturulması tarayıcınızda gerçekleşir, hiçbir sayfa bir sunucuya iletilmeden ve hesap oluşturmadan.',
      },
    ],
    id: [
      {
        q: 'Bagaimana VellumPDF membandingkan dua halaman?',
        a: 'Alat ini menghitung sidik jari perseptual: halaman diperkecil menjadi gambar mini, diubah menjadi frekuensi, dan hanya frekuensi terendah — struktur umum halaman, bukan detailnya — yang menghasilkan tanda tangan 64 bit. Dua halaman digabungkan ketika tanda tangannya hanya berbeda beberapa bit saja. Metode ini mengabaikan bising pemindai, sedikit pergeseran, atau pengaturan kontras yang berbeda, di mana perbandingan byte demi byte akan gagal.',
      },
      {
        q: 'Bisakah dua formulir yang diisi berbeda tertukar?',
        a: 'Ini batasan yang perlu diketahui. Dua salinan formulir yang sama terlihat hampir sama persis piksel demi piksel, hanya beberapa nilai tulisan tangan atau ketikan yang membedakannya. Ketika PDF memiliki lapisan teks, VellumPDF juga membandingkannya dan menolak mengelompokkan dua halaman yang teksnya berbeda. Pada hasil pindai yang belum pernah di-OCR, jaminan ini tidak ada: tinjau miniaturnya sebelum mengonfirmasi penghapusan.',
      },
      {
        q: 'Halaman mana yang dipertahankan dalam kelompok duplikat?',
        a: 'Kemunculan pertama, sesuai urutan dokumen. Kemunculan berikutnya ditampilkan tercentang, siap dihapus, dan setiap kotak dapat dibatalkan centangnya dengan satu klik jika Anda lebih memilih menyimpan dua salinan. Penggeser toleransi juga memungkinkan mempersempit atau memperluas pengertian «halaman identik».',
      },
      {
        q: 'Apakah analisis ini gratis dan rahasia?',
        a: 'Ya. Perhitungan sidik jari, pengelompokan, dan pembuatan PDF akhir berlangsung di peramban Anda, tanpa halaman apa pun dikirim ke server, dan tanpa perlu membuat akun.',
      },
    ],
    nl: [
      {
        q: 'Hoe vergelijkt VellumPDF twee pagina’s?',
        a: 'Hij berekent een perceptuele vingerafdruk: de pagina wordt teruggebracht tot een miniatuurafbeelding, omgezet in frequenties, en alleen de laagste — de algemene structuur van de pagina, niet de details — leveren een 64-bits handtekening op. Twee pagina’s worden gegroepeerd wanneer hun handtekeningen slechts enkele bits verschillen. Deze methode negeert scannerruis, een lichte verschuiving of een andere contrastinstelling, gevallen waarin een byte-voor-byte vergelijking zou falen.',
      },
      {
        q: 'Kunnen twee verschillend ingevulde formulieren met elkaar worden verward?',
        a: 'Dat is de grens die u moet kennen. Twee exemplaren van hetzelfde formulier lijken bijna pixel voor pixel op elkaar, en alleen enkele handgeschreven of getypte waarden onderscheiden ze. Heeft de PDF een tekstlaag, dan vergelijkt VellumPDF die ook en weigert hij twee pagina’s te groeperen waarvan de tekst verschilt. Bij een scan die nooit door OCR is gegaan, bestaat die bescherming niet: bekijk dan de miniaturen voordat u het verwijderen bevestigt.',
      },
      {
        q: 'Welke pagina wordt behouden in een groep duplicaten?',
        a: 'De eerste voorkomst, in de volgorde van het document. De volgende worden gemarkeerd getoond, klaar om te worden verwijderd, en elk vakje kan met één klik worden uitgevinkt als u liever twee exemplaren behoudt. De tolerantieregelaar maakt het bovendien mogelijk het begrip “identieke pagina’s” te verfijnen of te verruimen.',
      },
      {
        q: 'Is de analyse gratis en vertrouwelijk?',
        a: 'Ja. De berekening van de vingerafdrukken, het groeperen en het aanmaken van de uiteindelijke PDF gebeuren in uw browser, zonder dat er een pagina naar een server wordt verzonden, en zonder dat u een account hoeft aan te maken.',
      },
    ],
    vi: [
      {
        q: 'VellumPDF so sánh hai trang như thế nào?',
        a: 'Công cụ tính một dấu vân tay tri giác: trang được thu nhỏ thành một hình thu nhỏ, chuyển đổi sang miền tần số, và chỉ những tần số thấp nhất — cấu trúc tổng thể của trang, không phải chi tiết — tạo ra một chữ ký 64 bit. Hai trang được gộp lại khi chữ ký của chúng chỉ khác nhau vài bit. Phương pháp này bỏ qua nhiễu của máy scan, một độ lệch nhỏ hoặc một thiết lập tương phản khác, những trường hợp mà việc so sánh từng byte sẽ thất bại.',
      },
      {
        q: 'Hai biểu mẫu được điền khác nhau có nguy cơ bị nhầm là trùng lặp không?',
        a: 'Đây là giới hạn cần biết. Hai bản của cùng một biểu mẫu trông giống nhau gần như từng điểm ảnh, chỉ một vài giá trị viết tay hoặc đánh máy phân biệt chúng. Khi tệp PDF có một lớp văn bản, VellumPDF cũng so sánh lớp đó và từ chối gộp hai trang có nội dung văn bản khác nhau. Với một bản scan chưa từng qua OCR, cơ chế an toàn này không tồn tại: hãy xem lại các hình thu nhỏ trước khi xác nhận xóa.',
      },
      {
        q: 'Trang nào được giữ lại trong một nhóm bản trùng lặp?',
        a: 'Lần xuất hiện đầu tiên, theo thứ tự trong tài liệu. Các lần xuất hiện sau được hiển thị đã chọn sẵn, sẵn sàng để loại bỏ, và mỗi ô chọn có thể bỏ chọn chỉ bằng một cú nhấp nếu bạn muốn giữ lại cả hai bản. Thanh trượt dung sai còn cho phép thu hẹp hoặc nới rộng khái niệm «các trang giống hệt nhau».',
      },
      {
        q: 'Việc phân tích có miễn phí và bảo mật không?',
        a: 'Có. Việc tính dấu vân tay, gộp nhóm và tạo tệp PDF cuối cùng đều diễn ra ngay trong trình duyệt của bạn, không có trang nào được gửi đến máy chủ, và không cần tạo tài khoản.',
      },
    ],
  },

  redresser: {
    fr: [
      {
        q: 'Comment VellumPDF devine-t-il le sens d’une page scannée ?',
        a: 'En deux temps. Il mesure d’abord la façon dont l’encre se répartit sur la page : un texte horizontal fait alterner lignes encrées et interlignes vides, ce qui sépare les pages debout des pages couchées sans rien reconnaître. Pour distinguer ensuite une page à l’endroit d’une page renversée, la reconnaissance de texte lit une bande au milieu de la page dans les deux sens et garde celui où elle est la plus sûre — c’est la seule méthode qui s’est montrée fiable à l’essai. Quand la reconnaissance n’est pas disponible, VellumPDF corrige seulement l’axe et laisse la page telle quelle plutôt que de deviner.',
      },
      {
        q: 'La rotation dégrade-t-elle la qualité du scan ?',
        a: 'Non. La rotation est inscrite dans le PDF comme une consigne d’affichage : le contenu des pages n’est ni tourné pixel par pixel, ni rastérisé, ni recompressé. La netteté d’origine est conservée, le texte reste sélectionnable, et l’opération peut être défaite en appliquant la rotation inverse.',
      },
      {
        q: 'Pourquoi certaines pages restent-elles inchangées ?',
        a: 'Parce qu’elles n’offrent rien à mesurer. Une photo pleine page, une illustration, un aplat ou une page vierge ne comportent pas de lignes de texte : VellumPDF l’indique sur la vignette et laisse la page telle quelle plutôt que de deviner au hasard. Vous pouvez toujours la tourner vous-même en cliquant dessus.',
      },
      {
        q: 'La reconnaissance de texte télécharge-t-elle quelque chose ?',
        a: 'Non. Le moteur de reconnaissance et son modèle de langue sont servis depuis votre appareil, comme pour l’outil d’OCR de VellumPDF, et ils ne sont chargés que si une page en a réellement besoin. Sur un document dont les lignes suffisent à décider — le cas courant — la reconnaissance n’est jamais lancée.',
      },
      {
        q: 'VellumPDF redresse-t-il aussi un scan légèrement penché ?',
        a: 'Oui. Après avoir trouvé le sens de lecture, VellumPDF mesure la pente des lignes de texte, au vingtième de degré près, jusqu’à 15° de part et d’autre. La page est ensuite redressée en faisant pivoter son contenu dans le PDF lui-même : rien n’est transformé en image et le texte reste sélectionnable. Les coins du scan qui dépassent de la page sont rognés ; une case permet de désactiver cette correction.',
      },
    ],
    de: [
      {
        q: 'Wie erkennt VellumPDF die Ausrichtung einer gescannten Seite?',
        a: 'In zwei Schritten. Zuerst misst es, wie sich die Farbe über die Seite verteilt: Bei waagrechtem Text wechseln bedruckte Zeilen und leere Zwischenräume einander ab, was hochkant liegende von quer liegenden Seiten trennt, ohne etwas zu lesen. Um danach eine aufrechte von einer kopfstehenden Seite zu unterscheiden, liest die Texterkennung einen Streifen in der Seitenmitte in beiden Richtungen und behält die Richtung mit der höheren Zuverlässigkeit — die einzige Methode, die sich im Test als verlässlich erwiesen hat. Steht die Texterkennung nicht zur Verfügung, korrigiert VellumPDF nur die Achse und lässt die Seite lieber unverändert, als zu raten.',
      },
      {
        q: 'Leidet die Qualität des Scans unter der Drehung?',
        a: 'Nein. Die Drehung wird als Anzeigeanweisung in das PDF geschrieben: Der Seiteninhalt wird weder Pixel für Pixel gedreht noch gerastert oder neu komprimiert. Die ursprüngliche Schärfe bleibt erhalten, der Text bleibt auswählbar, und der Schritt lässt sich durch die Gegendrehung rückgängig machen.',
      },
      {
        q: 'Warum bleiben einige Seiten unverändert?',
        a: 'Weil sie nichts zu messen bieten. Ein seitenfüllendes Foto, eine Illustration, eine Farbfläche oder ein leeres Blatt enthalten keine Textzeilen: VellumPDF vermerkt das am Vorschaubild und lässt die Seite unverändert, statt zu raten. Sie können sie jederzeit selbst durch Anklicken drehen.',
      },
      {
        q: 'Lädt die Texterkennung etwas herunter?',
        a: 'Nein. Erkennungsmodul und Sprachmodell werden von Ihrem Gerät geliefert, wie bei der Texterkennung von VellumPDF, und sie werden nur geladen, wenn eine Seite sie tatsächlich braucht. Bei einem Dokument, dessen Zeilen zur Entscheidung genügen — dem Normalfall —, startet die Erkennung nie.',
      },
      {
        q: 'Richtet VellumPDF auch einen leicht schiefen Scan gerade?',
        a: 'Ja. Nachdem die Leserichtung feststeht, misst VellumPDF die Neigung der Textzeilen auf ein Zwanzigstelgrad genau, bis zu 15° in beide Richtungen. Danach wird die Seite gerade gerichtet, indem ihr Inhalt im PDF selbst gedreht wird: Nichts wird in ein Bild umgewandelt, und der Text bleibt markierbar. Ecken des Scans, die über die Seite hinausragen, werden beschnitten; ein Kästchen schaltet diese Korrektur aus.',
      },
    ],
    it: [
      {
        q: 'Come fa VellumPDF a indovinare il senso di una pagina scansionata?',
        a: 'In due tempi. Misura prima come l’inchiostro si distribuisce sulla pagina: un testo orizzontale alterna righe inchiostrate e interlinee vuote, il che separa le pagine dritte da quelle coricate senza leggere nulla. Per distinguere poi una pagina al verso giusto da una capovolta, il riconoscimento del testo legge una fascia al centro della pagina nei due sensi e tiene quello in cui è più sicuro: l’unico metodo che si è rivelato affidabile alla prova. Quando il riconoscimento non è disponibile, VellumPDF corregge solo l’asse e lascia la pagina com’è piuttosto che tirare a indovinare.',
      },
      {
        q: 'La rotazione degrada la qualità della scansione?',
        a: 'No. La rotazione è iscritta nel PDF come istruzione di visualizzazione: il contenuto delle pagine non viene ruotato pixel per pixel, né rasterizzato, né ricompresso. La nitidezza originale è conservata, il testo resta selezionabile e l’operazione può essere annullata applicando la rotazione inversa.',
      },
      {
        q: 'Perché alcune pagine restano invariate?',
        a: 'Perché non offrono nulla da misurare. Una foto a piena pagina, un’illustrazione, un fondo pieno o una pagina bianca non contengono righe di testo: VellumPDF lo segnala sull’anteprima e lascia la pagina tale e quale invece di tirare a indovinare. Può sempre ruotarla Lei stesso cliccandoci sopra.',
      },
      {
        q: 'Il riconoscimento del testo scarica qualcosa?',
        a: 'No. Il motore di riconoscimento e il suo modello linguistico sono serviti dal Suo dispositivo, come per lo strumento OCR di VellumPDF, e vengono caricati solo se una pagina ne ha davvero bisogno. In un documento in cui le righe bastano a decidere — il caso corrente — il riconoscimento non viene mai avviato.',
      },
      {
        q: 'VellumPDF raddrizza anche una scansione leggermente storta?',
        a: 'Sì. Dopo aver trovato il senso di lettura, VellumPDF misura l’inclinazione delle righe di testo con la precisione di un ventesimo di grado, fino a 15° in entrambe le direzioni. La pagina viene poi raddrizzata ruotandone il contenuto direttamente nel PDF: nulla viene trasformato in immagine e il testo resta selezionabile. Gli angoli della scansione che escono dalla pagina vengono ritagliati; una casella permette di disattivare questa correzione.',
      },
    ],
    en: [
      {
        q: 'How does VellumPDF work out which way up a scanned page is?',
        a: 'In two steps. It first measures how ink is spread across the page: horizontal text alternates inked lines with empty gaps, which separates upright pages from pages lying on their side without reading anything. To then tell an upright page from an upside-down one, text recognition reads a strip in the middle of the page both ways and keeps the direction it is most confident about — the only method that proved reliable in testing. When recognition is not available, VellumPDF corrects the axis only and leaves the page as it is rather than guess.',
      },
      {
        q: 'Does rotating degrade the quality of the scan?',
        a: 'No. The rotation is written into the PDF as a display instruction: page content is not turned pixel by pixel, rasterised or recompressed. The original sharpness is preserved, text stays selectable, and the change can be undone by applying the opposite rotation.',
      },
      {
        q: 'Why are some pages left unchanged?',
        a: 'Because they offer nothing to measure. A full-page photo, an illustration, a flat colour area or a blank sheet has no text lines: VellumPDF says so on the thumbnail and leaves the page alone rather than guessing. You can still turn it yourself by clicking on it.',
      },
      {
        q: 'Does the text recognition download anything?',
        a: 'No. The recognition engine and its language model are served from your own device, as they are for VellumPDF’s OCR tool, and they are loaded only if a page genuinely needs them. On a document whose text lines settle the question — the usual case — recognition never starts.',
      },
      {
        q: 'Does VellumPDF also fix a slightly tilted scan?',
        a: 'Yes. Once the reading direction is known, VellumPDF measures the slope of the text lines to a twentieth of a degree, up to 15° either way. The page is then straightened by rotating its content inside the PDF itself: nothing is turned into an image and the text stays selectable. Scan corners that stick out of the page are trimmed; a checkbox turns this correction off.',
      },
    ],
    es: [
      {
        q: '¿Cómo adivina VellumPDF la orientación de una página escaneada?',
        a: 'En dos fases. Primero mide cómo se distribuye la tinta sobre la página: un texto horizontal alterna líneas entintadas y espacios en blanco, lo que separa las páginas verticales de las tumbadas sin leer nada. Para distinguir después una página en el sentido correcto de una invertida, el reconocimiento de texto lee una franja en el centro de la página en ambos sentidos y conserva aquel en el que está más seguro — es el único método que ha demostrado ser fiable en las pruebas. Cuando el reconocimiento no está disponible, VellumPDF corrige solo el eje y deja la página tal cual en lugar de adivinar.',
      },
      {
        q: '¿La rotación degrada la calidad del escaneo?',
        a: 'No. La rotación se inscribe en el PDF como una instrucción de visualización: el contenido de las páginas no se gira píxel por píxel, ni se rasteriza, ni se recomprime. La nitidez original se conserva, el texto sigue siendo seleccionable, y la operación puede deshacerse aplicando la rotación inversa.',
      },
      {
        q: '¿Por qué algunas páginas permanecen sin cambios?',
        a: 'Porque no ofrecen nada que medir. Una foto a página completa, una ilustración, un color plano o una página en blanco no contienen líneas de texto: VellumPDF lo indica en la miniatura y deja la página tal cual en lugar de adivinar al azar. Siempre puede girarla usted mismo haciendo clic en ella.',
      },
      {
        q: '¿El reconocimiento de texto descarga algo?',
        a: 'No. El motor de reconocimiento y su modelo de idioma se sirven desde su propio dispositivo, igual que para la herramienta de OCR de VellumPDF, y solo se cargan si una página realmente los necesita. En un documento cuyas líneas bastan para decidir — el caso habitual — el reconocimiento nunca se activa.',
      },
      {
        q: '¿VellumPDF endereza también un escaneo ligeramente torcido?',
        a: 'Sí. Una vez hallado el sentido de lectura, VellumPDF mide la inclinación de las líneas de texto con una precisión de una vigésima de grado, hasta 15° en uno u otro sentido. Después endereza la página girando su contenido dentro del propio PDF: nada se convierte en imagen y el texto sigue siendo seleccionable. Las esquinas del escaneo que sobresalen de la página se recortan; una casilla permite desactivar esta corrección.',
      },
    ],
    pt: [
      {
        q: 'Como o VellumPDF adivinha a orientação de uma página digitalizada?',
        a: 'Em duas etapas. Primeiro ele mede como a tinta se distribui na página: um texto horizontal alterna linhas tintadas e espaços em branco, o que separa as páginas em pé das deitadas sem ler nada. Para distinguir depois uma página no sentido certo de uma invertida, o reconhecimento de texto lê uma faixa no centro da página nos dois sentidos e fica com aquele em que tem mais certeza — é o único método que se mostrou confiável nos testes. Quando o reconhecimento não está disponível, o VellumPDF corrige só o eixo e deixa a página como está em vez de adivinhar.',
      },
      {
        q: 'A rotação degrada a qualidade da digitalização?',
        a: 'Não. A rotação é registrada no PDF como uma instrução de exibição: o conteúdo das páginas não é girado pixel a pixel, nem rasterizado, nem recomprimido. A nitidez original é preservada, o texto continua selecionável, e a operação pode ser desfeita aplicando a rotação inversa.',
      },
      {
        q: 'Por que algumas páginas ficam sem mudanças?',
        a: 'Porque não oferecem nada a medir. Uma foto de página inteira, uma ilustração, um fundo chapado ou uma página em branco não têm linhas de texto: o VellumPDF indica isso na miniatura e deixa a página como está em vez de chutar. Você sempre pode girá-la manualmente clicando nela.',
      },
      {
        q: 'O reconhecimento de texto baixa alguma coisa?',
        a: 'Nada vem de fora: o motor de reconhecimento e o seu modelo de idioma são servidos pelo próprio VellumPDF, como na ferramenta de OCR, e só são carregados se uma página realmente precisar deles. Em um documento cujas linhas bastam para decidir — o caso habitual — o reconhecimento nunca é acionado.',
      },
      {
        q: 'O VellumPDF também endireita uma digitalização levemente torta?',
        a: 'Sim. Depois de encontrar o sentido de leitura, o VellumPDF mede a inclinação das linhas de texto com precisão de um vigésimo de grau, até 15° para qualquer lado. A página é então endireitada girando o seu conteúdo dentro do próprio PDF: nada é transformado em imagem e o texto continua selecionável. Os cantos da digitalização que saem da página são cortados; uma caixa de seleção permite desativar essa correção.',
      },
    ],
    hi: [
      {
        q: 'VellumPDF स्कैन किए पृष्ठ की दिशा का अंदाज़ा कैसे लगाता है?',
        a: 'दो चरणों में। पहले वह नापता है कि स्याही पृष्ठ पर कैसे बँटी है: क्षैतिज टेक्स्ट में स्याही वाली पंक्तियाँ और खाली पंक्ति-अंतर बारी-बारी से आते हैं, जो कुछ भी पहचाने बिना खड़े पृष्ठों को लेटे पृष्ठों से अलग कर देता है। फिर सीधे पृष्ठ को उलटे पृष्ठ से अलग करने के लिए, टेक्स्ट पहचान पृष्ठ के बीच की एक पट्टी को दोनों दिशाओं में पढ़ती है और वह दिशा रखती है जिसमें वह ज़्यादा निश्चित है — परीक्षण में यही एकमात्र भरोसेमंद तरीका निकला। जब पहचान उपलब्ध न हो, VellumPDF सिर्फ़ धुरी ठीक करता है और अंदाज़ा लगाने के बजाय पृष्ठ को जैसा है वैसा छोड़ देता है।',
      },
      {
        q: 'क्या घुमाव से स्कैन की गुणवत्ता घटती है?',
        a: 'नहीं। घुमाव PDF में एक डिस्प्ले-निर्देश के रूप में लिखा जाता है: पृष्ठों की सामग्री न पिक्सेल-दर-पिक्सेल घुमाई जाती है, न रास्टराइज़ होती है, न दोबारा कंप्रेस। मूल स्पष्टता बनी रहती है, टेक्स्ट चुनने योग्य रहता है, और उलटा घुमाव लगाकर इस क्रिया को पलटा जा सकता है।',
      },
      {
        q: 'कुछ पृष्ठ अपरिवर्तित क्यों रह जाते हैं?',
        a: 'क्योंकि उनमें नापने को कुछ नहीं होता। पूरे पृष्ठ की फ़ोटो, कोई चित्र, एक रंग का फैलाव या कोरा पृष्ठ टेक्स्ट की पंक्तियाँ नहीं रखते: VellumPDF थंबनेल पर यह बता देता है और बेतरतीब अंदाज़ा लगाने के बजाय पृष्ठ को जैसा है वैसा छोड़ देता है। आप उस पर क्लिक करके उसे हमेशा खुद घुमा सकते हैं।',
      },
      {
        q: 'क्या टेक्स्ट पहचान कुछ डाउनलोड करती है?',
        a: 'नहीं। पहचान इंजन और उसका भाषा मॉडल आपके डिवाइस से परोसे जाते हैं, जैसे VellumPDF के OCR टूल के लिए, और वे तभी लोड होते हैं जब किसी पृष्ठ को सचमुच उनकी ज़रूरत हो। जिस दस्तावेज़ में फ़ैसले के लिए पंक्तियाँ ही काफ़ी हों — आम मामला — उसमें पहचान कभी चलाई ही नहीं जाती।',
      },
      {
        q: 'क्या VellumPDF थोड़े तिरछे स्कैन को भी सीधा करता है?',
        a: 'हाँ। पढ़ने की दिशा तय होने के बाद VellumPDF पाठ की पंक्तियों का झुकाव डिग्री के बीसवें हिस्से तक मापता है, दोनों ओर 15° तक। फिर पृष्ठ की सामग्री को PDF के भीतर ही घुमाकर पृष्ठ सीधा किया जाता है: कुछ भी छवि में नहीं बदलता और पाठ चयन योग्य रहता है। पृष्ठ से बाहर निकले स्कैन के कोने काट दिए जाते हैं; एक चेकबॉक्स से यह सुधार बंद किया जा सकता है।',
      },
    ],
    ar: [
      {
        q: 'كيف يخمّن VellumPDF اتجاه صفحة ممسوحة ضوئيًا؟',
        a: 'على مرحلتين. يقيس أولًا طريقة توزع الحبر على الصفحة: فالنص الأفقي يناوب بين أسطر محبَّرة وفراغات بين الأسطر، وهذا يفصل الصفحات القائمة عن الصفحات المضطجعة دون التعرّف على أي شيء. ثم، للتمييز بين صفحة في وضعها وصفحة مقلوبة، يقرأ التعرّف على النص شريطًا في منتصف الصفحة في الاتجاهين ويحتفظ بالأكثر ثقة — وهي الطريقة الوحيدة التي أثبتت موثوقيتها في التجربة. وحين لا يتوفر التعرّف، يصحّح VellumPDF المحور فقط ويترك الصفحة كما هي بدل التخمين.',
      },
      {
        q: 'هل يُضعف التدوير جودة المسح الضوئي؟',
        a: 'لا. يُكتب التدوير في ملف PDF كتعليمة عرض: فلا يُدوَّر محتوى الصفحات بكسلًا ببكسل، ولا يُحوَّل إلى نقاط، ولا يُعاد ضغطه. وتبقى الحدّة الأصلية، ويبقى النص قابلًا للتحديد، ويمكن التراجع عن العملية بتطبيق التدوير العكسي.',
      },
      {
        q: 'لماذا تبقى بعض الصفحات دون تغيير؟',
        a: 'لأنها لا تقدّم شيئًا للقياس. فالصورة بحجم صفحة كاملة، أو الرسم التوضيحي، أو المساحة الصلبة، أو الصفحة الفارغة، لا تحتوي على أسطر نص: ويبيّن VellumPDF ذلك على الصورة المصغّرة ويترك الصفحة كما هي بدل التخمين العشوائي. ويمكنك دائمًا تدويرها بنفسك بالنقر عليها.',
      },
      {
        q: 'هل ينزّل التعرّف على النص شيئًا؟',
        a: 'لا. يُقدَّم محرك التعرّف ونموذج لغته من جهازك، كما في أداة OCR في VellumPDF، ولا يُحمَّلان إلا إذا احتاجتهما صفحة فعلًا. وفي مستند تكفي أسطره لاتخاذ القرار — وهي الحالة المعتادة — لا يُشغَّل التعرّف أبدًا.',
      },
      {
        q: 'هل يصحّح VellumPDF أيضًا المسح المائل قليلًا؟',
        a: 'نعم. بعد تحديد اتجاه القراءة، يقيس VellumPDF ميل أسطر النص بدقة جزء من عشرين من الدرجة، حتى 15° في كلا الاتجاهين. ثم تُعدَّل الصفحة بتدوير محتواها داخل ملف PDF نفسه: لا يُحوَّل شيء إلى صورة ويبقى النص قابلًا للتحديد. تُقصّ زوايا المسح التي تتجاوز الصفحة، ويمكن إيقاف هذا التصحيح بخانة اختيار.',
      },
    ],
    th: [
      {
        q: 'VellumPDF เดาทิศทางของหน้าที่สแกนอย่างไร',
        a: 'ในสองขั้นตอน ขั้นแรกวัดการกระจายของหมึกบนหน้า ข้อความแนวนอนทำให้บรรทัดที่มีหมึกสลับกับช่องว่างระหว่างบรรทัด ซึ่งแยกหน้าที่ตั้งออกจากหน้าที่นอนโดยไม่ต้องรู้จำสิ่งใด จากนั้นเพื่อแยกหน้าที่อยู่ในทิศถูกต้องออกจากหน้าที่กลับหัว การรู้จำข้อความอ่านแถบกลางของหน้าทั้งสองทิศทางและเลือกทิศที่มั่นใจกว่า ซึ่งเป็นวิธีเดียวที่ได้ผลน่าเชื่อถือในการทดลอง เมื่อไม่มีการรู้จำข้อความ VellumPDF จะแก้เฉพาะแกนและคงหน้าไว้ตามเดิม แทนที่จะเดา',
      },
      {
        q: 'การหมุนทำให้คุณภาพของภาพสแกนลดลงหรือไม่',
        a: 'ไม่ การหมุนถูกเขียนลงใน PDF เป็นคำสั่งการแสดงผล เนื้อหาของหน้าไม่ถูกหมุนทีละพิกเซล ไม่ถูกแรสเตอร์ไรซ์ และไม่ถูกบีบอัดซ้ำ ความคมชัดเดิมยังอยู่ ข้อความยังเลือกได้ และยกเลิกได้โดยใช้การหมุนกลับด้าน',
      },
      {
        q: 'ทำไมบางหน้าจึงไม่เปลี่ยนแปลง',
        a: 'เพราะไม่มีสิ่งใดให้วัด ภาพถ่ายเต็มหน้า ภาพประกอบ พื้นสีเดียว หรือหน้าว่าง ไม่มีบรรทัดข้อความ VellumPDF แจ้งบนภาพขนาดย่อและคงหน้านั้นไว้ตามเดิม แทนที่จะเดามั่ว คุณยังหมุนเองได้เสมอโดยคลิกที่หน้านั้น',
      },
      {
        q: 'การรู้จำข้อความดาวน์โหลดอะไรหรือไม่',
        a: 'ไม่ เครื่องมือรู้จำข้อความและโมเดลภาษาให้บริการจากอุปกรณ์ของคุณ เหมือนเครื่องมือ OCR ของ VellumPDF และโหลดเฉพาะเมื่อมีหน้าที่ต้องใช้จริง ๆ กับเอกสารที่บรรทัดก็ตัดสินได้เพียงพอ ซึ่งเป็นกรณีทั่วไป จะไม่เริ่มการรู้จำข้อความเลย',
      },
      {
        q: 'VellumPDF แก้ภาพสแกนที่เอียงเล็กน้อยได้ด้วยหรือไม่',
        a: 'ได้ เมื่อหาทิศทางการอ่านได้แล้ว VellumPDF จะวัดความเอียงของบรรทัดข้อความละเอียดถึงหนึ่งในยี่สิบองศา ได้ถึง 15° ทั้งสองทาง จากนั้นจึงปรับหน้าให้ตรงโดยหมุนเนื้อหาของหน้าภายในไฟล์ PDF เอง ไม่มีอะไรถูกแปลงเป็นภาพ และข้อความยังเลือกได้ มุมของภาพสแกนที่ล้นออกนอกหน้าจะถูกตัด และปิดการแก้ไขนี้ได้ด้วยช่องทำเครื่องหมาย',
      },
    ],
    ja: [
      {
        q: 'VellumPDFは、スキャンしたページの向きを、どうやって判別しますか？',
        a: '2つの段階です。まず、ページ上でインクがどう分布しているかを測ります。横書きのテキストは、インクのある行と空白の行が交互に並ぶので、何も読まずに、縦向きのページと横向きのページを分けられます。次に、正しい向きのページと逆さまのページを区別するために、文字認識が、ページの中央の帯を、両方の向きで読み取り、より確かなほうを採用します。テストで信頼できると確認できたのは、この方法だけです。認識が使えないときは、VellumPDFは、軸だけを補正し、推測せずに、ページをそのままにします。',
      },
      {
        q: '回転で、スキャンの画質は落ちますか？',
        a: 'いいえ。回転は、PDFに表示上の指示として記録されます。ページの内容が、ピクセル単位で回されることも、ラスター化されることも、再圧縮されることもありません。元の鮮明さは保たれ、テキストは選択できるままで、操作は、逆の回転を適用すれば、取り消せます。',
      },
      {
        q: '一部のページが、そのままになるのは、なぜですか？',
        a: '測るものがないからです。1ページ全面の写真、イラスト、ベタの背景、白紙のページには、テキストの行がありません。VellumPDFは、サムネイルにそのことを示し、当て推量はせずに、ページをそのままにします。そのページをクリックして、いつでも手で回せます。',
      },
      {
        q: '文字認識は、何かをダウンロードしますか？',
        a: '外部から来るものは、何もありません。認識エンジンとその言語モデルは、OCRツールと同じく、VellumPDF自身が提供し、ページが本当に必要としたときにだけ読み込まれます。行だけで判断がつくドキュメント（ふつうはこちらです）では、認識が呼び出されることは、決してありません。',
      },
      {
        q: 'VellumPDFはわずかに傾いたスキャンも補正できますか？',
        a: 'はい。読む向きを特定したあと、VellumPDFはテキスト行の傾きを0.05度単位で、左右それぞれ15度まで測定します。そのうえで、PDFの中でページの内容を回転させてまっすぐにします。画像には変換されず、テキストは選択可能なままです。ページからはみ出したスキャンの角は切り取られます。この補正はチェックボックスでオフにできます。',
      },
    ],
    uk: [
      {
        q: 'Як VellumPDF вгадує напрям відсканованої сторінки?',
        a: 'У два етапи. Спершу він вимірює, як фарба розподіляється по сторінці: горизонтальний текст чергує зафарбовані рядки й порожні міжрядки, що відокремлює стоячі сторінки від лежачих, нічого не розпізнаючи. Щоб потім відрізнити сторінку в правильному положенні від перевернутої, розпізнавання тексту читає смугу посередині сторінки в обох напрямах і зупиняється на тому, де воно найпевніше: це єдиний метод, що виявився надійним на практиці. Коли розпізнавання недоступне, VellumPDF виправляє лише вісь і залишає сторінку як є, а не вгадує.',
      },
      {
        q: 'Чи поворот погіршує якість скану?',
        a: 'Ні. Поворот записується в PDF як інструкція відображення: вміст сторінок не повертається піксель за пікселем, не растеризується й не стискається повторно. Початкова чіткість зберігається, текст залишається придатним для виділення, а операцію можна скасувати застосуванням зворотного повороту.',
      },
      {
        q: 'Чому деякі сторінки залишаються без змін?',
        a: 'Тому що їм нема чого вимірювати. Фото на всю сторінку, ілюстрація, суцільна заливка чи чиста сторінка не містять рядків тексту: VellumPDF вказує на це на мініатюрі й залишає сторінку як є, а не вгадує навмання. Ви завжди можете повернути її самі, натиснувши на неї.',
      },
      {
        q: 'Чи розпізнавання тексту щось завантажує?',
        a: 'Ні. Рушій розпізнавання та його мовна модель надходять із Вашого пристрою, як і для інструмента OCR VellumPDF, і завантажуються лише тоді, коли сторінці вони справді потрібні. На документі, рядків якого достатньо для рішення (звичайний випадок), розпізнавання ніколи не запускається.',
      },
      {
        q: 'Чи вирівнює VellumPDF і трохи перекошений скан?',
        a: 'Так. Визначивши напрямок читання, VellumPDF вимірює нахил рядків тексту з точністю до двадцятої частки градуса, до 15° в обидва боки. Потім сторінку вирівнюють, повертаючи її вміст у самому PDF: ніщо не перетворюється на зображення, а текст лишається виділюваним. Кути скану, що виходять за межі сторінки, обрізаються; цю корекцію можна вимкнути прапорцем.',
      },
    ],
    ko: [
      {
        q: 'VellumPDF는 스캔한 페이지의 방향을 어떻게 알아내나요?',
        a: '두 단계로 알아냅니다. 먼저 페이지에서 잉크가 어떻게 분포하는지 측정합니다. 가로 텍스트는 잉크가 칠해진 줄과 빈 공간이 교대로 나타나므로, 아무것도 읽지 않고도 세워진 페이지와 눕혀진 페이지를 구별할 수 있습니다. 그다음 올바른 방향의 페이지와 뒤집힌 페이지를 구별하기 위해, 텍스트 인식이 페이지 가운데의 띠를 양쪽 방향으로 읽고 더 확신이 드는 방향을 택합니다. 테스트에서 믿을 만하다고 입증된 유일한 방법입니다. 인식을 사용할 수 없을 때는 VellumPDF가 축만 바로잡고 추측하지 않은 채 페이지를 그대로 둡니다.',
      },
      {
        q: '회전하면 스캔 품질이 떨어지나요?',
        a: '아니요. 회전은 PDF에 표시 지침으로 기록됩니다. 페이지의 내용이 픽셀 단위로 회전되거나, 래스터화되거나, 다시 압축되지 않습니다. 원래의 선명도가 보존되고 텍스트를 계속 선택할 수 있으며, 반대 회전을 적용하면 작업을 되돌릴 수 있습니다.',
      },
      {
        q: '일부 페이지가 변경되지 않는 이유는 무엇인가요?',
        a: '측정할 것이 없기 때문입니다. 전면 사진, 일러스트, 단색 배경, 빈 페이지에는 텍스트 줄이 없으므로, VellumPDF는 축소판에 이를 표시하고 추측하지 않은 채 페이지를 그대로 둡니다. 페이지를 클릭하여 직접 회전하실 수는 언제든지 있습니다.',
      },
      {
        q: '텍스트 인식은 무언가를 내려받나요?',
        a: '밖에서 오는 것은 없습니다. 인식 엔진과 언어 모델은 OCR 도구와 마찬가지로 VellumPDF가 직접 제공하며, 페이지가 정말로 필요로 할 때만 불러옵니다. 줄만으로 방향을 결정할 수 있는 문서(일반적인 경우)에서는 인식이 전혀 실행되지 않습니다.',
      },
      {
        q: 'VellumPDF는 살짝 기울어진 스캔도 바로잡나요?',
        a: '네. 읽는 방향을 찾은 뒤 VellumPDF는 텍스트 줄의 기울기를 0.05도 단위로, 양쪽으로 최대 15도까지 측정합니다. 그런 다음 PDF 안에서 페이지 내용을 회전시켜 바로잡습니다. 이미지로 변환되지 않으며 텍스트는 그대로 선택할 수 있습니다. 페이지 밖으로 나간 스캔 모서리는 잘리며, 이 보정은 체크박스로 끌 수 있습니다.',
      },
    ],
    ru: [
      {
        q: 'Как VellumPDF угадывает направление отсканированной страницы?',
        a: 'В два этапа. Сначала он измеряет, как чернила распределены по странице: горизонтальный текст чередует строки с чернилами и пустые межстрочные промежутки, что отличает вертикальные страницы от лежащих, ничего не распознавая. Чтобы затем отличить страницу в нормальном положении от перевёрнутой, распознавание текста читает полосу посередине страницы в обоих направлениях и оставляет то, в котором оно увереннее, — это единственный метод, показавший надёжность на практике. Когда распознавание недоступно, VellumPDF исправляет только ось и оставляет страницу как есть, а не гадает.',
      },
      {
        q: 'Ухудшает ли поворот качество скана?',
        a: 'Нет. Поворот записывается в PDF как указание для отображения: содержимое страниц не поворачивается попиксельно, не растеризуется и не пережимается. Исходная чёткость сохраняется, текст остаётся выделяемым, а операцию можно отменить, применив обратный поворот.',
      },
      {
        q: 'Почему некоторые страницы остаются без изменений?',
        a: 'Потому что на них нечего измерять. Фотография на всю страницу, иллюстрация, сплошная заливка или пустая страница не содержат строк текста: VellumPDF указывает это на миниатюре и оставляет страницу как есть, а не гадает наугад. Вы всегда можете повернуть её сами, нажав на неё.',
      },
      {
        q: 'Загружает ли распознавание текста что-нибудь?',
        a: 'Нет. Движок распознавания и его языковая модель отдаются с вашего устройства, как и для инструмента OCR VellumPDF, и загружаются, только если какая-то страница в них действительно нуждается. На документе, где решить достаточно строк, — обычный случай — распознавание вообще не запускается.',
      },
      {
        q: 'Выравнивает ли VellumPDF слегка перекошенный скан?',
        a: 'Да. Определив направление чтения, VellumPDF измеряет наклон строк текста с точностью до двадцатой доли градуса, до 15° в обе стороны. Затем страница выравнивается поворотом её содержимого внутри самого PDF: ничего не превращается в изображение, а текст остаётся выделяемым. Углы скана, выходящие за пределы страницы, обрезаются; эту коррекцию можно отключить флажком.',
      },
    ],
    zh: [
      {
        q: 'VellumPDF 如何判断扫描页面的方向？',
        a: '分两步。它首先测量墨迹在页面上的分布：横排的文字，会让有墨迹的行与空白的行距交替出现，这样无需识别任何内容，就能区分竖放的页面和横放的页面。然后，为了区分正着的页面和倒着的页面，文字识别会朝两个方向读取页面中央的一条区域，并采用更有把握的那个方向——这是在试验中唯一被证明可靠的方法。如果无法使用文字识别，VellumPDF 只会校正轴向，让页面保持原样，而不是去猜测。',
      },
      {
        q: '旋转会降低扫描件的质量吗？',
        a: '不会。旋转是作为一条显示指令写入 PDF 的：页面的内容既不会被逐像素旋转，也不会被栅格化或重新压缩。原有的清晰度得以保留，文字仍可选中，而且这项操作可以通过应用相反的旋转来撤销。',
      },
      {
        q: '为什么有些页面保持不变？',
        a: '因为它们没有什么可以测量的。整页的照片、插图、纯色块或空白页，都没有文字行：VellumPDF 会在缩略图上标明这一点，并让页面保持原样，而不是随意去猜。您仍然可以点击它，自己旋转它。',
      },
      {
        q: '文字识别会下载什么东西吗？',
        a: '不会。识别引擎及其语言模型，与 VellumPDF 的 OCR 工具一样，是由您的设备提供的，而且只有当某一页确实需要时，才会加载。对于仅凭文字行就能判断的文档——这是常见的情形——识别从不会启动。',
      },
      {
        q: 'VellumPDF 也能校正略微歪斜的扫描件吗？',
        a: '可以。确定阅读方向后，VellumPDF 会以 0.05 度的精度测量文字行的倾斜，向两侧最多 15 度。随后在 PDF 内部旋转页面内容，把页面摆正：不会转换成图片，文字仍可选中。超出页面的扫描边角会被裁掉；可通过复选框关闭这项校正。',
      },
    ],
    pl: [
      {
        q: 'Jak VellumPDF odgaduje orientację zeskanowanej strony?',
        a: 'W dwóch etapach. Najpierw mierzy, jak tusz rozkłada się na stronie: poziomy tekst na przemian ma zadrukowane linie i białe odstępy, co odróżnia strony pionowe od poziomych bez czytania niczego. Aby potem odróżnić stronę we właściwym kierunku od odwróconej, rozpoznawanie tekstu odczytuje pasek na środku strony w obu kierunkach i wybiera ten, w którym ma większą pewność — to jedyna metoda, która okazała się wiarygodna w testach. Gdy rozpoznawanie nie jest dostępne, VellumPDF poprawia tylko oś i pozostawia stronę taką, jaka jest, zamiast zgadywać.',
      },
      {
        q: 'Czy obrót pogarsza jakość skanu?',
        a: 'Nie. Obrót jest zapisywany w pliku PDF jako instrukcja wyświetlania: treść stron nie jest obracana piksel po pikselu, ani rasteryzowana, ani rekompresowana. Oryginalna ostrość jest zachowana, tekst pozostaje zaznaczalny, a operację można cofnąć, stosując obrót odwrotny.',
      },
      {
        q: 'Dlaczego niektóre strony pozostają bez zmian?',
        a: 'Ponieważ nie dają nic do zmierzenia. Zdjęcie całej strony, ilustracja, jednolite tło albo pusta strona nie mają linii tekstu: VellumPDF wskazuje to na miniaturze i pozostawia stronę taką, jaka jest, zamiast zgadywać. Zawsze możesz obrócić ją ręcznie, klikając na nią.',
      },
      {
        q: 'Czy rozpoznawanie tekstu coś pobiera?',
        a: 'Nic nie pochodzi z zewnątrz: silnik rozpoznawania i jego model językowy są dostarczane przez sam VellumPDF, tak jak w narzędziu OCR, i są wczytywane tylko wtedy, gdy strona naprawdę ich potrzebuje. W dokumencie, w którym wystarczają same linie — zwykły przypadek — rozpoznawanie nigdy nie jest uruchamiane.',
      },
      {
        q: 'Czy VellumPDF prostuje też lekko przekrzywiony skan?',
        a: 'Tak. Po ustaleniu kierunku czytania VellumPDF mierzy nachylenie wierszy tekstu z dokładnością do jednej dwudziestej stopnia, do 15° w każdą stronę. Następnie prostuje stronę, obracając jej treść w samym pliku PDF: nic nie jest zamieniane na obraz, a tekst pozostaje zaznaczalny. Rogi skanu wychodzące poza stronę są przycinane; tę korektę można wyłączyć polem wyboru.',
      },
    ],
    tr: [
      {
        q: 'VellumPDF taranmış bir sayfanın yönünü nasıl tahmin eder?',
        a: 'İki aşamada. Önce mürekkebin sayfaya nasıl dağıldığını ölçer: yatay bir metin, mürekkepli satırları boş aralıklarla değiştirir, bu da hiçbir şey okumadan dik sayfaları yatık sayfalardan ayırır. Ardından doğru yönü ters yönden ayırt etmek için, metin tanıma sayfanın ortasındaki bir şeridi her iki yönde de okur ve en emin olduğu yönü tutar — testte güvenilir olduğu kanıtlanan tek yöntem. Tanıma kullanılamadığında, VellumPDF yalnızca ekseni düzeltir ve tahmin etmek yerine sayfayı olduğu gibi bırakır.',
      },
      {
        q: 'Döndürme taramanın kalitesini düşürür mü?',
        a: 'Hayır. Döndürme, PDF’e bir görüntüleme talimatı olarak yazılır: sayfa içeriği piksel piksel döndürülmez, rasterize edilmez veya yeniden sıkıştırılmaz. Orijinal netlik korunur, metin seçilebilir kalır ve işlem, ters döndürme uygulanarak geri alınabilir.',
      },
      {
        q: 'Bazı sayfalar neden değişmeden kalır?',
        a: 'Çünkü ölçülecek hiçbir şey sunmazlar. Tam sayfa bir fotoğraf, bir çizim, düz bir renk alanı veya boş bir sayfa metin satırı içermez: VellumPDF bunu küçük resimde belirtir ve tahmin etmek yerine sayfayı olduğu gibi bırakır. Üzerine tıklayarak her zaman kendiniz döndürebilirsiniz.',
      },
      {
        q: 'Metin tanıma bir şey indiriyor mu?',
        a: 'Dışarıdan hiçbir şey gelmez: tanıma motoru ve dil modeli, OCR aracında olduğu gibi, VellumPDF’in kendisi tarafından sunulur ve yalnızca bir sayfa gerçekten ihtiyaç duyarsa yüklenir. Satırların karar vermeye yettiği bir belgede — yaygın durum — tanıma hiçbir zaman başlatılmaz.',
      },
      {
        q: 'VellumPDF hafif eğik bir taramayı da düzeltir mi?',
        a: 'Evet. Okuma yönünü bulduktan sonra VellumPDF, metin satırlarının eğimini derecenin yirmide biri hassasiyetle, iki yöne de 15°’ye kadar ölçer. Ardından sayfayı, içeriğini PDF’in içinde döndürerek düzeltir: hiçbir şey görüntüye dönüştürülmez ve metin seçilebilir kalır. Sayfanın dışına taşan tarama köşeleri kırpılır; bu düzeltme bir onay kutusuyla kapatılabilir.',
      },
    ],
    id: [
      {
        q: 'Bagaimana VellumPDF menebak arah halaman hasil pindai?',
        a: 'Dalam dua tahap. Pertama, alat ini mengukur bagaimana tinta tersebar di halaman: teks horizontal membuat baris bertinta dan spasi antarbaris kosong berselang-seling, yang memisahkan halaman tegak dari halaman miring tanpa mengenali apa pun. Untuk kemudian membedakan halaman yang benar dari halaman terbalik, pengenalan teks membaca satu jalur di tengah halaman dalam kedua arah dan mempertahankan arah yang paling meyakinkan — inilah satu-satunya metode yang terbukti andal saat diuji. Ketika pengenalan tidak tersedia, VellumPDF hanya memperbaiki sumbunya dan membiarkan halaman apa adanya alih-alih menebak.',
      },
      {
        q: 'Apakah rotasi menurunkan kualitas hasil pindai?',
        a: 'Tidak. Rotasi dituliskan dalam PDF sebagai instruksi tampilan: isi halaman tidak diputar piksel demi piksel, tidak dirasterisasi, tidak dikompresi ulang. Ketajaman asli dipertahankan, teks tetap dapat dipilih, dan operasi ini dapat dibatalkan dengan menerapkan rotasi kebalikannya.',
      },
      {
        q: 'Mengapa beberapa halaman tetap tidak berubah?',
        a: 'Karena halaman itu tidak menawarkan apa pun untuk diukur. Foto satu halaman penuh, ilustrasi, warna datar, atau halaman kosong tidak memiliki baris teks: VellumPDF menandainya pada miniatur dan membiarkan halaman apa adanya alih-alih menebak sembarangan. Anda tetap dapat memutarnya sendiri dengan mengklik halaman tersebut.',
      },
      {
        q: 'Apakah pengenalan teks mengunduh sesuatu?',
        a: 'Tidak. Mesin pengenalan dan model bahasanya disajikan dari perangkat Anda, seperti pada alat OCR VellumPDF, dan hanya dimuat jika suatu halaman benar-benar memerlukannya. Pada dokumen yang barisnya sudah cukup untuk memutuskan — kasus yang umum — pengenalan tidak pernah dijalankan.',
      },
      {
        q: 'Apakah VellumPDF juga meluruskan hasil pindai yang sedikit miring?',
        a: 'Ya. Setelah arah baca ditemukan, VellumPDF mengukur kemiringan baris teks hingga ketelitian seperdua puluh derajat, sampai 15° ke kedua arah. Halaman kemudian diluruskan dengan memutar isinya di dalam PDF itu sendiri: tidak ada yang diubah menjadi gambar dan teks tetap dapat dipilih. Sudut pindaian yang keluar dari halaman dipotong; koreksi ini dapat dimatikan lewat kotak centang.',
      },
    ],
    nl: [
      {
        q: 'Hoe raadt VellumPDF de oriëntatie van een gescande pagina?',
        a: 'In twee stappen. Eerst meet hij hoe de inkt over de pagina is verdeeld: horizontale tekst wisselt bedrukte regels af met lege tussenruimtes, waardoor staande pagina’s van liggende worden onderscheiden zonder iets te lezen. Om vervolgens een pagina in de juiste stand te onderscheiden van een omgekeerde, leest de tekstherkenning een strook in het midden van de pagina in beide richtingen en houdt de richting aan waarin hij het zekerst is — dit is de enige methode die in tests betrouwbaar bleek. Is de tekstherkenning niet beschikbaar, dan corrigeert VellumPDF alleen de as en laat hij de pagina zoals ze is in plaats van te gokken.',
      },
      {
        q: 'Tast het draaien de kwaliteit van de scan aan?',
        a: 'Nee. De rotatie wordt in de PDF vastgelegd als een weergave-instructie: de inhoud van de pagina’s wordt niet pixel voor pixel gedraaid, niet gerasterd en niet opnieuw gecomprimeerd. De oorspronkelijke scherpte blijft behouden, de tekst blijft selecteerbaar, en de bewerking kan ongedaan worden gemaakt door de omgekeerde rotatie toe te passen.',
      },
      {
        q: 'Waarom blijven sommige pagina’s onveranderd?',
        a: 'Omdat ze niets bieden om te meten. Een foto van een volledige pagina, een illustratie, een effen achtergrond of een lege pagina hebben geen tekstregels: VellumPDF geeft dit aan in de miniatuur en laat de pagina zoals ze is in plaats van te gokken. U kunt haar altijd handmatig draaien door erop te klikken.',
      },
      {
        q: 'Downloadt de tekstherkenning iets?',
        a: 'Er komt niets van buitenaf: de herkenningsmotor en het taalmodel worden door VellumPDF zelf geleverd, net als bij de OCR-tool, en worden alleen geladen als een pagina ze echt nodig heeft. Bij een document waarvan de regels voldoende zijn om te beslissen — het gebruikelijke geval — wordt de tekstherkenning nooit ingeschakeld.',
      },
      {
        q: 'Zet VellumPDF ook een licht scheve scan recht?',
        a: 'Ja. Zodra de leesrichting bekend is, meet VellumPDF de helling van de tekstregels tot op een twintigste graad, tot 15° naar beide kanten. Daarna wordt de pagina rechtgezet door de inhoud in de PDF zelf te draaien: niets wordt omgezet in een afbeelding en de tekst blijft selecteerbaar. Hoeken van de scan die buiten de pagina steken, worden bijgesneden; met een selectievakje schakelt u deze correctie uit.',
      },
    ],
    vi: [
      {
        q: 'VellumPDF đoán hướng của một trang đã scan như thế nào?',
        a: 'Qua hai bước. Trước tiên, công cụ đo cách mực phân bố trên trang: văn bản nằm ngang tạo ra sự luân phiên giữa các dòng có mực và khoảng trống giữa dòng, điều này phân biệt trang đứng với trang nằm ngang mà không cần đọc bất cứ điều gì. Để phân biệt tiếp một trang đúng chiều với một trang bị lộn ngược, tính năng nhận dạng văn bản đọc một dải ở giữa trang theo cả hai chiều và giữ lại chiều nào nó tự tin nhất — đây là phương pháp duy nhất được chứng minh đáng tin cậy khi thử nghiệm. Khi tính năng nhận dạng không khả dụng, VellumPDF chỉ chỉnh trục và giữ nguyên trang thay vì đoán mò.',
      },
      {
        q: 'Việc xoay trang có làm giảm chất lượng bản scan không?',
        a: 'Không. Việc xoay được ghi vào tệp PDF như một chỉ dẫn hiển thị: nội dung trang không bị xoay từng điểm ảnh, không bị rasterize, cũng không bị nén lại. Độ nét gốc được giữ nguyên, văn bản vẫn có thể chọn được, và thao tác này có thể hoàn tác bằng cách áp dụng chiều xoay ngược lại.',
      },
      {
        q: 'Vì sao một số trang vẫn giữ nguyên không đổi?',
        a: 'Vì chúng không có gì để đo. Một bức ảnh chiếm trọn trang, một hình minh họa, một mảng màu phẳng hay một trang trắng đều không có dòng văn bản nào: VellumPDF ghi rõ điều này trên hình thu nhỏ và giữ nguyên trang thay vì đoán mò. Bạn vẫn luôn có thể tự xoay trang bằng cách nhấp vào đó.',
      },
      {
        q: 'Tính năng nhận dạng văn bản có tải xuống thứ gì không?',
        a: 'Không. Bộ máy nhận dạng và mô hình ngôn ngữ của nó được phục vụ ngay từ thiết bị của bạn, giống như với công cụ OCR của VellumPDF, và chúng chỉ được tải khi một trang thực sự cần đến. Với một tài liệu mà các dòng văn bản đã đủ để quyết định — trường hợp thường gặp — tính năng nhận dạng không bao giờ được kích hoạt.',
      },
      {
        q: 'VellumPDF có chỉnh thẳng được bản quét hơi nghiêng không?',
        a: 'Có. Sau khi xác định hướng đọc, VellumPDF đo độ nghiêng của các dòng chữ với độ chính xác một phần hai mươi độ, tối đa 15° về mỗi phía. Sau đó trang được chỉnh thẳng bằng cách xoay nội dung ngay trong tệp PDF: không có gì bị chuyển thành ảnh và văn bản vẫn chọn được. Các góc bản quét lòi ra ngoài trang sẽ bị cắt; có thể tắt việc chỉnh này bằng một ô đánh dấu.',
      },
    ],
  },
}
