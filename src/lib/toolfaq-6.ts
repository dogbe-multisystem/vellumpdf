import type { Lang } from './i18n'
import type { ToolFaqEntry } from './toolfaq-1'

/**
 * FAQ des outils d'impression professionnelle ajoutés en 2026 : les nouvelles
 * dispositions du livret (6/8/9/16 pages), « Imprimer en poster » et
 * « Préparer pour l'imprimerie ». La clé `livret` ne porte ici que les
 * questions ajoutées par cette évolution — l'orchestrateur les fusionne avec
 * les questions déjà présentes dans toolfaq-1.ts, à la même clé.
 */
export const toolFaq6: Record<string, Partial<Record<Lang, ToolFaqEntry[]>>> = {
  livret: {
    fr: [
      {
        q: 'Puis-je imprimer 6, 8, 9 ou 16 pages sur une seule feuille ?',
        a: 'Oui, en plus des dispositions classiques à deux ou quatre pages, l’outil propose des grilles à 6, 8, 9 et 16 pages par feuille, avec un choix de format de feuille (A4, A3, Letter) et d’orientation. La grille à 6 ou 8 pages s’adapte automatiquement à l’orientation choisie.',
      },
      {
        q: 'À quoi servent la gouttière et le cadre autour de chaque page ?',
        a: 'La gouttière ajoute un espace réglable entre les cases de la grille, en plus de la marge extérieure — pratique pour laisser de la place à une reliure ou à la découpe. Le cadre fin, optionnel, trace le contour de chaque case pour guider un massicot ou des ciseaux.',
      },
    ],
    de: [
      {
        q: 'Kann ich 6, 8, 9 oder 16 Seiten auf ein einziges Blatt drucken?',
        a: 'Ja, neben den klassischen Anordnungen mit zwei oder vier Seiten bietet das Werkzeug Raster mit 6, 8, 9 und 16 Seiten pro Blatt, mit wählbarem Blattformat (A4, A3, Letter) und Ausrichtung. Das Raster mit 6 oder 8 Seiten passt sich automatisch der gewählten Ausrichtung an.',
      },
      {
        q: 'Wozu dienen der Steg und der Rahmen um jede Seite?',
        a: 'Der Steg fügt zusätzlich zum Aussenrand einen einstellbaren Abstand zwischen den Feldern des Rasters ein — nützlich, um Platz für eine Bindung oder den Zuschnitt zu lassen. Der dünne, optionale Rahmen zeichnet den Umriss jedes Feldes, als Hilfslinie für einen Schneideschnitt oder eine Schere.',
      },
    ],
    it: [
      {
        q: 'Posso stampare 6, 8, 9 o 16 pagine su un solo foglio?',
        a: 'Sì, oltre alle disposizioni classiche a due o quattro pagine, lo strumento propone griglie a 6, 8, 9 e 16 pagine per foglio, con una scelta di formato del foglio (A4, A3, Letter) e di orientamento. La griglia a 6 o 8 pagine si adatta automaticamente all’orientamento scelto.',
      },
      {
        q: 'A cosa servono lo spazio interno e la cornice attorno a ogni pagina?',
        a: 'Lo spazio interno aggiunge, oltre al margine esterno, una distanza regolabile tra le celle della griglia — utile per lasciare spazio a una rilegatura o al taglio. La sottile cornice, facoltativa, traccia il contorno di ogni cella come guida per un taglierino o delle forbici.',
      },
    ],
    en: [
      {
        q: 'Can I print 6, 8, 9 or 16 pages on a single sheet?',
        a: 'Yes, in addition to the classic two- or four-page layouts, the tool offers grids of 6, 8, 9 and 16 pages per sheet, with a choice of sheet format (A4, A3, Letter) and orientation. The 6- and 8-page grids automatically adapt to the chosen orientation.',
      },
      {
        q: 'What are the gutter and the frame around each page for?',
        a: 'The gutter adds an adjustable gap between the grid cells, on top of the outer margin — useful to leave room for binding or cutting. The optional thin frame traces the outline of each cell, as a cutting guide for a paper cutter or scissors.',
      },
    ],
    es: [
      {
        q: '¿Puedo imprimir 6, 8, 9 o 16 páginas en una sola hoja?',
        a: 'Sí, además de las disposiciones clásicas de dos o cuatro páginas, la herramienta ofrece cuadrículas de 6, 8, 9 y 16 páginas por hoja, con una elección de formato de hoja (A4, A3, Letter) y de orientación. La cuadrícula de 6 u 8 páginas se adapta automáticamente a la orientación elegida.',
      },
      {
        q: '¿Para qué sirven el canalón y el marco alrededor de cada página?',
        a: 'El canalón añade un espacio ajustable entre las celdas de la cuadrícula, además del margen exterior — útil para dejar sitio a una encuadernación o al corte. El marco fino, opcional, traza el contorno de cada celda para guiar una guillotina o unas tijeras.',
      },
    ],
    pt: [
      {
        q: 'Posso imprimir 6, 8, 9 ou 16 páginas em uma única folha?',
        a: 'Sim, além das disposições clássicas de duas ou quatro páginas, a ferramenta oferece grades de 6, 8, 9 e 16 páginas por folha, com escolha do formato da folha (A4, A3, Letter) e da orientação. A grade de 6 ou 8 páginas se adapta automaticamente à orientação escolhida.',
      },
      {
        q: 'Para que servem a medianiz e a moldura em volta de cada página?',
        a: 'A medianiz acrescenta um espaço ajustável entre as células da grade, além da margem externa — útil para deixar lugar para uma encadernação ou para o corte. A moldura fina, opcional, traça o contorno de cada célula para guiar uma guilhotina ou uma tesoura.',
      },
    ],
    hi: [
      {
        q: 'क्या मैं एक ही शीट पर 6, 8, 9 या 16 पृष्ठ प्रिंट कर सकता हूँ?',
        a: 'हाँ, दो या चार पृष्ठों वाले पारंपरिक लेआउट के अलावा, टूल प्रति शीट 6, 8, 9 और 16 पृष्ठों के ग्रिड देता है, शीट के आकार (A4, A3, Letter) और ओरिएंटेशन के चुनाव के साथ। 6 या 8 पृष्ठों वाला ग्रिड चुने हुए ओरिएंटेशन के अनुसार अपने आप ढल जाता है।',
      },
      {
        q: 'हर पृष्ठ के चारों ओर गटर और फ़्रेम किसलिए हैं?',
        a: 'गटर बाहरी हाशिये के अलावा ग्रिड के खानों के बीच एक बदली जा सकने वाली जगह जोड़ता है — जिल्द या काटने के लिए जगह छोड़ने में सुविधाजनक। पतला फ़्रेम, जो वैकल्पिक है, हर खाने की रूपरेखा खींचता है ताकि कटर या कैंची को राह मिले।',
      },
    ],
    ar: [
      {
        q: 'هل يمكنني طباعة 6 أو 8 أو 9 أو 16 صفحة على ورقة واحدة؟',
        a: 'نعم، إضافة إلى التخطيطات الكلاسيكية بصفحتين أو أربع، تقترح الأداة شبكات من 6 و8 و9 و16 صفحة في الورقة، مع اختيار مقاس الورقة (A4 أو A3 أو Letter) والاتجاه. وتتكيف شبكة 6 أو 8 صفحات تلقائيًا مع الاتجاه المختار.',
      },
      {
        q: 'ما فائدة المسافة بين الصفحات والإطار حول كل صفحة؟',
        a: 'تضيف المسافة بين الصفحات فراغًا قابلًا للضبط بين خانات الشبكة، إضافة إلى الهامش الخارجي — وهي عملية لترك مساحة للتجليد أو للقص. ويرسم الإطار الرفيع الاختياري حدود كل خانة لإرشاد المقص أو آلة القص.',
      },
    ],
    th: [
      {
        q: 'พิมพ์ 6, 8, 9 หรือ 16 หน้าบนกระดาษแผ่นเดียวได้หรือไม่',
        a: 'ได้ นอกเหนือจากการจัดวางแบบสองหรือสี่หน้าแบบดั้งเดิม เครื่องมือมีตาราง 6, 8, 9 และ 16 หน้าต่อแผ่น พร้อมตัวเลือกขนาดแผ่น (A4, A3, Letter) และทิศทาง ตาราง 6 หรือ 8 หน้าปรับตามทิศทางที่เลือกโดยอัตโนมัติ',
      },
      {
        q: 'ระยะห่างระหว่างหน้าและกรอบรอบแต่ละหน้ามีไว้ทำอะไร',
        a: 'ระยะห่างเพิ่มช่องว่างที่ปรับได้ระหว่างช่องของตาราง นอกเหนือจากระยะขอบด้านนอก เหมาะสำหรับเว้นที่ไว้เข้าเล่มหรือตัด กรอบบางที่เลือกใช้ได้จะวาดเส้นรอบแต่ละช่องเพื่อเป็นแนวทางสำหรับเครื่องตัดกระดาษหรือกรรไกร',
      },
    ],
    ja: [
      {
        q: '1枚の用紙に、6、8、9、16ページを印刷できますか？',
        a: 'はい。2ページや4ページの定番のレイアウトに加えて、ツールは、1枚あたり6、8、9、16ページのグリッドを用意しています。用紙サイズ（A4、A3、Letter）と向きを選べます。6ページや8ページのグリッドは、選んだ向きに自動で合わせます。',
      },
      {
        q: '各ページの周囲の間隔（ガター）と枠は、何のためにありますか？',
        a: '間隔は、外側の余白に加えて、グリッドのセルの間に、調整できる空きを入れます。製本や裁断のための場所を残すのに便利です。任意の細い枠は、各セルの輪郭を描き、断裁機やはさみの目安にします。',
      },
    ],
    uk: [
      {
        q: 'Чи можна надрукувати 6, 8, 9 чи 16 сторінок на одному аркуші?',
        a: 'Так, окрім класичних розташувань по дві чи чотири сторінки, інструмент пропонує сітки з 6, 8, 9 і 16 сторінок на аркуші, із вибором формату аркуша (A4, A3, Letter) та орієнтації. Сітка з 6 чи 8 сторінок автоматично підлаштовується під обрану орієнтацію.',
      },
      {
        q: 'Навіщо потрібні проміжок і рамка навколо кожної сторінки?',
        a: 'Проміжок додає налаштовуваний простір між клітинками сітки, на додачу до зовнішнього поля: зручно, щоб залишити місце для оправи чи розрізання. Тонка рамка, необовʼязкова, окреслює контур кожної клітинки, щоб скеровувати гільйотину чи ножиці.',
      },
    ],
    ko: [
      {
        q: '한 장에 6, 8, 9 또는 16페이지를 인쇄할 수 있나요?',
        a: '네, 두 페이지나 네 페이지의 일반적인 배치 외에 한 장에 6, 8, 9, 16페이지를 배치하는 격자를 제공하며, 용지 크기(A4, A3, Letter)와 방향을 선택할 수 있습니다. 6페이지나 8페이지 격자는 선택한 방향에 자동으로 맞춰집니다.',
      },
      {
        q: '각 페이지 둘레의 간격과 테두리는 어떤 용도인가요?',
        a: '간격은 바깥 여백과 별도로 격자 칸 사이에 조절할 수 있는 공간을 추가합니다. 제본이나 재단을 위한 공간을 남겨 두는 데 유용합니다. 선택 사항인 가는 테두리는 각 칸의 윤곽을 그려 재단기나 가위의 기준이 됩니다.',
      },
    ],
    ru: [
      {
        q: 'Можно ли напечатать 6, 8, 9 или 16 страниц на одном листе?',
        a: 'Да, помимо классических раскладок по две или четыре страницы, инструмент предлагает сетки по 6, 8, 9 и 16 страниц на листе с выбором формата листа (A4, A3, Letter) и ориентации. Сетка из 6 или 8 страниц автоматически подстраивается под выбранную ориентацию.',
      },
      {
        q: 'Для чего нужны промежуток и рамка вокруг каждой страницы?',
        a: 'Промежуток добавляет настраиваемое расстояние между ячейками сетки, помимо внешнего поля, — удобно, чтобы оставить место для переплёта или нарезки. Тонкая рамка, необязательная, очерчивает контур каждой ячейки, чтобы направлять резак или ножницы.',
      },
    ],
    zh: [
      {
        q: '我可以在一张纸上打印 6、8、9 或 16 页吗？',
        a: '可以，除了常见的两页或四页版式之外，工具还提供每张纸 6、8、9 和 16 页的网格，可选纸张尺寸（A4、A3、Letter）和方向。6 页或 8 页的网格，会自动适应所选的方向。',
      },
      {
        q: '每页周围的间隙和边框有什么用？',
        a: '间隙会在网格的单元之间，除了外侧的页边距之外，增加一段可调的间距——便于为装订或裁切留出空间。可选的细边框，会勾出每个单元的轮廓，为裁纸刀或剪刀提供指引。',
      },
    ],
    pl: [
      {
        q: 'Czy mogę wydrukować 6, 8, 9 lub 16 stron na jednym arkuszu?',
        a: 'Tak, oprócz klasycznych układów dwóch lub czterech stron, narzędzie oferuje siatki 6, 8, 9 i 16 stron na arkusz, z wyborem formatu arkusza (A4, A3, Letter) i orientacji. Siatka 6 lub 8 stron dostosowuje się automatycznie do wybranej orientacji.',
      },
      {
        q: 'Do czego służą spad wewnętrzny i ramka wokół każdej strony?',
        a: 'Spad wewnętrzny dodaje regulowany odstęp między komórkami siatki, oprócz zewnętrznego marginesu — przydatny, aby zostawić miejsce na oprawę albo na cięcie. Cienka ramka, opcjonalna, rysuje kontur każdej komórki, aby ułatwić prowadzenie gilotyny albo nożyczek.',
      },
    ],
    tr: [
      {
        q: 'Tek bir yaprağa 6, 8, 9 veya 16 sayfa yazdırabilir miyim?',
        a: 'Evet, klasik iki veya dört sayfalık düzenlere ek olarak, araç yaprak başına 6, 8, 9 ve 16 sayfalık ızgaralar sunar, seçilecek yaprak biçimi (A4, A3, Letter) ve yönlendirmeyle birlikte. 6 veya 8 sayfalık ızgara, seçilen yönlendirmeye otomatik olarak uyum sağlar.',
      },
      {
        q: 'Her sayfanın etrafındaki oluk ve çerçeve ne işe yarar?',
        a: 'Oluk, dış kenar boşluğuna ek olarak ızgara hücreleri arasına ayarlanabilir bir boşluk ekler — bir cilt veya kesim için yer bırakmak için kullanışlıdır. İsteğe bağlı ince çerçeve, bir kesim bıçağı veya makas için kılavuz olarak her hücrenin çevresini çizer.',
      },
    ],
    id: [
      {
        q: 'Bisakah saya mencetak 6, 8, 9, atau 16 halaman pada satu lembar?',
        a: 'Bisa, selain tata letak klasik dua atau empat halaman, alat ini menawarkan kisi 6, 8, 9, dan 16 halaman per lembar, dengan pilihan format lembar (A4, A3, Letter) dan orientasi. Kisi 6 atau 8 halaman menyesuaikan secara otomatis dengan orientasi yang dipilih.',
      },
      {
        q: 'Apa gunanya celah dan bingkai di sekeliling setiap halaman?',
        a: 'Celah menambahkan ruang yang dapat diatur antar kotak kisi, selain margin luar — berguna untuk memberi ruang penjilidan atau pemotongan. Bingkai tipis, opsional, menggambar garis tepi setiap kotak untuk memandu pemotong kertas atau gunting.',
      },
    ],
    nl: [
      {
        q: 'Kan ik 6, 8, 9 of 16 pagina’s op één vel afdrukken?',
        a: 'Ja, naast de klassieke indelingen met twee of vier pagina’s biedt de tool roosters met 6, 8, 9 en 16 pagina’s per vel, met een keuze uit velformaat (A4, A3, Letter) en oriëntatie. Het rooster met 6 of 8 pagina’s past zich automatisch aan de gekozen oriëntatie aan.',
      },
      {
        q: 'Waarvoor dienen de rugmarge en het kader rondom elke pagina?',
        a: 'De rugmarge voegt, naast de buitenmarge, een instelbare ruimte toe tussen de vakken van het rooster — handig om plaats te laten voor een inbinding of het snijden. Het dunne, optionele kader tekent de omtrek van elk vak als hulplijn voor een snijmachine of een schaar.',
      },
    ],
    vi: [
      {
        q: 'Tôi có thể in 6, 8, 9 hoặc 16 trang trên một tờ giấy duy nhất không?',
        a: 'Có, bên cạnh các cách sắp xếp cổ điển hai hoặc bốn trang, công cụ này còn cung cấp các lưới 6, 8, 9 và 16 trang mỗi tờ, với lựa chọn khổ giấy (A4, A3, Letter) và hướng giấy. Lưới 6 hoặc 8 trang tự động thích ứng theo hướng giấy đã chọn.',
      },
      {
        q: 'Khoảng chừa gáy và khung viền quanh mỗi trang dùng để làm gì?',
        a: 'Khoảng chừa gáy thêm một khoảng cách có thể chỉnh giữa các ô của lưới, ngoài lề ngoài — hữu ích để chừa chỗ cho việc đóng gáy hoặc cắt xén. Khung viền mảnh, tùy chọn, vẽ đường viền quanh mỗi ô để làm hướng dẫn cho dao xén giấy hoặc kéo.',
      },
    ],
  },

  poster: {
    fr: [
      {
        q: 'Comment imprimer un PDF en poster sur plusieurs feuilles A4 ?',
        a: 'Déposez le PDF, choisissez le format des feuilles (A4, A3 ou Letter) et leur orientation, puis fixez la taille de l’affiche — par échelle ou par nombre de feuilles voulu. VellumPDF agrandit la page et découpe le résultat en autant de feuilles à imprimer puis à assembler.',
      },
      {
        q: 'Comment choisir la taille de l’affiche : par échelle ou par grille de feuilles ?',
        a: 'Les deux modes sont proposés. En mode échelle, vous fixez un pourcentage d’agrandissement et le nombre de feuilles nécessaires en découle. En mode grille, vous indiquez directement le nombre de feuilles voulu en largeur et en hauteur, et l’échelle est calculée pour que la page les remplisse au mieux.',
      },
      {
        q: 'À quoi sert le recouvrement entre les feuilles ?',
        a: 'Chaque feuille voisine partage une bande commune, dont la largeur se règle en millimètres. Cette zone de recouvrement laisse de la marge pour aligner et coller les feuilles après découpe, sans perdre de contenu à la jointure.',
      },
      {
        q: 'Que signifient les étiquettes comme A1, A2 ou B1 sur chaque feuille ?',
        a: 'Elles indiquent la position de la feuille dans la grille d’assemblage — la lettre pour la colonne, le chiffre pour la rangée — pour reconstituer l’affiche dans le bon ordre sans confusion, surtout avec un grand nombre de feuilles.',
      },
      {
        q: 'Le poster perd-il en qualité par rapport au PDF d’origine ?',
        a: 'Non, la page source est repositionnée à l’échelle voulue sans être transformée en image : le texte et les tracés vectoriels restent nets à n’importe quelle taille d’impression, contrairement à un agrandissement fait à partir d’une capture d’écran.',
      },
    ],
    de: [
      {
        q: 'Wie druckt man ein PDF als Poster auf mehreren A4-Blättern?',
        a: 'Legen Sie das PDF ab, wählen Sie das Blattformat (A4, A3 oder Letter) und dessen Ausrichtung, und legen Sie dann die Postergrösse fest — über einen Massstab oder über die gewünschte Anzahl Blätter. VellumPDF vergrössert die Seite und teilt das Ergebnis in entsprechend viele Blätter zum Drucken und Zusammensetzen auf.',
      },
      {
        q: 'Wie wähle ich die Postergrösse: über Massstab oder über ein Raster aus Blättern?',
        a: 'Beide Modi stehen zur Verfügung. Im Massstab-Modus legen Sie einen Vergrösserungsprozentsatz fest, woraus sich die benötigte Blattanzahl ergibt. Im Raster-Modus geben Sie direkt die gewünschte Anzahl Blätter in Breite und Höhe an, und der Massstab wird so berechnet, dass die Seite diese optimal ausfüllt.',
      },
      {
        q: 'Wozu dient die Überlappung zwischen den Blättern?',
        a: 'Jedes benachbarte Blattpaar teilt sich einen gemeinsamen Streifen, dessen Breite in Millimetern einstellbar ist. Diese Überlappungszone lässt Spielraum, um die Blätter nach dem Zuschnitt auszurichten und zu kleben, ohne Inhalt an der Nahtstelle zu verlieren.',
      },
      {
        q: 'Was bedeuten Beschriftungen wie A1, A2 oder B1 auf jedem Blatt?',
        a: 'Sie geben die Position des Blatts im Zusammensetzungsraster an — der Buchstabe für die Spalte, die Zahl für die Zeile —, damit sich das Poster ohne Verwechslung in der richtigen Reihenfolge zusammensetzen lässt, besonders bei vielen Blättern.',
      },
      {
        q: 'Verliert das Poster gegenüber dem Original-PDF an Qualität?',
        a: 'Nein, die Ausgangsseite wird in der gewünschten Grösse neu positioniert, ohne in ein Bild umgewandelt zu werden: Text und Vektorgrafiken bleiben bei jeder Druckgrösse scharf, anders als bei einer Vergrösserung ausgehend von einem Bildschirmfoto.',
      },
    ],
    it: [
      {
        q: 'Come si stampa un PDF come poster su più fogli A4?',
        a: 'Depositi il PDF, scelga il formato dei fogli (A4, A3 o Letter) e il loro orientamento, quindi fissi la dimensione del manifesto — per scala o per numero di fogli desiderato. VellumPDF ingrandisce la pagina e suddivide il risultato nel numero di fogli corrispondente, da stampare e assemblare.',
      },
      {
        q: 'Come scelgo la dimensione del manifesto: per scala o per griglia di fogli?',
        a: 'Sono disponibili entrambe le modalità. In modalità scala, fissa una percentuale di ingrandimento e il numero di fogli necessari ne deriva. In modalità griglia, indica direttamente il numero di fogli desiderato in larghezza e altezza, e la scala viene calcolata affinché la pagina li riempia al meglio.',
      },
      {
        q: 'A cosa serve la sovrapposizione tra i fogli?',
        a: 'Ogni coppia di fogli adiacenti condivide una fascia comune, la cui larghezza si regola in millimetri. Questa zona di sovrapposizione lascia margine per allineare e incollare i fogli dopo il taglio, senza perdere contenuto alla giunzione.',
      },
      {
        q: 'Cosa significano etichette come A1, A2 o B1 su ogni foglio?',
        a: 'Indicano la posizione del foglio nella griglia di assemblaggio — la lettera per la colonna, il numero per la riga — per ricomporre il manifesto nell’ordine corretto senza confusione, soprattutto con molti fogli.',
      },
      {
        q: 'Il poster perde qualità rispetto al PDF originale?',
        a: 'No, la pagina sorgente viene riposizionata alla scala desiderata senza essere trasformata in un’immagine: il testo e i tracciati vettoriali restano nitidi a qualsiasi dimensione di stampa, a differenza di un ingrandimento ottenuto da una cattura di schermo.',
      },
    ],
    en: [
      {
        q: 'How do I print a PDF as a poster across several A4 sheets?',
        a: 'Drop in the PDF, choose the sheet format (A4, A3 or Letter) and its orientation, then set the poster size — by scale or by the number of sheets you want. VellumPDF enlarges the page and splits the result into that many sheets, ready to print and assemble.',
      },
      {
        q: 'How do I choose the poster size: by scale or by a grid of sheets?',
        a: 'Both modes are available. In scale mode, you set an enlargement percentage and the number of sheets needed follows from it. In grid mode, you state directly how many sheets you want across and down, and the scale is calculated so the page fills them as well as possible.',
      },
      {
        q: 'What is the overlap between sheets for?',
        a: 'Each pair of neighbouring sheets shares a common strip, whose width is adjustable in millimeters. This overlap zone leaves room to align and glue the sheets together after cutting, without losing content at the join.',
      },
      {
        q: 'What do labels like A1, A2 or B1 on each sheet mean?',
        a: 'They mark the sheet’s position in the assembly grid — the letter for the column, the number for the row — so the poster can be reassembled in the right order without confusion, especially with many sheets.',
      },
      {
        q: 'Does the poster lose quality compared with the original PDF?',
        a: 'No, the source page is repositioned at the chosen scale without being turned into an image: text and vector artwork stay crisp at any print size, unlike an enlargement made from a screenshot.',
      },
    ],
    es: [
      {
        q: '¿Cómo imprimir un PDF como póster en varias hojas A4?',
        a: 'Deposite el PDF, elija el formato de las hojas (A4, A3 o Letter) y su orientación, luego fije el tamaño del póster — por escala o por número de hojas deseado. VellumPDF amplía la página y divide el resultado en tantas hojas para imprimir y luego ensamblar.',
      },
      {
        q: '¿Cómo elegir el tamaño del póster: por escala o por cuadrícula de hojas?',
        a: 'Se ofrecen ambos modos. En el modo escala, fija un porcentaje de ampliación y el número de hojas necesarias se deduce de ello. En el modo cuadrícula, indica directamente el número de hojas deseado a lo ancho y a lo alto, y la escala se calcula para que la página las llene lo mejor posible.',
      },
      {
        q: '¿Para qué sirve el solape entre las hojas?',
        a: 'Cada hoja vecina comparte una banda común, cuyo ancho se ajusta en milímetros. Esta zona de solape deja margen para alinear y pegar las hojas después del corte, sin perder contenido en la unión.',
      },
      {
        q: '¿Qué significan las etiquetas como A1, A2 o B1 en cada hoja?',
        a: 'Indican la posición de la hoja en la cuadrícula de ensamblaje — la letra para la columna, el número para la fila — para reconstituir el póster en el orden correcto sin confusión, sobre todo con un gran número de hojas.',
      },
      {
        q: '¿Pierde calidad el póster respecto al PDF original?',
        a: 'No, la página de origen se reposiciona a la escala deseada sin transformarse en imagen: el texto y los trazados vectoriales permanecen nítidos a cualquier tamaño de impresión, a diferencia de una ampliación hecha a partir de una captura de pantalla.',
      },
    ],
    pt: [
      {
        q: 'Como imprimir um PDF como pôster em várias folhas A4?',
        a: 'Deposite o PDF, escolha o formato das folhas (A4, A3 ou Letter) e a orientação, e depois defina o tamanho do pôster — por escala ou pelo número de folhas desejado. O VellumPDF amplia a página e divide o resultado em quantas folhas forem necessárias para imprimir e depois montar.',
      },
      {
        q: 'Como escolher o tamanho do pôster: por escala ou por grade de folhas?',
        a: 'Os dois modos são oferecidos. No modo escala, você define uma porcentagem de ampliação e o número de folhas necessárias é deduzido. No modo grade, você indica diretamente o número de folhas desejado na largura e na altura, e a escala é calculada para que a página as preencha da melhor forma.',
      },
      {
        q: 'Para que serve a sobreposição entre as folhas?',
        a: 'Cada folha vizinha compartilha uma faixa em comum, cuja largura é ajustada em milímetros. Essa zona de sobreposição deixa margem para alinhar e colar as folhas depois do corte, sem perder conteúdo na emenda.',
      },
      {
        q: 'O que significam as etiquetas como A1, A2 ou B1 em cada folha?',
        a: 'Elas indicam a posição da folha na grade de montagem — a letra para a coluna, o número para a linha — para remontar o pôster na ordem certa sem confusão, sobretudo com um grande número de folhas.',
      },
      {
        q: 'O pôster perde qualidade em relação ao PDF original?',
        a: 'Não, a página de origem é reposicionada na escala desejada sem ser transformada em imagem: o texto e os traçados vetoriais continuam nítidos em qualquer tamanho de impressão, ao contrário de uma ampliação feita a partir de uma captura de tela.',
      },
    ],
    hi: [
      {
        q: 'किसी PDF को कई A4 शीट पर पोस्टर के रूप में कैसे प्रिंट करें?',
        a: 'PDF छोड़ें, शीट का आकार (A4, A3 या Letter) और उनका ओरिएंटेशन चुनें, फिर पोस्टर का आकार तय करें — स्केल से या मनचाही शीट संख्या से। VellumPDF पृष्ठ को बड़ा करता है और नतीजे को उतनी ही शीट में काटता है, जिन्हें प्रिंट करके जोड़ना होता है।',
      },
      {
        q: 'पोस्टर का आकार कैसे चुनें: स्केल से या शीट के ग्रिड से?',
        a: 'दोनों तरीके उपलब्ध हैं। स्केल मोड में आप बड़ा करने का प्रतिशत तय करते हैं और ज़रूरी शीट की संख्या उसी से निकलती है। ग्रिड मोड में आप सीधे चौड़ाई और ऊँचाई में मनचाही शीट संख्या बताते हैं, और स्केल इस तरह निकाला जाता है कि पृष्ठ उन्हें सबसे अच्छे ढंग से भरे।',
      },
      {
        q: 'शीटों के बीच ओवरलैप किसलिए है?',
        a: 'हर पड़ोसी शीट एक साझा पट्टी रखती है, जिसकी चौड़ाई मिलीमीटर में बदली जाती है। यह ओवरलैप क्षेत्र कटाई के बाद शीटों को मिलाने और चिपकाने के लिए गुंजाइश देता है, जोड़ पर सामग्री खोए बिना।',
      },
      {
        q: 'हर शीट पर A1, A2 या B1 जैसे लेबल का क्या मतलब है?',
        a: 'वे जोड़ने वाले ग्रिड में शीट की स्थिति बताते हैं — अक्षर स्तंभ के लिए, अंक पंक्ति के लिए — ताकि पोस्टर को सही क्रम में बिना उलझन के दोबारा बनाया जा सके, ख़ासकर बहुत सारी शीट होने पर।',
      },
      {
        q: 'क्या मूल PDF की तुलना में पोस्टर की गुणवत्ता घटती है?',
        a: 'नहीं, स्रोत पृष्ठ को इमेज में बदले बिना मनचाहे स्केल पर दोबारा रखा जाता है: टेक्स्ट और वेक्टर रेखाएँ किसी भी प्रिंट आकार पर साफ़ रहती हैं, स्क्रीनशॉट से किए गए बड़े आकार के उलट।',
      },
    ],
    ar: [
      {
        q: 'كيف أطبع ملف PDF على شكل ملصق على عدة أوراق A4؟',
        a: 'أفلت ملف PDF، واختر مقاس الأوراق (A4 أو A3 أو Letter) واتجاهها، ثم حدّد حجم الملصق — بالمقياس أو بعدد الأوراق المطلوب. فيكبّر VellumPDF الصفحة ويقطّع النتيجة إلى عدد الأوراق المناسب لتُطبع ثم تُجمَّع.',
      },
      {
        q: 'كيف أختار حجم الملصق: بالمقياس أم بشبكة أوراق؟',
        a: 'يُعرض الوضعان. في وضع المقياس، تحدد نسبة تكبير ويترتب عليها عدد الأوراق اللازمة. وفي وضع الشبكة، تحدد مباشرة عدد الأوراق المطلوب بالعرض وبالارتفاع، ويُحسب المقياس لتملأها الصفحة على أفضل وجه.',
      },
      {
        q: 'ما فائدة التداخل بين الأوراق؟',
        a: 'تتشارك كل ورقة مجاورة شريطًا مشتركًا، يُضبط عرضه بالمليمتر. وتترك منطقة التداخل هذه هامشًا لمحاذاة الأوراق ولصقها بعد القص، دون فقدان محتوى عند الوصلة.',
      },
      {
        q: 'ماذا تعني الملصقات مثل A1 أو A2 أو B1 على كل ورقة؟',
        a: 'تبيّن موضع الورقة في شبكة التجميع — الحرف للعمود والرقم للصف — لإعادة تكوين الملصق بالترتيب الصحيح دون التباس، خصوصًا مع عدد كبير من الأوراق.',
      },
      {
        q: 'هل يفقد الملصق جودته مقارنةً بملف PDF الأصلي؟',
        a: 'لا، تُعاد تموضع الصفحة المصدر بالمقياس المطلوب دون تحويلها إلى صورة: فيبقى النص والخطوط المتجهية واضحة بأي حجم طباعة، بخلاف تكبير يُجرى انطلاقًا من لقطة شاشة.',
      },
    ],
    th: [
      {
        q: 'พิมพ์ PDF เป็นโปสเตอร์บนกระดาษ A4 หลายแผ่นได้อย่างไร',
        a: 'วาง PDF เลือกขนาดของแผ่น (A4, A3 หรือ Letter) และทิศทาง แล้วกำหนดขนาดของโปสเตอร์ ตามอัตราส่วนหรือตามจำนวนแผ่นที่ต้องการ VellumPDF ขยายหน้าและแบ่งผลลัพธ์เป็นแผ่นสำหรับพิมพ์แล้วนำมาต่อกัน',
      },
      {
        q: 'เลือกขนาดของโปสเตอร์อย่างไร ตามอัตราส่วนหรือตามตารางแผ่น',
        a: 'มีให้เลือกทั้งสองโหมด ในโหมดอัตราส่วน คุณกำหนดเปอร์เซ็นต์การขยาย และจำนวนแผ่นที่ต้องใช้จะตามมา ในโหมดตาราง คุณระบุจำนวนแผ่นตามความกว้างและความสูงโดยตรง และอัตราส่วนจะถูกคำนวณให้หน้าเต็มช่องมากที่สุด',
      },
      {
        q: 'ส่วนเหลื่อมระหว่างแผ่นมีไว้ทำอะไร',
        a: 'แต่ละแผ่นที่อยู่ติดกันใช้แถบร่วมกัน ความกว้างปรับเป็นมิลลิเมตรได้ พื้นที่เหลื่อมนี้เว้นที่ไว้สำหรับจัดแนวและติดกาวแผ่นหลังตัด โดยไม่สูญเสียเนื้อหาตรงรอยต่อ',
      },
      {
        q: 'ป้ายกำกับอย่าง A1, A2 หรือ B1 บนแต่ละแผ่นหมายถึงอะไร',
        a: 'ป้ายเหล่านี้บอกตำแหน่งของแผ่นในตารางการประกอบ ตัวอักษรคือคอลัมน์ ตัวเลขคือแถว เพื่อประกอบโปสเตอร์ตามลำดับที่ถูกต้องโดยไม่สับสน โดยเฉพาะเมื่อมีแผ่นจำนวนมาก',
      },
      {
        q: 'โปสเตอร์สูญเสียคุณภาพเมื่อเทียบกับ PDF ต้นฉบับหรือไม่',
        a: 'ไม่ หน้าต้นฉบับถูกจัดตำแหน่งใหม่ตามอัตราส่วนที่ต้องการโดยไม่ถูกแปลงเป็นรูปภาพ ข้อความและเส้นเวกเตอร์ยังคมชัดในทุกขนาดการพิมพ์ ต่างจากการขยายจากภาพแคปเจอร์หน้าจอ',
      },
    ],
    ja: [
      {
        q: 'PDFを、複数枚のA4にまたがるポスターとして印刷するには？',
        a: 'PDFをドロップし、用紙サイズ（A4、A3、Letter）と向きを選んでから、ポスターのサイズを決めます。倍率で決めるか、希望の用紙の枚数で決めます。VellumPDFは、ページを拡大し、結果を、印刷して組み立てるのに必要な枚数に分割します。',
      },
      {
        q: 'ポスターのサイズは、倍率とグリッドの枚数のどちらで選べばよいですか？',
        a: '両方のモードがあります。倍率のモードでは、拡大の割合を決めると、必要な用紙の枚数が割り出されます。グリッドのモードでは、横と縦に必要な用紙の枚数を直接指定し、ページがそれを最もよく満たすように、倍率が計算されます。',
      },
      {
        q: '用紙どうしの重なりは、何のためにありますか？',
        a: '隣り合う用紙は、共通の帯を共有します。その幅は、ミリメートルで調整できます。この重なりの範囲は、切り取ったあとで、用紙をそろえて貼り合わせるための余りで、継ぎ目で内容を失うことがありません。',
      },
      {
        q: '各用紙にある、A1、A2、B1のようなラベルは、何を意味しますか？',
        a: '組み立てのグリッドの中での、その用紙の位置を示します。文字が列、数字が行です。特に用紙の数が多いとき、ポスターを、混乱なく正しい順序で組み直せます。',
      },
      {
        q: 'ポスターは、元のPDFより、画質が落ちますか？',
        a: 'いいえ。元のページは、画像に変換されずに、希望の倍率で配置し直されます。スクリーンショットを拡大した場合と違って、テキストとベクターの線は、どの印刷サイズでも鮮明なままです。',
      },
    ],
    uk: [
      {
        q: 'Як надрукувати PDF як постер на кількох аркушах A4?',
        a: 'Перетягніть PDF, оберіть формат аркушів (A4, A3 чи Letter) і їхню орієнтацію, а потім задайте розмір плаката: за масштабом чи за бажаною кількістю аркушів. VellumPDF збільшує сторінку й розрізає результат на стільки аркушів, які треба надрукувати й потім зібрати.',
      },
      {
        q: 'Як обрати розмір плаката: за масштабом чи за сіткою аркушів?',
        a: 'Пропонуються обидва режими. У режимі масштабу Ви задаєте відсоток збільшення, а потрібна кількість аркушів випливає з нього. У режимі сітки Ви безпосередньо вказуєте бажану кількість аркушів по ширині й по висоті, а масштаб обчислюється так, щоб сторінка якнайкраще їх заповнила.',
      },
      {
        q: 'Навіщо потрібне перекриття між аркушами?',
        a: 'Кожен сусідній аркуш має спільну смугу, ширина якої налаштовується в міліметрах. Ця зона перекриття залишає запас, щоб вирівняти й склеїти аркуші після розрізання, не втрачаючи вмісту на стику.',
      },
      {
        q: 'Що означають мітки на кшталт A1, A2 чи B1 на кожному аркуші?',
        a: 'Вони вказують положення аркуша в сітці складання (літера для стовпця, цифра для рядка), щоб відновити плакат у правильному порядку без плутанини, особливо за великої кількості аркушів.',
      },
      {
        q: 'Чи постер втрачає якість порівняно з початковим PDF?',
        a: 'Ні, вихідну сторінку перерозташовано в потрібному масштабі, не перетворюючи її на зображення: текст і векторні контури залишаються чіткими за будь-якого розміру друку, на відміну від збільшення, зробленого зі знімка екрана.',
      },
    ],
    ko: [
      {
        q: 'PDF를 A4 용지 여러 장으로 포스터처럼 인쇄하려면 어떻게 하나요?',
        a: 'PDF를 올리고 용지 크기(A4, A3 또는 Letter)와 방향을 선택한 다음, 배율 또는 원하는 용지 수로 포스터 크기를 정하세요. VellumPDF가 페이지를 확대하고, 인쇄한 뒤 이어 붙이는 데 필요한 만큼의 용지로 결과를 나눕니다.',
      },
      {
        q: '포스터 크기는 배율로 정하나요, 용지 격자로 정하나요?',
        a: '두 가지 모드가 모두 제공됩니다. 배율 모드에서는 확대 비율을 정하면 필요한 용지 수가 계산됩니다. 격자 모드에서는 가로와 세로의 원하는 용지 수를 직접 지정하면, 페이지가 그 격자를 가장 알맞게 채우도록 배율이 계산됩니다.',
      },
      {
        q: '용지 사이의 겹침은 무엇에 쓰나요?',
        a: '이웃한 각 용지는 너비를 밀리미터 단위로 조절할 수 있는 공통 띠를 공유합니다. 이 겹침 영역은 자른 뒤 이음새에서 내용을 잃지 않고 용지를 맞추고 붙일 여백이 됩니다.',
      },
      {
        q: '각 용지의 A1, A2, B1 같은 라벨은 무슨 뜻인가요?',
        a: '조립 격자에서 용지의 위치를 나타냅니다. 문자는 열, 숫자는 행이며, 특히 용지가 많을 때 포스터를 혼동 없이 올바른 순서로 다시 조립할 수 있게 해 줍니다.',
      },
      {
        q: '포스터는 원본 PDF에 비해 화질이 떨어지나요?',
        a: '아니요, 원본 페이지는 이미지로 바뀌지 않고 원하는 배율로 다시 배치됩니다. 화면 캡처를 확대한 경우와 달리 텍스트와 벡터 선은 어떤 인쇄 크기에서도 선명합니다.',
      },
    ],
    ru: [
      {
        q: 'Как напечатать PDF в виде плаката на нескольких листах A4?',
        a: 'Перетащите PDF, выберите формат листов (A4, A3 или Letter) и их ориентацию, затем задайте размер плаката — по масштабу или по нужному числу листов. VellumPDF увеличивает страницу и разрезает результат на столько листов, сколько нужно напечатать и затем собрать.',
      },
      {
        q: 'Как выбрать размер плаката: по масштабу или по сетке листов?',
        a: 'Предлагаются оба режима. В режиме масштаба вы задаёте процент увеличения, а нужное число листов следует из него. В режиме сетки вы напрямую указываете нужное число листов по ширине и по высоте, а масштаб вычисляется так, чтобы страница как можно лучше их заполнила.',
      },
      {
        q: 'Для чего нужно перекрытие между листами?',
        a: 'Каждый соседний лист делит общую полосу, ширина которой настраивается в миллиметрах. Эта зона перекрытия оставляет запас, чтобы выровнять и склеить листы после нарезки, не теряя содержимого на стыке.',
      },
      {
        q: 'Что означают подписи вроде A1, A2 или B1 на каждом листе?',
        a: 'Они указывают положение листа в сетке сборки — буква для столбца, цифра для строки, — чтобы восстановить плакат в правильном порядке без путаницы, особенно при большом числе листов.',
      },
      {
        q: 'Теряет ли плакат в качестве по сравнению с исходным PDF?',
        a: 'Нет, исходная страница перемещается в нужный масштаб, не превращаясь в изображение: текст и векторные линии остаются чёткими при любом размере печати, в отличие от увеличения снимка экрана.',
      },
    ],
    zh: [
      {
        q: '如何把 PDF 打印成海报，分布在多张 A4 纸上？',
        a: '放入 PDF，选择纸张的尺寸（A4、A3 或 Letter）及其方向，然后设定海报的大小——按比例，或按想要的纸张数量。VellumPDF 会放大页面，并把结果切分成相应数量的纸张，供您打印后拼合。',
      },
      {
        q: '如何选择海报的大小：按比例，还是按纸张网格？',
        a: '两种模式都提供。在比例模式下，您设定放大的百分比，所需的纸张数量随之得出。在网格模式下，您直接指明横向和纵向想要的纸张数量，比例会被计算出来，使页面尽可能地铺满它们。',
      },
      {
        q: '纸张之间的重叠有什么用？',
        a: '相邻的每张纸，会共享一条公共的区域，其宽度可以按毫米设置。这片重叠区域，为裁切后对齐和粘贴纸张留出了余地，而不会在接缝处损失内容。',
      },
      {
        q: '每张纸上的 A1、A2 或 B1 这样的标签是什么意思？',
        a: '它们标明了这张纸在拼合网格中的位置——字母表示列，数字表示行——以便按正确的顺序拼回海报，不会混淆，尤其是在纸张数量很多的时候。',
      },
      {
        q: '海报的质量，会比原始 PDF 有所下降吗？',
        a: '不会，源页面是按所需的比例重新定位的，而不是被转换为图像：文字和矢量线条在任何打印尺寸下都保持清晰，这与根据屏幕截图做出的放大不同。',
      },
    ],
    pl: [
      {
        q: 'Jak wydrukować plik PDF jako plakat na kilku arkuszach A4?',
        a: 'Umieść plik PDF, wybierz format arkuszy (A4, A3 lub Letter) i orientację, a następnie ustal rozmiar plakatu — przez skalę albo przez żądaną liczbę arkuszy. VellumPDF powiększa stronę i dzieli wynik na tyle arkuszy, ile potrzeba do wydrukowania, a potem złożenia.',
      },
      {
        q: 'Jak wybrać rozmiar plakatu: przez skalę czy przez siatkę arkuszy?',
        a: 'Oferowane są oba tryby. W trybie skali ustalasz procent powiększenia, a potrzebna liczba arkuszy jest wyliczana automatycznie. W trybie siatki wskazujesz bezpośrednio żądaną liczbę arkuszy na szerokość i wysokość, a skala jest obliczana tak, aby strona wypełniła je najlepiej, jak to możliwe.',
      },
      {
        q: 'Do czego służy zakładka między arkuszami?',
        a: 'Każdy sąsiedni arkusz dzieli wspólny pasek, którego szerokość jest regulowana w milimetrach. Ta strefa zakładki daje margines na wyrównanie i sklejenie arkuszy po przycięciu, bez utraty treści na złączeniu.',
      },
      {
        q: 'Co oznaczają etykiety takie jak A1, A2 albo B1 na każdym arkuszu?',
        a: 'Wskazują pozycję arkusza w siatce montażowej — litera dla kolumny, numer dla wiersza — aby złożyć plakat we właściwej kolejności bez pomyłek, zwłaszcza przy dużej liczbie arkuszy.',
      },
      {
        q: 'Czy plakat traci jakość względem oryginalnego pliku PDF?',
        a: 'Nie, strona źródłowa jest przeskalowywana do żądanego rozmiaru bez zamiany na obraz: tekst i wektorowe rysunki pozostają ostre w każdym rozmiarze druku, w przeciwieństwie do powiększenia wykonanego ze zrzutu ekranu.',
      },
    ],
    tr: [
      {
        q: 'Bir PDF’i birden çok A4 yaprağa poster olarak nasıl yazdırırım?',
        a: 'PDF’i bırakın, yaprak biçimini (A4, A3 veya Letter) ve yönlendirmesini seçin, ardından poster boyutunu — ölçekle veya istediğiniz yaprak sayısıyla — belirleyin. VellumPDF sayfayı büyütür ve sonucu, yazdırılıp birleştirilmeye hazır o kadar yaprağa böler.',
      },
      {
        q: 'Poster boyutunu nasıl seçerim: ölçekle mi yoksa yaprak ızgarasıyla mı?',
        a: 'Her iki mod da sunulur. Ölçek modunda, bir büyütme yüzdesi belirlersiniz ve gereken yaprak sayısı bundan çıkar. Izgara modunda, genişlik ve yükseklikte istediğiniz yaprak sayısını doğrudan belirtirsiniz ve ölçek, sayfayı en iyi şekilde doldurmaları için hesaplanır.',
      },
      {
        q: 'Yapraklar arasındaki bindirme ne işe yarar?',
        a: 'Her komşu yaprak çifti, genişliği milimetre olarak ayarlanan ortak bir şerit paylaşır. Bu bindirme alanı, kesimden sonra yaprakları hizalamak ve yapıştırmak için, birleşim yerinde içerik kaybetmeden pay bırakır.',
      },
      {
        q: 'Her yaprak üzerindeki A1, A2 veya B1 gibi etiketler ne anlama gelir?',
        a: 'Bunlar, yaprağın birleştirme ızgarasındaki konumunu — sütun için harf, satır için sayı — belirtir, böylece özellikle çok sayıda yaprak olduğunda posteri karışıklık olmadan doğru sırayla yeniden birleştirebilirsiniz.',
      },
      {
        q: 'Poster, orijinal PDF’e göre kalite kaybediyor mu?',
        a: 'Hayır, kaynak sayfa bir görüntüye dönüştürülmeden istenen ölçekte yeniden konumlandırılır: metin ve vektörel çizimler, bir ekran görüntüsünden yapılan bir büyütmenin aksine, her baskı boyutunda net kalır.',
      },
    ],
    id: [
      {
        q: 'Bagaimana cara mencetak PDF sebagai poster pada beberapa lembar A4?',
        a: 'Unggah PDF, pilih format lembar (A4, A3, atau Letter) dan orientasinya, lalu tentukan ukuran poster — berdasarkan skala atau jumlah lembar yang diinginkan. VellumPDF memperbesar halaman dan memotong hasilnya menjadi beberapa lembar untuk dicetak lalu disatukan.',
      },
      {
        q: 'Bagaimana cara memilih ukuran poster: berdasarkan skala atau kisi lembar?',
        a: 'Kedua mode ditawarkan. Pada mode skala, Anda menetapkan persentase pembesaran dan jumlah lembar yang diperlukan mengikuti dari situ. Pada mode kisi, Anda langsung menentukan jumlah lembar yang diinginkan dalam lebar dan tinggi, dan skalanya dihitung agar halaman mengisinya seoptimal mungkin.',
      },
      {
        q: 'Apa gunanya tumpang tindih antar lembar?',
        a: 'Setiap lembar yang bersebelahan berbagi jalur bersama, yang lebarnya dapat diatur dalam milimeter. Area tumpang tindih ini memberi margin untuk menyelaraskan dan merekatkan lembar setelah dipotong, tanpa kehilangan isi pada sambungannya.',
      },
      {
        q: 'Apa arti label seperti A1, A2, atau B1 pada setiap lembar?',
        a: 'Label ini menunjukkan posisi lembar dalam kisi penyusunan — huruf untuk kolom, angka untuk baris — untuk menyusun ulang poster dalam urutan yang benar tanpa kebingungan, terutama dengan banyak lembar.',
      },
      {
        q: 'Apakah poster kehilangan kualitas dibandingkan PDF aslinya?',
        a: 'Tidak, halaman sumber diposisikan ulang pada skala yang diinginkan tanpa diubah menjadi gambar: teks dan garis vektor tetap tajam pada ukuran cetak berapa pun, berbeda dengan pembesaran yang dibuat dari tangkapan layar.',
      },
    ],
    nl: [
      {
        q: 'Hoe druk ik een PDF als poster af op meerdere A4-vellen?',
        a: 'Plaats de PDF, kies het velformaat (A4, A3 of Letter) en de oriëntatie, en bepaal vervolgens de postergrootte — op schaal of op basis van het gewenste aantal vellen. VellumPDF vergroot de pagina en verdeelt het resultaat in evenveel vellen als nodig om af te drukken en vervolgens samen te voegen.',
      },
      {
        q: 'Hoe kies ik de postergrootte: op schaal of via een vellenrooster?',
        a: 'Beide manieren worden aangeboden. In de schaalmodus stelt u een vergrotingspercentage in en wordt het benodigde aantal vellen daaruit afgeleid. In de roostermodus geeft u rechtstreeks het gewenste aantal vellen in breedte en hoogte op, en wordt de schaal zo berekend dat de pagina deze zo goed mogelijk vult.',
      },
      {
        q: 'Waarvoor dient de overlap tussen de vellen?',
        a: 'Elk aangrenzend vel deelt een gemeenschappelijke strook, waarvan de breedte in millimeters wordt ingesteld. Deze overlapzone laat marge over om de vellen na het snijden uit te lijnen en aan elkaar te plakken, zonder inhoud te verliezen bij de naad.',
      },
      {
        q: 'Wat betekenen de labels zoals A1, A2 of B1 op elk vel?',
        a: 'Ze geven de positie van het vel in het montagerooster aan — de letter voor de kolom, het cijfer voor de rij — zodat u de poster zonder verwarring in de juiste volgorde weer kunt samenstellen, vooral bij een groot aantal vellen.',
      },
      {
        q: 'Verliest de poster kwaliteit ten opzichte van de oorspronkelijke PDF?',
        a: 'Nee, de bronpagina wordt op de gewenste schaal herpositioneerd zonder in een afbeelding te worden omgezet: de tekst en de vectortekeningen blijven scherp op elke afdrukgrootte, in tegenstelling tot een vergroting die van een schermafbeelding is gemaakt.',
      },
    ],
    vi: [
      {
        q: 'Làm sao để in một tệp PDF thành áp phích trên nhiều tờ A4?',
        a: 'Thả tệp PDF vào, chọn khổ giấy (A4, A3 hoặc Letter) và hướng giấy, rồi đặt kích thước áp phích — theo tỷ lệ phóng to hoặc theo số tờ giấy mong muốn. VellumPDF phóng to trang và chia kết quả thành đúng số tờ cần thiết để in rồi ghép lại.',
      },
      {
        q: 'Làm sao để chọn kích thước áp phích: theo tỷ lệ hay theo lưới số tờ giấy?',
        a: 'Cả hai chế độ đều có sẵn. Ở chế độ tỷ lệ, bạn đặt một phần trăm phóng to và số tờ giấy cần thiết sẽ được suy ra từ đó. Ở chế độ lưới, bạn nhập trực tiếp số tờ giấy mong muốn theo chiều ngang và chiều dọc, và tỷ lệ được tính sao cho trang lấp đầy các tờ đó tốt nhất có thể.',
      },
      {
        q: 'Phần chồng mí giữa các tờ giấy dùng để làm gì?',
        a: 'Mỗi cặp tờ giấy liền kề chia sẻ một dải chung, có bề rộng chỉnh được theo milimét. Vùng chồng mí này chừa khoảng trống để canh chỉnh và dán các tờ giấy lại với nhau sau khi cắt, mà không mất nội dung ở chỗ nối.',
      },
      {
        q: 'Các nhãn như A1, A2 hay B1 trên mỗi tờ giấy có nghĩa là gì?',
        a: 'Chúng cho biết vị trí của tờ giấy trong lưới ghép — chữ cái ứng với cột, con số ứng với hàng — để ghép lại áp phích theo đúng thứ tự mà không bị nhầm lẫn, đặc biệt khi có nhiều tờ giấy.',
      },
      {
        q: 'Áp phích có bị giảm chất lượng so với tệp PDF gốc không?',
        a: 'Không, trang gốc được định vị lại theo tỷ lệ mong muốn mà không bị chuyển thành hình ảnh: văn bản và hình vẽ vector vẫn sắc nét ở bất kỳ kích thước in nào, khác với việc phóng to từ một ảnh chụp màn hình.',
      },
    ],
  },

  imprimerie: {
    fr: [
      {
        q: 'Qu’est-ce que le fond perdu et pourquoi en ajouter à un PDF ?',
        a: 'Le fond perdu est une bande supplémentaire au-delà du format final, destinée à être coupée par l’imprimeur. Elle évite qu’un liséré blanc n’apparaisse si la découpe dévie de quelques dixièmes de millimètre — indispensable dès qu’un visuel touche le bord de la page.',
      },
      {
        q: 'Quelle est la différence entre le fond perdu « miroir » et le fond perdu « couleur unie » ?',
        a: 'Le mode miroir prolonge chaque bord de la page en y reflétant une fine bande prise au bord correspondant, pour donner l’illusion d’un contenu qui continue — une approche pratique, pas un vrai contenu photographique supplémentaire. Le mode couleur unie remplit simplement la zone de fond perdu d’une teinte choisie, plus honnête quand la page n’a pas de contenu bord à bord à prolonger.',
      },
      {
        q: 'Que sont les repères de coupe et les repères de registre ?',
        a: 'Les repères de coupe indiquent à l’imprimeur où couper pour obtenir le format final, placés aux quatre coins de la page, hors de la zone imprimée. Les repères de registre, optionnels, servent à vérifier l’alignement des passages de couleur sur une presse professionnelle.',
      },
      {
        q: 'L’outil modifie-t-il le TrimBox et le BleedBox du PDF ?',
        a: 'Oui, en plus d’agrandir le MediaBox pour loger le fond perdu et les repères, l’outil définit précisément le TrimBox — le format final après coupe — et le BleedBox — la zone incluant le fond perdu —, comme l’attend une chaîne de prépresse professionnelle.',
      },
      {
        q: 'Ce PDF préparé est-il accepté par n’importe quel imprimeur ?',
        a: 'Les réglages proposés — fond perdu, repères de coupe et de registre, barre de couleurs indicative — couvrent les exigences les plus courantes, mais chaque imprimeur peut avoir ses propres consignes (largeur de fond perdu, profil colorimétrique). Vérifiez toujours son cahier des charges avant l’envoi définitif.',
      },
    ],
    de: [
      {
        q: 'Was ist Beschnittzugabe und wozu fügt man sie einem PDF hinzu?',
        a: 'Die Beschnittzugabe ist ein zusätzlicher Streifen über das Endformat hinaus, der von der Druckerei weggeschnitten wird. Sie verhindert einen weissen Rand, falls der Schnitt um wenige Zehntelmillimeter abweicht — unerlässlich, sobald ein Bildelement bis an den Seitenrand reicht.',
      },
      {
        q: 'Was unterscheidet die Beschnittzugabe «Spiegel» von der Beschnittzugabe «Volltonfarbe»?',
        a: 'Der Spiegel-Modus verlängert jeden Seitenrand, indem er einen schmalen, am entsprechenden Rand entnommenen Streifen spiegelt, um den Eindruck eines fortlaufenden Inhalts zu erwecken — ein praktischer Ansatz, kein echter zusätzlicher fotografischer Inhalt. Der Modus Volltonfarbe füllt die Beschnittzone einfach mit einer gewählten Farbe — ehrlicher, wenn die Seite keinen randabfallenden Inhalt zum Fortsetzen hat.',
      },
      {
        q: 'Was sind Schnittmarken und Passermarken?',
        a: 'Schnittmarken zeigen der Druckerei, wo für das Endformat geschnitten werden muss; sie stehen an den vier Seitenecken, ausserhalb der bedruckten Fläche. Die optionalen Passermarken dienen dazu, die Ausrichtung der Farbauszüge auf einer professionellen Druckmaschine zu überprüfen.',
      },
      {
        q: 'Ändert das Werkzeug die TrimBox und die BleedBox des PDF?',
        a: 'Ja, zusätzlich zur Vergrösserung der MediaBox für Beschnitt und Marken legt das Werkzeug präzise die TrimBox — das Endformat nach dem Schnitt — und die BleedBox — die Zone einschliesslich Beschnittzugabe — fest, wie es eine professionelle Druckvorstufe erwartet.',
      },
      {
        q: 'Wird dieses vorbereitete PDF von jeder Druckerei akzeptiert?',
        a: 'Die angebotenen Einstellungen — Beschnittzugabe, Schnitt- und Passermarken, indikative Farbleiste — decken die gängigsten Anforderungen ab, doch jede Druckerei kann eigene Vorgaben haben (Breite der Beschnittzugabe, Farbprofil). Prüfen Sie vor dem endgültigen Versand stets deren Vorgaben.',
      },
    ],
    it: [
      {
        q: 'Cos’è l’abbondanza al vivo e perché aggiungerla a un PDF?',
        a: 'L’abbondanza al vivo è una fascia supplementare oltre il formato finale, destinata a essere tagliata dalla tipografia. Evita che compaia un filo bianco se il taglio devia di qualche decimo di millimetro — indispensabile non appena un elemento visivo tocca il bordo della pagina.',
      },
      {
        q: 'Che differenza c’è tra l’abbondanza al vivo «Specchio del bordo» e quella «Tinta unita»?',
        a: 'La modalità a specchio prolunga ogni bordo della pagina riflettendo una sottile fascia presa dal bordo corrispondente, per dare l’illusione di un contenuto che prosegue — un approccio pratico, non un vero contenuto fotografico aggiuntivo. La modalità a tinta unita riempie semplicemente la zona di abbondanza con un colore scelto, più onesta quando la pagina non ha contenuto al vivo da prolungare.',
      },
      {
        q: 'Cosa sono i crocini di taglio e i crocini di registro?',
        a: 'I crocini di taglio indicano alla tipografia dove tagliare per ottenere il formato finale, posizionati ai quattro angoli della pagina, fuori dall’area stampata. I crocini di registro, facoltativi, servono a verificare l’allineamento dei passaggi colore su una macchina da stampa professionale.',
      },
      {
        q: 'Lo strumento modifica il TrimBox e il BleedBox del PDF?',
        a: 'Sì, oltre a ingrandire la MediaBox per contenere l’abbondanza e i crocini, lo strumento definisce con precisione il TrimBox — il formato finale dopo il taglio — e il BleedBox — l’area comprendente l’abbondanza —, come richiesto da una filiera di prestampa professionale.',
      },
      {
        q: 'Questo PDF preparato è accettato da qualsiasi tipografia?',
        a: 'Le impostazioni proposte — abbondanza al vivo, crocini di taglio e di registro, barra colore indicativa — coprono i requisiti più comuni, ma ogni tipografia può avere le proprie indicazioni (larghezza dell’abbondanza, profilo colore). Verifichi sempre il relativo capitolato prima dell’invio definitivo.',
      },
    ],
    en: [
      {
        q: 'What is bleed and why add it to a PDF?',
        a: 'Bleed is an extra strip beyond the final trim size, meant to be cut away by the print shop. It prevents a thin white line from appearing if the cut drifts by a few tenths of a millimeter — essential as soon as any artwork touches the edge of the page.',
      },
      {
        q: 'What is the difference between "mirror" bleed and "flat colour" bleed?',
        a: 'Mirror mode extends each edge of the page by reflecting a thin strip taken from that same edge, to give the illusion of continuing content — a practical approach, not genuine extra photographic content. Flat colour mode simply fills the bleed area with a chosen colour, which is more honest when the page has no edge-to-edge content to extend.',
      },
      {
        q: 'What are crop marks and registration marks?',
        a: 'Crop marks show the print shop where to cut for the final trim size, placed at the four corners of the page, outside the printed area. The optional registration marks are used to check the alignment of colour separations on a professional printing press.',
      },
      {
        q: 'Does the tool change the PDF’s TrimBox and BleedBox?',
        a: 'Yes, in addition to enlarging the MediaBox to hold the bleed and the marks, the tool precisely sets the TrimBox — the final size after cutting — and the BleedBox — the area including the bleed — as a professional prepress workflow expects.',
      },
      {
        q: 'Will this prepared PDF be accepted by any print shop?',
        a: 'The settings offered — bleed, crop and registration marks, an indicative colour bar — cover the most common requirements, but every print shop may have its own specifications (bleed width, colour profile). Always check their specification sheet before the final submission.',
      },
    ],
    es: [
      {
        q: '¿Qué es el sangrado y por qué añadirlo a un PDF?',
        a: 'El sangrado es una banda adicional más allá del formato final, destinada a ser cortada por la imprenta. Evita que aparezca una línea blanca si el corte se desvía unas décimas de milímetro — indispensable en cuanto un elemento visual toca el borde de la página.',
      },
      {
        q: '¿Cuál es la diferencia entre el sangrado «espejo» y el sangrado «color plano»?',
        a: 'El modo espejo prolonga cada borde de la página reflejando una fina banda tomada del borde correspondiente, para dar la ilusión de un contenido que continúa — un enfoque práctico, no un verdadero contenido fotográfico adicional. El modo color plano simplemente rellena la zona de sangrado con un tono elegido, más honesto cuando la página no tiene contenido a sangre que prolongar.',
      },
      {
        q: '¿Qué son las marcas de corte y las marcas de registro?',
        a: 'Las marcas de corte indican a la imprenta dónde cortar para obtener el formato final, colocadas en las cuatro esquinas de la página, fuera de la zona impresa. Las marcas de registro, opcionales, sirven para verificar la alineación de las pasadas de color en una prensa profesional.',
      },
      {
        q: '¿Modifica la herramienta el TrimBox y el BleedBox del PDF?',
        a: 'Sí, además de ampliar el MediaBox para alojar el sangrado y las marcas, la herramienta define con precisión el TrimBox — el formato final tras el corte — y el BleedBox — la zona que incluye el sangrado —, como espera una cadena de preimpresión profesional.',
      },
      {
        q: '¿Este PDF preparado es aceptado por cualquier imprenta?',
        a: 'Los ajustes propuestos — sangrado, marcas de corte y de registro, barra de color indicativa — cubren los requisitos más comunes, pero cada imprenta puede tener sus propias exigencias (ancho de sangrado, perfil de color). Verifique siempre su pliego de condiciones antes del envío definitivo.',
      },
    ],
    pt: [
      {
        q: 'O que é a sangria e por que acrescentá-la a um PDF?',
        a: 'A sangria é uma faixa adicional além do formato final, destinada a ser cortada pela gráfica. Ela evita que apareça uma linha branca se o corte desviar alguns décimos de milímetro — indispensável sempre que um elemento visual toca a borda da página.',
      },
      {
        q: 'Qual a diferença entre a sangria «Espelho da borda» e a sangria «Cor sólida»?',
        a: 'O modo espelho prolonga cada borda da página refletindo uma faixa fina tirada da borda correspondente, para dar a ilusão de um conteúdo que continua — uma abordagem prática, não um verdadeiro conteúdo fotográfico adicional. O modo cor chapada simplesmente preenche a zona de sangria com um tom escolhido, mais honesto quando a página não tem conteúdo sangrado a prolongar.',
      },
      {
        q: 'O que são as marcas de corte e as marcas de registro?',
        a: 'As marcas de corte indicam à gráfica onde cortar para obter o formato final, colocadas nos quatro cantos da página, fora da zona impressa. As marcas de registro, opcionais, servem para verificar o alinhamento das passadas de cor em uma impressora profissional.',
      },
      {
        q: 'A ferramenta altera o TrimBox e o BleedBox do PDF?',
        a: 'Sim, além de ampliar o MediaBox para acomodar a sangria e as marcas, a ferramenta define com precisão o TrimBox — o formato final depois do corte — e o BleedBox — a zona que inclui a sangria —, como espera uma cadeia de pré-impressão profissional.',
      },
      {
        q: 'Este PDF preparado é aceito por qualquer gráfica?',
        a: 'Os ajustes oferecidos — sangria, marcas de corte e de registro, barra de cor indicativa — cobrem os requisitos mais comuns, mas cada gráfica pode ter as suas próprias exigências (largura de sangria, perfil de cor). Confira sempre o caderno de especificações dela antes do envio definitivo.',
      },
    ],
    hi: [
      {
        q: 'ब्लीड क्या है और PDF में इसे क्यों जोड़ें?',
        a: 'ब्लीड अंतिम आकार से आगे की एक अतिरिक्त पट्टी है, जिसे प्रिंटर काट देता है। यह सफ़ेद किनारे के दिखने से बचाती है अगर कटाई मिलीमीटर के कुछ दसवें हिस्से से भटक जाए — ज़रूरी तब, जब कोई चित्र पृष्ठ के किनारे को छूता हो।',
      },
      {
        q: '“प्रतिबिंब” ब्लीड और “एक रंग” ब्लीड में क्या फ़र्क है?',
        a: 'प्रतिबिंब मोड पृष्ठ के हर किनारे को आगे बढ़ाने के लिए उसी किनारे से ली गई एक पतली पट्टी का प्रतिबिंब लगाता है, जिससे ऐसा भ्रम बनता है कि सामग्री आगे भी जारी है — एक सुविधाजनक तरीका, कोई असली अतिरिक्त फ़ोटोग्राफ़िक सामग्री नहीं। एक रंग मोड ब्लीड क्षेत्र को बस चुने हुए रंग से भर देता है, जो तब ज़्यादा ईमानदार है जब पृष्ठ में किनारे-से-किनारे बढ़ाने लायक कोई सामग्री नहीं।',
      },
      {
        q: 'कटिंग मार्क और रजिस्ट्रेशन मार्क क्या हैं?',
        a: 'कटिंग मार्क प्रिंटर को बताते हैं कि अंतिम आकार पाने के लिए कहाँ काटना है; वे पृष्ठ के चारों कोनों पर, प्रिंट होने वाले क्षेत्र के बाहर रखे जाते हैं। रजिस्ट्रेशन मार्क, जो वैकल्पिक हैं, किसी पेशेवर प्रेस पर रंगों के पासों का मेल जाँचने के काम आते हैं।',
      },
      {
        q: 'क्या टूल PDF का TrimBox और BleedBox बदलता है?',
        a: 'हाँ, ब्लीड और मार्क रखने के लिए MediaBox बड़ा करने के अलावा, टूल TrimBox — कटाई के बाद का अंतिम आकार — और BleedBox — ब्लीड समेत क्षेत्र — ठीक-ठीक तय करता है, जैसा पेशेवर प्रीप्रेस की शृंखला अपेक्षा करती है।',
      },
      {
        q: 'क्या यह तैयार की गई PDF किसी भी प्रिंटर को मान्य है?',
        a: 'दिए गए सेटिंग — ब्लीड, कटिंग और रजिस्ट्रेशन मार्क, सांकेतिक कलर बार — सबसे आम आवश्यकताओं को पूरा करते हैं, पर हर प्रिंटर के अपने निर्देश हो सकते हैं (ब्लीड की चौड़ाई, कलर प्रोफ़ाइल)। अंतिम रूप से भेजने से पहले उसकी विनिर्देश-सूची हमेशा जाँच लें।',
      },
    ],
    ar: [
      {
        q: 'ما هامش الزيادة (Bleed) ولماذا نضيفه إلى ملف PDF؟',
        a: 'هامش الزيادة شريط إضافي يتجاوز المقاس النهائي، وهو معدّ ليقصّه صاحب المطبعة. ويتفادى ظهور حد أبيض إذا انحرف القص ببضعة أعشار المليمتر — ولا غنى عنه ما إن يلامس تصميم حافة الصفحة.',
      },
      {
        q: 'ما الفرق بين هامش الزيادة «انعكاس» وهامش الزيادة «لون موحّد»؟',
        a: 'يمدّ وضع الانعكاس كل حافة من الصفحة بعكس شريط رفيع مأخوذ من الحافة المقابلة، ليعطي وهمَ محتوى يستمر — طريقة عملية، لا محتوى فوتوغرافيًا إضافيًا حقيقيًا. أما وضع اللون الموحّد فيملأ منطقة هامش الزيادة بدرجة لونية مختارة، وهو أكثر أمانة حين لا يكون في الصفحة محتوى من حافة إلى حافة يُمدّ.',
      },
      {
        q: 'ما علامات القص وعلامات التسجيل؟',
        a: 'تبيّن علامات القص لصاحب المطبعة أين يقص للحصول على المقاس النهائي، وتوضع في زوايا الصفحة الأربع، خارج المنطقة المطبوعة. أما علامات التسجيل، الاختيارية، فتفيد في التحقق من محاذاة مرورات الألوان على مطبعة احترافية.',
      },
      {
        q: 'هل تعدّل الأداة TrimBox وBleedBox في ملف PDF؟',
        a: 'نعم، إضافة إلى تكبير MediaBox لاستيعاب هامش الزيادة والعلامات، تحدد الأداة بدقة TrimBox — المقاس النهائي بعد القص — وBleedBox — المنطقة التي تشمل هامش الزيادة —، كما ينتظرها خط ما قبل الطباعة الاحترافي.',
      },
      {
        q: 'هل يقبل أي صاحب مطبعة ملف PDF المجهَّز هذا؟',
        a: 'تغطي الضبطات المقترحة — هامش الزيادة، وعلامات القص والتسجيل، وشريط الألوان الإرشادي — أكثر المتطلبات شيوعًا، لكن لكل صاحب مطبعة تعليماته الخاصة (عرض هامش الزيادة، والملف اللوني). فراجع دائمًا دفتر شروطه قبل الإرسال النهائي.',
      },
    ],
    th: [
      {
        q: 'ส่วนเผื่อตัดคืออะไร และทำไมต้องเพิ่มให้ PDF',
        a: 'ส่วนเผื่อตัดคือแถบเพิ่มเติมนอกขนาดสุดท้าย ซึ่งโรงพิมพ์จะตัดออก ช่วยไม่ให้เกิดขอบสีขาวหากการตัดคลาดเคลื่อนไปไม่กี่ส่วนสิบมิลลิเมตร จำเป็นทุกครั้งที่ภาพสัมผัสขอบหน้า',
      },
      {
        q: 'ส่วนเผื่อตัดแบบ “กระจก” ต่างจากแบบ “สีพื้น” อย่างไร',
        a: 'โหมดกระจกขยายแต่ละขอบของหน้าโดยสะท้อนแถบบาง ๆ ที่เอามาจากขอบนั้น เพื่อให้ดูเหมือนเนื้อหาต่อเนื่องออกไป เป็นวิธีที่สะดวก แต่ไม่ใช่เนื้อหาภาพถ่ายเพิ่มเติมจริง โหมดสีพื้นเติมพื้นที่ส่วนเผื่อตัดด้วยสีที่เลือกเท่านั้น ซึ่งตรงไปตรงมากว่าเมื่อหน้าไม่มีเนื้อหาชิดขอบที่ต้องขยาย',
      },
      {
        q: 'เครื่องหมายตัดและเครื่องหมายเรียงสีคืออะไร',
        a: 'เครื่องหมายตัดบอกโรงพิมพ์ว่าต้องตัดตรงไหนเพื่อให้ได้ขนาดสุดท้าย วางที่สี่มุมของหน้า นอกพื้นที่พิมพ์ เครื่องหมายเรียงสีซึ่งเป็นตัวเลือก ใช้ตรวจสอบการเรียงตัวของแต่ละรอบสีบนเครื่องพิมพ์มืออาชีพ',
      },
      {
        q: 'เครื่องมือแก้ไข TrimBox และ BleedBox ของ PDF หรือไม่',
        a: 'ใช่ นอกจากขยาย MediaBox เพื่อรองรับส่วนเผื่อตัดและเครื่องหมาย เครื่องมือยังกำหนด TrimBox ซึ่งเป็นขนาดสุดท้ายหลังตัด และ BleedBox ซึ่งเป็นพื้นที่รวมส่วนเผื่อตัด ตามที่สายงานพรีเพรสมืออาชีพต้องการ',
      },
      {
        q: 'PDF ที่เตรียมแล้วโรงพิมพ์ทุกแห่งรับหรือไม่',
        a: 'การตั้งค่าที่มี ได้แก่ ส่วนเผื่อตัด เครื่องหมายตัดและเรียงสี แถบสีตัวอย่าง ครอบคลุมข้อกำหนดที่พบบ่อยที่สุด แต่โรงพิมพ์แต่ละแห่งอาจมีข้อกำหนดของตนเอง (ความกว้างส่วนเผื่อตัด โปรไฟล์สี) โปรดตรวจสอบข้อกำหนดของโรงพิมพ์เสมอก่อนส่งจริง',
      },
    ],
    ja: [
      {
        q: '塗り足しとは何ですか？ なぜPDFに追加するのですか？',
        a: '塗り足しは、仕上がりサイズの外側に加える帯で、印刷所が裁ち落とすためのものです。断裁がコンマ数ミリずれても、白い線が現れないようにします。見た目の要素がページの縁に接するときは、欠かせません。',
      },
      {
        q: '「縁を鏡像で延長」の塗り足しと、「ベタ塗り」の塗り足しは、どう違いますか？',
        a: '鏡像のモードは、ページの各縁を、対応する縁から取った細い帯を反転させて延長し、内容が続いているかのような錯覚を作ります。実用的な方法ですが、本物の写真が追加されるわけではありません。ベタ塗りのモードは、塗り足しの範囲を、選んだ色で単に埋めるだけです。塗り足しを延長すべき内容がないページには、より誠実です。',
      },
      {
        q: '裁ちトンボと見当トンボとは、何ですか？',
        a: '裁ちトンボは、印刷所に、仕上がりサイズを得るためにどこで裁つかを示すもので、ページの四隅の、印刷範囲の外側に置かれます。見当トンボは任意で、プロ用の印刷機で、色の版の位置合わせを確認するために使います。',
      },
      {
        q: 'このツールは、PDFのTrimBoxとBleedBoxを変更しますか？',
        a: 'はい。塗り足しとマークを収めるために、MediaBoxを広げるだけでなく、プロの印刷前工程が期待するとおり、TrimBox（裁断後の仕上がりサイズ）とBleedBox（塗り足しを含む範囲）を、正確に設定します。',
      },
      {
        q: '準備したこのPDFは、どの印刷所でも受け付けてもらえますか？',
        a: '提供される設定（塗り足し、裁ちトンボと見当トンボ、目安のカラーバー）は、最も一般的な要件に対応しますが、印刷所ごとに、独自の要件（塗り足しの幅、カラープロファイル）があることがあります。最終的に送る前に、必ず、その印刷所の仕様書をご確認ください。',
      },
    ],
    uk: [
      {
        q: 'Що таке випуск під обрізання і навіщо додавати його до PDF?',
        a: 'Випуск під обрізання — це додаткова смуга за межами остаточного формату, яку друкар обрізає. Вона не дає зʼявитися білій облямівці, якщо розрізання відхилиться на кілька десятих міліметра: це необхідно, щойно зображення торкається краю сторінки.',
      },
      {
        q: 'Яка різниця між випуском під обрізання «дзеркало» і «суцільний колір»?',
        a: 'Режим «дзеркало» продовжує кожен край сторінки, відображаючи тонку смугу, взяту з відповідного краю, щоб створити ілюзію вмісту, що триває: практичний підхід, а не справжній додатковий фотографічний вміст. Режим «суцільний колір» просто заповнює зону випуску обраним відтінком, чесніше, коли на сторінці немає вмісту від краю до краю, який можна було б продовжити.',
      },
      {
        q: 'Що таке позначки розрізання й позначки суміщення?',
        a: 'Позначки розрізання показують друкареві, де різати, щоб отримати остаточний формат; їх розміщують у чотирьох кутах сторінки, поза друкованою ділянкою. Позначки суміщення, необовʼязкові, слугують для перевірки суміщення кольорових проходів на професійній машині.',
      },
      {
        q: 'Чи змінює інструмент TrimBox і BleedBox PDF?',
        a: 'Так, окрім збільшення MediaBox, щоб вмістити випуск і позначки, інструмент точно визначає TrimBox (остаточний формат після розрізання) і BleedBox (ділянку, що включає випуск), як цього очікує професійний ланцюг додрукарської підготовки.',
      },
      {
        q: 'Чи цей підготовлений PDF приймає будь-яка друкарня?',
        a: 'Запропоновані налаштування (випуск під обрізання, позначки розрізання й суміщення, орієнтовна кольорова шкала) охоплюють найпоширеніші вимоги, але кожна друкарня може мати власні настанови (ширина випуску, колірний профіль). Завжди перевіряйте її технічні вимоги перед остаточним надсиланням.',
      },
    ],
    ko: [
      {
        q: '도련이란 무엇이며 PDF에 왜 추가하나요?',
        a: '도련은 최종 크기 바깥에 추가되는 띠로, 인쇄소에서 잘라 내는 부분입니다. 재단이 몇 분의 1 밀리미터 어긋나더라도 흰 선이 나타나지 않게 해 줍니다. 시각 요소가 페이지 가장자리에 닿을 때마다 꼭 필요합니다.',
      },
      {
        q: '「가장자리 거울 복사」 도련과 「단색」 도련은 무엇이 다른가요?',
        a: '거울 복사 모드는 해당 가장자리에서 가져온 가는 띠를 거울처럼 반사하여 각 가장자리를 연장하며, 내용이 이어지는 듯한 착시를 줍니다. 편리한 방식이지만 실제로 추가된 사진 내용은 아닙니다. 단색 모드는 도련 영역을 선택한 색조로 채울 뿐이며, 연장할 도련 콘텐츠가 없는 페이지에서는 이쪽이 더 정직합니다.',
      },
      {
        q: '재단선과 등록 표시는 무엇인가요?',
        a: '재단선은 최종 크기가 되도록 어디를 잘라야 하는지 인쇄소에 알려 주며, 페이지의 네 모서리에 인쇄 영역 밖으로 놓입니다. 선택 사항인 등록 표시는 전문 인쇄기에서 색상별 인쇄의 정렬을 확인하는 데 쓰입니다.',
      },
      {
        q: '도구는 PDF의 TrimBox와 BleedBox를 변경하나요?',
        a: '네, 도련과 표시가 들어갈 수 있도록 MediaBox를 키우는 것 외에도, 도구는 전문 인쇄 전 공정이 기대하는 대로 TrimBox(재단 후의 최종 크기)와 BleedBox(도련을 포함하는 영역)를 정확히 지정합니다.',
      },
      {
        q: '이렇게 준비된 PDF를 모든 인쇄소에서 받아 주나요?',
        a: '제공되는 설정(도련, 재단선과 등록 표시, 참고용 컬러 바)은 가장 일반적인 요건을 충족하지만, 인쇄소마다 고유한 요구(도련 폭, 색상 프로파일)가 있을 수 있습니다. 최종 전송 전에 항상 해당 인쇄소의 사양서를 확인하세요.',
      },
    ],
    ru: [
      {
        q: 'Что такое вылеты и зачем добавлять их в PDF?',
        a: 'Вылеты — это дополнительная полоса за пределами итогового формата, которую типография обрезает. Она не даёт появиться белой каёмке, если резка отклонится на несколько десятых миллиметра, — необходима, как только изображение касается края страницы.',
      },
      {
        q: 'В чём разница между вылетами «зеркало» и «сплошной цвет»?',
        a: 'Режим «зеркало» продлевает каждый край страницы, отражая в нём тонкую полосу, взятую с соответствующего края, чтобы создать иллюзию продолжающегося содержимого, — практичный подход, но не настоящее дополнительное фотографическое содержимое. Режим «сплошной цвет» просто заполняет область вылетов выбранным оттенком, что честнее, когда на странице нет содержимого от края до края, которое можно продлить.',
      },
      {
        q: 'Что такое метки реза и метки совмещения?',
        a: 'Метки реза показывают типографии, где резать, чтобы получить итоговый формат; они стоят в четырёх углах страницы за пределами печатной области. Метки совмещения, необязательные, нужны, чтобы проверить совмещение красок на профессиональной печатной машине.',
      },
      {
        q: 'Изменяет ли инструмент TrimBox и BleedBox PDF?',
        a: 'Да: помимо увеличения MediaBox, чтобы вместить вылеты и метки, инструмент точно задаёт TrimBox — итоговый формат после реза — и BleedBox — область, включающую вылеты, — как ожидает профессиональная допечатная цепочка.',
      },
      {
        q: 'Принимается ли этот подготовленный PDF любой типографией?',
        a: 'Предлагаемые настройки — вылеты, метки реза и совмещения, ориентировочная цветовая шкала — покрывают самые частые требования, но у каждой типографии могут быть свои указания (ширина вылетов, цветовой профиль). Всегда сверяйтесь с её техническими требованиями перед окончательной отправкой.',
      },
    ],
    zh: [
      {
        q: '什么是出血？为什么要给 PDF 添加出血？',
        a: '出血，是成品尺寸之外多出来的一圈，供印刷厂裁掉。如果裁切偏差了零点几毫米，它可以避免出现白边——只要有图像触及页面边缘，就必不可少。',
      },
      {
        q: '“镜像”出血和“纯色”出血有什么区别？',
        a: '镜像模式，通过镜像取自对应边缘的一条细窄区域，来延伸页面的每条边，营造出内容继续延伸的错觉——这是一种便利的做法，但并不是真正多出来的照片内容。纯色模式，只是用所选的一种颜色填满出血区域，当页面没有可以延伸的通边内容时，这种做法更坦率。',
      },
      {
        q: '裁切标记和套准标记是什么？',
        a: '裁切标记告诉印刷厂在哪里裁切，才能得到成品尺寸，位于页面的四个角上，在印刷区域之外。套准标记是可选的，用于在专业印刷机上，检查各色印版的对位。',
      },
      {
        q: '这个工具会修改 PDF 的 TrimBox 和 BleedBox 吗？',
        a: '会的，除了放大 MediaBox 来容纳出血和标记之外，工具还会精确定义 TrimBox——裁切之后的成品尺寸——和 BleedBox——包含出血的区域——正如专业印前流程所期望的那样。',
      },
      {
        q: '准备好的这个 PDF，任何印刷厂都接受吗？',
        a: '所提供的设置——出血、裁切和套准标记、示意色标——涵盖了最常见的要求，但每家印刷厂都可能有自己的规定（出血的宽度、色彩配置文件）。在最终发送之前，请务必核对他们的技术规范。',
      },
    ],
    pl: [
      {
        q: 'Czym są spady i dlaczego dodawać je do pliku PDF?',
        a: 'Spad to dodatkowy pasek poza formatem końcowym, przeznaczony do przycięcia przez drukarnię. Zapobiega pojawieniu się białej linii, jeśli cięcie odchyli się o kilka dziesiątych milimetra — niezbędny zawsze, gdy element wizualny dotyka krawędzi strony.',
      },
      {
        q: 'Jaka jest różnica między spadem „Lustrzane odbicie krawędzi” a spadem „Jednolity kolor”?',
        a: 'Tryb lustrzany przedłuża każdą krawędź strony, odbijając wąski pasek pobrany z odpowiadającej krawędzi, aby stworzyć wrażenie ciągnącej się treści — praktyczne rozwiązanie, a nie prawdziwa dodatkowa treść fotograficzna. Tryb jednolitego koloru po prostu wypełnia strefę spadu wybranym odcieniem, uczciwszy, gdy strona nie ma treści na krawędzi do przedłużenia.',
      },
      {
        q: 'Czym są znaczniki cięcia i znaczniki pasowania?',
        a: 'Znaczniki cięcia wskazują drukarni, gdzie przyciąć, aby uzyskać format końcowy, umieszczone w czterech rogach strony, poza zadrukowaną strefą. Znaczniki pasowania, opcjonalne, służą do sprawdzenia wyrównania przebiegów koloru na profesjonalnej drukarce.',
      },
      {
        q: 'Czy narzędzie zmienia TrimBox i BleedBox pliku PDF?',
        a: 'Tak, oprócz powiększenia MediaBox, aby pomieścić spad i znaczniki, narzędzie precyzyjnie ustala TrimBox — format końcowy po cięciu — oraz BleedBox — strefę obejmującą spad —, tak jak wymaga tego profesjonalny łańcuch przygotowania do druku.',
      },
      {
        q: 'Czy ten przygotowany plik PDF jest akceptowany przez każdą drukarnię?',
        a: 'Oferowane ustawienia — spad, znaczniki cięcia i pasowania, orientacyjny pasek koloru — pokrywają najczęstsze wymagania, ale każda drukarnia może mieć własne wymogi (szerokość spadu, profil koloru). Zawsze sprawdź jej specyfikację przed ostatecznym wysłaniem.',
      },
    ],
    tr: [
      {
        q: 'Taşma payı nedir ve neden bir PDF’e eklenir?',
        a: 'Taşma payı, matbaa tarafından kesilmesi amaçlanan, nihai boyutun ötesinde ek bir şerittir. Kesim birkaç onda bir milimetre kayarsa ince bir beyaz çizginin görünmesini önler — bir görsel sayfanın kenarına değdiğinde vazgeçilmezdir.',
      },
      {
        q: '«Ayna» taşma payı ile «düz renk» taşma payı arasındaki fark nedir?',
        a: 'Ayna modu, aynı kenardan alınan ince bir şeridi yansıtarak sayfanın her kenarını uzatır, devam eden bir içerik yanılsaması vermek için — pratik bir yaklaşımdır, gerçek bir ek fotoğrafik içerik değil. Düz renk modu, taşma payı alanını basitçe seçilen bir renkle doldurur; sayfanın uzatılacak kenardan kenara bir içeriği olmadığında daha dürüst bir seçimdir.',
      },
      {
        q: 'Kesim işaretleri ve kayıt işaretleri nedir?',
        a: 'Kesim işaretleri, sayfanın dört köşesinde, basılı alanın dışında yer alarak matbaaya nihai boyut için nereden kesileceğini gösterir. İsteğe bağlı kayıt işaretleri, profesyonel bir baskı makinesinde renk geçişlerinin hizalanmasını kontrol etmek için kullanılır.',
      },
      {
        q: 'Araç, PDF’in TrimBox ve BleedBox’ını değiştiriyor mu?',
        a: 'Evet, taşma payını ve işaretleri barındırmak için MediaBox’ı büyütmeye ek olarak, araç TrimBox’ı — kesimden sonraki nihai boyut — ve BleedBox’ı — taşma payını içeren alan — profesyonel bir baskı öncesi iş akışının beklediği şekilde hassas olarak tanımlar.',
      },
      {
        q: 'Bu hazırlanmış PDF herhangi bir matbaa tarafından kabul edilir mi?',
        a: 'Sunulan ayarlar — taşma payı, kesim ve kayıt işaretleri, gösterge niteliğinde bir renk skalası — en yaygın gereksinimleri kapsar, ancak her matbaanın kendi özellikleri (taşma payı genişliği, renk profili) olabilir. Nihai göndermeden önce her zaman matbaanın şartnamesini kontrol edin.',
      },
    ],
    id: [
      {
        q: 'Apa itu bleed dan mengapa perlu ditambahkan ke PDF?',
        a: 'Bleed adalah jalur tambahan di luar format akhir, yang dimaksudkan untuk dipotong oleh percetakan. Ini mencegah munculnya garis putih jika pemotongan meleset beberapa persepuluh milimeter — sangat penting begitu visual menyentuh tepi halaman.',
      },
      {
        q: 'Apa perbedaan antara bleed «cermin» dan bleed «warna polos»?',
        a: 'Mode cermin memperpanjang setiap tepi halaman dengan mencerminkan jalur tipis yang diambil dari tepi yang sesuai, untuk memberi ilusi isi yang berlanjut — pendekatan praktis, bukan isi fotografi tambahan yang sesungguhnya. Mode warna polos hanya mengisi area bleed dengan warna pilihan, lebih jujur ketika halaman tidak memiliki isi tepi ke tepi untuk dilanjutkan.',
      },
      {
        q: 'Apa itu tanda potong dan tanda register?',
        a: 'Tanda potong menunjukkan kepada percetakan di mana harus memotong untuk mendapatkan format akhir, ditempatkan di keempat sudut halaman, di luar area cetak. Tanda register, opsional, digunakan untuk memeriksa keselarasan lintasan warna pada mesin cetak profesional.',
      },
      {
        q: 'Apakah alat ini mengubah TrimBox dan BleedBox PDF?',
        a: 'Ya, selain memperbesar MediaBox untuk menampung bleed dan tanda-tanda, alat ini menentukan secara presisi TrimBox — format akhir setelah dipotong — dan BleedBox — area yang mencakup bleed —, seperti yang diharapkan oleh alur prapercetakan profesional.',
      },
      {
        q: 'Apakah PDF yang telah disiapkan ini diterima oleh percetakan mana pun?',
        a: 'Pengaturan yang ditawarkan — bleed, tanda potong dan register, bilah warna indikatif — mencakup persyaratan yang paling umum, tetapi setiap percetakan bisa memiliki ketentuannya sendiri (lebar bleed, profil warna). Selalu periksa persyaratan mereka sebelum pengiriman akhir.',
      },
    ],
    nl: [
      {
        q: 'Wat is afloop en waarom aan een PDF toevoegen?',
        a: 'Afloop is een extra strook buiten het uiteindelijke formaat, bedoeld om door de drukkerij te worden weggesneden. Het voorkomt dat er een witte lijn ontstaat als het snijden een paar tiende millimeter afwijkt — onmisbaar zodra een visueel element de paginarand raakt.',
      },
      {
        q: 'Wat is het verschil tussen de afloop “Spiegel van de rand” en de afloop “Effen kleur”?',
        a: 'De spiegelmodus verlengt elke paginarand door een dunne strook van de bijbehorende rand te spiegelen, om de illusie van doorlopende inhoud te wekken — een praktische benadering, geen echte extra fotografische inhoud. De modus effen kleur vult de afloopzone gewoon met een gekozen tint, eerlijker wanneer de pagina geen aflopende inhoud heeft om te verlengen.',
      },
      {
        q: 'Wat zijn snijtekens en paskruisen?',
        a: 'De snijtekens geven de drukkerij aan waar moet worden gesneden om het uiteindelijke formaat te krijgen, geplaatst in de vier hoeken van de pagina, buiten de bedrukte zone. De paskruisen, optioneel, dienen om de uitlijning van de kleurpassages op een professionele drukpers te controleren.',
      },
      {
        q: 'Wijzigt de tool de TrimBox en de BleedBox van de PDF?',
        a: 'Ja, naast het vergroten van de MediaBox om ruimte te maken voor de afloop en de tekens, stelt de tool nauwkeurig de TrimBox in — het uiteindelijke formaat na het snijden — en de BleedBox — de zone die de afloop omvat —, zoals een professionele prepressketen verwacht.',
      },
      {
        q: 'Wordt deze voorbereide PDF door elke drukkerij geaccepteerd?',
        a: 'De geboden instellingen — afloop, snij- en paskruisen, indicatieve kleurbalk — dekken de meest voorkomende eisen, maar elke drukkerij kan eigen vereisten hebben (afloopbreedte, kleurprofiel). Controleer altijd het specificatieblad van de drukkerij vóór de definitieve verzending.',
      },
    ],
    vi: [
      {
        q: 'Vùng tràn lề (bleed) là gì và vì sao cần thêm vào một tệp PDF?',
        a: 'Vùng tràn lề là một dải bổ sung vượt ra ngoài khổ giấy cuối cùng, để nhà in cắt bỏ đi. Nó giúp tránh một viền trắng mỏng xuất hiện nếu đường cắt lệch đi vài phần mười milimét — điều bắt buộc ngay khi có một hình ảnh chạm tới mép trang.',
      },
      {
        q: 'Khác biệt giữa vùng tràn lề kiểu «phản chiếu» và kiểu «màu đồng nhất» là gì?',
        a: 'Chế độ phản chiếu kéo dài mỗi mép trang bằng cách phản chiếu một dải mỏng lấy từ chính mép đó, để tạo cảm giác nội dung tiếp diễn — đây là một giải pháp thực dụng, không phải nội dung hình ảnh thật sự bổ sung. Chế độ màu đồng nhất chỉ đơn giản tô đầy vùng tràn lề bằng một màu đã chọn, trung thực hơn khi trang không có nội dung chạm mép để kéo dài.',
      },
      {
        q: 'Dấu cắt và dấu canh màu là gì?',
        a: 'Dấu cắt cho nhà in biết vị trí cần cắt để có được khổ giấy cuối cùng, được đặt ở bốn góc trang, bên ngoài vùng in. Dấu canh màu, tùy chọn, dùng để kiểm tra độ căn chỉnh của các lớp màu trên máy in chuyên nghiệp.',
      },
      {
        q: 'Công cụ này có thay đổi TrimBox và BleedBox của tệp PDF không?',
        a: 'Có, ngoài việc mở rộng MediaBox để chứa vùng tràn lề và các dấu, công cụ còn xác định chính xác TrimBox — khổ giấy cuối cùng sau khi cắt — và BleedBox — vùng bao gồm cả phần tràn lề — đúng như một quy trình tiền in ấn chuyên nghiệp yêu cầu.',
      },
      {
        q: 'Tệp PDF đã chuẩn bị này có được mọi nhà in chấp nhận không?',
        a: 'Các thiết lập được cung cấp — vùng tràn lề, dấu cắt và dấu canh màu, thanh màu tham chiếu — đáp ứng các yêu cầu phổ biến nhất, nhưng mỗi nhà in có thể có yêu cầu riêng (bề rộng tràn lề, hệ màu). Hãy luôn kiểm tra bảng yêu cầu kỹ thuật của họ trước khi gửi bản cuối cùng.',
      },
    ],
  },
}
