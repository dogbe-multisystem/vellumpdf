import type { Lang } from './i18n'
import type { ToolFaqEntry } from './toolfaq-4'

/**
 * FAQ des outils de structure de document et de confidentialité livrés dans
 * cette fournée : table-des-matieres, pieces-jointes, inspecter, inventaire,
 * plus une question sur le tri ajouté à fusionner. Même forme que
 * toolfaq-4.ts ; fusionné dans toolfaq.ts par l'orchestrateur.
 */
export const toolFaq7: Record<string, Partial<Record<Lang, ToolFaqEntry[]>>> = {
  'table-des-matieres': {
    fr: [
      {
        q: 'Comment VellumPDF détecte-t-il les titres d’un PDF ?',
        a: 'L’outil observe la couche texte du document : une taille de police nettement supérieure au corps du texte, une graisse « gras », une numérotation (« 1. », « 1.2 », « Article 3 », « Kapitel 4 ») et la position en haut de page sont autant de signaux combinés. Aucune structure n’étant réellement stockée dans un PDF, il s’agit d’une détection, pas d’une lecture — à vérifier et corriger avant d’enregistrer.',
      },
      {
        q: 'La hiérarchie proposée est-elle toujours juste ?',
        a: 'Non, et ce n’est pas l’objectif : elle sert de point de départ. Renommez une entrée, changez son niveau, supprimez celles qui ne sont pas des titres, ajoutez celles qui ont été manquées — la liste reste entièrement modifiable jusqu’à l’enregistrement. Un document sans signal net (scan non reconnu, mise en page atypique) part d’une liste vide.',
      },
      {
        q: 'Quelle est la différence avec l’outil « Signets & sommaire » ?',
        a: '« Signets & sommaire » modifie une table des matières déjà présente ou en construit une à la main, entrée par entrée. « Créer une table des matières » détecte automatiquement les titres à partir du contenu du document, avec en plus la possibilité d’imprimer une page de sommaire visible, en tête de fichier.',
      },
      {
        q: 'Que fait l’option d’insérer une page de sommaire imprimée ?',
        a: 'En plus des signets cliquables du volet de navigation, elle ajoute au début du document une ou plusieurs pages listant chaque titre avec son numéro de page. Ces numéros tiennent compte des pages de sommaire elles-mêmes : une page insérée décale d’autant la numérotation du reste du document.',
      },
      {
        q: 'Le texte, les images et les polices du document sont-ils modifiés ?',
        a: 'Non. Seule l’arborescence des signets est réécrite, et la page de sommaire, si vous l’activez, s’ajoute sans toucher au contenu existant. Le traitement a lieu entièrement dans votre navigateur, sans envoi du fichier à un serveur.',
      },
    ],
    de: [
      {
        q: 'Wie erkennt VellumPDF die Titel eines PDF?',
        a: 'Das Werkzeug wertet die Textebene des Dokuments aus: eine Schriftgrösse deutlich über dem Fliesstext, eine „fette“ Schriftschnitt, eine Nummerierung („1.“, „1.2“, „Kapitel 4“) und die Position am oberen Seitenrand werden gemeinsam berücksichtigt. Da ein PDF keine echte Struktur speichert, handelt es sich um eine Erkennung, keine Lektüre — vor dem Speichern zu prüfen und zu korrigieren.',
      },
      {
        q: 'Ist die vorgeschlagene Hierarchie immer richtig?',
        a: 'Nein, und das ist auch nicht das Ziel: Sie dient als Ausgangspunkt. Benennen Sie einen Eintrag um, ändern Sie seine Ebene, löschen Sie, was kein Titel ist, fügen Sie Übersehenes hinzu — die Liste bleibt bis zum Speichern vollständig bearbeitbar. Ein Dokument ohne klares Signal (nicht erkannter Scan, ungewöhnliches Layout) startet mit einer leeren Liste.',
      },
      {
        q: 'Worin liegt der Unterschied zu „Lesezeichen & Inhalt“?',
        a: '„Lesezeichen & Inhalt“ bearbeitet ein bereits vorhandenes Inhaltsverzeichnis oder baut eines von Hand auf, Eintrag für Eintrag. „Inhaltsverzeichnis erstellen“ erkennt die Titel automatisch aus dem Inhalt des Dokuments und kann zusätzlich eine sichtbare Inhaltsverzeichnisseite am Dokumentanfang drucken.',
      },
      {
        q: 'Was bewirkt die Option zum Einfügen einer gedruckten Inhaltsverzeichnisseite?',
        a: 'Zusätzlich zu den klickbaren Lesezeichen im Navigationsbereich fügt sie am Dokumentanfang eine oder mehrere Seiten ein, die jeden Titel mit seiner Seitenzahl auflisten. Diese Zahlen berücksichtigen die Inhaltsverzeichnisseiten selbst: Eine eingefügte Seite verschiebt die Nummerierung des restlichen Dokuments entsprechend.',
      },
      {
        q: 'Werden Text, Bilder und Schriften des Dokuments verändert?',
        a: 'Nein. Nur der Lesezeichenbaum wird neu geschrieben, und die Inhaltsverzeichnisseite wird, falls aktiviert, hinzugefügt, ohne den bestehenden Inhalt zu berühren. Die Verarbeitung erfolgt vollständig in Ihrem Browser, ohne dass die Datei an einen Server gesendet wird.',
      },
    ],
    it: [
      {
        q: 'Come rileva VellumPDF i titoli di un PDF?',
        a: 'Lo strumento osserva lo strato di testo del documento: una dimensione del carattere nettamente superiore al corpo del testo, un grassetto, una numerazione («1.», «1.2», «Articolo 3») e la posizione in cima alla pagina sono segnali combinati. Poiché un PDF non memorizza una struttura reale, si tratta di un rilevamento, non di una lettura — da verificare e correggere prima di salvare.',
      },
      {
        q: 'La gerarchia proposta è sempre corretta?',
        a: 'No, e non è questo l’obiettivo: serve da punto di partenza. Rinomini una voce, ne cambi il livello, elimini ciò che non è un titolo, aggiunga ciò che è stato tralasciato — l’elenco resta interamente modificabile fino al salvataggio. Un documento senza segnali netti (scansione non riconosciuta, impaginazione atipica) parte da un elenco vuoto.',
      },
      {
        q: 'Qual è la differenza con lo strumento «Segnalibri e sommario»?',
        a: '«Segnalibri e sommario» modifica un sommario già presente o ne costruisce uno a mano, voce per voce. «Creare un sommario» rileva automaticamente i titoli a partire dal contenuto del documento, con in più la possibilità di stampare una pagina di sommario visibile, in testa al file.',
      },
      {
        q: 'Cosa fa l’opzione di inserire una pagina di sommario stampata?',
        a: 'Oltre ai segnalibri cliccabili del pannello di navigazione, aggiunge all’inizio del documento una o più pagine che elencano ogni titolo con il relativo numero di pagina. Questi numeri tengono conto delle stesse pagine di sommario: una pagina inserita sposta di conseguenza la numerazione del resto del documento.',
      },
      {
        q: 'Testo, immagini e caratteri del documento vengono modificati?',
        a: 'No. Viene riscritta solo la struttura dei segnalibri, e la pagina di sommario, se attivata, si aggiunge senza toccare il contenuto esistente. L’elaborazione avviene interamente nel Suo browser, senza invio del file a un server.',
      },
    ],
    en: [
      {
        q: 'How does VellumPDF detect a PDF’s headings?',
        a: 'The tool looks at the document’s text layer: font size clearly larger than the body text, a bold weight, numbering (“1.”, “1.2”, “Article 3”), and position near the top of the page are combined signals. Since a PDF stores no real structure, this is detection, not reading — check and correct it before saving.',
      },
      {
        q: 'Is the suggested hierarchy always right?',
        a: 'No, and that isn’t the goal: it’s a starting point. Rename an entry, change its level, delete anything that isn’t a heading, add anything that was missed — the list stays fully editable until you save. A document with no clear signal (an unrecognized scan, an unusual layout) starts from an empty list.',
      },
      {
        q: 'What’s the difference with the “Bookmarks & outline” tool?',
        a: '“Bookmarks & outline” edits a table of contents that already exists, or builds one by hand, entry by entry. “Create a table of contents” automatically detects headings from the document’s content, with the added option of printing a visible contents page at the start of the file.',
      },
      {
        q: 'What does the option to insert a printed contents page do?',
        a: 'On top of the clickable bookmarks in the navigation panel, it adds one or more pages at the start of the document listing each heading with its page number. Those numbers account for the contents pages themselves: an inserted page shifts the numbering of the rest of the document accordingly.',
      },
      {
        q: 'Are the document’s text, images and fonts changed?',
        a: 'No. Only the bookmark tree is rewritten, and the contents page, if enabled, is added without touching the existing content. Processing happens entirely in your browser, with the file never sent to a server.',
      },
    ],
    es: [
      {
        q: '¿Cómo detecta VellumPDF los títulos de un PDF?',
        a: 'La herramienta observa la capa de texto del documento: un tamaño de fuente claramente superior al cuerpo del texto, un grosor «negrita», una numeración («1.», «1.2», «Artículo 3») y la posición en la parte superior de la página son señales combinadas. Dado que un PDF no almacena una estructura real, se trata de una detección, no de una lectura — conviene verificarla y corregirla antes de guardar.',
      },
      {
        q: '¿La jerarquía propuesta es siempre correcta?',
        a: 'No, y ese no es el objetivo: sirve como punto de partida. Renombre una entrada, cambie su nivel, elimine lo que no sea un título, añada lo que se haya pasado por alto — la lista permanece totalmente editable hasta el momento de guardar. Un documento sin una señal clara (un escaneo no reconocido, una maquetación atípica) parte de una lista vacía.',
      },
      {
        q: '¿Cuál es la diferencia con la herramienta «Marcadores y sumario»?',
        a: '«Marcadores y sumario» modifica una tabla de contenido ya existente o construye una a mano, entrada por entrada. «Crear una tabla de contenido» detecta automáticamente los títulos a partir del contenido del documento, con la posibilidad adicional de imprimir una página de sumario visible al principio del archivo.',
      },
      {
        q: '¿Qué hace la opción de insertar una página de sumario impresa?',
        a: 'Además de los marcadores en los que se puede hacer clic en el panel de navegación, añade al principio del documento una o varias páginas que enumeran cada título con su número de página. Estos números tienen en cuenta las propias páginas de sumario: una página insertada desplaza en consecuencia la numeración del resto del documento.',
      },
      {
        q: '¿Se modifican el texto, las imágenes y las fuentes del documento?',
        a: 'No. Solo se reescribe el árbol de marcadores, y la página de sumario, si la activa, se añade sin tocar el contenido existente. El procesamiento tiene lugar íntegramente en su navegador, sin que el archivo se envíe a ningún servidor.',
      },
    ],
    pt: [
      {
        q: 'Como o VellumPDF detecta os títulos de um PDF?',
        a: 'A ferramenta observa a camada de texto do documento: um tamanho de fonte claramente maior que o corpo do texto, um peso «negrito», uma numeração («1.», «1.2», «Artigo 3») e a posição no alto da página são sinais combinados. Como um PDF não armazena uma estrutura real, trata-se de uma detecção, não de uma leitura — vale conferi-la e corrigi-la antes de salvar.',
      },
      {
        q: 'A hierarquia proposta está sempre correta?',
        a: 'Não, e esse não é o objetivo: ela serve de ponto de partida. Renomeie uma entrada, mude o nível dela, exclua o que não for título, acrescente o que tiver escapado — a lista continua totalmente editável até o momento de salvar. Um documento sem um sinal claro (uma digitalização não reconhecida, uma diagramação atípica) parte de uma lista vazia.',
      },
      {
        q: 'Qual a diferença em relação à ferramenta «Marcadores e sumário»?',
        a: '«Marcadores e sumário» altera um sumário já existente ou constrói um à mão, entrada por entrada. «Criar um sumário» detecta automaticamente os títulos a partir do conteúdo do documento, com a possibilidade adicional de imprimir uma página de sumário visível no início do arquivo.',
      },
      {
        q: 'O que faz a opção de inserir uma página de sumário impressa?',
        a: 'Além dos marcadores clicáveis no painel de navegação, ela acrescenta no início do documento uma ou várias páginas que listam cada título com o número da página. Esses números levam em conta as próprias páginas de sumário: uma página inserida desloca a numeração do resto do documento na mesma medida.',
      },
      {
        q: 'O texto, as imagens e as fontes do documento são alterados?',
        a: 'Não. Só a árvore de marcadores é reescrita, e a página de sumário, se você a ativar, é acrescentada sem tocar no conteúdo existente. O processamento acontece inteiramente no seu navegador, sem que o arquivo seja enviado a nenhum servidor.',
      },
    ],
    hi: [
      {
        q: 'VellumPDF किसी PDF के शीर्षक कैसे पहचानता है?',
        a: 'टूल दस्तावेज़ की टेक्स्ट परत को देखता है: मुख्य टेक्स्ट से साफ़ तौर पर बड़ा फ़ॉन्ट आकार, “बोल्ड” वज़न, क्रमांक (“1.”, “1.2”, “Article 3”, “Kapitel 4”) और पृष्ठ के ऊपर की स्थिति, ये सब संकेत मिलाकर देखे जाते हैं। चूँकि PDF में कोई संरचना असल में सहेजी नहीं होती, यह पहचान है, पढ़ना नहीं — सहेजने से पहले उसे जाँचना और सुधारना चाहिए।',
      },
      {
        q: 'क्या सुझाया गया पदानुक्रम हमेशा सही होता है?',
        a: 'नहीं, और यह उसका उद्देश्य भी नहीं: वह शुरुआती बिंदु का काम करता है। किसी प्रविष्टि का नाम बदलें, उसका स्तर बदलें, जो शीर्षक नहीं हैं उन्हें हटाएँ, जो छूट गए उन्हें जोड़ें — सूची सहेजने तक पूरी तरह संपादित की जा सकती है। जिस दस्तावेज़ में कोई साफ़ संकेत न हो (बिना पहचाना स्कैन, अनोखा लेआउट), वह खाली सूची से शुरू होता है।',
      },
      {
        q: '“बुकमार्क और विषय-सूची” टूल से इसका क्या फ़र्क है?',
        a: '“बुकमार्क और विषय-सूची” पहले से मौजूद विषय-सूची को बदलता है या हाथ से, प्रविष्टि-दर-प्रविष्टि, एक बनाता है। “विषय-सूची बनाएँ” दस्तावेज़ की सामग्री से शीर्षक अपने आप पहचानता है, साथ में फ़ाइल के शुरू में एक दिखने वाला विषय-सूची पृष्ठ छापने की सुविधा भी देता है।',
      },
      {
        q: 'छपा हुआ विषय-सूची पृष्ठ जोड़ने वाला विकल्प क्या करता है?',
        a: 'नेविगेशन पैनल के क्लिक करने योग्य बुकमार्क के अलावा, यह दस्तावेज़ की शुरुआत में एक या कई पृष्ठ जोड़ता है जिनमें हर शीर्षक अपने पृष्ठ नंबर के साथ सूचीबद्ध होता है। ये नंबर विषय-सूची के पृष्ठों को भी गिनते हैं: जोड़ा गया पृष्ठ दस्तावेज़ के बाकी हिस्से की नंबरिंग को उतना ही खिसका देता है।',
      },
      {
        q: 'क्या दस्तावेज़ का टेक्स्ट, इमेज और फ़ॉन्ट बदले जाते हैं?',
        a: 'नहीं। सिर्फ़ बुकमार्क का वृक्ष दोबारा लिखा जाता है, और विषय-सूची पृष्ठ, अगर आप उसे चालू करें, मौजूदा सामग्री को छुए बिना जुड़ जाता है। प्रोसेसिंग पूरी तरह आपके ब्राउज़र में होती है, फ़ाइल किसी सर्वर को भेजे बिना।',
      },
    ],
    ar: [
      {
        q: 'كيف يكتشف VellumPDF عناوين ملف PDF؟',
        a: 'تراقب الأداة طبقة نص المستند: حجم خط أكبر بوضوح من متن النص، وسماكة «غامق»، وترقيم («1.» أو «1.2» أو «المادة 3» أو «Kapitel 4») والموضع في أعلى الصفحة، وكلها إشارات تُجمع. ولأن ملف PDF لا يخزّن أي بنية فعلًا، فالأمر اكتشاف لا قراءة — يجب التحقق منه وتصحيحه قبل الحفظ.',
      },
      {
        q: 'هل التسلسل الهرمي المقترح صحيح دائمًا؟',
        a: 'لا، وليس هذا هدفه: فهو نقطة انطلاق. أعد تسمية مدخل، وغيّر مستواه، واحذف ما ليس عناوين، وأضف ما فاته — وتبقى القائمة قابلة للتعديل بالكامل حتى الحفظ. والمستند الذي لا إشارة واضحة فيه (مسح ضوئي غير متعرَّف عليه، أو تنسيق غير معتاد) ينطلق من قائمة فارغة.',
      },
      {
        q: 'ما الفرق بينها وبين أداة «الإشارات المرجعية والفهرس»؟',
        a: 'تعدّل «الإشارات المرجعية والفهرس» جدول محتويات موجودًا أو تبني واحدًا يدويًا، مدخلًا بمدخل. أما «إنشاء جدول المحتويات» فتكتشف العناوين تلقائيًا من محتوى المستند، مع إمكانية إضافية لطباعة صفحة فهرس مرئية، في مقدمة الملف.',
      },
      {
        q: 'ماذا يفعل خيار إدراج صفحة فهرس مطبوعة؟',
        a: 'إضافة إلى الإشارات المرجعية القابلة للنقر في لوحة التنقل، يضيف في بداية المستند صفحة أو عدة صفحات تسرد كل عنوان مع رقم صفحته. وتراعي هذه الأرقام صفحات الفهرس نفسها: فالصفحة المُدرَجة تزيح ترقيم بقية المستند بقدرها.',
      },
      {
        q: 'هل يُعدَّل نص المستند وصوره وخطوطه؟',
        a: 'لا. لا تُعاد كتابة سوى شجرة الإشارات المرجعية، وتُضاف صفحة الفهرس، إن فعّلتها، دون المساس بالمحتوى الموجود. وتجري المعالجة بالكامل داخل متصفحك، دون إرسال الملف إلى خادم.',
      },
    ],
    th: [
      {
        q: 'VellumPDF ตรวจจับหัวเรื่องของ PDF ได้อย่างไร',
        a: 'เครื่องมือสังเกตชั้นข้อความของเอกสาร ได้แก่ ขนาดแบบอักษรที่ใหญ่กว่าเนื้อหาชัดเจน น้ำหนัก “ตัวหนา” เลขลำดับ (“1.” “1.2” “Article 3” “Kapitel 4”) และตำแหน่งที่ด้านบนของหน้า เป็นสัญญาณที่นำมารวมกัน เนื่องจากไม่มีโครงสร้างใดถูกเก็บไว้จริงใน PDF จึงเป็นการตรวจจับ ไม่ใช่การอ่าน ซึ่งควรตรวจสอบและแก้ไขก่อนบันทึก',
      },
      {
        q: 'ลำดับชั้นที่เสนอถูกต้องเสมอหรือไม่',
        a: 'ไม่ และไม่ใช่เป้าหมาย เป็นเพียงจุดเริ่มต้น เปลี่ยนชื่อรายการ เปลี่ยนระดับ ลบรายการที่ไม่ใช่หัวเรื่อง เพิ่มรายการที่ตกหล่น รายการแก้ไขได้ทั้งหมดจนถึงการบันทึก เอกสารที่ไม่มีสัญญาณชัดเจน (ภาพสแกนที่ยังไม่รู้จำข้อความ เลย์เอาต์ที่ผิดปกติ) จะเริ่มจากรายการว่าง',
      },
      {
        q: 'ต่างจากเครื่องมือ “บุ๊กมาร์กและสารบัญ” อย่างไร',
        a: '“บุ๊กมาร์กและสารบัญ” แก้ไขสารบัญที่มีอยู่หรือสร้างด้วยมือทีละรายการ ส่วน “สร้างสารบัญ” ตรวจจับหัวเรื่องโดยอัตโนมัติจากเนื้อหาของเอกสาร และยังพิมพ์หน้าสารบัญที่มองเห็นได้ไว้ต้นไฟล์ได้ด้วย',
      },
      {
        q: 'ตัวเลือกแทรกหน้าสารบัญที่พิมพ์ได้ทำอะไร',
        a: 'นอกเหนือจากบุ๊กมาร์กที่คลิกได้ในแผงนำทาง ตัวเลือกนี้เพิ่มหนึ่งหน้าหรือมากกว่าที่ต้นเอกสาร แสดงทุกหัวเรื่องพร้อมเลขหน้า เลขเหล่านี้คำนึงถึงหน้าสารบัญเอง หน้าที่แทรกเข้ามาเลื่อนเลขหน้าของส่วนที่เหลือไปตามนั้น',
      },
      {
        q: 'ข้อความ รูปภาพ และแบบอักษรของเอกสารถูกแก้ไขหรือไม่',
        a: 'ไม่ มีเพียงโครงสร้างต้นไม้ของบุ๊กมาร์กที่ถูกเขียนใหม่ และหน้าสารบัญหากคุณเปิดใช้จะถูกเพิ่มโดยไม่แตะต้องเนื้อหาที่มีอยู่ การประมวลผลเกิดขึ้นทั้งหมดในเบราว์เซอร์ของคุณ โดยไม่ส่งไฟล์ไปยังเซิร์ฟเวอร์',
      },
    ],
    ja: [
      {
        q: 'VellumPDFは、PDFの見出しを、どうやって検出しますか？',
        a: 'ツールは、ドキュメントのテキストレイヤーを見ます。本文よりはっきり大きいフォントサイズ、「太字」の太さ、番号づけ（「1.」「1.2」「第3条」）、ページ上部での位置を、組み合わせた手がかりとして使います。PDFは本当の構造を保存していないので、これは読み取りではなく検出です。保存する前に、確認して直す価値があります。',
      },
      {
        q: '提案された階層は、いつも正しいですか？',
        a: 'いいえ。それは目的ではありません。出発点として使うものです。項目の名前を変える、階層を変える、見出しでないものを削除する、漏れたものを追加する。一覧は、保存する瞬間まで、完全に編集できます。はっきりした手がかりのないドキュメント（認識されていないスキャン、特殊なレイアウト）は、空の一覧から始まります。',
      },
      {
        q: '「しおりと目次」ツールとは、何が違いますか？',
        a: '「しおりと目次」は、すでにある目次を変更するか、項目を1つずつ手で作ります。「目次を作成」は、ドキュメントの内容から、見出しを自動で検出します。さらに、ファイルの先頭に、見える目次ページを印刷する選択肢があります。',
      },
      {
        q: '印刷用の目次ページを挿入するオプションは、何をしますか？',
        a: '移動パネルのクリックできるしおりに加えて、ドキュメントの先頭に、各見出しとそのページ番号を一覧にした、1ページまたは複数のページを追加します。その番号は、目次ページ自体のページ数も考慮に入れています。挿入したページの分だけ、ドキュメントの残りの番号が、ずれます。',
      },
      {
        q: 'ドキュメントのテキスト、画像、フォントは、変更されますか？',
        a: 'いいえ。書き換えられるのは、しおりのツリーだけで、目次ページは、有効にした場合、既存の内容に手を加えずに追加されます。処理は、すべてお使いのブラウザー内で行われ、ファイルがサーバーに送られることはありません。',
      },
    ],
    uk: [
      {
        q: 'Як VellumPDF виявляє заголовки PDF?',
        a: 'Інструмент спостерігає за текстовим шаром документа: розмір шрифту, помітно більший за основний текст, «напівжирне» накреслення, нумерація («1.», «1.2», «Стаття 3», «Kapitel 4») та положення вгорі сторінки — усе це сигнали, що поєднуються. Оскільки в PDF насправді не зберігається жодної структури, це виявлення, а не читання: його слід перевірити й виправити перед збереженням.',
      },
      {
        q: 'Чи запропонована ієрархія завжди правильна?',
        a: 'Ні, і це не мета: вона слугує відправною точкою. Перейменуйте запис, змініть його рівень, видаліть ті, що не є заголовками, додайте пропущені: список залишається цілком придатним для редагування до збереження. Документ без чіткого сигналу (нерозпізнаний скан, нетипова верстка) починається з порожнього списку.',
      },
      {
        q: 'Яка різниця з інструментом «Закладки та зміст»?',
        a: '«Закладки та зміст» змінює вже наявний зміст або будує його вручну, запис за записом. «Створити зміст» автоматично виявляє заголовки за вмістом документа, із додатковою можливістю надрукувати видиму сторінку змісту на початку файлу.',
      },
      {
        q: 'Що робить опція вставлення друкованої сторінки змісту?',
        a: 'На додачу до клікабельних закладок панелі навігації вона додає на початку документа одну чи кілька сторінок, що перелічують кожен заголовок із номером сторінки. Ці номери враховують самі сторінки змісту: вставлена сторінка відповідно зсуває нумерацію решти документа.',
      },
      {
        q: 'Чи змінюються текст, зображення та шрифти документа?',
        a: 'Ні. Перезаписується лише дерево закладок, а сторінка змісту, якщо Ви її вмикаєте, додається, не чіпаючи наявного вмісту. Обробка відбувається цілком у Вашому браузері, без надсилання файлу на сервер.',
      },
    ],
    ko: [
      {
        q: 'VellumPDF는 PDF의 제목을 어떻게 감지하나요?',
        a: '도구는 문서의 텍스트 레이어를 관찰합니다. 본문보다 눈에 띄게 큰 글꼴 크기, 「굵게」 굵기, 번호(「1.」, 「1.2」, 「제3조」), 페이지 상단의 위치가 함께 신호가 됩니다. PDF에는 실제 구조가 저장되어 있지 않으므로 읽는 것이 아니라 감지하는 것입니다. 저장하기 전에 확인하고 수정하는 것이 좋습니다.',
      },
      {
        q: '제안되는 계층 구조는 항상 정확한가요?',
        a: '아니요, 그것이 목적도 아닙니다. 출발점으로 쓰는 것입니다. 항목 이름을 바꾸고, 단계를 바꾸고, 제목이 아닌 것은 삭제하고, 놓친 것은 추가하세요. 목록은 저장하는 순간까지 전부 편집할 수 있습니다. 분명한 신호가 없는 문서(인식되지 않은 스캔본, 특이한 레이아웃)는 빈 목록에서 시작합니다.',
      },
      {
        q: '「책갈피와 목차」 도구와는 무엇이 다른가요?',
        a: '「책갈피와 목차」는 이미 있는 목차를 수정하거나 항목을 하나씩 직접 만듭니다. 「목차 만들기」는 문서의 내용에서 제목을 자동으로 감지하며, 파일 앞부분에 보이는 목차 페이지를 인쇄할 수 있다는 점이 추가됩니다.',
      },
      {
        q: '인쇄용 목차 페이지를 삽입하는 옵션은 무엇을 하나요?',
        a: '탐색 패널의 클릭 가능한 책갈피 외에, 문서 앞부분에 각 제목과 페이지 번호를 나열한 페이지를 하나 또는 여러 개 추가합니다. 이 번호에는 목차 페이지 자체가 반영됩니다. 삽입된 페이지는 문서의 나머지 번호를 그만큼 밀어냅니다.',
      },
      {
        q: '문서의 텍스트, 이미지, 글꼴이 바뀌나요?',
        a: '아니요. 책갈피 트리만 다시 쓰이며, 목차 페이지는 사용을 선택하면 기존 내용은 건드리지 않고 추가됩니다. 처리는 파일을 서버로 보내지 않고 전적으로 브라우저에서 이루어집니다.',
      },
    ],
    ru: [
      {
        q: 'Как VellumPDF определяет заголовки PDF?',
        a: 'Инструмент наблюдает текстовый слой документа: размер шрифта, заметно превышающий основной текст, «жирное» начертание, нумерация («1.», «1.2», «Статья 3», «Kapitel 4») и положение вверху страницы — всё это сигналы, которые учитываются вместе. Поскольку в PDF на самом деле не хранится никакая структура, это обнаружение, а не чтение — его нужно проверить и исправить перед сохранением.',
      },
      {
        q: 'Всегда ли предложенная иерархия верна?',
        a: 'Нет, и это не цель: она служит отправной точкой. Переименуйте пункт, смените его уровень, удалите те, что не являются заголовками, добавьте пропущенные — список остаётся полностью редактируемым до сохранения. Документ без чёткого признака (нераспознанный скан, нетипичная вёрстка) начинает с пустого списка.',
      },
      {
        q: 'Чем это отличается от инструмента «Закладки и оглавление»?',
        a: '«Закладки и оглавление» изменяет уже имеющееся оглавление или создаёт его вручную, пункт за пунктом. «Создать оглавление» автоматически находит заголовки по содержимому документа, а также позволяет напечатать видимую страницу оглавления в начале файла.',
      },
      {
        q: 'Что делает параметр вставки печатной страницы оглавления?',
        a: 'Помимо кликабельных закладок на панели навигации, он добавляет в начало документа одну или несколько страниц со списком каждого заголовка и номера его страницы. Эти номера учитывают сами страницы оглавления: вставленная страница сдвигает нумерацию остальной части документа.',
      },
      {
        q: 'Изменяются ли текст, изображения и шрифты документа?',
        a: 'Нет. Переписывается только дерево закладок, а страница оглавления, если вы её включаете, добавляется, не затрагивая существующее содержимое. Обработка происходит целиком в вашем браузере, без отправки файла на сервер.',
      },
    ],
    zh: [
      {
        q: 'VellumPDF 如何检测 PDF 中的标题？',
        a: '工具会观察文档的文字层：字号明显大于正文、字重为“粗体”、带有编号（“1.”“1.2”“Article 3”“Kapitel 4”），以及位于页面顶部，这些都是综合起来的信号。由于 PDF 中并没有真正存储任何结构，所以这是检测，而不是读取——保存之前需要核对并更正。',
      },
      {
        q: '所建议的层级总是正确的吗？',
        a: '不是，而且这也不是目标：它只是起点。重命名某个条目，改变它的级别，删除不是标题的条目，补上被漏掉的条目——在保存之前，列表始终完全可以修改。没有明确信号的文档（未经识别的扫描件、版式不寻常），则从一个空列表开始。',
      },
      {
        q: '这与“书签与目录”工具有什么区别？',
        a: '“书签与目录”是修改已有的目录，或者逐个条目地手动建立一个。“创建目录”则是根据文档的内容，自动检测标题，此外还可以在文件开头，打印出一页可见的目录页。',
      },
      {
        q: '插入印出的目录页这一选项，有什么作用？',
        a: '除了导航窗格中可点击的书签之外，它还会在文档开头添加一页或多页，列出每个标题及其页码。这些页码已经把目录页本身计算在内：每插入一页，文档其余部分的页码就相应顺延。',
      },
      {
        q: '文档中的文字、图片和字体会被修改吗？',
        a: '不会。只有书签的树状结构被重写，而目录页，如果您启用它，会在不触及现有内容的情况下添加。处理完全在您的浏览器中进行，不会把文件发送到服务器。',
      },
    ],
    pl: [
      {
        q: 'Jak VellumPDF wykrywa tytuły w pliku PDF?',
        a: 'Narzędzie analizuje warstwę tekstu dokumentu: wyraźnie większy rozmiar czcionki niż tekst główny, pogrubienie, numeracja („1.”, „1.2”, „Artykuł 3”) i pozycja u góry strony to łączone sygnały. Ponieważ plik PDF nie przechowuje rzeczywistej struktury, to wykrywanie, a nie odczyt — warto je sprawdzić i poprawić przed zapisem.',
      },
      {
        q: 'Czy proponowana hierarchia jest zawsze poprawna?',
        a: 'Nie, i to nie jest celem: służy jako punkt wyjścia. Zmień nazwę pozycji, zmień jej poziom, usuń to, co nie jest tytułem, dodaj to, co zostało pominięte — lista pozostaje w pełni edytowalna aż do chwili zapisu. Dokument bez wyraźnego sygnału (nierozpoznany skan, nietypowy układ) zaczyna od pustej listy.',
      },
      {
        q: 'Jaka jest różnica względem narzędzia „Zakładki i spis treści”?',
        a: '„Zakładki i spis treści” zmienia już istniejący spis treści albo buduje go ręcznie, pozycja po pozycji. „Utwórz spis treści” automatycznie wykrywa tytuły na podstawie treści dokumentu, z dodatkową możliwością wydrukowania widocznej strony spisu treści na początku pliku.',
      },
      {
        q: 'Co robi opcja wstawienia wydrukowanej strony spisu treści?',
        a: 'Oprócz klikalnych zakładek w panelu nawigacji, dodaje na początku dokumentu jedną lub kilka stron wymieniających każdy tytuł z numerem strony. Te numery uwzględniają same strony spisu treści: wstawiona strona przesuwa numerację reszty dokumentu o tyle samo.',
      },
      {
        q: 'Czy tekst, obrazy i czcionki dokumentu są zmieniane?',
        a: 'Nie. Przepisywane jest tylko drzewo zakładek, a strona spisu treści, jeśli ją włączysz, jest dodawana bez dotykania istniejącej treści. Przetwarzanie odbywa się w całości w Twojej przeglądarce, bez wysyłania pliku na żaden serwer.',
      },
    ],
    tr: [
      {
        q: 'VellumPDF bir PDF’in başlıklarını nasıl tespit eder?',
        a: 'Araç, belgenin metin katmanına bakar: metin gövdesinden belirgin şekilde daha büyük bir yazı tipi boyutu, kalın bir ağırlık, numaralandırma («1.», «1.2», «Madde 3») ve sayfanın üst kısmına yakın konum, birleştirilmiş sinyallerdir. Bir PDF gerçek bir yapı saklamadığından, bu bir tespittir, bir okuma değil — kaydetmeden önce kontrol edin ve düzeltin.',
      },
      {
        q: 'Önerilen hiyerarşi her zaman doğru mu?',
        a: 'Hayır, ve amaç bu değil: bir başlangıç noktasıdır. Bir girişi yeniden adlandırın, düzeyini değiştirin, başlık olmayanı silin, kaçırılanı ekleyin — liste, kaydedene kadar tamamen düzenlenebilir kalır. Net bir sinyali olmayan bir belge (tanınmayan bir tarama, alışılmadık bir sayfa düzeni) boş bir listeyle başlar.',
      },
      {
        q: '«Yer imleri ve içindekiler» aracıyla fark nedir?',
        a: '«Yer imleri ve içindekiler», zaten var olan bir içindekiler dizinini düzenler veya birini elle, giriş giriş oluşturur. «İçindekiler dizini oluştur», belgenin içeriğinden başlıkları otomatik olarak tespit eder, ek olarak dosyanın başında görünür bir içindekiler sayfası yazdırma seçeneğiyle birlikte.',
      },
      {
        q: 'Basılı bir içindekiler sayfası ekleme seçeneği ne yapar?',
        a: 'Gezinme panelindeki tıklanabilir yer imlerine ek olarak, belgenin başına her başlığı sayfa numarasıyla listeleyen bir veya daha fazla sayfa ekler. Bu numaralar içindekiler sayfalarının kendisini de hesaba katar: eklenen bir sayfa, belgenin geri kalanının numaralandırmasını buna göre kaydırır.',
      },
      {
        q: 'Belgenin metni, görselleri ve yazı tipleri değişiyor mu?',
        a: 'Hayır. Yalnızca yer imi ağacı yeniden yazılır ve etkinleştirirseniz içindekiler sayfası, mevcut içeriğe dokunmadan eklenir. İşlem tamamen tarayıcınızda gerçekleşir, dosya hiçbir zaman bir sunucuya gönderilmeden.',
      },
    ],
    id: [
      {
        q: 'Bagaimana VellumPDF mendeteksi judul dalam PDF?',
        a: 'Alat ini mengamati lapisan teks dokumen: ukuran font yang jauh lebih besar dari isi teks, ketebalan «tebal», penomoran («1.», «1.2», «Pasal 3», «Bab 4»), dan posisi di atas halaman adalah sinyal-sinyal yang digabungkan. Karena tidak ada struktur yang benar-benar tersimpan dalam PDF, ini adalah deteksi, bukan pembacaan — perlu diperiksa dan diperbaiki sebelum disimpan.',
      },
      {
        q: 'Apakah hierarki yang diusulkan selalu benar?',
        a: 'Tidak, dan itu bukan tujuannya: ini hanya titik awal. Ganti nama suatu entri, ubah tingkatnya, hapus yang bukan judul, tambahkan yang terlewat — daftar tetap sepenuhnya dapat diubah hingga disimpan. Dokumen tanpa sinyal yang jelas (pindaian yang belum dikenali, tata letak tidak lazim) dimulai dari daftar kosong.',
      },
      {
        q: 'Apa perbedaannya dengan alat «Markah & daftar isi»?',
        a: '«Markah & daftar isi» mengubah daftar isi yang sudah ada atau membuatnya secara manual, entri demi entri. «Buat daftar isi» mendeteksi judul secara otomatis dari isi dokumen, dengan tambahan kemampuan mencetak halaman ringkasan yang terlihat, di awal berkas.',
      },
      {
        q: 'Apa fungsi opsi menyisipkan halaman ringkasan tercetak?',
        a: 'Selain markah yang dapat diklik pada panel navigasi, opsi ini menambahkan satu atau beberapa halaman di awal dokumen yang mencantumkan setiap judul beserta nomor halamannya. Nomor-nomor ini memperhitungkan halaman ringkasan itu sendiri: satu halaman yang disisipkan menggeser penomoran sisa dokumen sejumlah itu.',
      },
      {
        q: 'Apakah teks, gambar, dan font dokumen diubah?',
        a: 'Tidak. Hanya struktur markah yang ditulis ulang, dan halaman ringkasan, jika Anda mengaktifkannya, ditambahkan tanpa menyentuh isi yang sudah ada. Pemrosesan berlangsung sepenuhnya di peramban Anda, tanpa mengirim berkas ke server.',
      },
    ],
    nl: [
      {
        q: 'Hoe herkent VellumPDF de titels van een PDF?',
        a: 'De tool bekijkt de tekstlaag van het document: een lettergrootte die duidelijk groter is dan de hoofdtekst, een vet gewicht, een nummering (“1.”, “1.2”, “Artikel 3”) en de positie boven aan de pagina zijn samen betrokken signalen. Omdat een PDF geen echte structuur opslaat, gaat het om een detectie, geen lezing — controleer en corrigeer dit vóór het opslaan.',
      },
      {
        q: 'Klopt de voorgestelde hiërarchie altijd?',
        a: 'Nee, en dat is ook niet het doel: ze dient als uitgangspunt. Hernoem een item, wijzig het niveau ervan, verwijder wat geen titel is, voeg toe wat is gemist — de lijst blijft volledig bewerkbaar tot het opslaan. Een document zonder duidelijk signaal (een niet-herkende scan, een ongewone opmaak) begint met een lege lijst.',
      },
      {
        q: 'Wat is het verschil met de tool “Bladwijzers & inhoudsopgave”?',
        a: '“Bladwijzers & inhoudsopgave” bewerkt een al bestaande inhoudsopgave of bouwt er handmatig een op, item voor item. “Inhoudsopgave maken” detecteert automatisch de titels op basis van de inhoud van het document, met bovendien de mogelijkheid om een zichtbare inhoudsopgavepagina vooraan in het bestand af te drukken.',
      },
      {
        q: 'Wat doet de optie om een afgedrukte inhoudsopgavepagina in te voegen?',
        a: 'Naast de klikbare bladwijzers in het navigatiepaneel voegt ze aan het begin van het document een of meer pagina’s toe die elke titel met paginanummer vermelden. Deze nummers houden rekening met de inhoudsopgavepagina’s zelf: een ingevoegde pagina verschuift de nummering van de rest van het document dienovereenkomstig.',
      },
      {
        q: 'Worden de tekst, de afbeeldingen en de lettertypen van het document gewijzigd?',
        a: 'Nee. Alleen de bladwijzerstructuur wordt herschreven, en de inhoudsopgavepagina, als u die activeert, wordt toegevoegd zonder de bestaande inhoud aan te raken. De verwerking gebeurt volledig in uw browser, zonder dat het bestand naar een server wordt verzonden.',
      },
    ],
    vi: [
      {
        q: 'VellumPDF phát hiện các tiêu đề của một tệp PDF như thế nào?',
        a: 'Công cụ xem xét lớp văn bản của tài liệu: cỡ chữ rõ ràng lớn hơn phần thân văn bản, kiểu chữ đậm, cách đánh số («1.», «1.2», «Điều 3») và vị trí gần đầu trang là những tín hiệu được kết hợp lại. Vì một tệp PDF không thực sự lưu trữ cấu trúc, đây là một sự phát hiện, không phải một sự đọc hiểu thật sự — hãy kiểm tra và sửa lại trước khi lưu.',
      },
      {
        q: 'Cấu trúc phân cấp được đề xuất có luôn đúng không?',
        a: 'Không, và đó cũng không phải mục tiêu: nó chỉ là điểm khởi đầu. Hãy đổi tên một mục, thay đổi cấp độ của nó, xóa những gì không phải là tiêu đề, thêm vào những gì đã bị bỏ sót — danh sách vẫn có thể chỉnh sửa hoàn toàn cho đến khi bạn lưu. Một tài liệu không có tín hiệu rõ ràng (bản scan chưa nhận dạng, bố cục khác thường) sẽ bắt đầu từ một danh sách trống.',
      },
      {
        q: 'Khác biệt với công cụ «Dấu trang & mục lục» là gì?',
        a: '«Dấu trang & mục lục» chỉnh sửa một mục lục đã có sẵn hoặc xây dựng một mục lục thủ công, từng mục một. «Tạo mục lục» tự động phát hiện các tiêu đề từ nội dung của tài liệu, kèm thêm khả năng in một trang mục lục hiển thị được, ở đầu tệp.',
      },
      {
        q: 'Tùy chọn chèn một trang mục lục in ra làm gì?',
        a: 'Bên cạnh các dấu trang có thể nhấp trong bảng điều hướng, nó thêm vào đầu tài liệu một hoặc nhiều trang liệt kê mỗi tiêu đề cùng số trang của nó. Các số trang này tính cả các trang mục lục: một trang được chèn thêm sẽ làm dịch số trang của phần còn lại của tài liệu tương ứng.',
      },
      {
        q: 'Văn bản, hình ảnh và phông chữ của tài liệu có bị thay đổi không?',
        a: 'Không. Chỉ có cây dấu trang được viết lại, và trang mục lục, nếu bạn kích hoạt, được thêm vào mà không đụng đến nội dung sẵn có. Quá trình xử lý diễn ra hoàn toàn trong trình duyệt của bạn, tệp không bao giờ được gửi đến máy chủ.',
      },
    ],
  },

  'pieces-jointes': {
    fr: [
      {
        q: 'Quels types de fichiers un PDF peut-il contenir en pièce jointe ?',
        a: 'N’importe quel type — un PDF peut embarquer un XML de facture électronique, une feuille de calcul, une image, ou un autre PDF. Ce mécanisme est distinct de l’image ou du texte visible sur les pages : la pièce jointe se télécharge, elle ne s’affiche pas.',
      },
      {
        q: 'Comment extraire une pièce jointe sans passer par un lecteur PDF classique ?',
        a: 'Après avoir déposé le fichier, chaque pièce jointe listée propose un bouton d’extraction individuelle, ou un bouton unique pour tout récupérer d’un coup dans une archive ZIP — pratique quand un dossier en contient plusieurs.',
      },
      {
        q: 'Puis-je ajouter mes propres fichiers à un PDF existant ?',
        a: 'Oui, en les déposant dans la zone dédiée : ils s’ajoutent aux pièces jointes déjà présentes une fois les modifications enregistrées. Le type MIME est déduit automatiquement du fichier.',
      },
      {
        q: 'Retirer une pièce jointe est-il réversible ?',
        a: 'Avant d’enregistrer, oui : un retrait marqué peut être annulé d’un clic. Une fois le fichier modifié téléchargé, en revanche, la suppression est définitive dans ce nouveau fichier — conservez l’original si vous n’êtes pas sûr.',
      },
    ],
    de: [
      {
        q: 'Welche Dateitypen kann ein PDF als Anhang enthalten?',
        a: 'Jeden beliebigen Typ — ein PDF kann ein XML einer elektronischen Rechnung, eine Tabelle, ein Bild oder ein weiteres PDF einbetten. Dieser Mechanismus ist unabhängig von Bildern oder sichtbarem Text auf den Seiten: Der Anhang wird heruntergeladen, nicht angezeigt.',
      },
      {
        q: 'Wie extrahiere ich einen Anhang ohne einen klassischen PDF-Betrachter?',
        a: 'Nach dem Ablegen der Datei bietet jeder aufgelistete Anhang eine Schaltfläche zur einzelnen Extraktion, oder eine einzige Schaltfläche, um alle auf einmal als ZIP-Archiv zu erhalten — praktisch, wenn ein Dossier mehrere enthält.',
      },
      {
        q: 'Kann ich eigene Dateien zu einem bestehenden PDF hinzufügen?',
        a: 'Ja, indem Sie sie in den dafür vorgesehenen Bereich ablegen: Sie werden nach dem Speichern der Änderungen zu den bereits vorhandenen Anhängen hinzugefügt. Der MIME-Typ wird automatisch aus der Datei abgeleitet.',
      },
      {
        q: 'Ist das Entfernen eines Anhangs rückgängig zu machen?',
        a: 'Vor dem Speichern ja: Eine markierte Entfernung lässt sich mit einem Klick rückgängig machen. Nach dem Herunterladen der geänderten Datei ist die Löschung in dieser neuen Datei jedoch endgültig — bewahren Sie das Original auf, wenn Sie sich nicht sicher sind.',
      },
    ],
    it: [
      {
        q: 'Quali tipi di file può contenere un PDF come allegato?',
        a: 'Qualsiasi tipo — un PDF può incorporare un XML di fattura elettronica, un foglio di calcolo, un’immagine o un altro PDF. Questo meccanismo è distinto dalle immagini o dal testo visibile sulle pagine: l’allegato si scarica, non si visualizza.',
      },
      {
        q: 'Come estraggo un allegato senza passare da un lettore PDF classico?',
        a: 'Dopo aver depositato il file, ogni allegato elencato propone un pulsante per l’estrazione individuale, oppure un pulsante unico per recuperarli tutti insieme in un archivio ZIP — comodo quando un fascicolo ne contiene diversi.',
      },
      {
        q: 'Posso aggiungere i miei file a un PDF esistente?',
        a: 'Sì, depositandoli nell’area dedicata: si aggiungono agli allegati già presenti una volta salvate le modifiche. Il tipo MIME viene dedotto automaticamente dal file.',
      },
      {
        q: 'Rimuovere un allegato è reversibile?',
        a: 'Prima di salvare, sì: una rimozione contrassegnata può essere annullata con un clic. Una volta scaricato il file modificato, invece, l’eliminazione è definitiva in questo nuovo file — conservi l’originale se non è sicuro.',
      },
    ],
    en: [
      {
        q: 'What kinds of files can a PDF carry as an attachment?',
        a: 'Any kind — a PDF can embed an e-invoice XML file, a spreadsheet, an image, or another PDF. This mechanism is separate from images or visible text on the pages: an attachment is downloaded, not displayed.',
      },
      {
        q: 'How do I extract an attachment without a regular PDF reader?',
        a: 'Once the file is dropped, each listed attachment offers a button to extract it individually, or a single button to grab them all at once as a ZIP archive — handy when a case file carries several.',
      },
      {
        q: 'Can I add my own files to an existing PDF?',
        a: 'Yes, by dropping them into the dedicated area: they’re added to the existing attachments once the changes are saved. The MIME type is inferred automatically from the file.',
      },
      {
        q: 'Is removing an attachment reversible?',
        a: 'Before saving, yes: a marked removal can be undone with one click. Once the modified file is downloaded, though, the removal is final in that new file — keep the original if you’re not sure.',
      },
    ],
    es: [
      {
        q: '¿Qué tipos de archivos puede contener un PDF como adjunto?',
        a: 'Cualquier tipo — un PDF puede incorporar un XML de factura electrónica, una hoja de cálculo, una imagen u otro PDF. Este mecanismo es independiente de las imágenes o el texto visible en las páginas: el adjunto se descarga, no se muestra.',
      },
      {
        q: '¿Cómo extraigo un adjunto sin pasar por un lector de PDF clásico?',
        a: 'Una vez depositado el archivo, cada adjunto que aparece en la lista ofrece un botón de extracción individual, o un único botón para recuperarlos todos de una vez en un archivo ZIP — práctico cuando un expediente contiene varios.',
      },
      {
        q: '¿Puedo añadir mis propios archivos a un PDF existente?',
        a: 'Sí, depositándolos en la zona correspondiente: se añaden a los adjuntos ya presentes una vez guardados los cambios. El tipo MIME se deduce automáticamente a partir del archivo.',
      },
      {
        q: '¿Es reversible retirar un adjunto?',
        a: 'Antes de guardar, sí: una eliminación marcada puede deshacerse con un clic. Sin embargo, una vez descargado el archivo modificado, la eliminación es definitiva en ese nuevo archivo — conserve el original si no está seguro.',
      },
    ],
    pt: [
      {
        q: 'Que tipos de arquivo um PDF pode conter como anexo?',
        a: 'Qualquer tipo — um PDF pode incorporar um XML de fatura eletrônica, uma planilha, uma imagem ou outro PDF. Esse mecanismo é independente das imagens ou do texto visível nas páginas: o anexo é baixado, não exibido.',
      },
      {
        q: 'Como extraio um anexo sem passar por um leitor de PDF comum?',
        a: 'Depois de depositar o arquivo, cada anexo que aparece na lista oferece um botão de extração individual, ou um único botão para recuperar todos de uma vez em um arquivo ZIP — prático quando um dossiê contém vários.',
      },
      {
        q: 'Posso acrescentar os meus próprios arquivos a um PDF existente?',
        a: 'Sim, depositando-os na zona correspondente: eles são acrescentados aos anexos já presentes quando as alterações são salvas. O tipo MIME é deduzido automaticamente a partir do arquivo.',
      },
      {
        q: 'Retirar um anexo é reversível?',
        a: 'Antes de salvar, sim: uma exclusão marcada pode ser desfeita com um clique. Mas, depois que o arquivo alterado é baixado, a exclusão é definitiva nesse novo arquivo — guarde o original se não tiver certeza.',
      },
    ],
    hi: [
      {
        q: 'PDF में अटैचमेंट के रूप में किस तरह की फ़ाइलें हो सकती हैं?',
        a: 'किसी भी तरह की — PDF में इलेक्ट्रॉनिक बिल का XML, कोई स्प्रेडशीट, कोई इमेज, या कोई दूसरी PDF जड़ी हो सकती है। यह तरीका पृष्ठों पर दिखने वाली इमेज या टेक्स्ट से अलग है: अटैचमेंट डाउनलोड होता है, दिखाया नहीं जाता।',
      },
      {
        q: 'किसी सामान्य PDF रीडर के बिना अटैचमेंट कैसे निकालें?',
        a: 'फ़ाइल डालने के बाद, सूची में हर अटैचमेंट के लिए अलग-अलग निकालने का बटन मिलता है, या सब कुछ एक साथ ZIP आर्काइव में पाने के लिए एक अकेला बटन — तब काम का, जब किसी फ़ाइल में कई हों।',
      },
      {
        q: 'क्या मैं किसी मौजूदा PDF में अपनी फ़ाइलें जोड़ सकता हूँ?',
        a: 'हाँ, उन्हें तय क्षेत्र में डालकर: बदलाव सहेजने के बाद वे पहले से मौजूद अटैचमेंट में जुड़ जाती हैं। MIME प्रकार फ़ाइल से अपने आप निकाला जाता है।',
      },
      {
        q: 'क्या अटैचमेंट हटाना पलटा जा सकता है?',
        a: 'सहेजने से पहले, हाँ: चिह्नित की गई हटाई को एक क्लिक से रद्द किया जा सकता है। लेकिन बदली हुई फ़ाइल डाउनलोड हो जाने के बाद, उस नई फ़ाइल में हटाना स्थायी है — अगर आप निश्चित नहीं हैं तो मूल फ़ाइल रखें।',
      },
    ],
    ar: [
      {
        q: 'ما أنواع الملفات التي يمكن أن يحتويها ملف PDF كمرفق؟',
        a: 'أي نوع — فيمكن أن يضمّن ملف PDF ملف XML لفاتورة إلكترونية، أو جدول بيانات، أو صورة، أو ملف PDF آخر. وهذه الآلية مستقلة عن الصورة أو النص المرئي في الصفحات: فالمرفق يُنزَّل ولا يُعرض.',
      },
      {
        q: 'كيف أستخرج مرفقًا دون المرور بقارئ PDF تقليدي؟',
        a: 'بعد إفلات الملف، يقدّم كل مرفق مدرج زر استخراج مستقلًا، أو زرًا واحدًا لاسترجاع كل شيء دفعة واحدة في أرشيف ZIP — وهذا عملي حين يحتوي ملف على عدة مرفقات.',
      },
      {
        q: 'هل يمكنني إضافة ملفاتي الخاصة إلى ملف PDF موجود؟',
        a: 'نعم، بإفلاتها في المنطقة المخصصة: فتُضاف إلى المرفقات الموجودة بعد حفظ التعديلات. ويُستنتج نوع MIME تلقائيًا من الملف.',
      },
      {
        q: 'هل إزالة مرفق قابلة للتراجع؟',
        a: 'قبل الحفظ، نعم: فيمكن التراجع عن إزالة معلَّمة بنقرة. أما بعد تنزيل الملف المعدَّل، فيصبح الحذف نهائيًا في هذا الملف الجديد — فاحتفظ بالأصل إذا لم تكن متأكدًا.',
      },
    ],
    th: [
      {
        q: 'PDF มีไฟล์ประเภทใดเป็นไฟล์แนบได้บ้าง',
        a: 'ประเภทใดก็ได้ PDF ฝัง XML ของใบแจ้งหนี้อิเล็กทรอนิกส์ สเปรดชีต รูปภาพ หรือ PDF อีกไฟล์ได้ กลไกนี้แยกจากรูปภาพหรือข้อความที่มองเห็นบนหน้า ไฟล์แนบดาวน์โหลดได้ แต่ไม่แสดงบนหน้า',
      },
      {
        q: 'ดึงไฟล์แนบโดยไม่ผ่านโปรแกรมอ่าน PDF แบบดั้งเดิมได้อย่างไร',
        a: 'หลังวางไฟล์ ไฟล์แนบแต่ละรายการที่แสดงมีปุ่มดึงรายตัว หรือปุ่มเดียวสำหรับเก็บทั้งหมดในไฟล์ ZIP ซึ่งสะดวกเมื่อแฟ้มมีหลายไฟล์',
      },
      {
        q: 'เพิ่มไฟล์ของฉันเองลงใน PDF ที่มีอยู่ได้หรือไม่',
        a: 'ได้ โดยวางลงในพื้นที่เฉพาะ ไฟล์จะถูกเพิ่มเข้ากับไฟล์แนบที่มีอยู่เมื่อบันทึกการเปลี่ยนแปลง ประเภท MIME ถูกอนุมานจากไฟล์โดยอัตโนมัติ',
      },
      {
        q: 'การนำไฟล์แนบออกย้อนกลับได้หรือไม่',
        a: 'ก่อนบันทึก ได้ การนำออกที่ทำเครื่องหมายไว้ยกเลิกได้ในคลิกเดียว แต่เมื่อดาวน์โหลดไฟล์ที่แก้ไขแล้ว การลบจะถาวรในไฟล์ใหม่นี้ โปรดเก็บต้นฉบับไว้หากไม่แน่ใจ',
      },
    ],
    ja: [
      {
        q: 'PDFには、どんな種類のファイルを添付として含められますか？',
        a: 'どんな種類でもかまいません。PDFには、電子請求書のXML、表計算、画像、別のPDFを埋め込めます。この仕組みは、ページ上に見える画像やテキストとは別のものです。添付ファイルは、表示されるのではなく、ダウンロードされます。',
      },
      {
        q: '通常のPDFビューアーを使わずに、添付ファイルを取り出すには？',
        a: 'ファイルをドロップすると、一覧に表示された各添付ファイルに、個別の抽出ボタンが付きます。また、1つのボタンで、すべてをまとめて、ZIPファイルに取り出せます。書類一式に複数の添付があるときに便利です。',
      },
      {
        q: '既存のPDFに、自分のファイルを追加できますか？',
        a: 'はい。対応する領域にドロップします。変更を保存するときに、すでにある添付ファイルに追加されます。MIMEタイプは、ファイルから自動で判別されます。',
      },
      {
        q: '添付ファイルを取り除くことは、元に戻せますか？',
        a: '保存する前なら、はい。印を付けた削除は、クリック1回で取り消せます。ただし、変更後のファイルをダウンロードしたあとは、その新しいファイルでは、削除が確定します。確信がなければ、元のファイルを保管してください。',
      },
    ],
    uk: [
      {
        q: 'Які типи файлів PDF може містити як вкладення?',
        a: 'Будь-які: PDF може вбудовувати XML електронного рахунку, електронну таблицю, зображення чи інший PDF. Цей механізм відмінний від зображення чи видимого тексту на сторінках: вкладення завантажується, а не показується.',
      },
      {
        q: 'Як витягти вкладення, не користуючись звичайною програмою для PDF?',
        a: 'Після перетягування файлу кожне вкладення в списку має кнопку окремого витягнення або одну кнопку, щоб забрати все одразу в архіві ZIP: зручно, коли досьє містить їх кілька.',
      },
      {
        q: 'Чи можна додати власні файли до наявного PDF?',
        a: 'Так, перетягнувши їх у спеціальну зону: вони додаються до вкладень, що вже є, після збереження змін. Тип MIME визначається автоматично за файлом.',
      },
      {
        q: 'Чи видалення вкладення оборотне?',
        a: 'До збереження так: позначене видалення можна скасувати одним натисканням. Після завантаження зміненого файлу, натомість, видалення остаточне в цьому новому файлі: збережіть оригінал, якщо не впевнені.',
      },
    ],
    ko: [
      {
        q: 'PDF에는 어떤 종류의 파일을 첨부 파일로 넣을 수 있나요?',
        a: '모든 종류입니다. PDF에는 전자 청구서의 XML, 스프레드시트, 이미지, 다른 PDF가 포함될 수 있습니다. 이 메커니즘은 페이지에 보이는 이미지나 텍스트와는 별개이며, 첨부 파일은 표시되는 것이 아니라 내려받는 것입니다.',
      },
      {
        q: '일반 PDF 뷰어를 거치지 않고 첨부 파일을 추출하려면 어떻게 하나요?',
        a: '파일을 놓으면 목록에 나타나는 각 첨부 파일에 개별 추출 버튼이 있으며, 모두를 ZIP 파일 하나로 한꺼번에 가져오는 버튼도 하나 있습니다. 서류에 첨부 파일이 여러 개일 때 편리합니다.',
      },
      {
        q: '기존 PDF에 내 파일을 추가할 수 있나요?',
        a: '네, 해당 영역에 파일을 놓으면 변경 사항을 저장할 때 이미 있는 첨부 파일에 추가됩니다. MIME 형식은 파일에서 자동으로 판단됩니다.',
      },
      {
        q: '첨부 파일 제거는 되돌릴 수 있나요?',
        a: '저장하기 전에는 가능합니다. 삭제 표시는 한 번의 클릭으로 취소할 수 있습니다. 하지만 수정된 파일을 내려받은 뒤에는 그 새 파일에서 삭제가 확정되므로, 확신이 없다면 원본을 보관하세요.',
      },
    ],
    ru: [
      {
        q: 'Какие типы файлов PDF может содержать во вложении?',
        a: 'Любые — PDF может встраивать XML электронного счёта, электронную таблицу, изображение или другой PDF. Этот механизм отличается от изображения или видимого текста на страницах: вложение скачивается, а не отображается.',
      },
      {
        q: 'Как извлечь вложение без обычной программы просмотра PDF?',
        a: 'После загрузки файла у каждого перечисленного вложения есть кнопка отдельного извлечения или единая кнопка, чтобы забрать всё сразу в ZIP-архиве, — удобно, когда в деле их несколько.',
      },
      {
        q: 'Можно ли добавить собственные файлы в существующий PDF?',
        a: 'Да, перетащив их в предназначенную область: они добавляются к уже имеющимся вложениям после сохранения изменений. MIME-тип определяется по файлу автоматически.',
      },
      {
        q: 'Обратимо ли удаление вложения?',
        a: 'До сохранения — да: отмеченное удаление можно отменить одним щелчком. А после скачивания изменённого файла удаление в этом новом файле окончательно — сохраните оригинал, если не уверены.',
      },
    ],
    zh: [
      {
        q: 'PDF 中可以包含哪些类型的文件作为附件？',
        a: '任何类型——PDF 可以嵌入电子发票的 XML、电子表格、图片，或者另一个 PDF。这种机制不同于页面上可见的图片或文字：附件是用来下载的，而不是用来显示的。',
      },
      {
        q: '如何不借助传统的 PDF 阅读器，提取附件？',
        a: '放入文件之后，列出的每个附件，都有一个单独提取的按钮，也有一个按钮，可以一次性把所有附件取回到一个 ZIP 压缩包中——当一个案卷包含多个附件时，这很方便。',
      },
      {
        q: '我可以把自己的文件添加到已有的 PDF 中吗？',
        a: '可以，把它们放入专用的区域：保存修改之后，它们会添加到已有的附件中。MIME 类型会根据文件自动推断。',
      },
      {
        q: '移除附件是可逆的吗？',
        a: '在保存之前，是可逆的：标记的移除，一次点击就能撤销。但是，一旦下载了修改后的文件，在这个新文件中，删除就是最终的——如果您没有把握，请保留原件。',
      },
    ],
    pl: [
      {
        q: 'Jakie typy plików może zawierać plik PDF jako załącznik?',
        a: 'Dowolny typ — plik PDF może zawierać XML faktury elektronicznej, arkusz kalkulacyjny, obraz albo inny plik PDF. Ten mechanizm jest niezależny od obrazów czy widocznego tekstu na stronach: załącznik jest pobierany, a nie wyświetlany.',
      },
      {
        q: 'Jak wyodrębnić załącznik bez zwykłego czytnika PDF?',
        a: 'Po umieszczeniu pliku każdy załącznik widoczny na liście ma osobny przycisk wyodrębniania, albo jeden przycisk do pobrania wszystkich naraz w pliku ZIP — przydatne, gdy dossier zawiera kilka.',
      },
      {
        q: 'Czy mogę dodać własne pliki do istniejącego pliku PDF?',
        a: 'Tak, umieszczając je w odpowiedniej strefie: są dodawane do już obecnych załączników w momencie zapisania zmian. Typ MIME jest automatycznie wnioskowany na podstawie pliku.',
      },
      {
        q: 'Czy usunięcie załącznika jest odwracalne?',
        a: 'Przed zapisem tak: oznaczone usunięcie można cofnąć jednym kliknięciem. Ale po pobraniu zmienionego pliku usunięcie jest ostateczne w tym nowym pliku — zachowaj oryginał, jeśli nie masz pewności.',
      },
    ],
    tr: [
      {
        q: 'Bir PDF ek olarak hangi dosya türlerini içerebilir?',
        a: 'Herhangi bir türü — bir PDF bir e-fatura XML’i, bir elektronik tablo, bir görsel veya başka bir PDF gömebilir. Bu mekanizma, sayfalardaki görsellerden veya görünür metinden ayrıdır: ek indirilir, görüntülenmez.',
      },
      {
        q: 'Klasik bir PDF okuyucu kullanmadan bir eki nasıl çıkarırım?',
        a: 'Dosyayı bıraktıktan sonra, listelenen her ek, ayrı ayrı çıkarma için bir düğme veya hepsini bir ZIP arşivinde tek seferde almak için tek bir düğme sunar — bir dosyanın birden çok ek içerdiği durumlarda kullanışlıdır.',
      },
      {
        q: 'Mevcut bir PDF’e kendi dosyalarımı ekleyebilir miyim?',
        a: 'Evet, onları özel alana bırakarak: değişiklikler kaydedildikten sonra mevcut eklere eklenirler. MIME türü dosyadan otomatik olarak çıkarılır.',
      },
      {
        q: 'Bir eki kaldırmak geri alınabilir mi?',
        a: 'Kaydetmeden önce evet: işaretlenmiş bir kaldırma bir tıklamayla geri alınabilir. Ancak değiştirilmiş dosya indirildikten sonra, silme bu yeni dosyada kalıcıdır — emin değilseniz orijinali saklayın.',
      },
    ],
    id: [
      {
        q: 'Jenis berkas apa saja yang dapat dimuat PDF sebagai lampiran?',
        a: 'Jenis apa pun — PDF dapat menyematkan XML faktur elektronik, lembar kerja, gambar, atau PDF lain. Mekanisme ini berbeda dari gambar atau teks yang terlihat pada halaman: lampiran diunduh, bukan ditampilkan.',
      },
      {
        q: 'Bagaimana cara mengekstrak lampiran tanpa melalui pembaca PDF biasa?',
        a: 'Setelah mengunggah berkas, setiap lampiran yang terdaftar menawarkan tombol ekstraksi individual, atau satu tombol untuk mengambil semuanya sekaligus dalam satu arsip ZIP — berguna ketika sebuah berkas berisi beberapa lampiran.',
      },
      {
        q: 'Bisakah saya menambahkan berkas saya sendiri ke PDF yang sudah ada?',
        a: 'Bisa, dengan mengunggahnya ke area khusus: berkas itu ditambahkan ke lampiran yang sudah ada setelah perubahan disimpan. Tipe MIME disimpulkan secara otomatis dari berkasnya.',
      },
      {
        q: 'Apakah menghapus lampiran dapat dibatalkan?',
        a: 'Sebelum disimpan, bisa: penghapusan yang ditandai dapat dibatalkan dengan satu klik. Namun, setelah berkas yang diubah diunduh, penghapusan bersifat final dalam berkas baru tersebut — simpan yang asli jika Anda tidak yakin.',
      },
    ],
    nl: [
      {
        q: 'Welke bestandstypen kan een PDF als bijlage bevatten?',
        a: 'Elk type — een PDF kan een XML-bestand van een elektronische factuur, een spreadsheet, een afbeelding of een andere PDF insluiten. Dit mechanisme staat los van de afbeeldingen of de zichtbare tekst op de pagina’s: de bijlage wordt gedownload, niet weergegeven.',
      },
      {
        q: 'Hoe haal ik een bijlage eruit zonder een gewone PDF-lezer te gebruiken?',
        a: 'Nadat u het bestand hebt geplaatst, biedt elke bijlage in de lijst een individuele extractieknop, of één knop om ze allemaal tegelijk op te halen in een ZIP-archief — handig wanneer een dossier er meerdere bevat.',
      },
      {
        q: 'Kan ik mijn eigen bestanden aan een bestaande PDF toevoegen?',
        a: 'Ja, door ze in de bijbehorende zone te plaatsen: ze worden aan de al aanwezige bijlagen toegevoegd zodra de wijzigingen worden opgeslagen. Het MIME-type wordt automatisch uit het bestand afgeleid.',
      },
      {
        q: 'Is het verwijderen van een bijlage omkeerbaar?',
        a: 'Vóór het opslaan wel: een gemarkeerde verwijdering kan met één klik ongedaan worden gemaakt. Maar zodra het gewijzigde bestand is gedownload, is de verwijdering definitief in dat nieuwe bestand — bewaar het origineel als u niet zeker bent.',
      },
    ],
    vi: [
      {
        q: 'Một tệp PDF có thể chứa những loại tệp nào dưới dạng tệp đính kèm?',
        a: 'Bất kỳ loại nào — một tệp PDF có thể nhúng một tệp XML hóa đơn điện tử, một bảng tính, một hình ảnh, hoặc một tệp PDF khác. Cơ chế này khác với hình ảnh hay văn bản hiển thị trên các trang: tệp đính kèm được tải xuống, chứ không hiển thị.',
      },
      {
        q: 'Làm sao để trích xuất một tệp đính kèm mà không cần dùng trình đọc PDF thông thường?',
        a: 'Sau khi thả tệp vào, mỗi tệp đính kèm được liệt kê sẽ có một nút để trích xuất riêng lẻ, hoặc một nút duy nhất để lấy tất cả cùng lúc trong một tệp nén ZIP — tiện lợi khi một bộ hồ sơ chứa nhiều tệp đính kèm.',
      },
      {
        q: 'Tôi có thể thêm các tệp của riêng mình vào một tệp PDF đã có sẵn không?',
        a: 'Có, bằng cách thả chúng vào khu vực dành riêng: chúng sẽ được thêm vào các tệp đính kèm đã có sẵn ngay khi các thay đổi được lưu. Loại MIME được suy ra tự động từ tệp.',
      },
      {
        q: 'Việc gỡ bỏ một tệp đính kèm có thể hoàn tác không?',
        a: 'Trước khi lưu thì có: một lần đánh dấu gỡ bỏ có thể được hoàn tác chỉ bằng một cú nhấp. Tuy nhiên, một khi tệp đã chỉnh sửa được tải xuống, việc xóa là dứt khoát trong tệp mới đó — hãy giữ lại bản gốc nếu bạn không chắc chắn.',
      },
    ],
  },

  inspecter: {
    fr: [
      {
        q: 'Cet outil modifie-t-il mon PDF ?',
        a: 'Non, jamais. Le contrôle lit le fichier sans le réenregistrer. Le seul fichier que vous pouvez télécharger est le rapport lui-même, avec le bouton « Télécharger le rapport (PDF) » : un document à part, qui ne touche pas au vôtre. Pour corriger un point, l’outil renvoie vers le bon outil VellumPDF (caviarder, métadonnées, nettoyer, aplatir, réparer, protéger).',
      },
      {
        q: 'Que signifie « texte caché » dans le rapport ?',
        a: 'Deux signaux distincts, tous deux difficiles à voir à l’œil nu : du texte dessiné en mode de rendu invisible (fréquent sur la couche OCR d’un scan) et du texte positionné en dehors de la zone visible de la page — un indice classique d’un caviardage raté qui a déplacé le texte plutôt que de le détruire.',
      },
      {
        q: 'Pourquoi un document non chiffré est-il signalé ?',
        a: 'Ce n’est pas une erreur dans le fichier : c’est un rappel que n’importe qui peut ouvrir un PDF sans mot de passe. Le rapport le signale à titre informatif, avec un lien direct vers l’outil de protection si vous souhaitez y remédier.',
      },
      {
        q: 'Le rapport peut-il analyser un PDF déjà protégé par mot de passe ?',
        a: 'Seulement jusqu’à un certain point : le chiffrement empêche techniquement la lecture des métadonnées, du texte et des scripts. Le rapport signale alors que le document est chiffré et propose de le déverrouiller d’abord.',
      },
      {
        q: 'Que veut dire « calque optionnel » ?',
        a: 'Un PDF peut contenir plusieurs couches de contenu affichables ou masquables indépendamment (OCG) — une pratique courante en architecture ou en cartographie, mais aussi un moyen de dissimuler un contenu qui reste techniquement présent dans le fichier même s’il n’apparaît pas à l’écran.',
      },
      {
        q: 'Qu’est-ce qu’une version antérieure dans un PDF ?',
        a: 'Beaucoup de logiciels enregistrent une modification en l’ajoutant à la fin du fichier, sans effacer l’état précédent : c’est l’enregistrement incrémentiel. Le PDF contient alors plusieurs versions complètes, et n’importe qui peut rouvrir l’ancienne. Le contrôle les compte et liste le texte qu’elles contenaient et qui n’apparaît plus dans la version actuelle — par exemple un montant caviardé puis simplement enregistré. L’outil « Réparer un PDF » réécrit le fichier en entier et fait disparaître ces versions. Exception : sur un document signé électroniquement, chaque signature ajoute une version, c’est normal, et réécrire le fichier invaliderait la signature.',
      },
      {
        q: 'Comment l’outil repère-t-il un caviardage mal fait ?',
        a: 'Il cherche les zones noires d’une page, rectangles dessinés ou annotations, et vérifie sur le rendu de la page qu’elles sont vraiment opaques, pour ne pas confondre un bandeau de titre foncé avec une cachette. Il regarde ensuite si du texte est encore présent dessous. Si c’est le cas, ce texte se copie et se recherche malgré le rectangle : il faut caviarder pour de bon avec l’outil « Caviarder PDF ». Le contrôle porte sur les 40 premières pages.',
      },
      {
        q: 'Qu’est-ce qu’un lien avec traceur ?',
        a: 'Un lien qui renseigne un tiers quand le destinataire clique : paramètres de campagne (utm_source et ses voisins), identifiants de clic des régies publicitaires (fbclid de Meta, gclid de Google, msclkid de Microsoft…), ou lien réécrit par un filtre de messagerie comme Microsoft Defender (Safe Links), qui nomme le filtre de votre organisation et contient souvent une adresse e-mail. Le contrôle s’appuie sur une liste fermée de traceurs documentés : il ne devine rien. Les adresses écrites en toutes lettres dans le texte sont lues aussi.',
      },
      {
        q: 'L’outil dit-il si un texte a été écrit par une IA ?',
        a: 'Non. Aucun score « écrit par une IA » n’est calculé : ces détecteurs se trompent trop souvent, surtout sur les textes de personnes qui écrivent dans une langue apprise. Le contrôle relève seulement les restes techniques qu’un copier-coller depuis un assistant laisse dans le texte (titres Markdown, pastilles de sources, bandeau de l’interface) et les phrases d’accueil ou de fin typiques d’un assistant, à relire. Pour les retirer, corrigez le document d’origine, où l’outil « Nettoyer un texte d’IA » vous aide, puis exportez de nouveau le PDF.',
      },
      {
        q: 'Que contient le rapport PDF ?',
        a: 'Le nom, la taille et le nombre de pages du fichier contrôlé, son empreinte SHA-256, qui permet de vérifier plus tard que le rapport décrit bien ce fichier-là, la date du contrôle, puis chaque point avec sa gravité et l’outil qui le corrige. Il donne des nombres et ne reproduit jamais le texte retrouvé sous un caviardage ni le texte retiré : un rapport transmis ne doit pas devenir lui-même la fuite. Ce n’est pas une signature électronique.',
      },
    ],
    de: [
      {
        q: 'Verändert dieses Werkzeug mein PDF?',
        a: 'Nein, niemals. Die Prüfung liest die Datei, ohne sie neu zu speichern. Herunterladen können Sie nur den Bericht selbst, mit der Schaltfläche „Bericht herunterladen (PDF)“: ein eigenes Dokument, das Ihres nicht berührt. Um einen Punkt zu beheben, verweist das Werkzeug auf das passende VellumPDF-Werkzeug (Schwärzen, Metadaten, Bereinigen, Fixieren, Reparieren, Schützen).',
      },
      {
        q: 'Was bedeutet „verborgener Text“ im Bericht?',
        a: 'Zwei unterschiedliche Signale, beide mit blossem Auge schwer erkennbar: Text, der in unsichtbarem Rendermodus gezeichnet ist (häufig bei der OCR-Ebene eines Scans), und Text, der ausserhalb des sichtbaren Seitenbereichs positioniert ist — ein klassisches Anzeichen für ein misslungenes Schwärzen, das Text verschoben statt zerstört hat.',
      },
      {
        q: 'Warum wird ein unverschlüsseltes Dokument gemeldet?',
        a: 'Das ist kein Fehler in der Datei: Es ist ein Hinweis darauf, dass jeder ein PDF ohne Passwort öffnen kann. Der Bericht meldet dies zur Information, mit einem direkten Link zum Schutz-Werkzeug, falls Sie das ändern möchten.',
      },
      {
        q: 'Kann der Bericht ein bereits passwortgeschütztes PDF analysieren?',
        a: 'Nur bis zu einem gewissen Punkt: Die Verschlüsselung verhindert technisch das Lesen von Metadaten, Text und Skripten. Der Bericht meldet dann, dass das Dokument verschlüsselt ist, und schlägt vor, es zuerst zu entsperren.',
      },
      {
        q: 'Was bedeutet „optionale Ebene“?',
        a: 'Ein PDF kann mehrere Inhaltsebenen enthalten, die unabhängig ein- oder ausgeblendet werden können (OCG) — üblich in Architektur oder Kartografie, aber auch ein Mittel, um Inhalte zu verbergen, die technisch trotzdem in der Datei vorhanden sind, auch wenn sie nicht angezeigt werden.',
      },
      {
        q: 'Was ist eine frühere Version in einem PDF?',
        a: 'Viele Programme speichern eine Änderung, indem sie sie ans Ende der Datei anhängen, ohne den vorherigen Stand zu löschen: Das ist inkrementelles Speichern. Das PDF enthält dann mehrere vollständige Versionen, und jede Person kann die alte wieder öffnen. Die Prüfung zählt sie und listet den Text auf, den sie enthielten und der in der aktuellen Version fehlt — zum Beispiel ein geschwärzter Betrag, der danach einfach gespeichert wurde. Das Werkzeug „PDF reparieren“ schreibt die Datei vollständig neu und entfernt diese Versionen. Ausnahme: Bei einem elektronisch signierten Dokument fügt jede Signatur eine Version hinzu, das ist normal, und ein Neuschreiben würde die Signatur ungültig machen.',
      },
      {
        q: 'Wie erkennt das Werkzeug eine mangelhafte Schwärzung?',
        a: 'Es sucht die schwarzen Flächen einer Seite, gezeichnete Rechtecke oder Anmerkungen, und prüft auf der gerenderten Seite, ob sie wirklich deckend sind, damit ein dunkler Titelbalken nicht für ein Versteck gehalten wird. Danach schaut es, ob darunter noch Text vorhanden ist. Ist das der Fall, lässt sich dieser Text trotz des Rechtecks kopieren und durchsuchen: Dann muss mit dem Werkzeug „PDF schwärzen“ richtig geschwärzt werden. Geprüft werden die ersten 40 Seiten.',
      },
      {
        q: 'Was ist ein Link mit Tracker?',
        a: 'Ein Link, der einem Dritten Auskunft gibt, wenn die Empfängerin oder der Empfänger klickt: Kampagnenparameter (utm_source und verwandte), Klick-IDs von Werbenetzwerken (fbclid von Meta, gclid von Google, msclkid von Microsoft …) oder ein Link, den ein E-Mail-Filter wie Microsoft Defender (Safe Links) umgeschrieben hat; er nennt den Filter Ihrer Organisation und enthält oft eine E-Mail-Adresse. Die Prüfung stützt sich auf eine abgeschlossene Liste dokumentierter Tracker: Sie rät nichts. Auch ausgeschriebene Adressen im Text werden gelesen.',
      },
      {
        q: 'Sagt das Werkzeug, ob ein Text von einer KI geschrieben wurde?',
        a: 'Nein. Es wird kein Wert berechnet, der behauptet, ein Text sei von einer KI geschrieben: Solche Detektoren irren sich zu oft, besonders bei Texten von Menschen, die in einer erlernten Sprache schreiben. Die Prüfung meldet nur die technischen Reste, die ein Kopieren aus einem Assistenten im Text hinterlässt (Markdown-Titel, Quellen-Chips, Kopfzeile der Oberfläche), sowie die für einen Assistenten typischen Einleitungs- und Schlussformeln, die zu prüfen sind. Um sie zu entfernen, korrigieren Sie das Ausgangsdokument, wobei das Werkzeug „KI-Text bereinigen“ hilft, und exportieren das PDF erneut.',
      },
      {
        q: 'Was enthält der PDF-Bericht?',
        a: 'Name, Grösse und Seitenzahl der geprüften Datei, ihre SHA-256-Prüfsumme, mit der sich später nachweisen lässt, dass der Bericht genau diese Datei beschreibt, das Datum der Prüfung und danach jeden Punkt mit seinem Schweregrad und dem Werkzeug, das ihn behebt. Er nennt Zahlen und gibt nie Text wieder, der unter einer Schwärzung gefunden oder entfernt wurde: Ein weitergegebener Bericht darf nicht selbst zum Leck werden. Er ist keine elektronische Signatur.',
      },
    ],
    it: [
      {
        q: 'Questo strumento modifica il mio PDF?',
        a: 'No, mai. Il controllo legge il file senza risalvarlo. L’unico file che può scaricare è il rapporto stesso, con il pulsante «Scaricare il rapporto (PDF)»: un documento a parte, che non tocca il suo. Per correggere un punto, lo strumento rimanda allo strumento VellumPDF adatto (oscurare, metadati, pulire, appiattire, riparare, proteggere).',
      },
      {
        q: 'Cosa significa «testo nascosto» nel rapporto?',
        a: 'Due segnali distinti, entrambi difficili da vedere a occhio nudo: testo disegnato in modalità di rendering invisibile (frequente nello strato OCR di una scansione) e testo posizionato al di fuori dell’area visibile della pagina — un indizio classico di un oscuramento riuscito male, che ha spostato il testo invece di distruggerlo.',
      },
      {
        q: 'Perché un documento non cifrato viene segnalato?',
        a: 'Non è un errore nel file: è un promemoria che chiunque può aprire un PDF senza password. Il rapporto lo segnala a titolo informativo, con un link diretto allo strumento di protezione se desidera rimediare.',
      },
      {
        q: 'Il rapporto può analizzare un PDF già protetto da password?',
        a: 'Solo fino a un certo punto: la cifratura impedisce tecnicamente la lettura di metadati, testo e script. Il rapporto segnala allora che il documento è cifrato e propone di sbloccarlo prima.',
      },
      {
        q: 'Cosa significa «livello opzionale»?',
        a: 'Un PDF può contenere più livelli di contenuto visualizzabili o nascondibili indipendentemente (OCG) — una pratica comune in architettura o cartografia, ma anche un modo per occultare un contenuto che resta tecnicamente presente nel file anche se non appare a schermo.',
      },
      {
        q: 'Che cos’è una versione precedente in un PDF?',
        a: 'Molti programmi salvano una modifica aggiungendola in fondo al file, senza cancellare lo stato precedente: è il salvataggio incrementale. Il PDF contiene allora più versioni complete, e chiunque può riaprire quella vecchia. Il controllo le conta ed elenca il testo che contenevano e che non compare più nella versione attuale — per esempio un importo oscurato e poi semplicemente salvato. Lo strumento «Riparare PDF» riscrive l’intero file e fa sparire queste versioni. Eccezione: su un documento firmato elettronicamente, ogni firma aggiunge una versione, è normale, e riscrivere il file invaliderebbe la firma.',
      },
      {
        q: 'Come individua lo strumento un oscuramento mal fatto?',
        a: 'Cerca le zone nere di una pagina, rettangoli disegnati o annotazioni, e verifica sulla pagina renderizzata che siano davvero opache, per non scambiare una fascia scura del titolo per un nascondiglio. Poi controlla se sotto è ancora presente del testo. In tal caso, quel testo si copia e si cerca nonostante il rettangolo: occorre oscurarlo davvero con lo strumento «Oscurare PDF». Il controllo riguarda le prime 40 pagine.',
      },
      {
        q: 'Che cos’è un link con tracciatore?',
        a: 'Un link che informa un terzo quando il destinatario clicca: parametri di campagna (utm_source e affini), identificativi di clic delle reti pubblicitarie (fbclid di Meta, gclid di Google, msclkid di Microsoft…), oppure un link riscritto da un filtro di posta come Microsoft Defender (Safe Links), che nomina il filtro della sua organizzazione e contiene spesso un indirizzo e-mail. Il controllo si basa su un elenco chiuso di tracciatori documentati: non indovina nulla. Vengono letti anche gli indirizzi scritti per esteso nel testo.',
      },
      {
        q: 'Lo strumento dice se un testo è stato scritto da un’IA?',
        a: 'No. Nessun punteggio «scritto da un’IA» viene calcolato: questi rilevatori sbagliano troppo spesso, soprattutto sui testi di persone che scrivono in una lingua appresa. Il controllo segnala solo i residui tecnici che un copia-incolla da un assistente lascia nel testo (titoli Markdown, etichette delle fonti, intestazione dell’interfaccia) e le frasi di apertura o di chiusura tipiche di un assistente, da rileggere. Per toglierli, corregga il documento d’origine, dove lo strumento «Pulire un testo IA» l’aiuta, poi esporti di nuovo il PDF.',
      },
      {
        q: 'Che cosa contiene il rapporto PDF?',
        a: 'Il nome, la dimensione e il numero di pagine del file controllato, la sua impronta SHA-256, che permette di verificare in seguito che il rapporto descrive proprio quel file, la data del controllo, poi ogni punto con la sua gravità e lo strumento che lo corregge. Riporta numeri e non riproduce mai il testo trovato sotto un oscuramento né il testo rimosso: un rapporto trasmesso non deve diventare a sua volta la fuga. Non è una firma elettronica.',
      },
    ],
    en: [
      {
        q: 'Does this tool change my PDF?',
        a: 'No, never. The check reads the file without saving it again. The only file you can download is the report itself, with the “Download the report (PDF)” button: a separate document that leaves yours untouched. To fix an issue, the tool points to the right VellumPDF tool (redact, metadata, sanitize, flatten, repair, protect).',
      },
      {
        q: 'What does “hidden text” mean in the report?',
        a: 'Two distinct signals, both hard to spot with the naked eye: text drawn in an invisible render mode (common on the OCR layer of a scan), and text positioned outside the page’s visible area — a classic sign of a botched redaction that moved text instead of destroying it.',
      },
      {
        q: 'Why is an unencrypted document flagged?',
        a: 'It’s not an error in the file: it’s a reminder that anyone can open a PDF with no password. The report notes it for information, with a direct link to the protection tool if you want to fix that.',
      },
      {
        q: 'Can the report analyze a PDF that’s already password-protected?',
        a: 'Only up to a point: encryption technically prevents reading metadata, text and scripts. The report then flags that the document is encrypted and suggests unlocking it first.',
      },
      {
        q: 'What does “optional layer” mean?',
        a: 'A PDF can contain several content layers that can be shown or hidden independently (OCGs) — common in architecture or cartography, but also a way to conceal content that’s still technically present in the file even when it isn’t displayed.',
      },
      {
        q: 'What is an earlier version in a PDF?',
        a: 'Many programs save a change by appending it to the end of the file, without erasing the previous state: this is an incremental save. The PDF then holds several complete versions, and anyone can reopen the old one. The check counts them and lists the text they held that no longer appears in the current version — for instance an amount that was redacted and then simply saved. The “Repair a PDF” tool rewrites the whole file and removes those versions. Exception: in a digitally signed document, each signature adds a version, which is normal, and rewriting the file would invalidate the signature.',
      },
      {
        q: 'How does the tool spot a faulty redaction?',
        a: 'It looks for black areas on a page, drawn boxes or annotations, and checks on the rendered page that they are truly opaque, so that a dark title band is not mistaken for a hiding place. It then looks for text still sitting underneath. If there is some, that text can be copied and searched despite the box: it must be properly redacted with the “Redact PDF” tool. The check covers the first 40 pages.',
      },
      {
        q: 'What is a link with a tracker?',
        a: 'A link that tells a third party when the recipient clicks: campaign parameters (utm_source and its siblings), ad-network click IDs (Meta’s fbclid, Google’s gclid, Microsoft’s msclkid…), or a link rewritten by an e-mail filter such as Microsoft Defender (Safe Links), which names your organisation’s filter and often holds an e-mail address. The check relies on a closed list of documented trackers: it guesses nothing. Addresses written out in the text are read too.',
      },
      {
        q: 'Does the tool say whether a text was written by AI?',
        a: 'No. No score claiming that a text was written by AI is computed: such detectors are wrong too often, especially on texts by people writing in a language they learned. The check only flags the technical leftovers that copying from an assistant leaves in the text (Markdown headings, source chips, interface header) and the opening or closing phrases typical of an assistant, worth rereading. To remove them, fix the original document, where the “Clean AI text” tool helps, then export the PDF again.',
      },
      {
        q: 'What does the PDF report contain?',
        a: 'The name, size and page count of the checked file, its SHA-256 fingerprint, which lets you show later that the report describes that very file, the date of the check, then each issue with its severity and the tool that fixes it. It gives counts and never reproduces text found under a redaction or text that was removed: a report you pass on must not become the leak itself. It is not an electronic signature.',
      },
    ],
    es: [
      {
        q: '¿Esta herramienta modifica mi PDF?',
        a: 'No, nunca. El control lee el archivo sin volver a guardarlo. El único archivo que puede descargar es el propio informe, con el botón «Descargar el informe (PDF)»: un documento aparte, que no toca el suyo. Para corregir un punto, la herramienta remite a la herramienta VellumPDF adecuada (censurar, metadatos, limpiar, aplanar, reparar, proteger).',
      },
      {
        q: '¿Qué significa «texto oculto» en el informe?',
        a: 'Dos señales distintas, ambas difíciles de ver a simple vista: texto dibujado en modo de renderizado invisible (frecuente en la capa OCR de un escaneo) y texto colocado fuera del área visible de la página — un indicio clásico de una censura fallida que desplazó el texto en lugar de destruirlo.',
      },
      {
        q: '¿Por qué se señala un documento sin cifrar?',
        a: 'No es un error del archivo: es un recordatorio de que cualquiera puede abrir un PDF sin contraseña. El informe lo indica a título informativo, con un enlace directo a la herramienta de protección si desea remediarlo.',
      },
      {
        q: '¿El informe puede analizar un PDF ya protegido con contraseña?',
        a: 'Solo hasta cierto punto: el cifrado impide técnicamente leer los metadatos, el texto y los scripts. El informe indica entonces que el documento está cifrado y propone desbloquearlo primero.',
      },
      {
        q: '¿Qué significa «capa opcional»?',
        a: 'Un PDF puede contener varias capas de contenido que se pueden mostrar u ocultar de forma independiente (OCG) — una práctica habitual en arquitectura o cartografía, pero también una forma de ocultar un contenido que sigue técnicamente presente en el archivo aunque no aparezca en pantalla.',
      },
      {
        q: '¿Qué es una versión anterior en un PDF?',
        a: 'Muchos programas guardan una modificación añadiéndola al final del archivo, sin borrar el estado anterior: es el guardado incremental. El PDF contiene entonces varias versiones completas, y cualquiera puede reabrir la antigua. El control las cuenta y enumera el texto que contenían y que ya no aparece en la versión actual, por ejemplo un importe censurado y luego simplemente guardado. La herramienta «Reparar un PDF» reescribe el archivo entero y hace desaparecer esas versiones. Excepción: en un documento firmado electrónicamente, cada firma añade una versión, es normal, y reescribir el archivo invalidaría la firma.',
      },
      {
        q: '¿Cómo detecta la herramienta una censura mal hecha?',
        a: 'Busca las zonas negras de una página, rectángulos dibujados o anotaciones, y comprueba en la imagen de la página que son realmente opacas, para no confundir una banda de título oscura con un escondite. Después mira si todavía hay texto debajo. Si lo hay, ese texto se puede copiar y buscar a pesar del rectángulo: hay que censurar de verdad con la herramienta «Censurar PDF». El control abarca las 40 primeras páginas.',
      },
      {
        q: '¿Qué es un enlace con rastreador?',
        a: 'Un enlace que informa a un tercero cuando el destinatario hace clic: parámetros de campaña (utm_source y sus parientes), identificadores de clic de las redes publicitarias (fbclid de Meta, gclid de Google, msclkid de Microsoft…), o un enlace reescrito por un filtro de correo como Microsoft Defender (Safe Links), que nombra el filtro de su organización y suele contener una dirección de correo electrónico. El control se apoya en una lista cerrada de rastreadores documentados: no adivina nada. Las direcciones escritas tal cual en el texto también se leen.',
      },
      {
        q: '¿La herramienta dice si un texto lo ha escrito una IA?',
        a: 'No. No se calcula ninguna puntuación que indique si un texto fue escrito por una IA: esos detectores se equivocan demasiado a menudo, sobre todo con los textos de personas que escriben en una lengua aprendida. El control solo señala los restos técnicos que deja en el texto un copiar y pegar desde un asistente (títulos Markdown, etiquetas de fuentes, cabecera de la interfaz) y las frases de apertura o de cierre típicas de un asistente, que conviene releer. Para quitarlos, corrija el documento de origen, donde la herramienta «Limpiar un texto de IA» le ayuda, y vuelva a exportar el PDF.',
      },
      {
        q: '¿Qué contiene el informe PDF?',
        a: 'El nombre, el tamaño y el número de páginas del archivo controlado, su huella SHA-256, que permite comprobar más tarde que el informe describe exactamente ese archivo, la fecha del control y, a continuación, cada punto con su gravedad y la herramienta que lo corrige. Da cifras y nunca reproduce el texto encontrado bajo una censura ni el texto eliminado: un informe que se transmite no debe convertirse él mismo en la fuga. No es una firma electrónica.',
      },
    ],
    pt: [
      {
        q: 'Esta ferramenta altera o meu PDF?',
        a: 'Não, nunca. A verificação lê o arquivo sem salvá-lo de novo. O único arquivo que você pode baixar é o próprio relatório, com o botão «Baixar o relatório (PDF)»: um documento à parte, que não toca no seu. Para corrigir um ponto, a ferramenta indica a ferramenta VellumPDF adequada (ocultar, metadados, limpar, achatar, reparar, proteger).',
      },
      {
        q: 'O que significa «texto oculto» no relatório?',
        a: 'Dois sinais distintos, ambos difíceis de ver a olho nu: texto desenhado em modo de renderização invisível (frequente na camada OCR de uma digitalização) e texto colocado fora da área visível da página — um indício clássico de uma ocultação malfeita, que deslocou o texto em vez de destruí-lo.',
      },
      {
        q: 'Por que um documento sem criptografia é sinalizado?',
        a: 'Não é um erro do arquivo: é um lembrete de que qualquer pessoa pode abrir um PDF sem senha. O relatório indica isso a título informativo, com um link direto para a ferramenta de proteção se você quiser resolver.',
      },
      {
        q: 'O relatório consegue analisar um PDF já protegido por senha?',
        a: 'Só até certo ponto: a criptografia impede tecnicamente de ler os metadados, o texto e os scripts. O relatório indica então que o documento está criptografado e sugere desbloqueá-lo primeiro.',
      },
      {
        q: 'O que significa «camada opcional»?',
        a: 'Um PDF pode conter várias camadas de conteúdo que podem ser exibidas ou escondidas de forma independente (OCG) — uma prática comum em arquitetura ou cartografia, mas também uma forma de esconder um conteúdo que continua tecnicamente presente no arquivo mesmo sem aparecer na tela.',
      },
      {
        q: 'O que é uma versão anterior em um PDF?',
        a: 'Muitos programas salvam uma alteração acrescentando-a ao final do arquivo, sem apagar o estado anterior: é o salvamento incremental. O PDF passa então a conter várias versões completas, e qualquer pessoa pode reabrir a antiga. A verificação as conta e lista o texto que elas continham e que não aparece mais na versão atual, por exemplo um valor ocultado e depois simplesmente salvo. A ferramenta «Reparar um PDF» reescreve o arquivo inteiro e faz essas versões desaparecerem. Exceção: em um documento assinado eletronicamente, cada assinatura acrescenta uma versão, o que é normal, e reescrever o arquivo invalidaria a assinatura.',
      },
      {
        q: 'Como a ferramenta identifica uma ocultação malfeita?',
        a: 'Ela procura as áreas pretas de uma página, retângulos desenhados ou anotações, e confere na imagem da página se são realmente opacas, para não confundir uma faixa de título escura com um esconderijo. Depois verifica se ainda há texto por baixo. Se houver, esse texto pode ser copiado e pesquisado apesar do retângulo: é preciso ocultar de verdade com a ferramenta «Ocultar texto em PDF». A verificação cobre as 40 primeiras páginas.',
      },
      {
        q: 'O que é um link com rastreador?',
        a: 'Um link que informa um terceiro quando o destinatário clica: parâmetros de campanha (utm_source e seus parentes), identificadores de clique das redes de publicidade (fbclid da Meta, gclid do Google, msclkid da Microsoft…) ou um link reescrito por um filtro de e-mail como o Microsoft Defender (Safe Links), que nomeia o filtro da sua organização e costuma conter um endereço de e-mail. A verificação se baseia em uma lista fechada de rastreadores documentados: não adivinha nada. Os endereços escritos por extenso no texto também são lidos.',
      },
      {
        q: 'A ferramenta diz se um texto foi escrito por uma IA?',
        a: 'Não. Nenhuma pontuação de «escrito por uma IA» é calculada: esses detectores erram com frequência demais, sobretudo em textos de pessoas que escrevem em uma língua aprendida. A verificação apenas aponta os vestígios técnicos que um copiar e colar de um assistente deixa no texto (títulos em Markdown, etiquetas de fontes, cabeçalho da interface) e as frases de abertura ou de encerramento típicas de um assistente, que vale a pena reler. Para removê-los, corrija o documento de origem, onde a ferramenta «Limpar texto de IA» ajuda, e exporte o PDF de novo.',
      },
      {
        q: 'O que contém o relatório em PDF?',
        a: 'O nome, o tamanho e o número de páginas do arquivo verificado, a sua impressão digital SHA-256, que permite comprovar depois que o relatório descreve exatamente esse arquivo, a data da verificação e, em seguida, cada ponto com a sua gravidade e a ferramenta que o corrige. Ele traz números e nunca reproduz o texto encontrado sob uma ocultação nem o texto removido: um relatório repassado não deve se tornar ele próprio o vazamento. Não é uma assinatura eletrônica.',
      },
    ],
    hi: [
      {
        q: 'क्या यह टूल मेरी PDF बदलता है?',
        a: 'नहीं, कभी नहीं। जाँच फ़ाइल को दोबारा सहेजे बिना पढ़ती है। आप केवल रिपोर्ट ही डाउनलोड कर सकते हैं, “रिपोर्ट डाउनलोड करें (PDF)” बटन से: यह एक अलग दस्तावेज़ है जो आपकी फ़ाइल को छूता नहीं। किसी बिंदु को ठीक करने के लिए टूल सही VellumPDF टूल की ओर भेजता है (रिडैक्ट, मेटाडेटा, सफ़ाई, फ़्लैटन, रिपेयर या सुरक्षा)।',
      },
      {
        q: 'रिपोर्ट में “छिपा हुआ टेक्स्ट” का क्या मतलब है?',
        a: 'दो अलग संकेत, दोनों को नंगी आँख से देखना मुश्किल: अदृश्य रेंडरिंग मोड में बनाया गया टेक्स्ट (किसी स्कैन की OCR परत पर आम) और पृष्ठ के दिखने वाले क्षेत्र के बाहर रखा गया टेक्स्ट — किसी बिगड़े रिडैक्शन का क्लासिक संकेत, जिसने टेक्स्ट को नष्ट करने के बजाय हिला दिया।',
      },
      {
        q: 'एन्क्रिप्टेड न होने वाले दस्तावेज़ की ओर क्यों इशारा किया जाता है?',
        a: 'यह फ़ाइल में कोई त्रुटि नहीं है: यह एक याद-दिलाना है कि कोई भी बिना पासवर्ड के PDF खोल सकता है। रिपोर्ट इसे जानकारी के तौर पर बताती है, अगर आप इसे सुधारना चाहें तो सुरक्षा टूल का सीधा लिंक देकर।',
      },
      {
        q: 'क्या रिपोर्ट पासवर्ड से पहले ही सुरक्षित PDF का विश्लेषण कर सकती है?',
        a: 'सिर्फ़ एक हद तक: एन्क्रिप्शन तकनीकी रूप से मेटाडेटा, टेक्स्ट और स्क्रिप्ट पढ़ने से रोकता है। तब रिपोर्ट बताती है कि दस्तावेज़ एन्क्रिप्टेड है और पहले उसे अनलॉक करने का सुझाव देती है।',
      },
      {
        q: '“वैकल्पिक परत” का क्या मतलब है?',
        a: 'किसी PDF में सामग्री की कई परतें हो सकती हैं जिन्हें स्वतंत्र रूप से दिखाया या छिपाया जा सकता है (OCG) — आर्किटेक्चर या मानचित्रकला में आम चलन, पर किसी सामग्री को छिपाने का तरीका भी, जो तकनीकी रूप से फ़ाइल में बनी रहती है भले ही स्क्रीन पर न दिखे।',
      },
      {
        q: 'PDF में पिछला संस्करण क्या होता है?',
        a: 'कई प्रोग्राम किसी बदलाव को फ़ाइल के अंत में जोड़कर सहेजते हैं, पिछली स्थिति मिटाए बिना: इसे इंक्रीमेंटल सेव कहते हैं। तब PDF में कई पूरे संस्करण होते हैं और कोई भी पुराना संस्करण दोबारा खोल सकता है। जाँच इन्हें गिनती है और उनमें मौजूद वह टेक्स्ट सूचीबद्ध करती है जो वर्तमान संस्करण में अब दिखता नहीं — जैसे कोई राशि जिसे काला किया गया और फिर फ़ाइल बस सहेज दी गई। “PDF रिपेयर करें” टूल पूरी फ़ाइल दोबारा लिखता है और इन संस्करणों को हटा देता है। अपवाद: इलेक्ट्रॉनिक हस्ताक्षर वाले दस्तावेज़ में हर हस्ताक्षर एक संस्करण जोड़ता है, यह सामान्य है, और फ़ाइल को दोबारा लिखने से हस्ताक्षर अमान्य हो जाएगा।',
      },
      {
        q: 'टूल त्रुटिपूर्ण रिडैक्शन कैसे पहचानता है?',
        a: 'वह पृष्ठ पर काले क्षेत्र खोजता है, चाहे बनाए गए आयत हों या एनोटेशन, और पृष्ठ के रेंडर पर जाँचता है कि वे सचमुच अपारदर्शी हैं, ताकि गहरे रंग की शीर्षक-पट्टी को छिपाने की जगह न समझ लिया जाए। फिर देखता है कि उनके नीचे अब भी टेक्स्ट है या नहीं। अगर है, तो आयत के बावजूद वह टेक्स्ट कॉपी और खोजा जा सकता है: उसे “PDF रिडैक्ट” टूल से सचमुच रिडैक्ट करना चाहिए। जाँच पहले 40 पृष्ठों पर होती है।',
      },
      {
        q: 'ट्रैकर वाला लिंक क्या होता है?',
        a: 'ऐसा लिंक जो प्राप्तकर्ता के क्लिक करने पर किसी तीसरे पक्ष को सूचना देता है: अभियान के पैरामीटर (utm_source और उसके साथी), विज्ञापन नेटवर्क के क्लिक आईडी (Meta का fbclid, Google का gclid, Microsoft का msclkid…), या ई-मेल फ़िल्टर द्वारा दोबारा लिखा गया लिंक, जैसे Microsoft Defender (Safe Links), जो आपके संगठन के फ़िल्टर का नाम बताता है और अक्सर उसमें ई-मेल पता होता है। जाँच ज्ञात ट्रैकरों की एक बंद सूची पर चलती है: वह कोई अनुमान नहीं लगाती। टेक्स्ट में सादे अक्षरों में लिखे पते भी पढ़े जाते हैं।',
      },
      {
        q: 'क्या टूल बताता है कि कोई टेक्स्ट AI ने लिखा है?',
        a: 'नहीं। “AI ने लिखा” जैसा कोई स्कोर नहीं निकाला जाता: ऐसे डिटेक्टर बहुत बार ग़लत होते हैं, ख़ासकर उन लोगों के टेक्स्ट पर जो सीखी हुई भाषा में लिखते हैं। जाँच केवल वे तकनीकी अवशेष बताती है जो किसी असिस्टेंट से कॉपी-पेस्ट करने पर टेक्स्ट में रह जाते हैं (Markdown शीर्षक, स्रोत-चिप, इंटरफ़ेस की पट्टी) और असिस्टेंट के विशिष्ट शुरुआती या समापन वाक्य, जिन्हें दोबारा पढ़ लेना चाहिए। इन्हें हटाने के लिए मूल दस्तावेज़ सुधारें, जिसमें “AI टेक्स्ट साफ़ करें” टूल मदद करता है, फिर PDF दोबारा एक्सपोर्ट करें।',
      },
      {
        q: 'PDF रिपोर्ट में क्या होता है?',
        a: 'जाँची गई फ़ाइल का नाम, आकार और पृष्ठों की संख्या, उसका SHA-256 फ़िंगरप्रिंट, जिससे आप बाद में दिखा सकते हैं कि रिपोर्ट उसी फ़ाइल का ब्योरा देती है, जाँच की तारीख़, फिर हर बिंदु उसकी गंभीरता और उसे ठीक करने वाले टूल के साथ। इसमें संख्याएँ होती हैं; रिडैक्शन के नीचे मिला टेक्स्ट या हटाया गया टेक्स्ट वह कभी नहीं दोहराती: आगे भेजी जाने वाली रिपोर्ट ख़ुद लीक नहीं बननी चाहिए। यह इलेक्ट्रॉनिक हस्ताक्षर नहीं है।',
      },
    ],
    ar: [
      {
        q: 'هل تعدّل هذه الأداة ملف PDF الخاص بي؟',
        a: 'لا، أبدًا. يقرأ الفحص الملف دون إعادة حفظه. الملف الوحيد الذي يمكنك تنزيله هو التقرير نفسه، عبر الزر «تنزيل التقرير (PDF)»: مستند منفصل لا يمسّ مستندك. ولتصحيح نقطة ما، تحيلك الأداة إلى أداة VellumPDF المناسبة (التسويد أو البيانات الوصفية أو التنظيف أو التسطيح أو الإصلاح أو الحماية).',
      },
      {
        q: 'ماذا يعني «النص المخفي» في التقرير؟',
        a: 'إشارتان متمايزتان، يصعب رؤية كل منهما بالعين المجردة: نص مرسوم بنمط عرض غير مرئي (شائع في طبقة OCR لمسح ضوئي)، ونص موضوع خارج المنطقة المرئية من الصفحة — وهي قرينة كلاسيكية على تسويد فاشل نقل النص بدل أن يتلفه.',
      },
      {
        q: 'لماذا يُشار إلى مستند غير مشفّر؟',
        a: 'ليس هذا خطأ في الملف: بل تذكير بأن أي شخص يستطيع فتح ملف PDF دون كلمة مرور. ويشير التقرير إلى ذلك على سبيل المعلومة، مع رابط مباشر إلى أداة الحماية إذا أردت معالجته.',
      },
      {
        q: 'هل يستطيع التقرير تحليل ملف PDF محمي بكلمة مرور بالفعل؟',
        a: 'إلى حد معين فقط: فالتشفير يمنع تقنيًا قراءة البيانات الوصفية والنص والبرامج النصية. وينبّه التقرير حينئذ إلى أن المستند مشفّر ويقترح إزالة الحماية عنه أولًا.',
      },
      {
        q: 'ماذا تعني «الطبقة الاختيارية»؟',
        a: 'يمكن أن يحتوي ملف PDF على عدة طبقات محتوى يمكن إظهارها أو إخفاؤها بشكل مستقل (OCG) — وهي ممارسة شائعة في الهندسة المعمارية أو رسم الخرائط، لكنها أيضًا وسيلة لإخفاء محتوى يبقى موجودًا تقنيًا في الملف حتى لو لم يظهر على الشاشة.',
      },
      {
        q: 'ما المقصود بالإصدار السابق في ملف PDF؟',
        a: 'تحفظ برامج كثيرة أي تعديل بإضافته في نهاية الملف دون أن تمحو الحالة السابقة: هذا هو الحفظ التدريجي. فيحتوي ملف PDF حينئذ على عدة إصدارات كاملة، ويستطيع أي شخص إعادة فتح الإصدار القديم. يعدّ الفحص هذه الإصدارات ويسرد النص الذي كانت تحتويه ولم يعد ظاهرًا في الإصدار الحالي — مثل مبلغ سُوِّد ثم حُفظ الملف ببساطة. تعيد أداة «إصلاح PDF» كتابة الملف بالكامل وتُزيل هذه الإصدارات. استثناء: في مستند موقَّع إلكترونيًا يضيف كل توقيع إصدارًا، وهذا أمر طبيعي، وإعادة كتابة الملف ستُبطل التوقيع.',
      },
      {
        q: 'كيف تكتشف الأداة تسويدًا فاشلًا؟',
        a: 'تبحث عن المناطق السوداء في الصفحة، سواء كانت مستطيلات مرسومة أو تعليقات توضيحية، وتتحقق على عرض الصفحة من أنها معتمة فعلًا، حتى لا تخلط بين شريط عنوان داكن ومنطقة إخفاء. ثم تنظر هل لا يزال هناك نص تحتها. إن وُجد، فإن هذا النص يمكن نسخه والبحث فيه رغم المستطيل: ينبغي تسويده فعلًا بأداة «تسويد PDF». ويشمل الفحص أول 40 صفحة.',
      },
      {
        q: 'ما الرابط الذي يحمل متتبِّعًا؟',
        a: 'رابط يُعلِم طرفًا ثالثًا عندما ينقر المستلم عليه: معاملات الحملات (utm_source وما يشبهها)، أو معرّفات النقر لدى شبكات الإعلان (fbclid من Meta وgclid من Google وmsclkid من Microsoft…)، أو رابط أعاد مرشّح بريد كتابته مثل Microsoft Defender (Safe Links)، وهو يسمّي المرشّح الذي تستخدمه مؤسستك ويتضمن غالبًا عنوان بريد إلكتروني. يعتمد الفحص على قائمة مغلقة من المتتبِّعات الموثَّقة: فهو لا يخمّن شيئًا. وتُقرأ كذلك العناوين المكتوبة صراحةً في النص.',
      },
      {
        q: 'هل تقول الأداة إن نصًا كُتب بواسطة ذكاء اصطناعي؟',
        a: 'لا. لا تُحسب أي درجة «كُتب بواسطة ذكاء اصطناعي»: فمثل هذه الكواشف تخطئ كثيرًا، خصوصًا مع نصوص من يكتبون بلغة تعلّموها. يكتفي الفحص برصد البقايا التقنية التي يتركها النسخ من مساعد ما في النص (عناوين Markdown، شارات المصادر، شريط الواجهة) وعبارات الافتتاح أو الختام النموذجية للمساعدين، وهي تستحق إعادة القراءة. ولإزالتها، صحّح المستند الأصلي، وتساعدك في ذلك أداة «تنظيف نص الذكاء الاصطناعي»، ثم صدّر ملف PDF من جديد.',
      },
      {
        q: 'ماذا يتضمن تقرير PDF؟',
        a: 'اسم الملف الذي جرى فحصه وحجمه وعدد صفحاته، وبصمة SHA-256 التي تتيح التحقق لاحقًا من أن التقرير يصف هذا الملف بالذات، وتاريخ الفحص، ثم كل نقطة مع درجة خطورتها والأداة التي تعالجها. يقدّم التقرير أرقامًا ولا يعيد أبدًا إنتاج النص الموجود تحت تسويد ولا النص المحذوف: فالتقرير الذي يُمرَّر لا ينبغي أن يصير هو نفسه التسريب. وهو ليس توقيعًا إلكترونيًا.',
      },
    ],
    th: [
      {
        q: 'เครื่องมือนี้แก้ไข PDF ของฉันหรือไม่',
        a: 'ไม่ ไม่เคย การตรวจสอบอ่านไฟล์โดยไม่บันทึกใหม่ ไฟล์เดียวที่ดาวน์โหลดได้คือตัวรายงานเอง ผ่านปุ่ม “ดาวน์โหลดรายงาน (PDF)” ซึ่งเป็นเอกสารแยกต่างหากที่ไม่แตะต้องไฟล์ของคุณ หากต้องการแก้ข้อที่พบ เครื่องมือจะนำไปยังเครื่องมือ VellumPDF ที่ถูกต้อง (ปกปิดข้อมูล เมทาดาทา ล้างข้อมูลอันตราย แฟลตเทน ซ่อมแซม หรือป้องกัน)',
      },
      {
        q: '“ข้อความที่ซ่อน” ในรายงานหมายถึงอะไร',
        a: 'สองสัญญาณที่แยกกัน ซึ่งทั้งสองมองด้วยตาเปล่าได้ยาก ได้แก่ ข้อความที่วาดในโหมดการเรนเดอร์แบบมองไม่เห็น (พบบ่อยในชั้น OCR ของภาพสแกน) และข้อความที่วางไว้นอกพื้นที่ที่มองเห็นของหน้า ซึ่งเป็นเบาะแสคลาสสิกของการปกปิดข้อมูลที่ล้มเหลวและย้ายข้อความออกไปแทนที่จะทำลาย',
      },
      {
        q: 'ทำไมเอกสารที่ไม่ได้เข้ารหัสจึงถูกแจ้ง',
        a: 'ไม่ใช่ข้อผิดพลาดในไฟล์ แต่เป็นการเตือนว่าใครก็เปิด PDF ได้โดยไม่ต้องใช้รหัสผ่าน รายงานแจ้งไว้เพื่อให้ทราบ พร้อมลิงก์ตรงไปยังเครื่องมือป้องกันหากคุณต้องการแก้ไข',
      },
      {
        q: 'รายงานวิเคราะห์ PDF ที่ป้องกันด้วยรหัสผ่านแล้วได้หรือไม่',
        a: 'ได้เพียงระดับหนึ่ง การเข้ารหัสขัดขวางการอ่านเมทาดาทา ข้อความ และสคริปต์ในทางเทคนิค รายงานจะแจ้งว่าเอกสารถูกเข้ารหัสและเสนอให้ปลดล็อกก่อน',
      },
      {
        q: '“เลเยอร์ที่เลือกได้” หมายความว่าอะไร',
        a: 'PDF มีหลายชั้นของเนื้อหาที่แสดงหรือซ่อนแยกกันได้ (OCG) ซึ่งเป็นแนวปฏิบัติทั่วไปในงานสถาปัตยกรรมหรือแผนที่ แต่ก็เป็นวิธีซ่อนเนื้อหาที่ยังอยู่ในไฟล์ในทางเทคนิคแม้ไม่ปรากฏบนหน้าจอ',
      },
      {
        q: 'เวอร์ชันก่อนหน้าใน PDF คืออะไร',
        a: 'โปรแกรมจำนวนมากบันทึกการแก้ไขโดยต่อท้ายไฟล์ โดยไม่ลบสถานะเดิม เรียกว่าการบันทึกแบบต่อท้าย PDF จึงมีหลายเวอร์ชันที่สมบูรณ์ และใครก็เปิดเวอร์ชันเก่าได้อีกครั้ง การตรวจสอบจะนับเวอร์ชันเหล่านี้และแสดงรายการข้อความที่เวอร์ชันเหล่านั้นมีแต่ไม่ปรากฏในเวอร์ชันปัจจุบันแล้ว เช่น จำนวนเงินที่ถูกปกปิดแล้วบันทึกไฟล์ต่อเฉย ๆ เครื่องมือ “ซ่อมแซม PDF” เขียนไฟล์ใหม่ทั้งหมดและทำให้เวอร์ชันเหล่านี้หายไป ข้อยกเว้น: ในเอกสารที่มีลายเซ็นอิเล็กทรอนิกส์ ลายเซ็นแต่ละรายการจะเพิ่มหนึ่งเวอร์ชัน ซึ่งเป็นเรื่องปกติ และการเขียนไฟล์ใหม่จะทำให้ลายเซ็นใช้ไม่ได้',
      },
      {
        q: 'เครื่องมือตรวจพบการปกปิดข้อมูลที่ล้มเหลวได้อย่างไร',
        a: 'เครื่องมือค้นหาพื้นที่สีดำในหน้า ทั้งสี่เหลี่ยมที่วาดไว้และคำอธิบายประกอบ แล้วตรวจบนภาพเรนเดอร์ของหน้าว่าทึบจริงหรือไม่ เพื่อไม่ให้สับสนระหว่างแถบหัวเรื่องสีเข้มกับจุดซ่อน จากนั้นดูว่ายังมีข้อความอยู่ข้างใต้หรือไม่ หากมี ข้อความนั้นยังคัดลอกและค้นหาได้แม้มีสี่เหลี่ยมทับ จึงต้องปกปิดข้อมูลจริงด้วยเครื่องมือ “ปกปิดข้อมูลใน PDF” การตรวจสอบครอบคลุม 40 หน้าแรก',
      },
      {
        q: 'ลิงก์ที่มีตัวติดตามคืออะไร',
        a: 'ลิงก์ที่แจ้งบุคคลที่สามเมื่อผู้รับคลิก ได้แก่ พารามิเตอร์แคมเปญ (utm_source และพารามิเตอร์ใกล้เคียง) รหัสการคลิกของเครือข่ายโฆษณา (fbclid ของ Meta, gclid ของ Google, msclkid ของ Microsoft…) หรือลิงก์ที่ตัวกรองอีเมลเขียนใหม่ เช่น Microsoft Defender (Safe Links) ซึ่งระบุตัวกรองขององค์กรของคุณและมักมีที่อยู่อีเมลอยู่ด้วย การตรวจสอบอาศัยรายการปิดของตัวติดตามที่มีเอกสารรองรับ ไม่เดาอะไรเอง ที่อยู่ที่เขียนไว้ตรง ๆ ในข้อความก็ถูกอ่านด้วย',
      },
      {
        q: 'เครื่องมือบอกหรือไม่ว่าข้อความเขียนโดย AI',
        a: 'ไม่ ไม่มีการคำนวณคะแนน “เขียนโดย AI” เพราะตัวตรวจจับลักษณะนี้ผิดพลาดบ่อยเกินไป โดยเฉพาะกับข้อความของผู้ที่เขียนเป็นภาษาที่เรียนรู้มา การตรวจสอบเพียงรายงานส่วนที่หลงเหลือทางเทคนิคซึ่งการคัดลอกจากผู้ช่วยทิ้งไว้ในข้อความ (หัวข้อ Markdown ป้ายแหล่งที่มา แถบหัวของอินเทอร์เฟซ) และประโยคเปิดหรือปิดที่ผู้ช่วยมักใช้ ซึ่งควรอ่านทบทวน หากต้องการลบออก ให้แก้เอกสารต้นฉบับ โดยมีเครื่องมือ “ล้างข้อความจาก AI” ช่วย แล้วส่งออก PDF อีกครั้ง',
      },
      {
        q: 'รายงาน PDF มีอะไรบ้าง',
        a: 'ชื่อ ขนาด และจำนวนหน้าของไฟล์ที่ตรวจสอบ ค่าแฮช SHA-256 ซึ่งช่วยให้ตรวจสอบภายหลังได้ว่ารายงานนี้อธิบายไฟล์นั้นจริง วันที่ตรวจสอบ จากนั้นเป็นแต่ละข้อที่พบพร้อมระดับความรุนแรงและเครื่องมือที่แก้ไขได้ รายงานให้ตัวเลข และไม่แสดงข้อความที่พบใต้การปกปิดข้อมูลหรือข้อความที่ถูกลบออกเลย เพราะรายงานที่ส่งต่อไม่ควรกลายเป็นช่องทางรั่วไหลเสียเอง รายงานนี้ไม่ใช่ลายเซ็นอิเล็กทรอนิกส์',
      },
    ],
    ja: [
      {
        q: 'このツールは、私のPDFを変更しますか？',
        a: 'いいえ、決して変更しません。確認はファイルを読み取るだけで、保存し直すことはありません。ダウンロードできるファイルは、「レポートをダウンロード（PDF）」ボタンで得られるレポートだけで、お手元のファイルとは別のドキュメントです。指摘された点を直すには、適切なVellumPDFのツール（墨消し、メタデータ、クリーンアップ、フラット化、修復、保護）を案内します。',
      },
      {
        q: 'レポートの「隠しテキスト」とは、何を意味しますか？',
        a: '2つの異なる兆候で、どちらも、肉眼では見つけにくいものです。見えない描画モードで描かれたテキスト（スキャンのOCRレイヤーによくあります）と、ページの見える範囲の外に置かれたテキストです。後者は、不完全な墨消しで、テキストを破壊せずに動かしてしまった、典型的な兆候です。',
      },
      {
        q: '暗号化されていないドキュメントが、指摘されるのは、なぜですか？',
        a: 'ファイルの誤りではありません。パスワードのないPDFは、誰でも開けるという注意です。レポートは、情報としてそれを示し、対処したい場合のために、保護ツールへの直接のリンクを付けます。',
      },
      {
        q: 'レポートは、すでにパスワードで保護されたPDFを解析できますか？',
        a: 'ある程度までです。暗号化のために、メタデータ、テキスト、スクリプトを読み取ることが、技術的にできません。レポートは、ドキュメントが暗号化されていることを示し、先にロックを解除することを提案します。',
      },
      {
        q: '「オプションのレイヤー」とは、何を意味しますか？',
        a: 'PDFには、表示と非表示を、それぞれ独立に切り替えられる、複数のコンテンツのレイヤー（OCG）を含められます。建築や地図の分野ではふつうの方法ですが、画面には現れなくても、技術的にはファイルの中に残っている内容を隠す方法でもあります。',
      },
      {
        q: 'PDFの「以前のバージョン」とは何ですか？',
        a: '多くのソフトウェアは、変更を保存するとき、以前の状態を消さずに、変更内容をファイルの末尾に追加します。これが増分保存です。そのため、PDFには完全なバージョンが複数含まれ、誰でも古いバージョンを開き直せます。確認では、その数を数え、以前のバージョンにあって現在のバージョンには現れないテキストを一覧にします。たとえば、金額を墨消ししたあと、そのまま保存した場合などです。ツール「破損したPDFを修復」はファイル全体を書き直し、これらのバージョンを取り除きます。例外：電子署名のあるドキュメントでは、署名のたびにバージョンが1つ増えるのは正常で、ファイルを書き直すと署名が無効になります。',
      },
      {
        q: 'どのようにして、不完全な墨消しを見つけますか？',
        a: 'ページ上の黒い領域（描かれた四角や注釈）を探し、描画されたページ上で本当に不透明かどうかを確かめます。濃い色の見出し帯を、隠し場所と取り違えないためです。そのうえで、その下にテキストが残っていないかを調べます。残っていれば、四角があっても、そのテキストはコピーも検索もできます。ツール「PDFを墨消し」で、本当に墨消しする必要があります。確認の対象は、最初の40ページです。',
      },
      {
        q: 'トラッカー付きのリンクとは何ですか？',
        a: '受信者がクリックしたときに、第三者へ知らせるリンクです。キャンペーンのパラメーター（utm_sourceとその仲間）、広告ネットワークのクリック識別子（Metaのfbclid、Googleのgclid、Microsoftのmsclkidなど）、あるいはMicrosoft Defender (Safe Links)のようなメールフィルターによって書き換えられたリンクがこれにあたります。書き換えられたリンクには、所属組織のフィルターの名前が現れ、メールアドレスが含まれていることも多くあります。確認は、文書化されたトラッカーの限定リストに基づいており、推測はしません。テキストの中にそのまま書かれたアドレスも読み取ります。',
      },
      {
        q: 'テキストがAIによって書かれたかどうか、教えてくれますか？',
        a: 'いいえ。テキストがAIによって書かれたかどうかを示すスコアは計算しません。この種の検出は誤りが多すぎるためで、特に、学んだ言語で書く人のテキストでは顕著です。確認が示すのは、アシスタントからのコピーでテキストに残る技術的な痕跡（Markdownの見出し、出典のラベル、画面上部のバナー）と、アシスタントに典型的な書き出しや結びの定型文だけで、後者は読み返すべきものとして示されます。取り除くには、元のドキュメントを修正し（ツール「AI生成テキストのクリーンアップ」が役立ちます）、PDFを書き出し直してください。',
      },
      {
        q: 'PDFのレポートには、何が含まれますか？',
        a: '確認したファイルの名前、サイズ、ページ数、SHA-256ハッシュ値（のちに、そのレポートがまさにそのファイルについてのものだと示すことができます）、確認の日付、そして各指摘とその重大度、直すためのツールです。示すのは件数であり、墨消しの下で見つかったテキストや削除されたテキストは、決して再掲しません。渡したレポートが、それ自体で情報漏えいになってはならないからです。電子署名ではありません。',
      },
    ],
    uk: [
      {
        q: 'Чи змінює цей інструмент мій PDF?',
        a: 'Ні, ніколи. Перевірка читає файл, не зберігаючи його заново. Єдиний файл, який можна завантажити, — сам звіт, кнопкою «Завантажити звіт (PDF)»: це окремий документ, який не торкається Вашого. Щоб виправити пункт, інструмент спрямовує до відповідного інструмента VellumPDF (приховування даних, метадані, очищення, зведення шарів, відновлення, захист).',
      },
      {
        q: 'Що означає «прихований текст» у звіті?',
        a: 'Два окремі сигнали, обидва важко помітні неозброєним оком: текст, намальований у режимі невидимого відтворення (поширений на шарі OCR скану), і текст, розташований за межами видимої ділянки сторінки: класична ознака невдалого приховування, яке перемістило текст, а не знищило його.',
      },
      {
        q: 'Чому незашифрований документ позначається?',
        a: 'Це не помилка у файлі, а нагадування, що будь-хто може відкрити PDF без пароля. Звіт позначає це з інформаційною метою, із прямим посиланням на інструмент захисту, якщо Ви хочете це виправити.',
      },
      {
        q: 'Чи звіт може проаналізувати PDF, уже захищений паролем?',
        a: 'Лише до певної межі: шифрування технічно унеможливлює читання метаданих, тексту й скриптів. Тоді звіт повідомляє, що документ зашифровано, і пропонує спершу його розблокувати.',
      },
      {
        q: 'Що означає «необовʼязковий шар»?',
        a: 'PDF може містити кілька шарів вмісту, які можна показувати чи приховувати незалежно (OCG): поширена практика в архітектурі чи картографії, але також спосіб приховати вміст, що технічно залишається у файлі, навіть якщо не зʼявляється на екрані.',
      },
      {
        q: 'Що таке попередня версія в PDF?',
        a: 'Багато програм зберігають зміну, дописуючи її в кінець файлу й не стираючи попереднього стану: це інкрементне збереження. Тоді PDF містить кілька повних версій, і будь-хто може відкрити стару. Перевірка рахує їх і перелічує текст, який у них був і якого немає в поточній версії, — наприклад, суму, яку зафарбували, а потім просто зберегли файл. Інструмент «Відновити PDF» переписує файл повністю, і ці версії зникають. Виняток: у документі з електронним підписом кожен підпис додає версію — це нормально, а переписування файлу зробить підпис недійсним.',
      },
      {
        q: 'Як інструмент помічає невдале приховування даних?',
        a: 'Він шукає на сторінці чорні ділянки — намальовані прямокутники чи анотації — і за відтвореною сторінкою перевіряє, що вони справді непрозорі, щоб не прийняти темну смугу заголовка за схованку. Потім дивиться, чи немає під ними тексту. Якщо є, цей текст можна скопіювати й знайти пошуком, попри прямокутник: приховати дані по-справжньому можна інструментом «Приховати дані в PDF». Перевірка охоплює перші 40 сторінок.',
      },
      {
        q: 'Що таке посилання з трекером?',
        a: 'Посилання, яке повідомляє третій стороні, коли отримувач переходить за ним: параметри кампанії (utm_source та подібні), ідентифікатори кліків рекламних мереж (fbclid у Meta, gclid у Google, msclkid у Microsoft…) або посилання, переписане поштовим фільтром на кшталт Microsoft Defender (Safe Links): воно називає фільтр Вашої організації й часто містить адресу електронної пошти. Перевірка спирається на закритий перелік задокументованих трекерів і нічого не вгадує. Адреси, записані в тексті відкрито, також зчитуються.',
      },
      {
        q: 'Чи каже інструмент, що текст написав ШІ?',
        a: 'Ні. Оцінка того, чи написав текст ШІ, не обчислюється: такі детектори помиляються надто часто, особливо на текстах людей, які пишуть вивченою мовою. Перевірка позначає лише технічні залишки, які копіювання з асистента лишає в тексті (заголовки Markdown, позначки джерел, шапка інтерфейсу), та вступні чи завершальні фрази, типові для асистента, — їх варто перечитати. Щоб їх прибрати, виправте вихідний документ, де допоможе інструмент «Очистити текст ШІ», і знову експортуйте PDF.',
      },
      {
        q: 'Що містить звіт у PDF?',
        a: 'Імʼя, розмір і кількість сторінок перевіреного файлу, його відбиток SHA-256, за яким згодом можна показати, що звіт описує саме цей файл, дату перевірки, а далі кожен пункт із його серйозністю та інструментом, який його виправляє. Звіт подає числа й ніколи не відтворює текст, знайдений під зафарбованою ділянкою, чи вилучений текст: переданий звіт не повинен сам стати витоком. Це не електронний підпис.',
      },
    ],
    ko: [
      {
        q: '이 도구가 PDF를 변경하나요?',
        a: '아니요, 절대 변경하지 않습니다. 검사는 파일을 읽기만 하고 다시 저장하지 않습니다. 내려받을 수 있는 파일은 「보고서 내려받기(PDF)」 버튼으로 받는 보고서뿐이며, 이는 사용자의 파일과 별개의 문서입니다. 확인된 문제를 고치려면 도구가 적절한 VellumPDF 도구(가리기, 메타데이터, 정리, 평면화, 복구, 보호)를 안내합니다.',
      },
      {
        q: '보고서의 「숨겨진 텍스트」는 무엇을 뜻하나요?',
        a: '맨눈으로는 알아보기 어려운 서로 다른 두 가지 신호입니다. 보이지 않는 렌더링 모드로 그려진 텍스트(스캔본의 OCR 레이어에서 흔함)와, 페이지의 보이는 영역 밖에 놓인 텍스트입니다. 후자는 텍스트를 파기하는 대신 옮겨 놓은, 잘못된 가리기의 전형적인 흔적입니다.',
      },
      {
        q: '암호화되지 않은 문서가 왜 표시되나요?',
        a: '파일의 오류가 아니라, 비밀번호 없는 PDF는 누구나 열 수 있다는 점을 알려 주는 것입니다. 보고서는 참고용으로 이를 알리며, 해결하고 싶으면 보호 도구로 바로 이동하는 링크를 제공합니다.',
      },
      {
        q: '이미 비밀번호로 보호된 PDF도 보고서가 분석할 수 있나요?',
        a: '어느 정도까지만 가능합니다. 암호화 때문에 기술적으로 메타데이터, 텍스트, 스크립트를 읽을 수 없습니다. 그러면 보고서는 문서가 암호화되어 있음을 알리고 먼저 잠금을 해제하라고 안내합니다.',
      },
      {
        q: '「선택적 레이어」는 무엇을 뜻하나요?',
        a: 'PDF에는 독립적으로 표시하거나 숨길 수 있는 여러 콘텐츠 레이어(OCG)가 있을 수 있습니다. 건축이나 지도 제작에서 흔한 방식이지만, 화면에는 나타나지 않아도 기술적으로는 파일에 남아 있는 콘텐츠를 숨기는 방법이기도 합니다.',
      },
      {
        q: 'PDF의 이전 버전이란 무엇인가요?',
        a: '많은 프로그램은 변경 사항을 저장할 때 이전 상태를 지우지 않고 파일 끝에 덧붙입니다. 이것이 증분 저장입니다. 그러면 PDF에 완전한 버전이 여러 개 들어 있게 되고, 누구나 예전 버전을 다시 열 수 있습니다. 검사는 이 버전들의 수를 세고, 이전 버전에는 있었지만 현재 버전에는 나타나지 않는 텍스트를 나열합니다. 예를 들어 금액을 가린 뒤 그냥 저장한 경우입니다. 「PDF 복구」 도구는 파일 전체를 다시 쓰므로 이 버전들이 사라집니다. 예외: 전자 서명된 문서에서는 서명할 때마다 버전이 하나씩 추가되는 것이 정상이며, 파일을 다시 쓰면 서명이 무효가 됩니다.',
      },
      {
        q: '잘못된 가리기는 어떻게 찾아내나요?',
        a: '페이지의 검은 영역(그려진 사각형이나 주석)을 찾고, 렌더링된 페이지에서 정말로 불투명한지 확인합니다. 어두운 제목 띠를 가림 영역으로 착각하지 않기 위해서입니다. 그다음 그 아래에 텍스트가 남아 있는지 살핍니다. 남아 있다면 사각형이 있어도 그 텍스트는 복사하고 검색할 수 있으므로, 「PDF 민감 정보 가리기」 도구로 제대로 가려야 합니다. 검사는 처음 40페이지를 대상으로 합니다.',
      },
      {
        q: '추적기가 있는 링크란 무엇인가요?',
        a: '수신자가 클릭하면 제3자에게 알려 주는 링크입니다. 캠페인 매개변수(utm_source와 그 유사 항목), 광고 네트워크의 클릭 식별자(Meta의 fbclid, Google의 gclid, Microsoft의 msclkid 등), 또는 Microsoft Defender (Safe Links) 같은 메일 필터가 다시 쓴 링크가 여기에 해당합니다. 다시 쓴 링크에는 소속 조직의 필터 이름이 드러나고 이메일 주소가 들어 있는 경우도 많습니다. 검사는 문서화된 추적기의 고정 목록에 근거하며 추측하지 않습니다. 텍스트에 그대로 적힌 주소도 읽습니다.',
      },
      {
        q: '텍스트가 AI로 작성되었는지 알려 주나요?',
        a: '아니요. 「AI가 쓴 글」이라는 점수는 계산하지 않습니다. 이런 탐지기는 오류가 너무 잦고, 특히 배운 언어로 글을 쓰는 사람의 글에서 그렇기 때문입니다. 검사는 어시스턴트에서 복사할 때 텍스트에 남는 기술적 흔적(Markdown 제목, 출처 표시, 인터페이스 상단 문구)과 어시스턴트에서 흔히 나타나는 시작 또는 맺음 문구만 표시하며, 후자는 다시 읽어 보시기 바랍니다. 이를 없애려면 원본 문서를 수정하고(「AI 텍스트 정리」 도구가 도움이 됩니다) PDF를 다시 내보내십시오.',
      },
      {
        q: 'PDF 보고서에는 무엇이 들어 있나요?',
        a: '검사한 파일의 이름, 크기, 페이지 수, SHA-256 해시(나중에 보고서가 바로 그 파일을 설명한다는 것을 보일 수 있습니다), 검사 날짜, 그리고 각 항목과 그 심각도, 이를 고치는 도구가 들어 있습니다. 보고서에는 숫자만 있고, 가린 영역 아래에서 찾은 텍스트나 삭제된 텍스트는 절대 옮겨 적지 않습니다. 전달한 보고서가 그 자체로 유출이 되어서는 안 되기 때문입니다. 전자 서명은 아닙니다.',
      },
    ],
    ru: [
      {
        q: 'Изменяет ли этот инструмент мой PDF?',
        a: 'Нет, никогда. Проверка читает файл, не сохраняя его заново. Единственный файл, который можно скачать, — сам отчёт, кнопкой «Скачать отчёт (PDF)»: это отдельный документ, он не затрагивает ваш. Чтобы исправить пункт, инструмент отсылает к нужному инструменту VellumPDF (скрытие данных, метаданные, очистка, сведение слоёв, восстановление, защита).',
      },
      {
        q: 'Что означает «скрытый текст» в отчёте?',
        a: 'Два разных сигнала, оба из которых трудно заметить невооружённым глазом: текст, нарисованный в режиме невидимой отрисовки (часто на слое OCR скана), и текст, расположенный за пределами видимой области страницы, — классический признак неудавшегося скрытия, которое сместило текст, а не уничтожило его.',
      },
      {
        q: 'Почему незашифрованный документ помечается?',
        a: 'Это не ошибка в файле, а напоминание о том, что любой может открыть PDF без пароля. Отчёт отмечает это в информационных целях, с прямой ссылкой на инструмент защиты, если вы захотите это исправить.',
      },
      {
        q: 'Может ли отчёт анализировать PDF, уже защищённый паролем?',
        a: 'Лишь до определённой степени: шифрование технически мешает прочитать метаданные, текст и скрипты. Тогда отчёт сообщает, что документ зашифрован, и предлагает сначала снять защиту.',
      },
      {
        q: 'Что означает «необязательный слой»?',
        a: 'PDF может содержать несколько слоёв содержимого, которые можно показывать или скрывать независимо (OCG), — обычная практика в архитектуре или картографии, но и способ спрятать содержимое, которое технически остаётся в файле, даже если не появляется на экране.',
      },
      {
        q: 'Что такое предыдущая версия в PDF?',
        a: 'Многие программы сохраняют изменение, дописывая его в конец файла и не стирая прежнее состояние: это инкрементное сохранение. Тогда в PDF оказывается несколько полных версий, и любой может открыть старую. Проверка считает их и перечисляет текст, который в них был и которого нет в текущей версии, — например, сумму, которую закрасили, а затем просто сохранили файл. Инструмент «Восстановить PDF» переписывает файл целиком, и эти версии исчезают. Исключение: в документе с электронной подписью каждая подпись добавляет версию — это нормально, а переписывание файла сделает подпись недействительной.',
      },
      {
        q: 'Как инструмент находит неудачное скрытие данных?',
        a: 'Он ищет на странице чёрные области — нарисованные прямоугольники или аннотации — и по отрисованной странице проверяет, что они действительно непрозрачны, чтобы не принять тёмную полосу заголовка за укрытие. Затем смотрит, нет ли под ними текста. Если есть, этот текст можно скопировать и найти поиском, несмотря на прямоугольник: данные нужно скрыть по-настоящему инструментом «Скрыть данные в PDF». Проверка охватывает первые 40 страниц.',
      },
      {
        q: 'Что такое ссылка с трекером?',
        a: 'Ссылка, которая сообщает третьей стороне, когда получатель по ней переходит: параметры кампании (utm_source и ему подобные), идентификаторы кликов рекламных сетей (fbclid у Meta, gclid у Google, msclkid у Microsoft…) или ссылка, переписанная почтовым фильтром вроде Microsoft Defender (Safe Links): она называет фильтр вашей организации и часто содержит адрес электронной почты. Проверка опирается на закрытый список задокументированных трекеров и ничего не угадывает. Адреса, написанные в тексте открытым текстом, тоже читаются.',
      },
      {
        q: 'Говорит ли инструмент, что текст написан ИИ?',
        a: 'Нет. Оценка того, написан ли текст ИИ, не вычисляется: такие детекторы ошибаются слишком часто, особенно на текстах людей, пишущих на выученном языке. Проверка отмечает лишь технические остатки, которые копирование из ассистента оставляет в тексте (заголовки Markdown, метки источников, шапка интерфейса), и вступительные или заключительные фразы, типичные для ассистента, — их стоит перечитать. Чтобы убрать их, исправьте исходный документ, где поможет инструмент «Очистить текст ИИ», и снова экспортируйте PDF.',
      },
      {
        q: 'Что содержит отчёт в PDF?',
        a: 'Имя, размер и число страниц проверенного файла, его отпечаток SHA-256, по которому позже можно показать, что отчёт описывает именно этот файл, дату проверки, а затем каждый пункт с его серьёзностью и инструментом, который его исправляет. Отчёт даёт числа и никогда не воспроизводит текст, найденный под закрашенной областью, или удалённый текст: переданный отчёт не должен сам стать утечкой. Это не электронная подпись.',
      },
    ],
    zh: [
      {
        q: '这个工具会修改我的 PDF 吗？',
        a: '绝不会。检查只读取文件，不会重新保存。您唯一可以下载的文件是报告本身，通过“下载报告（PDF）”按钮获得：它是一个独立的文档，不会触及您的文件。要更正某项发现，工具会指向合适的 VellumPDF 工具（涂黑、元数据、清理、拼合、修复、保护）。',
      },
      {
        q: '报告中的“隐藏文字”是什么意思？',
        a: '两种不同的信号，都很难用肉眼看出：以不可见渲染模式绘制的文字（常见于扫描件的 OCR 层），以及位于页面可见区域之外的文字——这是涂黑失败的典型迹象，文字被移走了，而不是被销毁。',
      },
      {
        q: '为什么未加密的文档也会被标出？',
        a: '这不是文件中的错误：而是提醒您，任何人都可以不用密码就打开 PDF。报告把它作为参考信息指出，如果您想补救，还附有指向保护工具的直接链接。',
      },
      {
        q: '报告可以分析已经受密码保护的 PDF 吗？',
        a: '只能到一定程度：加密在技术上使得无法读取元数据、文字和脚本。这时，报告会指出文档已加密，并建议先解除密码。',
      },
      {
        q: '“可选图层”是什么意思？',
        a: 'PDF 可以包含多层可以独立显示或隐藏的内容（OCG）——这在建筑或制图领域是常见的做法，但也是隐藏内容的一种方式：这些内容即使没有显示在屏幕上，在技术上仍然存在于文件中。',
      },
      {
        q: '什么是 PDF 中的早期版本？',
        a: '许多软件保存修改的方式，是把修改追加到文件末尾，而不擦除先前的状态：这就是增量保存。这样 PDF 里就包含了多个完整的版本，任何人都可以重新打开旧的那个。检查会统计这些版本，并列出其中曾有、但当前版本里已不再出现的文字——例如某个金额被涂黑后只是直接保存了。“修复 PDF”工具会整体重写文件，这些版本随之消失。例外：在带有电子签名的文档中，每次签名都会增加一个版本，这是正常的，而重写文件会使签名失效。',
      },
      {
        q: '工具如何发现涂黑不彻底？',
        a: '它会查找页面上的黑色区域（绘制的方框或批注），并在页面渲染结果上确认它们确实不透明，以免把深色的标题栏误当成遮挡。然后检查下面是否仍有文字。如果有，这些文字尽管有方框遮挡，仍然可以被复制和搜索：必须用“PDF 涂黑”工具真正涂黑。检查范围为前 40 页。',
      },
      {
        q: '什么是带跟踪器的链接？',
        a: '收件人点击时会通知第三方的链接：活动参数（utm_source 及同类参数）、广告平台的点击标识符（Meta 的 fbclid、Google 的 gclid、Microsoft 的 msclkid……），或被邮件过滤器（如 Microsoft Defender (Safe Links)）改写的链接，这类链接会写明您所在组织的过滤器，并且常常包含电子邮件地址。检查依据的是一份已有文档记载的跟踪器封闭清单：不做任何猜测。文本中直接写出的地址也会被读取。',
      },
      {
        q: '工具能判断文本是不是由 AI 写的吗？',
        a: '不能。不会计算任何“由 AI 撰写”的分数：这类检测器出错太频繁，尤其是对用习得语言写作的人的文字。检查只标出从助手复制内容时留在文本中的技术残留（Markdown 标题、来源标签、界面顶栏），以及助手常见的开头或结尾用语，这些值得重新阅读。要去除它们，请修改原始文档（“清理 AI 文本”工具可以帮您），然后重新导出 PDF。',
      },
      {
        q: 'PDF 报告包含什么？',
        a: '被检查文件的名称、大小和页数，它的 SHA-256 指纹（日后可据此证明报告描述的正是这个文件），检查日期，然后是每一项发现及其严重程度和可以修正它的工具。报告只给出数量，绝不复述在涂黑区域下找到的文字或已删除的文字：转发出去的报告本身不应成为泄露源。它不是电子签名。',
      },
    ],
    pl: [
      {
        q: 'Czy to narzędzie zmienia mój plik PDF?',
        a: 'Nie, nigdy. Kontrola odczytuje plik bez ponownego zapisywania. Jedyny plik, który można pobrać, to sam raport, przyciskiem „Pobierz raport (PDF)”: osobny dokument, który nie dotyka Twojego. Aby poprawić dany punkt, narzędzie wskazuje odpowiednie narzędzie VellumPDF (zaczernianie, metadane, czyszczenie, spłaszczanie, naprawa, zabezpieczanie).',
      },
      {
        q: 'Co oznacza „ukryty tekst” w raporcie?',
        a: 'Dwa odrębne sygnały, oba trudne do zauważenia gołym okiem: tekst narysowany w niewidocznym trybie renderowania (częsty w warstwie OCR skanu) oraz tekst umieszczony poza widocznym obszarem strony — klasyczny objaw źle wykonanego zaczerniania, które przesunęło tekst zamiast go usunąć.',
      },
      {
        q: 'Dlaczego dokument bez szyfrowania jest sygnalizowany?',
        a: 'To nie błąd pliku: to przypomnienie, że każdy może otworzyć plik PDF bez hasła. Raport wskazuje to informacyjnie, z bezpośrednim linkiem do narzędzia zabezpieczania, jeśli chcesz to rozwiązać.',
      },
      {
        q: 'Czy raport potrafi przeanalizować plik PDF już zabezpieczony hasłem?',
        a: 'Tylko do pewnego stopnia: szyfrowanie technicznie uniemożliwia odczyt metadanych, tekstu i skryptów. Raport wskazuje wtedy, że dokument jest zaszyfrowany, i sugeruje najpierw go odblokować.',
      },
      {
        q: 'Co oznacza „warstwa opcjonalna”?',
        a: 'Plik PDF może zawierać kilka warstw treści, które można niezależnie wyświetlać lub ukrywać (OCG) — powszechna praktyka w architekturze czy kartografii, ale też sposób na ukrycie treści, która pozostaje technicznie obecna w pliku, mimo że nie pojawia się na ekranie.',
      },
      {
        q: 'Czym jest wcześniejsza wersja w pliku PDF?',
        a: 'Wiele programów zapisuje zmianę, dopisując ją na końcu pliku i nie usuwając poprzedniego stanu: to zapis przyrostowy. Plik PDF zawiera wtedy kilka pełnych wersji, a każdy może ponownie otworzyć starą. Kontrola je zlicza i wymienia tekst, który zawierały, a którego nie ma już w wersji bieżącej, na przykład zaczernioną kwotę, którą potem po prostu zapisano. Narzędzie „Napraw plik PDF” przepisuje cały plik od nowa i sprawia, że te wersje znikają. Wyjątek: w dokumencie podpisanym elektronicznie każdy podpis dodaje wersję, to normalne, a przepisanie pliku unieważniłoby podpis.',
      },
      {
        q: 'Jak narzędzie wykrywa źle wykonane zaczernienie?',
        a: 'Szuka na stronie czarnych obszarów, narysowanych prostokątów lub adnotacji, i sprawdza na wyrenderowanej stronie, czy rzeczywiście są nieprzezroczyste, aby ciemnego paska tytułu nie wziąć za kryjówkę. Następnie sprawdza, czy pod spodem nadal jest tekst. Jeśli tak, ten tekst można skopiować i przeszukać mimo prostokąta: trzeba zaczernić naprawdę, narzędziem „Zaczernij dane w PDF”. Kontrola obejmuje pierwsze 40 stron.',
      },
      {
        q: 'Czym jest link z elementem śledzącym?',
        a: 'Linkiem, który informuje osobę trzecią, gdy odbiorca kliknie: parametry kampanii (utm_source i jego pobratymcy), identyfikatory kliknięć sieci reklamowych (fbclid z Meta, gclid z Google, msclkid z Microsoft…) albo link przepisany przez filtr poczty, taki jak Microsoft Defender (Safe Links), który wskazuje filtr Twojej organizacji i często zawiera adres e-mail. Kontrola opiera się na zamkniętej liście udokumentowanych elementów śledzących: niczego nie zgaduje. Adresy zapisane w tekście wprost też są odczytywane.',
      },
      {
        q: 'Czy narzędzie mówi, że tekst napisała AI?',
        a: 'Nie. Narzędzie nie oblicza żadnej oceny, czy tekst został napisany przez AI: takie detektory zbyt często się mylą, zwłaszcza w tekstach osób piszących w języku, którego się uczyły. Kontrola wskazuje tylko techniczne pozostałości, które kopiowanie z asystenta zostawia w tekście (nagłówki Markdown, etykiety źródeł, nagłówek interfejsu), oraz frazy otwierające i kończące typowe dla asystenta, które warto przeczytać ponownie. Aby je usunąć, popraw dokument źródłowy, w czym pomaga narzędzie „Wyczyść tekst z AI”, i wyeksportuj PDF ponownie.',
      },
      {
        q: 'Co zawiera raport PDF?',
        a: 'Nazwę, rozmiar i liczbę stron kontrolowanego pliku, jego odcisk SHA-256, który pozwala później wykazać, że raport opisuje właśnie ten plik, datę kontroli, a następnie każdy punkt z jego wagą i narzędziem, które go poprawia. Podaje liczby i nigdy nie powtarza tekstu znalezionego pod zaczernieniem ani tekstu usuniętego: przekazany raport nie może sam stać się wyciekiem. To nie jest podpis elektroniczny.',
      },
    ],
    tr: [
      {
        q: 'Bu araç PDF’imi değiştiriyor mu?',
        a: 'Hayır, asla. Kontrol dosyayı yeniden kaydetmeden okur. İndirebileceğiniz tek dosya raporun kendisidir; «Raporu indir (PDF)» düğmesiyle indirilir ve sizin belgenize dokunmayan ayrı bir belgedir. Bir noktayı düzeltmek için araç sizi doğru VellumPDF aracına yönlendirir (karartma, meta veriler, temizleme, düzleştirme, onarma, koruma).',
      },
      {
        q: 'Rapordaki «gizli metin» ne anlama gelir?',
        a: 'Çıplak gözle görülmesi zor iki farklı sinyal: görünmez bir işleme modunda çizilmiş metin (bir taramanın OCR katmanında yaygın) ve sayfanın görünür alanının dışına yerleştirilmiş metin — metni yok etmek yerine taşıyan başarısız bir karartmanın klasik bir işareti.',
      },
      {
        q: 'Şifrelenmemiş bir belge neden işaretleniyor?',
        a: 'Bu dosyada bir hata değildir: herkesin parolasız bir PDF açabileceğinin bir hatırlatmasıdır. Rapor bunu bilgilendirme amacıyla belirtir, düzeltmek isterseniz koruma aracına doğrudan bir bağlantıyla birlikte.',
      },
      {
        q: 'Rapor zaten parola korumalı bir PDF’i analiz edebilir mi?',
        a: 'Yalnızca belirli bir noktaya kadar: şifreleme teknik olarak meta verilerin, metnin ve betiklerin okunmasını engeller. Rapor bu durumda belgenin şifrelendiğini belirtir ve önce kilidini açmayı önerir.',
      },
      {
        q: '«İsteğe bağlı katman» ne anlama gelir?',
        a: 'Bir PDF, bağımsız olarak gösterilebilen veya gizlenebilen birden çok içerik katmanı (OCG) içerebilir — mimarlıkta veya haritacılıkta yaygın bir uygulama, ama aynı zamanda ekranda görünmese bile dosyada teknik olarak mevcut kalan bir içeriği gizlemenin bir yolu.',
      },
      {
        q: 'Bir PDF’te önceki sürüm ne demektir?',
        a: 'Pek çok program bir değişikliği, önceki durumu silmeden dosyanın sonuna ekleyerek kaydeder: buna artımlı kayıt denir. PDF bu durumda birden çok eksiksiz sürüm içerir ve eski sürümü herkes yeniden açabilir. Kontrol bu sürümleri sayar ve içerdikleri, ancak güncel sürümde artık görünmeyen metni listeler; örneğin karartılıp sonra yalnızca kaydedilmiş bir tutar. «PDF Onar» aracı dosyayı baştan yazar ve bu sürümleri ortadan kaldırır. İstisna: elektronik imzalı bir belgede her imza bir sürüm ekler, bu normaldir ve dosyayı yeniden yazmak imzayı geçersiz kılar.',
      },
      {
        q: 'Araç hatalı bir karartmayı nasıl fark eder?',
        a: 'Bir sayfadaki siyah alanları, yani çizilmiş dikdörtgenleri veya notları arar ve koyu bir başlık şeridini saklanma yeri sanmamak için bunların gerçekten opak olduğunu işlenmiş sayfa üzerinden doğrular. Ardından altında hâlâ metin olup olmadığına bakar. Varsa bu metin dikdörtgene rağmen kopyalanabilir ve aranabilir: «PDF Karart» aracıyla gerçekten karartmak gerekir. Kontrol ilk 40 sayfayı kapsar.',
      },
      {
        q: 'İzleyicili bağlantı nedir?',
        a: 'Alıcı tıkladığında bir üçüncü tarafı bilgilendiren bağlantıdır: kampanya parametreleri (utm_source ve benzerleri), reklam ağlarının tıklama kimlikleri (Meta’nın fbclid’i, Google’ın gclid’i, Microsoft’un msclkid’i…) veya Microsoft Defender (Safe Links) gibi bir e-posta filtresinin yeniden yazdığı bağlantı; bu bağlantı kuruluşunuzun filtresini adıyla belirtir ve çoğu zaman bir e-posta adresi içerir. Kontrol, belgelenmiş izleyicilerden oluşan kapalı bir listeye dayanır: hiçbir şeyi tahmin etmez. Metinde olduğu gibi yazılmış adresler de okunur.',
      },
      {
        q: 'Araç bir metnin yapay zeka tarafından yazılıp yazılmadığını söyler mi?',
        a: 'Hayır. Bir metnin yapay zeka tarafından yazılıp yazılmadığını gösteren bir puan hesaplanmaz: bu tür dedektörler, özellikle sonradan öğrenilmiş bir dilde yazan kişilerin metinlerinde çok sık yanılır. Kontrol yalnızca bir asistandan kopyalamanın metinde bıraktığı teknik kalıntıları (Markdown başlıkları, kaynak etiketleri, arayüz üst bilgisi) ve bir asistana özgü açılış veya kapanış cümlelerini işaretler; bunların yeniden okunması iyi olur. Bunları kaldırmak için kaynak belgeyi düzeltin, bu konuda «Yapay zeka metnini temizle» aracı size yardımcı olur, ardından PDF’i yeniden dışa aktarın.',
      },
      {
        q: 'PDF raporu neleri içerir?',
        a: 'Kontrol edilen dosyanın adı, boyutu ve sayfa sayısı, raporun tam olarak o dosyayı anlattığını sonradan doğrulamanızı sağlayan SHA-256 parmak izi, kontrolün tarihi ve ardından her nokta, önem derecesi ve onu düzelten araçla birlikte. Rapor sayılar verir; bir karartmanın altında bulunan metni de, kaldırılan metni de asla yeniden üretmez: ilettiğiniz bir rapor kendisi sızıntıya dönüşmemelidir. Elektronik imza değildir.',
      },
    ],
    id: [
      {
        q: 'Apakah alat ini mengubah PDF saya?',
        a: 'Tidak, tidak pernah. Pemeriksaan membaca berkas tanpa menyimpannya kembali. Satu-satunya berkas yang dapat Anda unduh adalah laporannya sendiri, dengan tombol «Unduh laporan (PDF)»: dokumen terpisah yang tidak menyentuh dokumen Anda. Untuk memperbaiki suatu temuan, alat ini mengarahkan Anda ke alat VellumPDF yang tepat (penyensoran, metadata, pembersihan, perataan, perbaikan, atau perlindungan).',
      },
      {
        q: 'Apa arti «teks tersembunyi» dalam laporan?',
        a: 'Dua sinyal berbeda, keduanya sulit dilihat dengan mata telanjang: teks yang digambar dalam mode render tak terlihat (sering terjadi pada lapisan OCR hasil pindai) dan teks yang diposisikan di luar area terlihat halaman — indikasi klasik dari penyensoran yang gagal, yang memindahkan teks alih-alih menghancurkannya.',
      },
      {
        q: 'Mengapa dokumen yang tidak terenkripsi ditandai?',
        a: 'Ini bukan kesalahan dalam berkas: ini pengingat bahwa siapa pun dapat membuka PDF tanpa kata sandi. Laporan menandainya sebagai informasi, dengan tautan langsung ke alat perlindungan jika Anda ingin mengatasinya.',
      },
      {
        q: 'Bisakah laporan menganalisis PDF yang sudah dilindungi kata sandi?',
        a: 'Hanya sampai batas tertentu: enkripsi secara teknis mencegah pembacaan metadata, teks, dan skrip. Laporan kemudian menandakan bahwa dokumen terenkripsi dan menyarankan untuk membuka kuncinya terlebih dahulu.',
      },
      {
        q: 'Apa arti «lapisan opsional»?',
        a: 'PDF dapat berisi beberapa lapisan isi yang dapat ditampilkan atau disembunyikan secara independen (OCG) — praktik umum dalam arsitektur atau kartografi, tetapi juga cara untuk menyembunyikan isi yang secara teknis tetap ada dalam berkas meskipun tidak muncul di layar.',
      },
      {
        q: 'Apa yang dimaksud versi sebelumnya dalam PDF?',
        a: 'Banyak program menyimpan perubahan dengan menambahkannya di akhir berkas, tanpa menghapus keadaan sebelumnya: inilah penyimpanan inkremental. PDF lalu berisi beberapa versi lengkap, dan siapa pun dapat membuka kembali versi lama. Pemeriksaan menghitung versi-versi itu dan mendaftar teks yang dahulu ada tetapi tidak lagi muncul di versi saat ini — misalnya jumlah uang yang disensor lalu berkasnya hanya disimpan. Alat «Perbaiki PDF» menulis ulang seluruh berkas dan menghilangkan versi-versi tersebut. Pengecualian: pada dokumen yang ditandatangani secara elektronik, setiap tanda tangan menambah satu versi, dan itu wajar; menulis ulang berkas akan membatalkan tanda tangan.',
      },
      {
        q: 'Bagaimana alat ini mengenali penyensoran yang gagal?',
        a: 'Alat ini mencari area hitam pada halaman, baik kotak yang digambar maupun anotasi, lalu memeriksa pada tampilan halaman bahwa area itu benar-benar buram, agar pita judul yang gelap tidak disangka tempat persembunyian. Setelah itu alat memeriksa apakah masih ada teks di bawahnya. Jika ada, teks itu tetap dapat disalin dan dicari meskipun tertutup kotak: teks harus disensor dengan benar menggunakan alat «Sensor PDF». Pemeriksaan mencakup 40 halaman pertama.',
      },
      {
        q: 'Apa itu tautan dengan pelacak?',
        a: 'Tautan yang memberi tahu pihak ketiga saat penerima mengkliknya: parameter kampanye (utm_source dan sejenisnya), ID klik jaringan iklan (fbclid dari Meta, gclid dari Google, msclkid dari Microsoft…), atau tautan yang ditulis ulang oleh filter email seperti Microsoft Defender (Safe Links), yang menyebutkan filter organisasi Anda dan sering memuat alamat email. Pemeriksaan bertumpu pada daftar tertutup pelacak yang terdokumentasi: alat tidak menebak apa pun. Alamat yang tertulis lengkap di dalam teks juga dibaca.',
      },
      {
        q: 'Apakah alat ini menyatakan bahwa suatu teks ditulis oleh AI?',
        a: 'Tidak. Tidak ada skor «ditulis oleh AI» yang dihitung: pendeteksi semacam itu terlalu sering keliru, terutama pada teks orang yang menulis dalam bahasa yang dipelajarinya. Pemeriksaan hanya menandai sisa teknis yang ditinggalkan oleh penyalinan dari asisten (judul Markdown, label sumber, bilah antarmuka) serta kalimat pembuka atau penutup yang khas asisten, yang sebaiknya dibaca ulang. Untuk menghapusnya, perbaiki dokumen aslinya, dengan bantuan alat «Bersihkan teks AI», lalu ekspor PDF sekali lagi.',
      },
      {
        q: 'Apa isi laporan PDF?',
        a: 'Nama, ukuran, dan jumlah halaman berkas yang diperiksa, sidik jari SHA-256-nya yang memungkinkan Anda membuktikan kemudian bahwa laporan itu memang menggambarkan berkas tersebut, tanggal pemeriksaan, lalu setiap temuan beserta tingkat keparahan dan alat yang memperbaikinya. Laporan hanya memuat angka dan tidak pernah menyalin teks yang ditemukan di bawah penyensoran maupun teks yang dihapus: laporan yang diteruskan tidak boleh menjadi kebocoran itu sendiri. Laporan ini bukan tanda tangan elektronik.',
      },
    ],
    nl: [
      {
        q: 'Wijzigt deze tool mijn PDF?',
        a: 'Nee, nooit. De controle leest het bestand zonder het opnieuw op te slaan. Het enige bestand dat u kunt downloaden is het rapport zelf, met de knop “Rapport downloaden (PDF)”: een apart document dat het uwe niet aanraakt. Om een punt te corrigeren, verwijst de tool naar de juiste VellumPDF-tool (zwartlakken, metadata, opschonen, afvlakken, herstellen, beveiligen).',
      },
      {
        q: 'Wat betekent “verborgen tekst” in het rapport?',
        a: 'Twee afzonderlijke signalen, allebei moeilijk met het blote oog te zien: tekst getekend in een onzichtbare weergavemodus (vaak aanwezig in de OCR-laag van een scan) en tekst geplaatst buiten het zichtbare gebied van de pagina — een klassiek teken van een mislukte zwartlakking, die de tekst heeft verplaatst in plaats van te vernietigen.',
      },
      {
        q: 'Waarom wordt een document zonder versleuteling gemeld?',
        a: 'Dat is geen fout van het bestand: het is een herinnering dat iedereen een PDF zonder wachtwoord kan openen. Het rapport vermeldt dit louter informatief, met een directe link naar de beveiligingstool als u dit wilt oplossen.',
      },
      {
        q: 'Kan het rapport een al met een wachtwoord beveiligde PDF analyseren?',
        a: 'Slechts tot op zekere hoogte: de versleuteling verhindert technisch het lezen van de metadata, de tekst en de scripts. Het rapport geeft dan aan dat het document versleuteld is en stelt voor het eerst te ontgrendelen.',
      },
      {
        q: 'Wat betekent “optionele laag”?',
        a: 'Een PDF kan meerdere inhoudslagen bevatten die onafhankelijk kunnen worden getoond of verborgen (OCG) — een gangbare praktijk in architectuur of cartografie, maar ook een manier om inhoud te verbergen die technisch nog steeds in het bestand aanwezig is, ook al verschijnt ze niet op het scherm.',
      },
      {
        q: 'Wat is een eerdere versie in een PDF?',
        a: 'Veel programma’s slaan een wijziging op door haar aan het einde van het bestand toe te voegen, zonder de vorige staat te wissen: dat is incrementeel opslaan. De PDF bevat dan meerdere volledige versies, en iedereen kan de oude weer openen. De controle telt ze en toont de tekst die ze bevatten en die niet meer in de huidige versie staat, bijvoorbeeld een zwartgelakt bedrag dat daarna gewoon is opgeslagen. De tool “PDF herstellen” schrijft het hele bestand opnieuw en laat die versies verdwijnen. Uitzondering: in een elektronisch ondertekend document voegt elke handtekening een versie toe, dat is normaal, en het bestand herschrijven zou de handtekening ongeldig maken.',
      },
      {
        q: 'Hoe herkent de tool een mislukte zwartlakking?',
        a: 'Hij zoekt de zwarte vlakken op een pagina, getekende rechthoeken of annotaties, en controleert op de weergegeven pagina of ze echt ondoorzichtig zijn, zodat een donkere titelbalk niet voor een schuilplaats wordt aangezien. Daarna kijkt hij of er nog tekst onder staat. Zo ja, dan kan die tekst ondanks de rechthoek worden gekopieerd en doorzocht: u moet dan echt zwartlakken met de tool “PDF zwartlakken”. De controle beslaat de eerste 40 pagina’s.',
      },
      {
        q: 'Wat is een link met een tracker?',
        a: 'Een link die een derde laat weten wanneer de ontvanger klikt: campagneparameters (utm_source en zijn verwanten), klik-ID’s van advertentienetwerken (fbclid van Meta, gclid van Google, msclkid van Microsoft…), of een link die door een e-mailfilter zoals Microsoft Defender (Safe Links) is herschreven, die het filter van uw organisatie noemt en vaak een e-mailadres bevat. De controle steunt op een gesloten lijst van gedocumenteerde trackers: hij raadt niets. Adressen die in de tekst zijn uitgeschreven, worden ook gelezen.',
      },
      {
        q: 'Zegt de tool of een tekst door een AI is geschreven?',
        a: 'Nee. Er wordt geen score berekend die aangeeft of een tekst door een AI is geschreven: zulke detectoren vergissen zich te vaak, vooral bij teksten van mensen die in een aangeleerde taal schrijven. De controle meldt alleen de technische resten die kopiëren uit een assistent in de tekst achterlaat (Markdown-koppen, bronlabels, kop van de interface) en de openings- of slotzinnen die typisch zijn voor een assistent en het herlezen waard zijn. Om ze te verwijderen, corrigeert u het brondocument, waarbij de tool “AI-tekst opschonen” u helpt, en exporteert u de PDF opnieuw.',
      },
      {
        q: 'Wat bevat het PDF-rapport?',
        a: 'De naam, de grootte en het aantal pagina’s van het gecontroleerde bestand, de SHA-256-vingerafdruk ervan, waarmee u later kunt aantonen dat het rapport precies dat bestand beschrijft, de datum van de controle en vervolgens elk punt met zijn ernst en de tool die het corrigeert. Het geeft aantallen en reproduceert nooit de tekst die onder een zwartlakking is gevonden of de tekst die is verwijderd: een rapport dat u doorstuurt, mag zelf niet het lek worden. Het is geen elektronische handtekening.',
      },
    ],
    vi: [
      {
        q: 'Công cụ này có thay đổi tệp PDF của tôi không?',
        a: 'Không, không bao giờ. Việc kiểm tra đọc tệp mà không lưu lại. Tệp duy nhất bạn có thể tải xuống là chính báo cáo, qua nút «Tải xuống báo cáo (PDF)»: một tài liệu riêng không động đến tệp của bạn. Để khắc phục một điểm, công cụ dẫn đến đúng công cụ VellumPDF cần dùng (bôi đen, siêu dữ liệu, dọn dẹp, làm phẳng, sửa chữa hoặc bảo vệ).',
      },
      {
        q: '«Văn bản ẩn» trong báo cáo có nghĩa là gì?',
        a: 'Hai tín hiệu khác nhau, cả hai đều khó nhìn thấy bằng mắt thường: văn bản được vẽ ở chế độ hiển thị vô hình (thường gặp ở lớp OCR của một bản scan), và văn bản được đặt ở ngoài vùng hiển thị của trang — một dấu hiệu điển hình của việc bôi đen thất bại, chỉ di chuyển văn bản đi chỗ khác thay vì xóa hẳn nó.',
      },
      {
        q: 'Vì sao một tài liệu không mã hóa lại bị cảnh báo?',
        a: 'Đây không phải lỗi của tệp: đó là lời nhắc rằng bất kỳ ai cũng có thể mở một tệp PDF không có mật khẩu. Báo cáo nêu điều này chỉ để thông tin, kèm liên kết trực tiếp đến công cụ bảo vệ nếu bạn muốn khắc phục.',
      },
      {
        q: 'Báo cáo có thể phân tích một tệp PDF đã được bảo vệ bằng mật khẩu không?',
        a: 'Chỉ đến một mức độ nhất định: việc mã hóa về mặt kỹ thuật ngăn cản việc đọc siêu dữ liệu, văn bản và script. Khi đó báo cáo sẽ nêu rằng tài liệu đã được mã hóa và đề xuất mở khóa trước.',
      },
      {
        q: '«Lớp tùy chọn» nghĩa là gì?',
        a: 'Một tệp PDF có thể chứa nhiều lớp nội dung có thể hiển thị hoặc ẩn đi một cách độc lập (OCG) — một cách làm phổ biến trong kiến trúc hoặc bản đồ học, nhưng cũng là một cách để giấu nội dung mà về mặt kỹ thuật vẫn tồn tại trong tệp dù không hiển thị trên màn hình.',
      },
      {
        q: 'Phiên bản trước đó trong một tệp PDF là gì?',
        a: 'Nhiều phần mềm lưu một thay đổi bằng cách nối nó vào cuối tệp mà không xóa trạng thái trước: đó là lưu tăng dần. Khi đó PDF chứa nhiều phiên bản đầy đủ, và bất kỳ ai cũng có thể mở lại phiên bản cũ. Việc kiểm tra đếm các phiên bản này và liệt kê văn bản chúng từng chứa mà không còn xuất hiện ở phiên bản hiện tại — chẳng hạn một khoản tiền đã bị bôi đen rồi tệp chỉ được lưu lại. Công cụ «Sửa chữa PDF» ghi lại toàn bộ tệp và làm các phiên bản này biến mất. Ngoại lệ: với tài liệu có chữ ký điện tử, mỗi chữ ký thêm một phiên bản, đó là điều bình thường, và việc ghi lại tệp sẽ làm chữ ký mất hiệu lực.',
      },
      {
        q: 'Công cụ nhận ra việc bôi đen không đúng cách bằng cách nào?',
        a: 'Công cụ tìm các vùng đen trên trang, dù là hình chữ nhật được vẽ hay chú thích, rồi kiểm tra trên bản dựng của trang xem chúng có thật sự đục hay không, để không nhầm một thanh tiêu đề sẫm màu với nơi che giấu. Sau đó công cụ xem bên dưới còn văn bản hay không. Nếu còn, văn bản đó vẫn sao chép và tìm kiếm được dù có hình chữ nhật che: cần bôi đen thật sự bằng công cụ «Ẩn văn bản trong PDF». Việc kiểm tra áp dụng cho 40 trang đầu.',
      },
      {
        q: 'Liên kết có trình theo dõi là gì?',
        a: 'Là liên kết báo cho một bên thứ ba biết khi người nhận nhấp vào: tham số chiến dịch (utm_source và các tham số cùng loại), mã nhấp chuột của mạng quảng cáo (fbclid của Meta, gclid của Google, msclkid của Microsoft…), hoặc liên kết bị bộ lọc email viết lại như Microsoft Defender (Safe Links), vốn nêu tên bộ lọc của tổ chức bạn và thường chứa một địa chỉ email. Việc kiểm tra dựa trên một danh sách đóng các trình theo dõi đã được ghi nhận: công cụ không đoán gì cả. Các địa chỉ viết nguyên văn trong văn bản cũng được đọc.',
      },
      {
        q: 'Công cụ có cho biết một văn bản do AI viết không?',
        a: 'Không. Không có điểm số «do AI viết» nào được tính: những bộ phát hiện kiểu đó sai quá thường xuyên, nhất là với văn bản của những người viết bằng ngôn ngữ họ học thêm. Việc kiểm tra chỉ nêu những dấu vết kỹ thuật mà việc sao chép từ một trợ lý để lại trong văn bản (tiêu đề Markdown, nhãn nguồn, thanh đầu giao diện) cùng các câu mở đầu hoặc kết thúc đặc trưng của trợ lý, nên đọc lại. Để loại bỏ chúng, hãy sửa tài liệu gốc, nơi công cụ «Làm sạch văn bản AI» giúp được bạn, rồi xuất lại PDF.',
      },
      {
        q: 'Báo cáo PDF chứa những gì?',
        a: 'Tên, dung lượng và số trang của tệp đã kiểm tra, dấu vân tay SHA-256 của nó giúp sau này kiểm chứng rằng báo cáo đúng là mô tả tệp đó, ngày kiểm tra, rồi từng điểm kèm mức độ nghiêm trọng và công cụ khắc phục. Báo cáo đưa ra các con số và không bao giờ sao chép văn bản tìm thấy dưới vùng bôi đen hay văn bản đã bị xóa: một báo cáo được chuyển đi không được tự trở thành nguồn rò rỉ. Đây không phải chữ ký điện tử.',
      },
    ],
  },

  inventaire: {
    fr: [
      {
        q: 'Combien de fichiers puis-je analyser à la fois ?',
        a: 'Autant que vous le souhaitez, sans limite imposée par l’outil — seule la mémoire de votre appareil borne le nombre de fichiers déposés en une fois. Vous pouvez aussi ajouter des fichiers en plusieurs fois : ils s’ajoutent au tableau existant.',
      },
      {
        q: 'Quelle est la différence entre le CSV et l’Excel ?',
        a: 'Les deux contiennent exactement les mêmes colonnes. Le CSV s’ouvre partout, y compris dans un tableur non Microsoft ; le classeur Excel (.xlsx) est pratique si vous voulez trier ou mettre en forme le tableau directement dans Excel ou LibreOffice.',
      },
      {
        q: 'Comment est déterminé le format de page (A4, Letter…) ?',
        a: 'À partir des dimensions de la première page, comparées aux formats standards les plus courants (A4, A3, A5, Letter, Legal), orientation portrait ou paysage comprise. Une dimension qui ne correspond à aucun standard est affichée telle quelle, en points.',
      },
      {
        q: 'Comment est vérifiée la présence d’une couche de texte ?',
        a: 'L’outil examine les premières pages du fichier à la recherche de texte sélectionnable. Un document entièrement composé d’images scannées, sans reconnaissance de caractères, ressort avec « Texte : Non » — signe qu’une OCR serait utile avant d’en exploiter le contenu.',
      },
          {
        q: 'Que devient un fichier illisible ou protégé par mot de passe ?',
        a: 'Il apparaît quand même dans le tableau, avec son nom et sa taille. Le nombre de pages, le titre et les autres métadonnées restent vides, faute d’avoir pu être lus. La colonne « Chiffré » ne s’allume que si le fichier porte effectivement une protection par mot de passe : un fichier simplement corrompu ou invalide y affiche « Non », bien qu’il reste illisible. Rien n’est écarté en silence : un dossier de deux cents pièces vous montre exactement lesquelles n’ont pas pu être ouvertes.',
      },
      {
        q: 'Quelles colonnes contient le tableau exporté ?',
        a: 'Nom du fichier, taille, nombre de pages, format de page, titre, auteur, date de création, document chiffré ou non, présence d’une couche de texte, et nombre de pièces jointes. De quoi trier un fonds entier et repérer d’un coup d’œil les scans à passer à la reconnaissance de caractères.',
      },
      {
        q: 'Le titre et l’auteur viennent-ils du nom du fichier ?',
        a: 'Non, des métadonnées internes du PDF. C’est pour cette raison qu’ils sont souvent vides, ou qu’ils portent encore le nom d’un document antérieur quand le fichier a été produit à partir d’un modèle. Avant un archivage, la colonne auteur vaut la peine d’être relue.',
      },
    ],
    de: [
      {
        q: 'Wie viele Dateien kann ich gleichzeitig analysieren?',
        a: 'So viele Sie möchten, ohne vom Werkzeug vorgegebene Grenze — nur der Arbeitsspeicher Ihres Geräts begrenzt die Anzahl der auf einmal abgelegten Dateien. Sie können auch in mehreren Durchgängen Dateien hinzufügen: Sie werden der bestehenden Tabelle hinzugefügt.',
      },
      {
        q: 'Was ist der Unterschied zwischen CSV und Excel?',
        a: 'Beide enthalten exakt dieselben Spalten. Die CSV-Datei lässt sich überall öffnen, auch in einer Tabellenkalkulation ohne Microsoft; die Excel-Arbeitsmappe (.xlsx) ist praktisch, wenn Sie die Tabelle direkt in Excel oder LibreOffice sortieren oder formatieren möchten.',
      },
      {
        q: 'Wie wird das Seitenformat (A4, Letter …) bestimmt?',
        a: 'Anhand der Abmessungen der ersten Seite, verglichen mit den gängigsten Standardformaten (A4, A3, A5, Letter, Legal), Hoch- oder Querformat eingeschlossen. Eine Grösse, die keinem Standard entspricht, wird unverändert in Punkt angezeigt.',
      },
      {
        q: 'Wie wird das Vorhandensein einer Textebene geprüft?',
        a: 'Das Werkzeug untersucht die ersten Seiten der Datei auf auswählbaren Text. Ein Dokument, das vollständig aus gescannten Bildern ohne Texterkennung besteht, erscheint mit „Text: Nein“ — ein Hinweis darauf, dass eine OCR vor der Weiterverwendung sinnvoll wäre.',
      },
          {
        q: 'Was passiert mit einer unlesbaren oder passwortgeschützten Datei?',
        a: 'Sie erscheint trotzdem in der Tabelle, mit Name und Grösse. Seitenzahl, Titel und die übrigen Metadaten bleiben leer, weil sie nicht gelesen werden konnten. Die Spalte «Verschlüsselt» zeigt nur dann «Ja», wenn die Datei tatsächlich passwortgeschützt ist: Eine lediglich beschädigte oder ungültige Datei zeigt dort «Nein», obwohl sie unlesbar bleibt. Nichts wird stillschweigend übergangen: Bei zweihundert Aktenstücken sehen Sie genau, welche sich nicht öffnen liessen.',
      },
      {
        q: 'Welche Spalten enthält die exportierte Tabelle?',
        a: 'Dateiname, Grösse, Seitenzahl, Seitenformat, Titel, Autor, Erstellungsdatum, verschlüsselt oder nicht, Vorhandensein einer Textebene und Anzahl Anhänge. Damit lässt sich ein ganzer Bestand sortieren und auf einen Blick erkennen, welche Scans noch durch die Texterkennung müssen.',
      },
      {
        q: 'Stammen Titel und Autor aus dem Dateinamen?',
        a: 'Nein, aus den internen Metadaten des PDF. Deshalb sind sie oft leer oder tragen noch den Namen eines früheren Dokuments, wenn die Datei aus einer Vorlage entstanden ist. Vor einer Archivierung lohnt ein Blick auf die Spalte Autor.',
      },
    ],
    it: [
      {
        q: 'Quanti file posso analizzare contemporaneamente?',
        a: 'Quanti desidera, senza un limite imposto dallo strumento — solo la memoria del Suo dispositivo limita il numero di file depositati in una volta. Può anche aggiungere file in più riprese: si aggiungono alla tabella esistente.',
      },
      {
        q: 'Qual è la differenza tra CSV ed Excel?',
        a: 'Entrambi contengono esattamente le stesse colonne. Il CSV si apre ovunque, anche in un foglio di calcolo non Microsoft; la cartella di lavoro Excel (.xlsx) è comoda se vuole ordinare o formattare la tabella direttamente in Excel o LibreOffice.',
      },
      {
        q: 'Come viene determinato il formato di pagina (A4, Letter…)?',
        a: 'A partire dalle dimensioni della prima pagina, confrontate con i formati standard più comuni (A4, A3, A5, Letter, Legal), orientamento verticale o orizzontale incluso. Una dimensione che non corrisponde a nessuno standard viene mostrata così com’è, in punti.',
      },
      {
        q: 'Come viene verificata la presenza di uno strato di testo?',
        a: 'Lo strumento esamina le prime pagine del file alla ricerca di testo selezionabile. Un documento interamente composto da immagini scansionate, senza riconoscimento dei caratteri, risulta con «Testo: No» — segno che un OCR sarebbe utile prima di sfruttarne il contenuto.',
      },
          {
        q: 'Cosa succede a un file illeggibile o protetto da password?',
        a: 'Compare comunque nella tabella, con nome e dimensione. Numero di pagine, titolo e gli altri metadati restano vuoti, perché non è stato possibile leggerli. La colonna «Cifrato» indica «Sì» solo se il file è effettivamente protetto da password: un file semplicemente danneggiato o non valido vi mostra «No», pur restando illeggibile. Nulla viene scartato in silenzio: su duecento atti vede esattamente quali non si sono potuti aprire.',
      },
      {
        q: 'Quali colonne contiene la tabella esportata?',
        a: 'Nome del file, dimensione, numero di pagine, formato di pagina, titolo, autore, data di creazione, documento cifrato o no, presenza di uno strato di testo e numero di allegati. Abbastanza per ordinare un intero fondo e individuare a colpo d’occhio le scansioni da passare al riconoscimento del testo.',
      },
      {
        q: 'Titolo e autore vengono dal nome del file?',
        a: 'No, dai metadati interni del PDF. Per questo sono spesso vuoti, o portano ancora il nome di un documento precedente quando il file è nato da un modello. Prima di un’archiviazione, la colonna autore merita una rilettura.',
      },
    ],
    en: [
      {
        q: 'How many files can I analyze at once?',
        a: 'As many as you like, with no limit imposed by the tool — only your device’s memory bounds how many files you drop at once. You can also add files in several batches: they’re appended to the existing table.',
      },
      {
        q: 'What’s the difference between the CSV and the Excel export?',
        a: 'Both contain exactly the same columns. The CSV opens everywhere, including in a non-Microsoft spreadsheet app; the Excel workbook (.xlsx) is handy if you want to sort or format the table directly in Excel or LibreOffice.',
      },
      {
        q: 'How is the page format (A4, Letter…) determined?',
        a: 'From the dimensions of the first page, compared against the most common standard sizes (A4, A3, A5, Letter, Legal), portrait or landscape included. A size that matches no standard is shown as-is, in points.',
      },
      {
        q: 'How is the presence of a text layer checked?',
        a: 'The tool scans the file’s first few pages for selectable text. A document made entirely of scanned images with no character recognition comes back as “Text: No” — a sign that OCR would help before making use of its content.',
      },
          {
        q: 'What happens to an unreadable or password-protected file?',
        a: 'It still appears in the table, with its name and size. Page count, title and the other metadata stay empty, because they could not be read. The “Encrypted” column only shows “Yes” when the file is genuinely password-protected: a file that is simply corrupted or invalid shows “No” there, even though it remains unreadable. Nothing is silently dropped: across two hundred documents you see exactly which ones could not be opened.',
      },
      {
        q: 'Which columns does the exported table contain?',
        a: 'File name, size, page count, page format, title, author, creation date, encrypted or not, presence of a text layer, and number of attachments. Enough to sort a whole collection and spot at a glance which scans still need text recognition.',
      },
      {
        q: 'Do the title and author come from the file name?',
        a: 'No, from the PDF’s internal metadata. That is why they are often empty, or still carry the name of an earlier document when the file was produced from a template. Before archiving, the author column is worth a second look.',
      },
    ],
    es: [
      {
        q: '¿Cuántos archivos puedo analizar a la vez?',
        a: 'Tantos como desee, sin límite impuesto por la herramienta — solo la memoria de su dispositivo limita el número de archivos depositados de una vez. También puede añadir archivos en varias tandas: se agregan a la tabla existente.',
      },
      {
        q: '¿Cuál es la diferencia entre el CSV y el Excel?',
        a: 'Ambos contienen exactamente las mismas columnas. El CSV se abre en cualquier lugar, incluso en una hoja de cálculo que no sea de Microsoft; el libro de Excel (.xlsx) resulta práctico si quiere ordenar o dar formato a la tabla directamente en Excel o LibreOffice.',
      },
      {
        q: '¿Cómo se determina el formato de página (A4, Letter…)?',
        a: 'A partir de las dimensiones de la primera página, comparadas con los formatos estándar más comunes (A4, A3, A5, Letter, Legal), incluida la orientación vertical u horizontal. Una dimensión que no corresponde a ningún estándar se muestra tal cual, en puntos.',
      },
      {
        q: '¿Cómo se comprueba la presencia de una capa de texto?',
        a: 'La herramienta examina las primeras páginas del archivo en busca de texto seleccionable. Un documento compuesto enteramente por imágenes escaneadas, sin reconocimiento de caracteres, aparece con «Texto: No» — señal de que un OCR sería útil antes de aprovechar su contenido.',
      },
      {
        q: '¿Qué ocurre con un archivo ilegible o protegido con contraseña?',
        a: 'Aparece igualmente en la tabla, con su nombre y su tamaño. El número de páginas, el título y los demás metadatos quedan vacíos, al no haber podido leerse. La columna «Cifrado» solo indica «Sí» cuando el archivo está efectivamente protegido con contraseña: un archivo simplemente dañado o inválido muestra «No», aunque siga siendo ilegible. Nada se descarta en silencio: en un expediente de doscientos documentos verá exactamente cuáles no pudieron abrirse.',
      },
      {
        q: '¿Qué columnas contiene la tabla exportada?',
        a: 'Nombre del archivo, tamaño, número de páginas, formato de página, título, autor, fecha de creación, cifrado o no, presencia de una capa de texto y número de adjuntos. Suficiente para ordenar todo un fondo documental y detectar de un vistazo los escaneos que aún deben pasar por el reconocimiento de caracteres.',
      },
      {
        q: '¿El título y el autor provienen del nombre del archivo?',
        a: 'No, de los metadatos internos del PDF. Por eso a menudo están vacíos, o todavía llevan el nombre de un documento anterior cuando el archivo se generó a partir de una plantilla. Antes de archivar, vale la pena revisar la columna de autor.',
      },
    ],
    pt: [
      {
        q: 'Quantos arquivos posso analisar de uma vez?',
        a: 'Quantos quiser, sem limite imposto pela ferramenta — só a memória do seu dispositivo limita o número de arquivos depositados de uma vez. Você também pode acrescentar arquivos em várias levas: eles se somam à tabela existente.',
      },
      {
        q: 'Qual a diferença entre o CSV e o Excel?',
        a: 'Os dois contêm exatamente as mesmas colunas. O CSV abre em qualquer lugar, mesmo em uma planilha que não seja da Microsoft; a pasta de trabalho Excel (.xlsx) é prática se você quiser ordenar ou formatar a tabela diretamente no Excel ou no LibreOffice.',
      },
      {
        q: 'Como o formato da página (A4, Letter…) é determinado?',
        a: 'A partir das dimensões da primeira página, comparadas com os formatos padrão mais comuns (A4, A3, A5, Letter, Legal), incluindo a orientação retrato ou paisagem. Uma dimensão que não corresponde a nenhum padrão é exibida como está, em pontos.',
      },
      {
        q: 'Como a presença de uma camada de texto é verificada?',
        a: 'A ferramenta examina as primeiras páginas do arquivo em busca de texto selecionável. Um documento composto inteiramente de imagens digitalizadas, sem reconhecimento de caracteres, aparece com «Texto: Não» — sinal de que um OCR seria útil antes de aproveitar o conteúdo dele.',
      },
      {
        q: 'O que acontece com um arquivo ilegível ou protegido por senha?',
        a: 'Ele aparece mesmo assim na tabela, com o nome e o tamanho. O número de páginas, o título e os demais metadados ficam vazios, já que não puderam ser lidos. A coluna «Criptografia» só indica «Sim» quando o arquivo está de fato protegido por senha: um arquivo simplesmente danificado ou inválido mostra «Não», mesmo continuando ilegível. Nada é descartado em silêncio: em um dossiê de duzentos documentos, você vê exatamente quais não puderam ser abertos.',
      },
      {
        q: 'Que colunas a tabela exportada contém?',
        a: 'Nome do arquivo, tamanho, número de páginas, formato da página, título, autor, data de criação, criptografia ou não, presença de uma camada de texto e número de anexos. O suficiente para organizar todo um acervo documental e perceber de relance as digitalizações que ainda precisam passar pelo reconhecimento de caracteres.',
      },
      {
        q: 'O título e o autor vêm do nome do arquivo?',
        a: 'Não, dos metadados internos do PDF. Por isso muitas vezes estão vazios, ou ainda trazem o nome de um documento anterior quando o arquivo foi gerado a partir de um modelo. Antes de arquivar, vale a pena conferir a coluna de autor.',
      },
    ],
    hi: [
      {
        q: 'मैं एक साथ कितनी फ़ाइलों का विश्लेषण कर सकता हूँ?',
        a: 'जितनी आप चाहें, टूल की कोई तय सीमा नहीं — सिर्फ़ आपके डिवाइस की मेमोरी एक बार में डाली जाने वाली फ़ाइलों की संख्या को बाँधती है। आप फ़ाइलें कई बार में भी जोड़ सकते हैं: वे मौजूदा तालिका में जुड़ती जाती हैं।',
      },
      {
        q: 'CSV और Excel में क्या फ़र्क है?',
        a: 'दोनों में ठीक वही स्तंभ होते हैं। CSV हर जगह खुलती है, Microsoft के अलावा किसी स्प्रेडशीट में भी; Excel वर्कबुक (.xlsx) तब काम की है जब आप तालिका को सीधे Excel या LibreOffice में छाँटना या सजाना चाहें।',
      },
      {
        q: 'पृष्ठ का आकार (A4, Letter…) कैसे तय होता है?',
        a: 'पहले पृष्ठ के आयामों से, जिनकी तुलना सबसे आम मानक आकारों (A4, A3, A5, Letter, Legal) से की जाती है, पोर्ट्रेट या लैंडस्केप ओरिएंटेशन समेत। जो आयाम किसी मानक से मेल न खाए, वह जैसा है वैसा, पॉइंट में, दिखाया जाता है।',
      },
      {
        q: 'टेक्स्ट परत की मौजूदगी की जाँच कैसे होती है?',
        a: 'टूल फ़ाइल के पहले पृष्ठों में चुनने योग्य टेक्स्ट खोजता है। पूरी तरह स्कैन की इमेज से बना दस्तावेज़, बिना अक्षर पहचान के, “टेक्स्ट: नहीं” के साथ निकलता है — संकेत कि सामग्री का इस्तेमाल करने से पहले OCR काम आएगा।',
      },
      {
        q: 'जो फ़ाइल पढ़ी न जा सके या पासवर्ड से सुरक्षित हो, उसका क्या होता है?',
        a: 'वह फिर भी तालिका में दिखती है, अपने नाम और आकार के साथ। पृष्ठों की संख्या, शीर्षक और बाकी मेटाडेटा खाली रहते हैं, क्योंकि पढ़े नहीं जा सके। “एन्क्रिप्टेड” स्तंभ तभी जलता है जब फ़ाइल पर सचमुच पासवर्ड की सुरक्षा हो: सिर्फ़ खराब या अमान्य फ़ाइल उसमें “नहीं” दिखाती है, भले ही वह अपठनीय रहे। कुछ भी चुपचाप हटाया नहीं जाता: दो सौ कागज़ों वाला फ़ोल्डर आपको ठीक-ठीक दिखाता है कि कौन-से खोले नहीं जा सके।',
      },
      {
        q: 'निर्यात की गई तालिका में कौन-से स्तंभ होते हैं?',
        a: 'फ़ाइल का नाम, आकार, पृष्ठों की संख्या, पृष्ठ का आकार, शीर्षक, लेखक, निर्माण की तारीख़, दस्तावेज़ एन्क्रिप्टेड है या नहीं, टेक्स्ट परत की मौजूदगी, और संलग्न फ़ाइलों की संख्या। इतना काफ़ी है पूरा ज़ख़ीरा छाँटने और एक नज़र में वे स्कैन पहचानने के लिए जिन्हें अक्षर पहचान से गुज़ारना है।',
      },
      {
        q: 'क्या शीर्षक और लेखक फ़ाइल के नाम से आते हैं?',
        a: 'नहीं, PDF के आंतरिक मेटाडेटा से। इसी वजह से वे अक्सर खाली होते हैं, या जब फ़ाइल किसी टेम्पलेट से बनी हो तो अब भी किसी पुराने दस्तावेज़ का नाम लिए रहते हैं। संग्रह से पहले लेखक वाले स्तंभ को दोबारा पढ़ लेना ठीक रहता है।',
      },
    ],
    ar: [
      {
        q: 'كم ملفًا يمكنني تحليله في آن واحد؟',
        a: 'بقدر ما تشاء، دون حد تفرضه الأداة — فلا يحد من عدد الملفات المُفلتة دفعة واحدة سوى ذاكرة جهازك. ويمكنك أيضًا إضافة الملفات على عدة مرات: فتُضاف إلى الجدول الموجود.',
      },
      {
        q: 'ما الفرق بين CSV وExcel؟',
        a: 'يحتوي الاثنان على الأعمدة نفسها تمامًا. يُفتح CSV في كل مكان، بما في ذلك في برنامج جداول من غير Microsoft؛ أما مصنف Excel (.xlsx) فهو عملي إذا أردت فرز الجدول أو تنسيقه مباشرة في Excel أو LibreOffice.',
      },
      {
        q: 'كيف يُحدَّد مقاس الصفحة (A4 أو Letter…)؟',
        a: 'انطلاقًا من أبعاد الصفحة الأولى، مقارنةً بالمقاسات القياسية الأكثر شيوعًا (A4 وA3 وA5 وLetter وLegal)، بما فيها الاتجاه العمودي أو الأفقي. ويُعرض بُعد لا يطابق أي مقاس قياسي كما هو، بالنقاط.',
      },
      {
        q: 'كيف يُتحقق من وجود طبقة نص؟',
        a: 'تفحص الأداة الصفحات الأولى من الملف بحثًا عن نص قابل للتحديد. فالمستند المكوّن بالكامل من صور ممسوحة ضوئيًا، دون تعرّف على الحروف، يظهر مع «نص: لا» — وهي علامة على أن OCR سيكون مفيدًا قبل استغلال محتواه.',
      },
      {
        q: 'ماذا يحدث لملف غير مقروء أو محمي بكلمة مرور؟',
        a: 'يظهر في الجدول مع ذلك، باسمه وحجمه. ويبقى عدد الصفحات والعنوان وسائر البيانات الوصفية فارغة، لتعذّر قراءتها. ولا يُضاء العمود «مشفّر» إلا إذا كان الملف يحمل فعلًا حماية بكلمة مرور: فملف تالف ببساطة أو غير صالح يعرض فيه «لا»، مع بقائه غير مقروء. ولا يُستبعد شيء بصمت: فملف من مئتي مستند يبيّن لك بالضبط أيها تعذّر فتحه.',
      },
      {
        q: 'ما الأعمدة التي يحتويها الجدول المصدَّر؟',
        a: 'اسم الملف، والحجم، وعدد الصفحات، ومقاس الصفحة، والعنوان، والمؤلف، وتاريخ الإنشاء، وهل المستند مشفّر أم لا، ووجود طبقة نص، وعدد المرفقات. وهذا يكفي لفرز مجموعة كاملة ورصد المسوحات الضوئية التي ينبغي تمريرها على التعرّف على الحروف بنظرة واحدة.',
      },
      {
        q: 'هل العنوان والمؤلف يأتيان من اسم الملف؟',
        a: 'لا، بل من البيانات الوصفية الداخلية لملف PDF. ولهذا السبب غالبًا ما يكونان فارغين، أو يحملان اسم مستند سابق حين أُنتج الملف من قالب. وقبل الأرشفة، يستحق عمود المؤلف إعادة قراءة.',
      },
    ],
    th: [
      {
        q: 'วิเคราะห์ได้กี่ไฟล์พร้อมกัน',
        a: 'ได้เท่าที่ต้องการ โดยเครื่องมือไม่กำหนดขีดจำกัด มีเพียงหน่วยความจำของอุปกรณ์ที่จำกัดจำนวนไฟล์ที่วางในครั้งเดียว คุณยังเพิ่มไฟล์หลายครั้งได้ ไฟล์จะถูกเพิ่มเข้ากับตารางที่มีอยู่',
      },
      {
        q: 'CSV ต่างจาก Excel อย่างไร',
        a: 'ทั้งสองมีคอลัมน์เหมือนกันทุกประการ CSV เปิดได้ทุกที่ รวมถึงในสเปรดชีตที่ไม่ใช่ของ Microsoft ส่วนสมุดงาน Excel (.xlsx) สะดวกหากคุณต้องการเรียงลำดับหรือจัดรูปแบบตารางโดยตรงใน Excel หรือ LibreOffice',
      },
      {
        q: 'รูปแบบหน้า (A4, Letter…) กำหนดอย่างไร',
        a: 'จากขนาดของหน้าแรก เทียบกับขนาดมาตรฐานที่พบบ่อยที่สุด (A4, A3, A5, Letter, Legal) รวมทิศทางแนวตั้งหรือแนวนอน ขนาดที่ไม่ตรงกับมาตรฐานใดจะแสดงตามที่เป็น เป็นพอยต์',
      },
      {
        q: 'ตรวจสอบการมีชั้นข้อความอย่างไร',
        a: 'เครื่องมือตรวจดูหน้าแรก ๆ ของไฟล์เพื่อหาข้อความที่เลือกได้ เอกสารที่ประกอบด้วยรูปภาพสแกนทั้งหมด โดยไม่มีการรู้จำอักขระ จะแสดง “ข้อความ: ไม่” ซึ่งเป็นสัญญาณว่า OCR น่าจะมีประโยชน์ก่อนนำเนื้อหาไปใช้',
      },
      {
        q: 'ไฟล์ที่อ่านไม่ได้หรือป้องกันด้วยรหัสผ่านจะเป็นอย่างไร',
        a: 'ยังปรากฏในตาราง พร้อมชื่อและขนาด จำนวนหน้า ชื่อเรื่อง และเมทาดาทาอื่นจะว่างไว้ เพราะอ่านไม่ได้ คอลัมน์ “เข้ารหัส” จะติดก็ต่อเมื่อไฟล์มีการป้องกันด้วยรหัสผ่านจริง ไฟล์ที่เสียหายหรือไม่ถูกต้องจะแสดง “ไม่” ที่นั่น แม้จะยังอ่านไม่ได้ ไม่มีสิ่งใดถูกตัดออกอย่างเงียบ ๆ แฟ้มสองร้อยรายการจะแสดงให้เห็นว่ารายการใดเปิดไม่ได้',
      },
      {
        q: 'ตารางที่ส่งออกมีคอลัมน์อะไรบ้าง',
        a: 'ชื่อไฟล์ ขนาด จำนวนหน้า รูปแบบหน้า ชื่อเรื่อง ผู้เขียน วันที่สร้าง เอกสารเข้ารหัสหรือไม่ การมีชั้นข้อความ และจำนวนไฟล์แนบ เพียงพอสำหรับเรียงลำดับคลังเอกสารทั้งชุดและเห็นในพริบตาว่าภาพสแกนใดต้องผ่านการรู้จำอักขระ',
      },
      {
        q: 'ชื่อเรื่องและผู้เขียนมาจากชื่อไฟล์หรือไม่',
        a: 'ไม่ มาจากเมทาดาทาภายในของ PDF จึงมักว่างเปล่า หรือยังเป็นชื่อของเอกสารก่อนหน้าเมื่อไฟล์ถูกสร้างจากแม่แบบ ก่อนการเก็บถาวร ควรตรวจคอลัมน์ผู้เขียนอีกครั้ง',
      },
    ],
    ja: [
      {
        q: '一度に、何個のファイルを解析できますか？',
        a: '好きなだけ、ツール側の上限はありません。一度にドロップできるファイルの数を制限するのは、お使いのデバイスのメモリだけです。ファイルを数回に分けて追加することもできます。既存の表に加わります。',
      },
      {
        q: 'CSVとExcelは、何が違いますか？',
        a: '2つは、まったく同じ列を含みます。CSVは、Microsoft以外の表計算ソフトも含め、どこでも開けます。Excelのブック（.xlsx）は、表をExcelやLibreOfficeの中で、直接並べ替えたり書式を整えたりしたいときに便利です。',
      },
      {
        q: 'ページの用紙サイズ（A4、Letterなど）は、どうやって判定されますか？',
        a: '1ページ目の寸法から、最もよく使われる標準サイズ（A4、A3、A5、Letter、Legal）と比べて、縦向きか横向きかも含めて判定されます。どの標準にも当てはまらない寸法は、そのままポイントで表示されます。',
      },
      {
        q: 'テキストレイヤーがあるかどうかは、どうやって確認されますか？',
        a: 'ツールは、ファイルの最初の数ページで、選択できるテキストを探します。スキャンした画像だけで構成され、文字認識されていないドキュメントは、「テキスト：いいえ」と表示されます。その内容を活用する前に、OCRが役立つというサインです。',
      },
      {
        q: '読み取れないファイル、またはパスワードで保護されたファイルは、どうなりますか？',
        a: '表には、それでも、名前とサイズとともに現れます。ページ数、タイトル、そのほかのメタデータは、読み取れなかったので、空になります。「暗号化」の列が「はい」になるのは、ファイルが本当にパスワードで保護されている場合だけです。単に壊れている、または無効なファイルは、読み取れなくても「いいえ」と表示されます。何も黙って捨てられることはありません。200件のドキュメントの書類一式で、どれが開けなかったのかが、正確にわかります。',
      },
      {
        q: '書き出される表には、どの列が含まれますか？',
        a: 'ファイル名、サイズ、ページ数、ページの用紙サイズ、タイトル、作成者、作成日、暗号化の有無、テキストレイヤーの有無、添付ファイルの数です。文書資料全体を整理し、まだ文字認識を通す必要のあるスキャンを、ひと目で見つけるのに十分です。',
      },
      {
        q: 'タイトルと作成者は、ファイル名から来ますか？',
        a: 'いいえ。PDFの内部のメタデータからです。そのため、空のことが多く、ファイルがテンプレートから作られた場合は、前のドキュメントの名前が残っていることもあります。保管する前に、作成者の列を確認する価値があります。',
      },
    ],
    uk: [
      {
        q: 'Скільки файлів можна проаналізувати одночасно?',
        a: 'Скільки завгодно, без ліміту, накладеного інструментом: кількість файлів, перетягнутих за один раз, обмежує лише памʼять Вашого пристрою. Ви також можете додавати файли в кілька прийомів: вони додаються до наявної таблиці.',
      },
      {
        q: 'Яка різниця між CSV і Excel?',
        a: 'Обидва містять точно ті самі стовпці. CSV відкривається всюди, зокрема в електронній таблиці не від Microsoft; книга Excel (.xlsx) зручна, якщо Ви хочете сортувати чи форматувати таблицю безпосередньо в Excel чи LibreOffice.',
      },
      {
        q: 'Як визначається формат сторінки (A4, Letter…)?',
        a: 'За розмірами першої сторінки, порівняними зі стандартними форматами, найпоширенішими (A4, A3, A5, Letter, Legal), разом із книжковою чи альбомною орієнтацією. Розмір, що не відповідає жодному стандарту, показується як є, у пунктах.',
      },
      {
        q: 'Як перевіряється наявність текстового шару?',
        a: 'Інструмент перевіряє перші сторінки файлу в пошуках тексту, придатного для виділення. Документ, що цілком складається із сканованих зображень, без розпізнавання символів, виходить із «Текст: Ні»: ознака того, що OCR був би корисним, перш ніж використовувати його вміст.',
      },
      {
        q: 'Що буде з нечитабельним файлом чи файлом, захищеним паролем?',
        a: 'Він усе одно зʼявляється в таблиці зі своїм імʼям і розміром. Кількість сторінок, заголовок та інші метадані залишаються порожніми, бо їх не вдалося прочитати. Стовпець «Шифрування» спалахує лише тоді, коли файл справді має захист паролем: просто пошкоджений чи недійсний файл показує там «Ні», хоча залишається нечитабельним. Нічого не відкидається мовчки: досьє з двохсот документів показує Вам точно, які не вдалося відкрити.',
      },
      {
        q: 'Які стовпці містить експортована таблиця?',
        a: 'Імʼя файлу, розмір, кількість сторінок, формат сторінки, заголовок, автор, дата створення, зашифрований документ чи ні, наявність текстового шару та кількість вкладень. Достатньо, щоб відсортувати цілий архів і з першого погляду помітити скани, які треба пропустити через розпізнавання символів.',
      },
      {
        q: 'Чи заголовок і автор походять від імені файлу?',
        a: 'Ні, із внутрішніх метаданих PDF. Саме тому вони часто порожні або ще містять імʼя попереднього документа, коли файл створено із шаблону. Перед архівуванням стовпець «Автор» варто перечитати.',
      },
    ],
    ko: [
      {
        q: '한 번에 몇 개의 파일을 분석할 수 있나요?',
        a: '원하는 만큼 가능하며 도구가 부과하는 제한은 없습니다. 한 번에 놓을 수 있는 파일 수는 기기의 메모리만이 제한합니다. 파일을 여러 번에 걸쳐 추가할 수도 있으며, 기존 표에 합쳐집니다.',
      },
      {
        q: 'CSV와 Excel은 무엇이 다른가요?',
        a: '둘 다 정확히 같은 열을 담고 있습니다. CSV는 Microsoft 외의 스프레드시트에서도 어디서나 열립니다. Excel 통합 문서(.xlsx)는 Excel이나 LibreOffice에서 표를 바로 정렬하거나 서식을 지정하고 싶을 때 편리합니다.',
      },
      {
        q: '페이지 크기(A4, Letter 등)는 어떻게 판단하나요?',
        a: '첫 페이지의 크기를 가장 일반적인 표준 크기(A4, A3, A5, Letter, Legal)와 비교하여 세로 또는 가로 방향까지 포함해 판단합니다. 어떤 표준과도 맞지 않는 크기는 포인트 단위 그대로 표시됩니다.',
      },
      {
        q: '텍스트 레이어가 있는지 어떻게 확인하나요?',
        a: '도구가 파일의 첫 페이지들을 살펴 선택할 수 있는 텍스트를 찾습니다. 문자 인식을 거치지 않은 스캔 이미지로만 이루어진 문서는 「텍스트: 아니요」로 표시됩니다. 내용을 활용하기 전에 OCR이 유용하다는 신호입니다.',
      },
      {
        q: '읽을 수 없거나 비밀번호로 보호된 파일은 어떻게 되나요?',
        a: '그래도 표에 이름과 크기와 함께 나타납니다. 읽을 수 없었으므로 페이지 수, 제목, 기타 메타데이터는 비어 있습니다. 「암호화」 열은 파일이 실제로 비밀번호로 보호되어 있을 때만 「예」로 표시됩니다. 단순히 손상되었거나 유효하지 않은 파일은 읽을 수 없는 상태여도 「아니요」로 표시됩니다. 조용히 버려지는 것은 없습니다. 문서가 200개인 서류에서도 어떤 것을 열 수 없었는지 정확히 볼 수 있습니다.',
      },
      {
        q: '내보낸 표에는 어떤 열이 들어 있나요?',
        a: '파일 이름, 용량, 페이지 수, 페이지 크기, 제목, 작성자, 생성일, 암호화 여부, 텍스트 레이어 유무, 첨부 파일 수입니다. 문서 보관함 전체를 정리하고, 아직 문자 인식을 거쳐야 하는 스캔본을 한눈에 알아보기에 충분합니다.',
      },
      {
        q: '제목과 작성자는 파일 이름에서 오나요?',
        a: '아니요, PDF 내부의 메타데이터에서 옵니다. 그래서 비어 있는 경우가 많거나, 파일이 서식에서 만들어진 경우 이전 문서의 이름이 그대로 남아 있기도 합니다. 보관하기 전에 작성자 열을 확인해 보는 것이 좋습니다.',
      },
    ],
    ru: [
      {
        q: 'Сколько файлов можно анализировать одновременно?',
        a: 'Сколько угодно, без ограничения со стороны инструмента — число файлов, загружаемых за один раз, ограничивает только память вашего устройства. Можно также добавлять файлы в несколько приёмов: они добавляются к существующей таблице.',
      },
      {
        q: 'В чём разница между CSV и Excel?',
        a: 'В обоих ровно одни и те же столбцы. CSV открывается везде, в том числе в электронных таблицах не от Microsoft; книга Excel (.xlsx) удобна, если вы хотите отсортировать или оформить таблицу прямо в Excel или LibreOffice.',
      },
      {
        q: 'Как определяется формат страницы (A4, Letter…)?',
        a: 'По размерам первой страницы, сравниваемым с самыми распространёнными стандартными форматами (A4, A3, A5, Letter, Legal), включая книжную или альбомную ориентацию. Размер, не соответствующий ни одному стандарту, показывается как есть, в пунктах.',
      },
      {
        q: 'Как проверяется наличие текстового слоя?',
        a: 'Инструмент просматривает первые страницы файла в поисках выделяемого текста. Документ, целиком состоящий из отсканированных изображений без распознавания символов, выходит с «Текст: Нет» — признак того, что OCR пригодилось бы, прежде чем использовать его содержимое.',
      },
      {
        q: 'Что происходит с нечитаемым файлом или файлом, защищённым паролем?',
        a: 'Он всё равно появляется в таблице с именем и размером. Число страниц, название и прочие метаданные остаются пустыми, поскольку их не удалось прочитать. Столбец «Зашифрован» загорается, только если файл действительно защищён паролем: просто повреждённый или недопустимый файл показывает там «Нет», хотя остаётся нечитаемым. Ничего не отбрасывается молча: в деле из двухсот документов вы увидите точно, какие не удалось открыть.',
      },
      {
        q: 'Какие столбцы содержит экспортируемая таблица?',
        a: 'Имя файла, размер, число страниц, формат страницы, название, автор, дата создания, зашифрован ли документ, наличие текстового слоя и число вложений. Этого достаточно, чтобы отсортировать целый архив и с одного взгляда найти сканы, которые нужно пропустить через распознавание символов.',
      },
      {
        q: 'Берутся ли название и автор из имени файла?',
        a: 'Нет, из внутренних метаданных PDF. Поэтому они часто пусты или всё ещё носят имя более раннего документа, когда файл создан по шаблону. Перед архивированием столбец автора стоит перечитать.',
      },
    ],
    zh: [
      {
        q: '我一次可以分析多少个文件？',
        a: '想分析多少个都可以，工具不设任何限制——只有您设备的内存，限定了一次放入的文件数量。您也可以分几次添加文件：它们会添加到已有的表格中。',
      },
      {
        q: 'CSV 和 Excel 有什么区别？',
        a: '两者包含的列完全相同。CSV 在任何地方都能打开，包括非微软的电子表格软件；如果您想直接在 Excel 或 LibreOffice 中对表格排序或设置格式，Excel 工作簿（.xlsx）会很方便。',
      },
      {
        q: '页面尺寸（A4、Letter……）是如何确定的？',
        a: '根据第一页的尺寸，与最常见的标准尺寸（A4、A3、A5、Letter、Legal）相比较，同时包括纵向或横向的方向。与任何标准都不相符的尺寸，会以磅为单位原样显示。',
      },
      {
        q: '如何核实是否有文字层？',
        a: '工具会检查文件的前几页，查找可选中的文字。完全由扫描图像组成、没有字符识别的文档，会显示“文字：否”——这说明在使用其内容之前，先做 OCR 会有帮助。',
      },
      {
        q: '无法读取或受密码保护的文件，会怎样？',
        a: '它仍会出现在表格中，带有其名称和大小。页数、标题和其他元数据会保持为空，因为无法读取。只有文件确实带有密码保护时，“已加密”这一列才会亮起：一个只是损坏或无效的文件，在那里会显示“否”，尽管它仍然无法读取。没有任何东西被悄悄舍弃：一个有两百份材料的案卷，会确切地告诉您，哪些没能打开。',
      },
      {
        q: '导出的表格包含哪些列？',
        a: '文件名、大小、页数、页面尺寸、标题、作者、创建日期、文档是否加密、是否有文字层，以及附件数量。足以整理整批文件，并一眼发现哪些扫描件需要交给字符识别处理。',
      },
      {
        q: '标题和作者，来自文件名吗？',
        a: '不是，来自 PDF 的内部元数据。正因为如此，它们常常是空的，或者当文件由模板生成时，仍带着之前某份文档的名字。在归档之前，值得重新核对作者这一列。',
      },
    ],
    pl: [
      {
        q: 'Ile plików mogę przeanalizować naraz?',
        a: 'Tyle, ile chcesz, bez limitu narzuconego przez narzędzie — tylko pamięć Twojego urządzenia ogranicza liczbę plików umieszczonych naraz. Możesz też dodawać pliki w kilku turach: doliczają się do istniejącej tabeli.',
      },
      {
        q: 'Jaka jest różnica między CSV a Excel?',
        a: 'Oba zawierają dokładnie te same kolumny. CSV otwiera się wszędzie, nawet w arkuszu kalkulacyjnym innym niż Microsoft; skoroszyt Excel (.xlsx) jest wygodny, jeśli chcesz sortować lub formatować tabelę bezpośrednio w Excelu lub LibreOffice.',
      },
      {
        q: 'Jak ustalany jest format strony (A4, Letter…)?',
        a: 'Na podstawie wymiarów pierwszej strony, porównanych z najczęstszymi formatami standardowymi (A4, A3, A5, Letter, Legal), z uwzględnieniem orientacji pionowej lub poziomej. Wymiar, który nie odpowiada żadnemu standardowi, jest wyświetlany tak, jak jest, w punktach.',
      },
      {
        q: 'Jak sprawdzana jest obecność warstwy tekstu?',
        a: 'Narzędzie sprawdza pierwsze strony pliku w poszukiwaniu zaznaczalnego tekstu. Dokument złożony wyłącznie z zeskanowanych obrazów, bez rozpoznawania znaków, pojawia się z „Tekst: Nie” — sygnał, że OCR byłoby przydatne, zanim wykorzysta się jego treść.',
      },
      {
        q: 'Co się dzieje z nieczytelnym plikiem albo zabezpieczonym hasłem?',
        a: 'Mimo to pojawia się w tabeli, z nazwą i rozmiarem. Liczba stron, tytuł i pozostałe metadane pozostają puste, ponieważ nie udało się ich odczytać. Kolumna „Szyfrowanie” wskazuje „Tak” tylko wtedy, gdy plik jest rzeczywiście zabezpieczony hasłem: zwykle uszkodzony albo nieprawidłowy plik pokazuje „Nie”, mimo że pozostaje nieczytelny. Nic nie jest po cichu pomijane: w zbiorze dwustu dokumentów widzisz dokładnie, których nie udało się otworzyć.',
      },
      {
        q: 'Jakie kolumny zawiera wyeksportowana tabela?',
        a: 'Nazwa pliku, rozmiar, liczba stron, format strony, tytuł, autor, data utworzenia, szyfrowanie lub jego brak, obecność warstwy tekstu i liczba załączników. Wystarczająco, aby uporządkować cały zbiór dokumentów i od razu dostrzec skany, które jeszcze wymagają rozpoznawania znaków.',
      },
      {
        q: 'Czy tytuł i autor pochodzą z nazwy pliku?',
        a: 'Nie, z wewnętrznych metadanych pliku PDF. Dlatego często są puste, albo nadal noszą nazwę poprzedniego dokumentu, gdy plik powstał z szablonu. Przed zarchiwizowaniem warto sprawdzić kolumnę autora.',
      },
    ],
    tr: [
      {
        q: 'Bir seferde kaç dosya analiz edebilirim?',
        a: 'İstediğiniz kadar, araç tarafından dayatılan bir sınır olmadan — yalnızca cihazınızın belleği, bir seferde bıraktığınız dosya sayısını sınırlar. Ayrıca dosyaları birden çok grup halinde de ekleyebilirsiniz: mevcut tabloya eklenirler.',
      },
      {
        q: 'CSV ile Excel arasındaki fark nedir?',
        a: 'İkisi de tam olarak aynı sütunları içerir. CSV, Microsoft olmayan bir elektronik tablo dahil her yerde açılır; Excel çalışma kitabı (.xlsx), tabloyu doğrudan Excel’de veya LibreOffice’te sıralamak veya biçimlendirmek isterseniz kullanışlıdır.',
      },
      {
        q: 'Sayfa biçimi (A4, Letter…) nasıl belirlenir?',
        a: 'İlk sayfanın boyutlarından, dikey veya yatay yönlendirme dahil, en yaygın standart biçimlerle (A4, A3, A5, Letter, Legal) karşılaştırılarak. Hiçbir standarda uymayan bir boyut, punto cinsinden olduğu gibi gösterilir.',
      },
      {
        q: 'Bir metin katmanının varlığı nasıl kontrol edilir?',
        a: 'Araç, dosyanın ilk birkaç sayfasını seçilebilir metin için tarar. Tamamen karakter tanıma olmadan taranmış görsellerden oluşan bir belge «Metin: Hayır» olarak döner — içeriğinden yararlanmadan önce bir OCR’ın yardımcı olacağının işareti.',
      },
      {
        q: 'Okunamayan veya parola korumalı bir dosyaya ne olur?',
        a: 'Yine de adı ve boyutuyla tabloda görünür. Sayfa sayısı, başlık ve diğer meta veriler, okunamadıkları için boş kalır. «Şifreleme» sütunu yalnızca dosya gerçekten parola korumalıysa «Evet» gösterir: yalnızca bozuk veya geçersiz bir dosya orada «Hayır» gösterir, okunamaz kalsa bile. Hiçbir şey sessizce atılmaz: iki yüz belgelik bir dosyada, hangilerinin açılamadığını tam olarak görürsünüz.',
      },
      {
        q: 'Dışa aktarılan tablo hangi sütunları içerir?',
        a: 'Dosya adı, boyut, sayfa sayısı, sayfa biçimi, başlık, yazar, oluşturma tarihi, şifreli olup olmadığı, bir metin katmanının varlığı ve ek sayısı. Bütün bir arşivi sıralamak ve hangi taramaların hâlâ metin tanımadan geçmesi gerektiğini bir bakışta görmek için yeterli.',
      },
      {
        q: 'Başlık ve yazar dosya adından mı geliyor?',
        a: 'Hayır, PDF’in dahili meta verilerinden. Bu yüzden genellikle boşturlar, veya dosya bir şablondan üretildiğinde hâlâ önceki bir belgenin adını taşırlar. Arşivlemeden önce, yazar sütununu yeniden kontrol etmeye değer.',
      },
    ],
    id: [
      {
        q: 'Berapa banyak berkas yang dapat saya analisis sekaligus?',
        a: 'Sebanyak yang Anda inginkan, tanpa batas yang ditetapkan alat ini — hanya memori perangkat Anda yang membatasi jumlah berkas yang diunggah sekaligus. Anda juga dapat menambahkan berkas dalam beberapa tahap: berkas itu akan ditambahkan ke tabel yang sudah ada.',
      },
      {
        q: 'Apa perbedaan antara CSV dan Excel?',
        a: 'Keduanya berisi kolom yang persis sama. CSV dapat dibuka di mana saja, termasuk di aplikasi lembar kerja non-Microsoft; buku kerja Excel (.xlsx) praktis jika Anda ingin mengurutkan atau memformat tabel langsung di Excel atau LibreOffice.',
      },
      {
        q: 'Bagaimana format halaman (A4, Letter…) ditentukan?',
        a: 'Berdasarkan dimensi halaman pertama, dibandingkan dengan format standar yang paling umum (A4, A3, A5, Letter, Legal), termasuk orientasi potret atau lanskap. Dimensi yang tidak sesuai dengan standar mana pun ditampilkan apa adanya, dalam poin.',
      },
      {
        q: 'Bagaimana keberadaan lapisan teks diperiksa?',
        a: 'Alat ini memeriksa halaman-halaman pertama berkas untuk mencari teks yang dapat dipilih. Dokumen yang seluruhnya terdiri dari gambar hasil pindai, tanpa pengenalan karakter, akan muncul dengan «Teks: Tidak» — tanda bahwa OCR akan berguna sebelum memanfaatkan isinya.',
      },
      {
        q: 'Apa yang terjadi pada berkas yang tidak dapat dibaca atau dilindungi kata sandi?',
        a: 'Berkas itu tetap muncul dalam tabel, dengan nama dan ukurannya. Jumlah halaman, judul, dan metadata lain tetap kosong, karena tidak dapat dibaca. Kolom «Terenkripsi» hanya menyala jika berkas benar-benar memiliki perlindungan kata sandi: berkas yang sekadar rusak atau tidak valid akan menampilkan «Tidak» di kolom itu, meskipun tetap tidak dapat dibaca. Tidak ada yang disingkirkan secara diam-diam: folder berisi dua ratus dokumen akan menunjukkan kepada Anda persis mana yang tidak dapat dibuka.',
      },
      {
        q: 'Kolom apa saja yang terdapat dalam tabel yang diekspor?',
        a: 'Nama berkas, ukuran, jumlah halaman, format halaman, judul, penulis, tanggal pembuatan, terenkripsi atau tidak, keberadaan lapisan teks, dan jumlah lampiran. Cukup untuk menyortir seluruh arsip dan mengenali sekilas hasil pindai yang perlu dijalankan melalui pengenalan karakter.',
      },
      {
        q: 'Apakah judul dan penulis berasal dari nama berkas?',
        a: 'Tidak, dari metadata internal PDF. Itulah sebabnya kolom itu sering kosong, atau masih menyandang nama dokumen sebelumnya ketika berkas dibuat dari sebuah templat. Sebelum pengarsipan, kolom penulis layak diperiksa ulang.',
      },
    ],
    nl: [
      {
        q: 'Hoeveel bestanden kan ik in één keer analyseren?',
        a: 'Zoveel als u wilt, zonder limiet vanuit de tool — alleen het geheugen van uw apparaat begrenst het aantal in één keer geplaatste bestanden. U kunt ook in meerdere rondes bestanden toevoegen: ze worden toegevoegd aan de bestaande tabel.',
      },
      {
        q: 'Wat is het verschil tussen CSV en Excel?',
        a: 'Beide bevatten precies dezelfde kolommen. Het CSV-bestand opent overal, ook in een spreadsheet die niet van Microsoft is; het Excel-werkboek (.xlsx) is handig als u de tabel rechtstreeks in Excel of LibreOffice wilt sorteren of opmaken.',
      },
      {
        q: 'Hoe wordt het paginaformaat (A4, Letter…) bepaald?',
        a: 'Op basis van de afmetingen van de eerste pagina, vergeleken met de meest voorkomende standaardformaten (A4, A3, A5, Letter, Legal), inclusief staande of liggende oriëntatie. Een afmeting die met geen enkele standaard overeenkomt, wordt zoals ze is weergegeven, in punten.',
      },
      {
        q: 'Hoe wordt de aanwezigheid van een tekstlaag gecontroleerd?',
        a: 'De tool onderzoekt de eerste pagina’s van het bestand op zoek naar selecteerbare tekst. Een document dat volledig uit gescande afbeeldingen bestaat, zonder tekstherkenning, verschijnt met “Tekst: Nee” — een teken dat OCR nuttig zou zijn voordat u de inhoud ervan gebruikt.',
      },
      {
        q: 'Wat gebeurt er met een onleesbaar of met wachtwoord beveiligd bestand?',
        a: 'Het verschijnt toch in de tabel, met naam en grootte. Het aantal pagina’s, de titel en de overige metadata blijven leeg, omdat ze niet konden worden gelezen. De kolom “Versleuteling” geeft alleen “Ja” aan wanneer het bestand daadwerkelijk met een wachtwoord is beveiligd: een gewoon beschadigd of ongeldig bestand toont “Nee”, ook al blijft het onleesbaar. Niets wordt stilzwijgend genegeerd: in een dossier van tweehonderd documenten ziet u precies welke niet konden worden geopend.',
      },
      {
        q: 'Welke kolommen bevat de geëxporteerde tabel?',
        a: 'Bestandsnaam, grootte, aantal pagina’s, paginaformaat, titel, auteur, aanmaakdatum, wel of geen versleuteling, aanwezigheid van een tekstlaag en aantal bijlagen. Genoeg om een hele documentencollectie te ordenen en in één oogopslag te zien welke scans nog door tekstherkenning moeten.',
      },
      {
        q: 'Komen de titel en de auteur uit de bestandsnaam?',
        a: 'Nee, uit de interne metadata van de PDF. Daarom zijn ze vaak leeg, of tonen ze nog de naam van een eerder document wanneer het bestand vanuit een sjabloon is gemaakt. Vóór het archiveren loont het de moeite om de auteurskolom te controleren.',
      },
    ],
    vi: [
      {
        q: 'Tôi có thể phân tích bao nhiêu tệp cùng một lúc?',
        a: 'Bao nhiêu tùy ý, không có giới hạn nào do công cụ áp đặt — chỉ có bộ nhớ của thiết bị mới giới hạn số lượng tệp bạn thả vào cùng một lúc. Bạn cũng có thể thêm tệp thành nhiều đợt: chúng sẽ được bổ sung vào bảng đã có.',
      },
      {
        q: 'Khác biệt giữa CSV và Excel là gì?',
        a: 'Cả hai đều chứa đúng các cột như nhau. Tệp CSV mở được ở mọi nơi, kể cả trong một ứng dụng bảng tính không phải của Microsoft; tệp Excel (.xlsx) tiện lợi nếu bạn muốn sắp xếp hoặc định dạng bảng trực tiếp trong Excel hoặc LibreOffice.',
      },
      {
        q: 'Khổ trang (A4, Letter…) được xác định như thế nào?',
        a: 'Dựa trên kích thước của trang đầu tiên, so sánh với các khổ chuẩn phổ biến nhất (A4, A3, A5, Letter, Legal), bao gồm cả hướng dọc hay ngang. Một kích thước không khớp với chuẩn nào sẽ được hiển thị nguyên trạng, theo đơn vị point.',
      },
      {
        q: 'Việc có lớp văn bản hay không được kiểm tra như thế nào?',
        a: 'Công cụ xem xét vài trang đầu của tệp để tìm văn bản có thể chọn được. Một tài liệu hoàn toàn gồm hình ảnh đã scan, chưa qua nhận dạng ký tự, sẽ hiện «Văn bản: Không» — dấu hiệu cho thấy nên chạy OCR trước khi khai thác nội dung.',
      },
      {
        q: 'Điều gì xảy ra với một tệp không đọc được hoặc được bảo vệ bằng mật khẩu?',
        a: 'Tệp đó vẫn xuất hiện trong bảng, cùng tên và dung lượng của nó. Số trang, tiêu đề và các siêu dữ liệu khác để trống, vì không thể đọc được. Cột «Đã mã hóa» chỉ hiện «Có» khi tệp thực sự được bảo vệ bằng mật khẩu: một tệp chỉ đơn giản bị hỏng hoặc không hợp lệ sẽ hiện «Không» ở đó, dù vẫn không đọc được. Không có gì bị bỏ qua âm thầm: với một bộ hồ sơ hai trăm tài liệu, bạn sẽ thấy chính xác những tệp nào không mở được.',
      },
      {
        q: 'Bảng xuất ra chứa những cột nào?',
        a: 'Tên tệp, dung lượng, số trang, khổ trang, tiêu đề, tác giả, ngày tạo, đã mã hóa hay không, có lớp văn bản hay không, và số lượng tệp đính kèm. Đủ để sắp xếp cả một kho tài liệu và nhận ra ngay những bản scan nào vẫn cần chạy nhận dạng ký tự.',
      },
      {
        q: 'Tiêu đề và tác giả có lấy từ tên tệp không?',
        a: 'Không, chúng lấy từ siêu dữ liệu nội bộ của tệp PDF. Đó là lý do vì sao chúng thường để trống, hoặc vẫn mang tên của một tài liệu trước đó khi tệp được tạo ra từ một mẫu có sẵn. Trước khi lưu trữ, cột tác giả đáng để kiểm tra lại.',
      },
    ],
  },

  fusionner: {
    fr: [
      {
        q: 'Comment fonctionne le tri avant la fusion ?',
        a: 'Trois modes : « Manuel » garde l’ordre de dépôt, modifiable avec les flèches haut/bas (comportement par défaut, inchangé). « Par nom » applique un tri naturel, où « page2.pdf » précède bien « page10.pdf » contrairement à un tri alphabétique strict. « Par date » utilise la date de dernière modification de chaque fichier. Changer de mode réordonne immédiatement la liste ; tout nouveau fichier ajouté ensuite est inséré selon ce même tri.',
      },
      {
        q: 'Peut-on fusionner des images, des fichiers Word ou Excel avec des PDF ?',
        a: 'Oui. La fusion accepte, dans une même liste, des PDF, des images JPG, PNG ou WEBP, et des documents Word, Excel ou PowerPoint au format récent (.docx, .xlsx, .pptx). Chaque image occupe une page A4, en portrait ou en paysage selon son sens ; chaque document Office est converti en pages PDF sur votre appareil. Les anciens formats .doc, .xls et .ppt ne se convertissent pas dans un navigateur : ils apparaissent dans la liste avec la marche à suivre pour les réenregistrer en .docx, .xlsx ou .pptx. Les fichiers LibreOffice (.odt, .ods, .odp) et Markdown (.md) sont acceptés de la même façon.',
      },
      {
        q: 'Peut-on voir, tourner ou retirer des pages avant de fusionner ?',
        a: 'Oui. Le choix « Par page » affiche une vignette de chaque page de chaque fichier, images et documents Office compris. Chaque page peut être déplacée, y compris entre les pages d’un autre fichier, tournée d’un quart de tour ou retirée du document final ; le compteur au-dessus des vignettes indique combien de pages le document contiendra.',
      },
    ],
    de: [
      {
        q: 'Wie funktioniert die Sortierung vor dem Zusammenführen?',
        a: 'Drei Modi: „Manuell“ behält die Ablagereihenfolge bei, änderbar mit den Pfeilen nach oben/unten (Standardverhalten, unverändert). „Nach Name“ wendet eine natürliche Sortierung an, bei der „seite2.pdf“ tatsächlich vor „seite10.pdf“ steht, anders als bei einer strikt alphabetischen Sortierung. „Nach Datum“ nutzt das letzte Änderungsdatum jeder Datei. Ein Moduswechsel ordnet die Liste sofort neu; jede danach hinzugefügte Datei wird nach demselben Kriterium eingefügt.',
      },
      {
        q: 'Kann man Bilder, Word- oder Excel-Dateien mit PDF zusammenführen?',
        a: 'Ja. Die Zusammenführung nimmt in derselben Liste PDF, Bilder im Format JPG, PNG oder WEBP sowie Word-, Excel- oder PowerPoint-Dokumente im aktuellen Format (.docx, .xlsx, .pptx) an. Jedes Bild belegt eine A4-Seite, im Hoch- oder Querformat je nach Ausrichtung; jedes Office-Dokument wird auf Ihrem Gerät in PDF-Seiten umgewandelt. Die alten Formate .doc, .xls und .ppt lassen sich im Browser nicht umwandeln: Sie erscheinen in der Liste mit der Anleitung, wie man sie als .docx, .xlsx oder .pptx neu speichert. LibreOffice-Dateien (.odt, .ods, .odp) und Markdown (.md) werden genauso angenommen.',
      },
      {
        q: 'Kann man Seiten vor dem Zusammenführen ansehen, drehen oder entfernen?',
        a: 'Ja. Die Ansicht «Nach Seite» zeigt ein Vorschaubild jeder Seite jeder Datei, Bilder und Office-Dokumente eingeschlossen. Jede Seite lässt sich verschieben, auch zwischen die Seiten einer anderen Datei, um eine Vierteldrehung drehen oder aus dem fertigen Dokument entfernen; der Zähler über den Vorschaubildern zeigt, wie viele Seiten das Dokument haben wird.',
      },
    ],
    it: [
      {
        q: 'Come funziona l’ordinamento prima dell’unione?',
        a: 'Tre modalità: «Manuale» mantiene l’ordine di deposito, modificabile con le frecce su/giù (comportamento predefinito, invariato). «Per nome» applica un ordinamento naturale, in cui «pagina2.pdf» precede correttamente «pagina10.pdf», a differenza di un ordinamento alfabetico rigoroso. «Per data» usa la data dell’ultima modifica di ogni file. Cambiare modalità riordina immediatamente l’elenco; ogni nuovo file aggiunto in seguito viene inserito secondo lo stesso ordinamento.',
      },
      {
        q: 'Si possono unire immagini, file Word o Excel con dei PDF?',
        a: 'Sì. L’unione accetta, nello stesso elenco, PDF, immagini JPG, PNG o WEBP e documenti Word, Excel o PowerPoint nel formato recente (.docx, .xlsx, .pptx). Ogni immagine occupa una pagina A4, verticale o orizzontale secondo il suo orientamento; ogni documento Office viene convertito in pagine PDF sul Suo dispositivo. I vecchi formati .doc, .xls e .ppt non si convertono in un browser: compaiono nell’elenco con le istruzioni per salvarli di nuovo in .docx, .xlsx o .pptx. I file LibreOffice (.odt, .ods, .odp) e Markdown (.md) sono accettati allo stesso modo.',
      },
      {
        q: 'Si possono vedere, ruotare o togliere pagine prima di unire?',
        a: 'Sì. La visualizzazione «Per pagina» mostra una miniatura di ogni pagina di ogni file, immagini e documenti Office compresi. Ogni pagina si può spostare, anche tra le pagine di un altro file, ruotare di un quarto di giro o togliere dal documento finale; il contatore sopra le miniature indica quante pagine avrà il documento.',
      },
    ],
    en: [
      {
        q: 'How does sorting work before merging?',
        a: 'Three modes: “Manual” keeps the drop order, adjustable with the up/down arrows (the default behavior, unchanged). “By name” applies a natural sort, where “page2.pdf” correctly comes before “page10.pdf”, unlike a strict alphabetical sort. “By date” uses each file’s last-modified date. Switching modes reorders the list immediately; any file added afterward is inserted according to that same sort.',
      },
      {
        q: 'Can I merge images, Word or Excel files with PDFs?',
        a: 'Yes. The merge accepts, in the same list, PDFs, JPG, PNG or WEBP images, and Word, Excel or PowerPoint documents in the current format (.docx, .xlsx, .pptx). Each image takes up one A4 page, portrait or landscape to match its orientation; each Office document is converted into PDF pages on your device. The older .doc, .xls and .ppt formats cannot be converted in a browser: they appear in the list with instructions for saving them again as .docx, .xlsx or .pptx. LibreOffice files (.odt, .ods, .odp) and Markdown (.md) are accepted the same way.',
      },
      {
        q: 'Can I see, rotate or remove pages before merging?',
        a: 'Yes. The “By page” view shows a thumbnail of every page of every file, images and Office documents included. Each page can be moved, even between the pages of another file, turned a quarter turn or removed from the final document; the counter above the thumbnails shows how many pages the document will have.',
      },
    ],
    es: [
      {
        q: '¿Cómo funciona el orden antes de la unión?',
        a: 'Tres modos: «Manual» mantiene el orden de depósito, modificable con las flechas arriba/abajo (comportamiento predeterminado, sin cambios). «Por nombre» aplica un orden natural, en el que «pagina2.pdf» precede correctamente a «pagina10.pdf», a diferencia de un orden alfabético estricto. «Por fecha» utiliza la fecha de última modificación de cada archivo. Cambiar de modo reordena de inmediato la lista; cualquier archivo añadido después se inserta según ese mismo orden.',
      },
      {
        q: '¿Se pueden unir imágenes, archivos Word o Excel con PDF?',
        a: 'Sí. La unión acepta, en la misma lista, PDF, imágenes JPG, PNG o WEBP y documentos Word, Excel o PowerPoint en formato actual (.docx, .xlsx, .pptx). Cada imagen ocupa una página A4, vertical u horizontal según su orientación; cada documento de Office se convierte en páginas PDF en su dispositivo. Los formatos antiguos .doc, .xls y .ppt no se pueden convertir en un navegador: aparecen en la lista con las instrucciones para volver a guardarlos en .docx, .xlsx o .pptx. Los archivos de LibreOffice (.odt, .ods, .odp) y Markdown (.md) se aceptan de la misma manera.',
      },
      {
        q: '¿Se pueden ver, girar o quitar páginas antes de unir?',
        a: 'Sí. La vista «Por página» muestra una miniatura de cada página de cada archivo, imágenes y documentos de Office incluidos. Cada página se puede mover, incluso entre las páginas de otro archivo, girar un cuarto de vuelta o quitar del documento final; el contador encima de las miniaturas indica cuántas páginas tendrá el documento.',
      },
    ],
    pt: [
      {
        q: 'Como funciona a ordenação antes da junção?',
        a: 'Três modos: «Manual» mantém a ordem de depósito, ajustável com as setas para cima/para baixo (comportamento padrão, sem mudanças). «Por nome» aplica uma ordem natural, em que «pagina2.pdf» vem corretamente antes de «pagina10.pdf», ao contrário de uma ordem alfabética estrita. «Por data» usa a data da última modificação de cada arquivo. Mudar de modo reordena a lista na hora; qualquer arquivo acrescentado depois é inserido segundo essa mesma ordem.',
      },
      {
        q: 'É possível juntar imagens, arquivos Word ou Excel com PDF?',
        a: 'Sim. A junção aceita, na mesma lista, PDF, imagens JPG, PNG ou WEBP e documentos Word, Excel ou PowerPoint no formato atual (.docx, .xlsx, .pptx). Cada imagem ocupa uma página A4, retrato ou paisagem conforme a sua orientação; cada documento do Office é convertido em páginas PDF no seu dispositivo. Os formatos antigos .doc, .xls e .ppt não podem ser convertidos num navegador: aparecem na lista com as instruções para salvá-los de novo em .docx, .xlsx ou .pptx. Os arquivos do LibreOffice (.odt, .ods, .odp) e Markdown (.md) são aceitos da mesma forma.',
      },
      {
        q: 'É possível ver, girar ou retirar páginas antes de juntar?',
        a: 'Sim. A exibição «Por página» mostra uma miniatura de cada página de cada arquivo, imagens e documentos do Office incluídos. Cada página pode ser movida, mesmo entre as páginas de outro arquivo, girada um quarto de volta ou retirada do documento final; o contador acima das miniaturas indica quantas páginas o documento terá.',
      },
    ],
    hi: [
      {
        q: 'मर्ज से पहले क्रम कैसे काम करता है?',
        a: 'तीन मोड: “मैन्युअल” डाले जाने का क्रम रखता है, जिसे ऊपर/नीचे के तीरों से बदला जा सकता है (डिफ़ॉल्ट व्यवहार, अपरिवर्तित)। “नाम के अनुसार” प्राकृतिक क्रम लगाता है, जिसमें “page2.pdf” सख़्त वर्णानुक्रम के उलट “page10.pdf” से पहले आता है। “तारीख़ के अनुसार” हर फ़ाइल की आख़िरी बदलाव की तारीख़ इस्तेमाल करता है। मोड बदलने से सूची तुरंत नए क्रम में आ जाती है; उसके बाद जोड़ी गई हर नई फ़ाइल उसी क्रम के अनुसार रखी जाती है।',
      },
      {
        q: 'क्या इमेज, Word या Excel फ़ाइलें PDF के साथ मर्ज की जा सकती हैं?',
        a: 'हाँ। मर्ज एक ही सूची में PDF, JPG, PNG या WEBP इमेज, और नए फ़ॉर्मेट (.docx, .xlsx, .pptx) में Word, Excel या PowerPoint दस्तावेज़ स्वीकार करता है। हर इमेज एक A4 पृष्ठ लेती है, अपनी दिशा के अनुसार पोर्ट्रेट या लैंडस्केप में; हर Office दस्तावेज़ आपके डिवाइस पर PDF पृष्ठों में बदला जाता है। पुराने फ़ॉर्मेट .doc, .xls और .ppt ब्राउज़र में नहीं बदले जा सकते: वे सूची में उस तरीके के साथ दिखते हैं जिससे उन्हें .docx, .xlsx या .pptx में दोबारा सहेजा जाए। LibreOffice (.odt, .ods, .odp) और Markdown (.md) फ़ाइलें भी उसी तरह स्वीकार हैं।',
      },
      {
        q: 'क्या मर्ज से पहले पृष्ठ देखे, घुमाए या हटाए जा सकते हैं?',
        a: 'हाँ। “पृष्ठ के अनुसार” विकल्प हर फ़ाइल के हर पृष्ठ का थंबनेल दिखाता है, इमेज और Office दस्तावेज़ समेत। हर पृष्ठ को हिलाया जा सकता है, दूसरी फ़ाइल के पृष्ठों के बीच भी, चौथाई घुमाव दिया जा सकता है या अंतिम दस्तावेज़ से हटाया जा सकता है; थंबनेल के ऊपर का काउंटर बताता है कि दस्तावेज़ में कितने पृष्ठ होंगे।',
      },
    ],
    ar: [
      {
        q: 'كيف يعمل الترتيب قبل الدمج؟',
        a: 'ثلاثة أوضاع: يحتفظ «يدوي» بترتيب الإفلات، القابل للتعديل بأسهم أعلى/أسفل (السلوك الافتراضي، دون تغيير). ويطبّق «حسب الاسم» ترتيبًا طبيعيًا، يسبق فيه «page2.pdf» فعلًا «page10.pdf» بخلاف الترتيب الأبجدي الصارم. ويستخدم «حسب التاريخ» تاريخ آخر تعديل لكل ملف. وتغيير الوضع يعيد ترتيب القائمة فورًا؛ وكل ملف جديد يُضاف بعد ذلك يُدرج بحسب الترتيب نفسه.',
      },
      {
        q: 'هل يمكن دمج صور أو ملفات Word أو Excel مع ملفات PDF؟',
        a: 'نعم. يقبل الدمج، في قائمة واحدة، ملفات PDF وصور JPG وPNG وWEBP ومستندات Word وExcel وPowerPoint بالصيغة الحديثة (.docx و.xlsx و.pptx). وتشغل كل صورة صفحة A4، عمودية أو أفقية بحسب اتجاهها؛ ويُحوَّل كل مستند Office إلى صفحات PDF على جهازك. أما الصيغ القديمة .doc و.xls و.ppt فلا تُحوَّل في متصفح: فتظهر في القائمة مع خطوات إعادة حفظها بصيغة .docx أو .xlsx أو .pptx. وتُقبل ملفات LibreOffice (.odt و.ods و.odp) وMarkdown (.md) بالطريقة نفسها.',
      },
      {
        q: 'هل يمكن رؤية صفحات أو تدويرها أو إزالتها قبل الدمج؟',
        a: 'نعم. يعرض خيار «حسب الصفحة» صورة مصغّرة لكل صفحة من كل ملف، بما فيها الصور ومستندات Office. ويمكن نقل كل صفحة، بما في ذلك بين صفحات ملف آخر، أو تدويرها ربع دورة أو إزالتها من المستند النهائي؛ ويبيّن العدّاد فوق الصور المصغّرة عدد الصفحات التي سيضمها المستند.',
      },
    ],
    th: [
      {
        q: 'การเรียงลำดับก่อนรวมทำงานอย่างไร',
        a: 'มีสามโหมด “ด้วยตนเอง” คงลำดับที่วาง แก้ไขได้ด้วยลูกศรขึ้น/ลง (พฤติกรรมเริ่มต้น ไม่เปลี่ยนแปลง) “ตามชื่อ” ใช้การเรียงแบบธรรมชาติ ซึ่ง “page2.pdf” มาก่อน “page10.pdf” ต่างจากการเรียงตามตัวอักษรอย่างเคร่งครัด “ตามวันที่” ใช้วันที่แก้ไขล่าสุดของแต่ละไฟล์ การเปลี่ยนโหมดจะจัดลำดับรายการใหม่ทันที ไฟล์ใหม่ที่เพิ่มภายหลังจะถูกแทรกตามการเรียงเดียวกัน',
      },
      {
        q: 'รวมรูปภาพ ไฟล์ Word หรือ Excel กับ PDF ได้หรือไม่',
        a: 'ได้ การรวมรับ PDF รูปภาพ JPG, PNG หรือ WEBP และเอกสาร Word, Excel หรือ PowerPoint รูปแบบรุ่นใหม่ (.docx, .xlsx, .pptx) ในรายการเดียวกัน แต่ละรูปภาพใช้หนึ่งหน้า A4 เป็นแนวตั้งหรือแนวนอนตามทิศทางของรูป เอกสาร Office แต่ละฉบับถูกแปลงเป็นหน้า PDF บนอุปกรณ์ของคุณ รูปแบบเก่า .doc, .xls และ .ppt แปลงในเบราว์เซอร์ไม่ได้ จะปรากฏในรายการพร้อมวิธีบันทึกใหม่เป็น .docx, .xlsx หรือ .pptx ไฟล์ LibreOffice (.odt, .ods, .odp) และ Markdown (.md) รับเช่นเดียวกัน',
      },
      {
        q: 'ดู หมุน หรือนำหน้าออกก่อนรวมได้หรือไม่',
        a: 'ได้ ตัวเลือก “ตามหน้า” แสดงภาพขนาดย่อของทุกหน้าในทุกไฟล์ รวมรูปภาพและเอกสาร Office แต่ละหน้าย้ายได้ แม้ไปอยู่ระหว่างหน้าของไฟล์อื่น หมุนหนึ่งในสี่รอบ หรือนำออกจากเอกสารสุดท้าย ตัวนับเหนือภาพขนาดย่อบอกว่าเอกสารจะมีกี่หน้า',
      },
    ],
    ja: [
      {
        q: '結合の前の並べ替えは、どう動きますか？',
        a: '3つのモードです。「手動」は、ドロップした順序を保ち、上下の矢印で調整できます（既定の動作で、変更なし）。「名前順」は、自然な順序を適用し、「pagina2.pdf」が、厳密なアルファベット順と違って、正しく「pagina10.pdf」の前に来ます。「日付順」は、各ファイルの最終更新日を使います。モードを変えると、一覧がその場で並べ替えられ、あとから追加したファイルも、同じ順序に従って挿入されます。',
      },
      {
        q: '画像、WordやExcelのファイルを、PDFと結合できますか？',
        a: 'はい。結合は、同じ一覧の中で、PDF、JPG・PNG・WEBPの画像、現行の形式（.docx、.xlsx、.pptx）のWord、Excel、PowerPointのドキュメントを受け付けます。各画像は、その向きに応じて、縦または横のA4の1ページになります。各Officeドキュメントは、お使いのデバイス上で、PDFのページに変換されます。古い.doc、.xls、.pptの形式は、ブラウザーでは変換できません。一覧に表示され、.docx、.xlsx、.pptxで保存し直すための案内が付きます。LibreOfficeのファイル（.odt、.ods、.odp）とMarkdown（.md）も、同じように受け付けられます。',
      },
      {
        q: '結合する前に、ページを見たり、回転したり、取り除いたりできますか？',
        a: 'はい。「ページごと」の表示では、各ファイルの各ページが、サムネイルで表示されます。画像やOfficeドキュメントも含みます。各ページは、ほかのファイルのページの間にも動かせ、90度回転したり、最終的なドキュメントから外したりできます。サムネイルの上のカウンターが、ドキュメントのページ数を示します。',
      },
    ],
    uk: [
      {
        q: 'Як працює сортування перед обʼєднанням?',
        a: 'Три режими: «Вручну» зберігає порядок перетягування, який можна змінювати стрілками вгору/вниз (поведінка за замовчуванням, без змін). «За назвою» застосовує природне сортування, у якому «page2.pdf» справді передує «page10.pdf», на відміну від суворого алфавітного. «За датою» використовує дату останньої зміни кожного файлу. Зміна режиму одразу переупорядковує список; будь-який новий файл, доданий потім, вставляється за цим самим сортуванням.',
      },
      {
        q: 'Чи можна обʼєднувати зображення, файли Word чи Excel з PDF?',
        a: 'Так. Обʼєднання приймає в одному списку PDF, зображення JPG, PNG чи WEBP та документи Word, Excel чи PowerPoint у чинному форматі (.docx, .xlsx, .pptx). Кожне зображення займає сторінку A4, книжкову чи альбомну залежно від його напряму; кожен документ Office конвертується в PDF-сторінки на Вашому пристрої. Старі формати .doc, .xls і .ppt у браузері не конвертуються: вони зʼявляються в списку з порадою, як перезберегти їх у .docx, .xlsx чи .pptx. Файли LibreOffice (.odt, .ods, .odp) і Markdown (.md) приймаються так само.',
      },
      {
        q: 'Чи можна переглядати, повертати чи прибирати сторінки перед обʼєднанням?',
        a: 'Так. Вибір «За сторінками» показує мініатюру кожної сторінки кожного файлу, зокрема зображень і документів Office. Кожну сторінку можна перемістити, зокрема між сторінками іншого файлу, повернути на чверть оберту чи прибрати з підсумкового документа; лічильник над мініатюрами вказує, скільки сторінок міститиме документ.',
      },
    ],
    ko: [
      {
        q: '병합하기 전의 정렬은 어떻게 작동하나요?',
        a: '세 가지 모드입니다. 「직접 정렬」은 올린 순서를 유지하며 위/아래 화살표로 조정할 수 있습니다(기본 동작, 변경 없음). 「이름순」은 자연스러운 순서를 적용하여 엄격한 알파벳순과 달리 「page2.pdf」가 「page10.pdf」보다 먼저 옵니다. 「날짜순」은 각 파일의 마지막 수정 날짜를 사용합니다. 모드를 바꾸면 목록이 즉시 다시 정렬되며, 이후에 추가한 파일도 같은 순서에 따라 들어갑니다.',
      },
      {
        q: '이미지, Word 또는 Excel 파일을 PDF와 함께 병합할 수 있나요?',
        a: '네. 병합은 같은 목록에서 PDF, JPG, PNG, WEBP 이미지, 현재 형식(.docx, .xlsx, .pptx)의 Word, Excel, PowerPoint 문서를 받습니다. 각 이미지는 방향에 따라 세로 또는 가로 A4 한 페이지를 차지하며, 각 Office 문서는 사용자의 기기에서 PDF 페이지로 변환됩니다. 구형 .doc, .xls, .ppt 형식은 브라우저에서 변환할 수 없으므로, .docx, .xlsx 또는 .pptx로 다시 저장하는 방법과 함께 목록에 표시됩니다. LibreOffice(.odt, .ods, .odp)와 Markdown(.md) 파일도 같은 방식으로 지원됩니다.',
      },
      {
        q: '병합하기 전에 페이지를 보거나, 회전하거나, 제외할 수 있나요?',
        a: '네. 「페이지별」 보기는 이미지와 Office 문서를 포함하여 각 파일의 각 페이지를 축소판으로 보여 줍니다. 각 페이지는 다른 파일의 페이지 사이로도 옮길 수 있고, 90도 회전하거나, 최종 문서에서 제외할 수 있습니다. 축소판 위의 카운터가 문서의 최종 페이지 수를 알려 줍니다.',
      },
    ],
    ru: [
      {
        q: 'Как работает сортировка перед объединением?',
        a: 'Три режима: «Вручную» сохраняет порядок загрузки, который меняется стрелками вверх/вниз (поведение по умолчанию, без изменений). «По имени» применяет естественную сортировку, где «page2.pdf» идёт раньше «page10.pdf», в отличие от строгой алфавитной сортировки. «По дате» использует дату последнего изменения каждого файла. Смена режима сразу переупорядочивает список; любой файл, добавленный после этого, вставляется по той же сортировке.',
      },
      {
        q: 'Можно ли объединять изображения, файлы Word или Excel с PDF?',
        a: 'Да. Объединение принимает в одном списке PDF, изображения JPG, PNG или WEBP и документы Word, Excel или PowerPoint в новом формате (.docx, .xlsx, .pptx). Каждое изображение занимает страницу A4, книжную или альбомную в зависимости от его направления; каждый документ Office преобразуется в страницы PDF на вашем устройстве. Старые форматы .doc, .xls и .ppt в браузере не преобразуются: они появляются в списке с указанием, как пересохранить их как .docx, .xlsx или .pptx. Файлы LibreOffice (.odt, .ods, .odp) и Markdown (.md) принимаются таким же образом.',
      },
      {
        q: 'Можно ли просмотреть, повернуть или убрать страницы перед объединением?',
        a: 'Да. Вариант «По страницам» показывает миниатюру каждой страницы каждого файла, включая изображения и документы Office. Каждую страницу можно переместить, в том числе между страницами другого файла, повернуть на четверть оборота или убрать из итогового документа; счётчик над миниатюрами показывает, сколько страниц будет в документе.',
      },
    ],
    zh: [
      {
        q: '合并之前的排序是怎么运作的？',
        a: '三种模式：“手动”保持放入的顺序，可用上下箭头修改（默认行为，保持不变）。“按名称”采用自然排序，因此“page2.pdf”会排在“page10.pdf”之前，这与严格的字母排序不同。“按日期”使用每个文件的最后修改日期。切换模式会立刻重新排列列表；之后添加的任何新文件，也会按同样的排序插入。',
      },
      {
        q: '可以把图片、Word 或 Excel 文件，与 PDF 合并吗？',
        a: '可以。合并在同一个列表中，接受 PDF、JPG、PNG 或 WEBP 图片，以及较新格式（.docx、.xlsx、.pptx）的 Word、Excel 或 PowerPoint 文档。每张图片占一页 A4，纵向或横向视其方向而定；每个 Office 文档都会在您的设备上转换为 PDF 页面。旧格式 .doc、.xls 和 .ppt 无法在浏览器中转换：它们会出现在列表中，并附有重新另存为 .docx、.xlsx 或 .pptx 的操作方法。LibreOffice 文件（.odt、.ods、.odp）和 Markdown（.md）也同样接受。',
      },
      {
        q: '合并之前，可以查看、旋转或移除页面吗？',
        a: '可以。选择“按页面”，会为每个文件的每一页显示一张缩略图，图片和 Office 文档也包括在内。每一页都可以移动，甚至可以放到另一个文件的页面之间，也可以旋转四分之一圈，或从最终文档中移除；缩略图上方的计数，会显示文档将包含多少页。',
      },
    ],
    pl: [
      {
        q: 'Jak działa sortowanie przed połączeniem?',
        a: 'Trzy tryby: „Ręczne” zachowuje kolejność umieszczania, regulowaną strzałkami góra/dół (zachowanie domyślne, bez zmian). „Według nazwy” stosuje naturalną kolejność, w której „strona2.pdf” poprawnie znajduje się przed „strona10.pdf”, w przeciwieństwie do ścisłej kolejności alfabetycznej. „Według daty” używa daty ostatniej modyfikacji każdego pliku. Zmiana trybu od razu przeporządkowuje listę; każdy plik dodany później jest wstawiany według tej samej kolejności.',
      },
      {
        q: 'Czy można połączyć obrazy, pliki Word lub Excel z plikami PDF?',
        a: 'Tak. Łączenie akceptuje na tej samej liście pliki PDF, obrazy JPG, PNG lub WEBP oraz dokumenty Word, Excel lub PowerPoint w obecnym formacie (.docx, .xlsx, .pptx). Każdy obraz zajmuje stronę A4, pionową lub poziomą zależnie od jego orientacji; każdy dokument Office jest konwertowany na strony PDF na Twoim urządzeniu. Starych formatów .doc, .xls i .ppt nie można przekonwertować w przeglądarce: pojawiają się na liście z instrukcją zapisania ich ponownie jako .docx, .xlsx lub .pptx. Pliki LibreOffice (.odt, .ods, .odp) i Markdown (.md) są akceptowane w ten sam sposób.',
      },
      {
        q: 'Czy można zobaczyć, obrócić lub usunąć strony przed połączeniem?',
        a: 'Tak. Widok „Według strony” pokazuje miniaturę każdej strony każdego pliku, łącznie z obrazami i dokumentami Office. Każdą stronę można przenieść, nawet między stronami innego pliku, obrócić o ćwierć obrotu albo usunąć z dokumentu końcowego; licznik nad miniaturami wskazuje, ile stron będzie miał dokument.',
      },
    ],
    tr: [
      {
        q: 'Birleştirmeden önce sıralama nasıl çalışır?',
        a: 'Üç mod: «Elle», bırakma sırasını korur, yukarı/aşağı oklarla ayarlanabilir (varsayılan davranış, değişmedi). «Ada göre», «sayfa2.pdf»nin «sayfa10.pdf»den önce geldiği doğal bir sıralama uygular, katı bir alfabetik sıralamanın aksine. «Tarihe göre», her dosyanın son değiştirilme tarihini kullanır. Mod değiştirmek listeyi hemen yeniden sıralar; ardından eklenen her yeni dosya bu aynı sıralamaya göre eklenir.',
      },
      {
        q: 'Görselleri, Word veya Excel dosyalarını PDF’lerle birleştirebilir miyim?',
        a: 'Evet. Birleştirme, aynı listede PDF’leri, JPG, PNG veya WEBP görsellerini ve güncel biçimde (.docx, .xlsx, .pptx) Word, Excel veya PowerPoint belgelerini kabul eder. Her görsel, yönüne göre dikey veya yatay bir A4 sayfası kaplar; her Office belgesi cihazınızda PDF sayfalarına dönüştürülür. Eski .doc, .xls ve .ppt biçimleri bir tarayıcıda dönüştürülemez: listede, bunları .docx, .xlsx veya .pptx olarak yeniden kaydetme talimatlarıyla görünürler. LibreOffice dosyaları (.odt, .ods, .odp) ve Markdown (.md) aynı şekilde kabul edilir.',
      },
      {
        q: 'Birleştirmeden önce sayfaları görebilir, döndürebilir veya kaldırabilir miyim?',
        a: 'Evet. «Sayfaya göre» görünümü, görseller ve Office belgeleri dahil, her dosyanın her sayfasının bir küçük resmini gösterir. Her sayfa taşınabilir, hatta başka bir dosyanın sayfaları arasına, çeyrek tur döndürülebilir veya nihai belgeden kaldırılabilir; küçük resimlerin üzerindeki sayaç, belgenin kaç sayfa içereceğini gösterir.',
      },
    ],
    id: [
      {
        q: 'Bagaimana cara kerja pengurutan sebelum penggabungan?',
        a: 'Tiga mode: «Manual» mempertahankan urutan unggahan, dapat diubah dengan panah atas/bawah (perilaku baku, tidak berubah). «Berdasarkan nama» menerapkan pengurutan alami, di mana «page2.pdf» mendahului «page10.pdf», berbeda dengan pengurutan alfabetis ketat. «Berdasarkan tanggal» menggunakan tanggal modifikasi terakhir setiap berkas. Mengganti mode langsung menyusun ulang daftar; berkas baru yang ditambahkan setelahnya disisipkan sesuai urutan yang sama.',
      },
      {
        q: 'Bisakah gambar, berkas Word, atau Excel digabungkan dengan PDF?',
        a: 'Bisa. Penggabungan menerima, dalam satu daftar yang sama, PDF, gambar JPG, PNG, atau WEBP, serta dokumen Word, Excel, atau PowerPoint dalam format terbaru (.docx, .xlsx, .pptx). Setiap gambar menempati satu halaman A4, dalam potret atau lanskap sesuai orientasinya; setiap dokumen Office dikonversi menjadi halaman PDF di perangkat Anda. Format lama .doc, .xls, dan .ppt tidak dapat dikonversi di peramban: berkas itu muncul dalam daftar dengan petunjuk cara menyimpannya ulang sebagai .docx, .xlsx, atau .pptx. Berkas LibreOffice (.odt, .ods, .odp) dan Markdown (.md) diterima dengan cara yang sama.',
      },
      {
        q: 'Bisakah halaman dilihat, diputar, atau dihapus sebelum digabungkan?',
        a: 'Bisa. Pilihan «Per halaman» menampilkan miniatur setiap halaman dari setiap berkas, termasuk gambar dan dokumen Office. Setiap halaman dapat dipindahkan, termasuk di antara halaman dari berkas lain, diputar seperempat putaran, atau dihapus dari dokumen akhir; penghitung di atas miniatur menunjukkan berapa halaman yang akan dimiliki dokumen tersebut.',
      },
    ],
    nl: [
      {
        q: 'Hoe werkt het sorteren vóór het samenvoegen?',
        a: 'Drie modi: “Handmatig” behoudt de volgorde van plaatsen, aan te passen met de pijlen omhoog/omlaag (standaardgedrag, zonder wijzigingen). “Op naam” past een natuurlijke volgorde toe, waarbij “pagina2.pdf” correct vóór “pagina10.pdf” komt, in tegenstelling tot een strikt alfabetische volgorde. “Op datum” gebruikt de datum van de laatste wijziging van elk bestand. Van modus wisselen herordent de lijst meteen; elk bestand dat daarna wordt toegevoegd, wordt volgens diezelfde volgorde ingevoegd.',
      },
      {
        q: 'Kunnen afbeeldingen, Word- of Excel-bestanden samen met PDF worden samengevoegd?',
        a: 'Ja. De samenvoeging accepteert in dezelfde lijst PDF, JPG-, PNG- of WEBP-afbeeldingen en Word-, Excel- of PowerPoint-documenten in het huidige formaat (.docx, .xlsx, .pptx). Elke afbeelding neemt een A4-pagina in, staand of liggend naargelang de oriëntatie ervan; elk Office-document wordt op uw apparaat omgezet in PDF-pagina’s. De oude formaten .doc, .xls en .ppt kunnen niet in een browser worden geconverteerd: ze verschijnen in de lijst met de instructies om ze opnieuw op te slaan als .docx, .xlsx of .pptx. LibreOffice-bestanden (.odt, .ods, .odp) en Markdown (.md) worden op dezelfde manier geaccepteerd.',
      },
      {
        q: 'Kunnen pagina’s worden bekeken, gedraaid of verwijderd vóór het samenvoegen?',
        a: 'Ja. De weergave “Per pagina” toont een miniatuur van elke pagina van elk bestand, inclusief afbeeldingen en Office-documenten. Elke pagina kan worden verplaatst, zelfs tussen de pagina’s van een ander bestand, een kwartslag worden gedraaid of uit het uiteindelijke document worden verwijderd; de teller boven de miniaturen geeft aan hoeveel pagina’s het document zal tellen.',
      },
    ],
    vi: [
      {
        q: 'Việc sắp xếp trước khi gộp hoạt động như thế nào?',
        a: 'Có ba chế độ: «Thủ công» giữ nguyên thứ tự thả vào, có thể chỉnh bằng các mũi tên lên/xuống (hành vi mặc định, không đổi). «Theo tên» áp dụng cách sắp xếp tự nhiên, trong đó «trang2.pdf» đứng trước đúng «trang10.pdf», khác với sắp xếp theo bảng chữ cái nghiêm ngặt. «Theo ngày» dùng ngày sửa đổi cuối cùng của mỗi tệp. Đổi chế độ sẽ sắp xếp lại danh sách ngay lập tức; mọi tệp được thêm vào sau đó sẽ được chèn vào theo đúng cách sắp xếp này.',
      },
      {
        q: 'Có thể gộp hình ảnh, tệp Word hoặc Excel cùng với tệp PDF không?',
        a: 'Có. Chức năng gộp chấp nhận, trong cùng một danh sách, các tệp PDF, hình ảnh JPG, PNG hoặc WEBP, và các tài liệu Word, Excel hoặc PowerPoint ở định dạng gần đây (.docx, .xlsx, .pptx). Mỗi hình ảnh chiếm một trang A4, theo chiều dọc hoặc ngang tùy theo hướng của nó; mỗi tài liệu Office được chuyển đổi thành các trang PDF ngay trên thiết bị của bạn. Các định dạng cũ .doc, .xls và .ppt không thể chuyển đổi được trong trình duyệt: chúng xuất hiện trong danh sách kèm hướng dẫn cách lưu lại thành .docx, .xlsx hoặc .pptx. Các tệp LibreOffice (.odt, .ods, .odp) và Markdown (.md) được chấp nhận theo cách tương tự.',
      },
      {
        q: 'Có thể xem, xoay hoặc bỏ bớt các trang trước khi gộp không?',
        a: 'Có. Chế độ xem «Theo trang» hiển thị hình thu nhỏ của mỗi trang trong mỗi tệp, kể cả hình ảnh và tài liệu Office. Mỗi trang có thể được di chuyển, kể cả sang giữa các trang của một tệp khác, xoay một góc vuông hoặc loại bỏ khỏi tài liệu cuối cùng; bộ đếm phía trên các hình thu nhỏ cho biết tài liệu sẽ có bao nhiêu trang.',
      },
    ],
  },
}
