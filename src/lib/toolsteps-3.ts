import type { StepsParOutil } from './toolsteps-types'

/**
 * Modes d'emploi, fichier 3 sur 4 (découpage par groupes d'outils, pour que
 * quatre rédactions se mènent en parallèle sans se marcher dessus).
 * Voir `toolsteps-types.ts` pour la règle de rédaction et `toolsteps-2.ts`
 * (entrée `caviarder`) pour le modèle de référence.
 */
export const toolSteps3: StepsParOutil = {
  comparer: {
    fr: {
      titre: 'Comment comparer deux PDF, étape par étape',
      intro:
        'Comparer deux versions d’un même document ne demande ni logiciel ni envoi en ligne : tout se calcule sur votre appareil, page par page.',
      steps: [
        {
          titre: 'Déposez les deux versions',
          texte:
            'Glissez un PDF dans la colonne « Version d’origine » et l’autre dans la colonne « Version modifiée ». Chaque dépôt est lu aussitôt : un fichier protégé par mot de passe est refusé sur-le-champ, sans attendre la comparaison.',
        },
        {
          titre: 'Lancez la comparaison',
          texte:
            'Le bouton « Comparer » ne s’active qu’une fois les deux documents chargés. VellumPDF extrait le texte des deux côtés, puis compare aussi l’aspect visuel de chaque page, avec une barre de progression.',
        },
        {
          titre: 'Lisez le bandeau de synthèse',
          texte:
            'Le résultat annonce le nombre de pages modifiées, ajoutées ou supprimées sur le total. Cochez « Afficher aussi les pages identiques » si vous voulez les revoir : la case est décochée par défaut. « Exporter le rapport » enregistre ces différences dans un PDF à joindre ou à archiver.',
        },
        {
          titre: 'Basculez entre Texte et Visuel sur chaque page',
          texte:
            'Chaque carte de page porte son propre bouton pour passer du mot-à-mot à la comparaison visuelle, utile pour repérer un changement dans une image ou une mise en page qu’une diff de texte laisserait passer.',
        },
      ],
      note: 'Comparer ne traite que deux documents à la fois : pour suivre une série de versions, relancez l’outil pour chaque paire successive.',
    },
    de: {
      titre: 'PDF vergleichen: Schritt für Schritt',
      intro:
        'Zwei Fassungen desselben Dokuments zu vergleichen braucht weder Software noch einen Online-Upload: Alles wird auf Ihrem Gerät berechnet, Seite für Seite.',
      steps: [
        {
          titre: 'Legen Sie die beiden Fassungen ab',
          texte:
            'Ziehen Sie ein PDF in die Spalte «Ursprüngliche Version» und das andere in die Spalte «Geänderte Version». Jede Ablage wird sofort gelesen: Eine passwortgeschützte Datei wird direkt abgelehnt, noch vor dem eigentlichen Vergleich.',
        },
        {
          titre: 'Starten Sie den Vergleich',
          texte:
            'Die Schaltfläche «Vergleichen» wird erst aktiv, wenn beide Dokumente geladen sind. VellumPDF extrahiert den Text beider Seiten und vergleicht zusätzlich das visuelle Erscheinungsbild jeder Seite, mit Fortschrittsanzeige.',
        },
        {
          titre: 'Lesen Sie die Zusammenfassung',
          texte:
            'Das Ergebnis nennt die Anzahl geänderter, hinzugefügter oder entfernter Seiten im Verhältnis zur Gesamtzahl. Aktivieren Sie «Auch identische Seiten anzeigen», wenn Sie diese ebenfalls sehen wollen — standardmässig deaktiviert. «Bericht exportieren» hält diese Unterschiede in einem PDF fest, zum Anhängen oder Ablegen.',
        },
        {
          titre: 'Wechseln Sie pro Seite zwischen Text und visuell',
          texte:
            'Jede Seitenkarte hat eine eigene Schaltfläche für den Wechsel zwischen Wort-für-Wort- und visuellem Vergleich — nützlich, um eine Änderung in einem Bild oder Layout zu erkennen, die ein reiner Textvergleich übersehen würde.',
        },
      ],
      note: 'Der Vergleich verarbeitet immer nur zwei Dokumente gleichzeitig: Für eine Reihe von Fassungen starten Sie das Werkzeug für jedes Paar erneut.',
    },
    it: {
      titre: 'Come confrontare due PDF, passo dopo passo',
      intro:
        'Confrontare due versioni dello stesso documento non richiede software né un caricamento online: tutto viene calcolato sul suo dispositivo, pagina per pagina.',
      steps: [
        {
          titre: 'Depositi le due versioni',
          texte:
            'Trascini un PDF nella colonna «Versione originale» e l’altro nella colonna «Versione modificata». Ogni deposito viene letto subito: un file protetto da password viene rifiutato immediatamente, prima ancora del confronto.',
        },
        {
          titre: 'Avvii il confronto',
          texte:
            'Il pulsante «Confrontare» si attiva solo quando entrambi i documenti sono caricati. VellumPDF estrae il testo di entrambi i lati, poi confronta anche l’aspetto visivo di ogni pagina, con una barra di avanzamento.',
        },
        {
          titre: 'Legga il riepilogo',
          texte:
            'Il risultato indica il numero di pagine modificate, aggiunte o eliminate sul totale. Selezioni «Mostra anche le pagine identiche» se vuole rivederle: la casella è deselezionata di default. «Esporti il rapporto» registra queste differenze in un PDF da allegare o archiviare.',
        },
        {
          titre: 'Passi da Testo a Visivo su ogni pagina',
          texte:
            'Ogni scheda di pagina ha un proprio pulsante per passare dal confronto parola per parola a quello visivo, utile per notare un cambiamento in un’immagine o nell’impaginazione che un confronto testuale lascerebbe passare.',
        },
      ],
      note: 'Il confronto elabora sempre solo due documenti alla volta: per seguire una serie di versioni, rilanci lo strumento per ogni coppia successiva.',
    },
    en: {
      titre: 'How to compare two PDFs, step by step',
      intro:
        'Comparing two versions of the same document needs no software and no upload: everything is computed on your own device, page by page.',
      steps: [
        {
          titre: 'Drop in the two versions',
          texte:
            'Drag one PDF into the “Original version” column and the other into “Modified version”. Each drop is read right away: a password-protected file is rejected on the spot, before any comparison starts.',
        },
        {
          titre: 'Start the comparison',
          texte:
            'The “Compare” button only turns on once both documents are loaded. VellumPDF extracts the text from both sides, then also compares the visual appearance of each page, with a progress bar.',
        },
        {
          titre: 'Read the summary banner',
          texte:
            'The result states how many pages were changed, added or removed out of the total. Tick “Also show identical pages” if you want to review those too — it is unticked by default. “Export the report” saves these differences in a PDF to attach or file.',
        },
        {
          titre: 'Switch between Text and Visual on each page',
          texte:
            'Every page card has its own toggle between word-for-word and visual comparison, useful for spotting a change in an image or layout that a plain text diff would miss.',
        },
      ],
      note: 'The tool only ever handles two documents at a time: to track a series of versions, run it again for each successive pair.',
    },
    es: {
      titre: 'Cómo comparar dos PDF, paso a paso',
      intro:
        'Comparar dos versiones de un mismo documento no requiere ningún software ni envío en línea: todo se calcula en su dispositivo, página por página.',
      steps: [
        {
          titre: 'Suba las dos versiones',
          texte:
            'Arrastre un PDF a la columna «Versión original» y el otro a la columna «Versión modificada». Cada archivo se lee de inmediato: un archivo protegido con contraseña se rechaza en el acto, sin esperar a la comparación.',
        },
        {
          titre: 'Inicie la comparación',
          texte:
            'El botón «Comparar» solo se activa cuando ambos documentos están cargados. VellumPDF extrae el texto de ambos lados y luego compara también el aspecto visual de cada página, con una barra de progreso.',
        },
        {
          titre: 'Lea el resumen',
          texte:
            'El resultado indica el número de páginas modificadas, añadidas o eliminadas sobre el total. Marque «Mostrar también las páginas idénticas» si desea revisarlas: la casilla está desmarcada por defecto. «Exportar el informe» guarda estas diferencias en un PDF para adjuntar o archivar.',
        },
        {
          titre: 'Alterne entre Texto y Visual en cada página',
          texte:
            'Cada tarjeta de página tiene su propio botón para pasar de la comparación palabra por palabra a la visual, útil para detectar un cambio en una imagen o en la maquetación que una comparación de texto dejaría pasar.',
        },
      ],
      note: 'La comparación solo trata dos documentos a la vez: para seguir una serie de versiones, vuelva a ejecutar la herramienta para cada par sucesivo.',
    },
    pt: {
      titre: 'Como comparar dois PDF, passo a passo',
      intro:
        'Comparar duas versões de um mesmo documento não exige nenhum programa nem envio on-line: tudo é calculado no seu dispositivo, página por página.',
      steps: [
        {
          titre: 'Envie as duas versões',
          texte:
            'Arraste um PDF para a coluna «Versão original» e o outro para a coluna «Versão modificada». Cada arquivo é lido na hora: um arquivo protegido por senha é recusado de imediato, sem esperar a comparação.',
        },
        {
          titre: 'Inicie a comparação',
          texte:
            'O botão «Comparar» só fica ativo quando os dois documentos estão carregados. O VellumPDF extrai o texto dos dois lados e depois compara também o aspecto visual de cada página, com uma barra de progresso.',
        },
        {
          titre: 'Leia o resumo',
          texte:
            'O resultado indica o número de páginas alteradas, acrescentadas ou removidas sobre o total. Marque «Mostrar também as páginas idênticas» se quiser revê-las: a caixa vem desmarcada por padrão. «Exportar o relatório» guarda essas diferenças em um PDF para anexar ou arquivar.',
        },
        {
          titre: 'Alterne entre Texto e Visual em cada página',
          texte:
            'Cada cartão de página tem o seu próprio botão para passar da comparação palavra por palavra à visual, útil para perceber uma mudança em uma imagem ou na diagramação que uma comparação de texto deixaria passar.',
        },
      ],
      note: 'A comparação só trata dois documentos de cada vez: para acompanhar uma série de versões, execute de novo a ferramenta para cada par sucessivo.',
    },
    hi: {
      titre: 'दो PDF की तुलना कैसे करें, चरण-दर-चरण',
      intro:
        'किसी एक ही दस्तावेज़ के दो संस्करणों की तुलना के लिए न सॉफ़्टवेयर चाहिए, न ऑनलाइन भेजना: सब कुछ आपके डिवाइस पर, पृष्ठ-दर-पृष्ठ तैयार होता है।',
      steps: [
        {
          titre: 'दोनों संस्करण छोड़ें',
          texte:
            'एक PDF को “मूल संस्करण” स्तंभ में और दूसरी को “बदला हुआ संस्करण” स्तंभ में खींचें। हर छोड़ी गई फ़ाइल तुरंत पढ़ी जाती है: पासवर्ड से सुरक्षित फ़ाइल तुलना का इंतज़ार किए बिना उसी समय अस्वीकार हो जाती है।',
        },
        {
          titre: 'तुलना शुरू करें',
          texte:
            '“तुलना करें” बटन तभी सक्रिय होता है जब दोनों दस्तावेज़ लोड हो जाएँ। VellumPDF दोनों तरफ़ से टेक्स्ट निकालता है, फिर हर पृष्ठ के दृश्य रूप की भी तुलना करता है, प्रगति पट्टी के साथ।',
        },
        {
          titre: 'सारांश पट्टी पढ़ें',
          texte:
            'नतीजा कुल पृष्ठों में से बदले, जोड़े या हटाए गए पृष्ठों की संख्या बताता है। अगर आप समान पृष्ठों को फिर देखना चाहें तो “समान पृष्ठ भी दिखाएँ” चुनें: यह खाना डिफ़ॉल्ट रूप से हटा रहता है। “रिपोर्ट एक्सपोर्ट करें” इन अंतरों को एक PDF में सहेजता है, जिसे संलग्न या संग्रहित किया जा सके।',
        },
        {
          titre: 'हर पृष्ठ पर टेक्स्ट और दृश्य के बीच बदलें',
          texte:
            'हर पृष्ठ-कार्ड का अपना बटन होता है, शब्द-दर-शब्द से दृश्य तुलना पर जाने के लिए, जो किसी इमेज या लेआउट में बदलाव पकड़ने के काम आता है जिसे टेक्स्ट की तुलना निकल जाने देती।',
        },
      ],
      note: 'तुलना एक बार में सिर्फ़ दो दस्तावेज़ों को प्रोसेस करती है: संस्करणों की किसी शृंखला को देखने के लिए, हर क्रमिक जोड़ी के लिए टूल दोबारा चलाएँ।',
    },
    ar: {
      titre: 'كيف تقارن ملفي PDF، خطوة بخطوة',
      intro:
        'لا تتطلب مقارنة نسختين من المستند نفسه أي برنامج ولا أي إرسال عبر الإنترنت: يُحسب كل شيء على جهازك، صفحة بصفحة.',
      steps: [
        {
          titre: 'أفلت النسختين',
          texte:
            'اسحب ملف PDF إلى العمود «النسخة الأصلية» والآخر إلى العمود «النسخة المعدّلة». يُقرأ كل ملف يُفلَت فورًا: ويُرفض الملف المحمي بكلمة مرور على الفور، دون انتظار المقارنة.',
        },
        {
          titre: 'ابدأ المقارنة',
          texte:
            'لا يُفعَّل الزر «مقارنة» إلا بعد تحميل المستندين. يستخرج VellumPDF النص من الجانبين، ثم يقارن أيضًا المظهر البصري لكل صفحة، مع شريط تقدّم.',
        },
        {
          titre: 'اقرأ الشريط الملخّص',
          texte:
            'تعلن النتيجة عدد الصفحات المعدّلة والمضافة والمحذوفة من المجموع. حدّد «عرض الصفحات المتطابقة أيضًا» إذا أردت إعادة رؤيتها: فالخانة غير محدَّدة افتراضيًا. ويحفظ «تصدير التقرير» هذه الفروق في ملف PDF يُرفق أو يُؤرشف.',
        },
        {
          titre: 'بدّل بين النص والمرئي في كل صفحة',
          texte:
            'تحمل بطاقة كل صفحة زرها الخاص للانتقال من المقارنة كلمة بكلمة إلى المقارنة البصرية، وهي مفيدة لرصد تغيير في صورة أو تنسيق قد يفوت مقارنة النصوص.',
        },
      ],
      note: 'لا تعالج المقارنة سوى مستندين في كل مرة: ولتتبع سلسلة نسخ، أعد تشغيل الأداة لكل زوج متتالٍ.',
    },
    th: {
      titre: 'วิธีเปรียบเทียบ PDF สองไฟล์ทีละขั้นตอน',
      intro:
        'การเปรียบเทียบสองเวอร์ชันของเอกสารเดียวกันไม่ต้องใช้ซอฟต์แวร์หรือส่งออนไลน์ ทุกอย่างคำนวณบนอุปกรณ์ของคุณ ทีละหน้า',
      steps: [
        {
          titre: 'วางทั้งสองเวอร์ชัน',
          texte:
            'ลาก PDF ไฟล์หนึ่งไปวางในคอลัมน์ “เวอร์ชันต้นฉบับ” และอีกไฟล์ในคอลัมน์ “เวอร์ชันที่แก้ไข” แต่ละไฟล์ที่วางจะถูกอ่านทันที ไฟล์ที่ป้องกันด้วยรหัสผ่านจะถูกปฏิเสธทันที โดยไม่ต้องรอการเปรียบเทียบ',
        },
        {
          titre: 'เริ่มการเปรียบเทียบ',
          texte:
            'ปุ่ม “เปรียบเทียบ” จะใช้ได้เมื่อโหลดเอกสารทั้งสองแล้วเท่านั้น VellumPDF ดึงข้อความจากทั้งสองฝั่ง แล้วเปรียบเทียบรูปลักษณ์ภาพของแต่ละหน้าด้วย พร้อมแถบความคืบหน้า',
        },
        {
          titre: 'อ่านแถบสรุป',
          texte:
            'ผลลัพธ์แจ้งจำนวนหน้าที่แก้ไข เพิ่ม หรือลบ จากทั้งหมด เลือก “แสดงหน้าที่เหมือนกันด้วย” หากต้องการดูซ้ำ ช่องนี้ไม่ได้เลือกไว้ตามค่าเริ่มต้น “ส่งออกรายงาน” บันทึกความแตกต่างเหล่านี้ไว้ใน PDF สำหรับแนบหรือเก็บถาวร',
        },
        {
          titre: 'สลับระหว่างข้อความและภาพในแต่ละหน้า',
          texte:
            'การ์ดของแต่ละหน้ามีปุ่มของตัวเองสำหรับสลับจากการเทียบทีละคำเป็นการเปรียบเทียบด้วยภาพ ซึ่งมีประโยชน์ในการหาการเปลี่ยนแปลงในรูปภาพหรือเลย์เอาต์ที่การเทียบข้อความมองข้ามไป',
        },
      ],
      note: 'การเปรียบเทียบประมวลผลเอกสารได้ครั้งละสองฉบับ หากต้องการติดตามหลายเวอร์ชัน ให้เริ่มเครื่องมือใหม่สำหรับแต่ละคู่ที่ต่อเนื่องกัน',
    },
    ja: {
      titre: '2つのPDFを比較する手順',
      intro:
        '同じドキュメントの2つのバージョンを比較するのに、ソフトもオンラインへの送信も要りません。すべての計算は、お使いのデバイス上で、ページごとに行われます。',
      steps: [
        {
          titre: '2つのバージョンを送る',
          texte:
            '1つのPDFを「元のバージョン」の列に、もう1つを「変更後のバージョン」の列にドラッグします。各ファイルは、その場で読み取られます。パスワードで保護されたファイルは、比較を待たずに、すぐに拒否されます。',
        },
        {
          titre: '比較を始める',
          texte:
            '「比較する」ボタンは、2つのドキュメントが読み込まれたときにだけ有効になります。VellumPDFは、両方のテキストを取り出し、そのあと、各ページの見た目も比較します。進行状況のバーが表示されます。',
        },
        {
          titre: '概要を読む',
          texte:
            '結果には、全体のうち、変更された、追加された、削除されたページの数が示されます。同一のページも見直したいときは、「同一のページも表示する」にチェックを入れます。既定では、チェックは外れています。「レポートを書き出す」は、これらの違いを、添付や保管のために、PDFに残します。',
        },
        {
          titre: 'ページごとに、「テキスト」と「ビジュアル」を切り替える',
          texte:
            '各ページのカードには、単語ごとの比較と、見た目の比較を切り替える専用のボタンがあります。テキストの比較では見落とすような、画像やレイアウトの変化に気づくのに役立ちます。',
        },
      ],
      note: '比較できるのは、一度に2つのドキュメントだけです。一連のバージョンを追うには、続く組み合わせごとに、ツールをもう一度実行してください。',
    },
    uk: {
      titre: 'Як порівняти два PDF, крок за кроком',
      intro:
        'Порівняння двох версій одного документа не вимагає ні програми, ні надсилання онлайн: усе обчислюється на Вашому пристрої, сторінка за сторінкою.',
      steps: [
        {
          titre: 'Перетягніть обидві версії',
          texte:
            'Перетягніть один PDF у колонку «Оригінальна версія», а інший у колонку «Змінена версія». Кожен файл читається одразу: файл, захищений паролем, відхиляється негайно, не чекаючи порівняння.',
        },
        {
          titre: 'Запустіть порівняння',
          texte:
            'Кнопка «Порівняти» активується лише після завантаження обох документів. VellumPDF витягає текст з обох боків, а потім порівнює й візуальний вигляд кожної сторінки, із індикатором прогресу.',
        },
        {
          titre: 'Прочитайте підсумкову смугу',
          texte:
            'Результат повідомляє кількість змінених, доданих чи видалених сторінок із загальної кількості. Позначте «Показувати також ідентичні сторінки», якщо хочете їх переглянути: за замовчуванням прапорець знято. «Експортувати звіт» зберігає ці відмінності в PDF, який можна додати чи заархівувати.',
        },
        {
          titre: 'Перемикайтеся між «Текст» і «Візуально» на кожній сторінці',
          texte:
            'Кожна картка сторінки має власну кнопку для переходу від порівняння слово за словом до візуального: корисно, щоб помітити зміну в зображенні чи верстці, яку текстове порівняння пропустило б.',
        },
      ],
      note: 'Порівняння обробляє лише два документи одночасно: щоб простежити серію версій, запускайте інструмент заново для кожної наступної пари.',
    },
    ko: {
      titre: 'PDF 두 개를 비교하는 방법, 단계별 안내',
      intro:
        '같은 문서의 두 버전을 비교하는 데는 프로그램도, 온라인 전송도 필요 없습니다. 모든 계산은 사용자의 기기에서 페이지별로 이루어집니다.',
      steps: [
        {
          titre: '두 버전을 올리세요',
          texte:
            'PDF 하나는 「원본 버전」 열에, 다른 하나는 「수정된 버전」 열에 끌어다 놓으세요. 각 파일은 바로 읽히며, 비밀번호로 보호된 파일은 비교를 기다리지 않고 즉시 거부됩니다.',
        },
        {
          titre: '비교를 시작하세요',
          texte:
            '「비교」 버튼은 두 문서가 모두 불러와졌을 때만 활성화됩니다. VellumPDF가 양쪽의 텍스트를 추출한 다음 각 페이지의 시각적 모습도 진행 표시줄과 함께 비교합니다.',
        },
        {
          titre: '요약을 읽으세요',
          texte:
            '결과는 전체 페이지 중 변경, 추가, 삭제된 페이지 수를 알려 줍니다. 동일한 페이지도 다시 보고 싶다면 「동일한 페이지도 함께 표시」를 선택하세요. 기본값은 선택 해제입니다. 「보고서 내보내기」는 이 차이를 첨부하거나 보관할 수 있는 PDF로 저장합니다.',
        },
        {
          titre: '각 페이지에서 텍스트와 시각 보기를 전환하세요',
          texte:
            '각 페이지 카드에는 단어 단위 비교에서 시각 비교로 넘어가는 버튼이 따로 있으며, 텍스트 비교로는 놓치는 이미지나 레이아웃의 변경을 알아채는 데 유용합니다.',
        },
      ],
      note: '비교는 한 번에 문서 두 개만 처리합니다. 여러 버전을 이어서 추적하려면 연속된 쌍마다 도구를 다시 실행하세요.',
    },
    ru: {
      titre: 'Как сравнить два PDF, шаг за шагом',
      intro:
        'Для сравнения двух версий одного документа не нужны ни программа, ни отправка в сеть: всё вычисляется на вашем устройстве, страница за страницей.',
      steps: [
        {
          titre: 'Перетащите обе версии',
          texte:
            'Перетащите один PDF в колонку «Исходная версия», а другой — в колонку «Изменённая версия». Каждый загруженный файл читается сразу: файл, защищённый паролем, отклоняется на месте, не дожидаясь сравнения.',
        },
        {
          titre: 'Запустите сравнение',
          texte:
            'Кнопка «Сравнить» активна только после загрузки обоих документов. VellumPDF извлекает текст с обеих сторон, а затем сравнивает и внешний вид каждой страницы, показывая индикатор хода выполнения.',
        },
        {
          titre: 'Прочтите сводную полосу',
          texte:
            'Результат сообщает число изменённых, добавленных или удалённых страниц из общего числа. Отметьте «Показывать также идентичные страницы», если хотите увидеть и их: по умолчанию флажок снят. «Экспортировать отчёт» сохраняет эти различия в PDF, который можно приложить или заархивировать.',
        },
        {
          titre: 'Переключайтесь между «Текст» и «Изображение» на каждой странице',
          texte:
            'У каждой карточки страницы есть своя кнопка для перехода от слова за словом к визуальному сравнению — полезно, чтобы заметить изменение в изображении или вёрстке, которое текстовое сравнение пропустило бы.',
        },
      ],
      note: 'Сравнение обрабатывает только два документа за раз: чтобы отследить серию версий, запускайте инструмент заново для каждой следующей пары.',
    },
    zh: {
      titre: '如何对比两个 PDF，一步一步来',
      intro:
        '对比同一份文档的两个版本，既不需要软件，也不需要在线发送：一切都在您的设备上逐页计算。',
      steps: [
        {
          titre: '放入两个版本',
          texte:
            '把一个 PDF 拖入“原始版本”栏，把另一个拖入“修改后的版本”栏。每次放入都会立刻被读取：受密码保护的文件会被当场拒绝，不必等到对比的时候。',
        },
        {
          titre: '开始对比',
          texte:
            '只有两个文档都加载之后，“开始对比”按钮才会启用。VellumPDF 会分别提取两边的文字，然后再对比每一页的视觉外观，并带有进度条。',
        },
        {
          titre: '查看汇总横幅',
          texte:
            '结果会说明在总页数中，有多少页被修改、新增或删除。如果想再看一看相同的页面，请勾选“同时显示相同的页面”：此选项默认不勾选。“导出报告”会把这些差异保存到一个 PDF 中，便于附带或归档。',
        },
        {
          titre: '在每一页上，在“文字”和“图像”之间切换',
          texte:
            '每张页面卡片都有自己的按钮，可以从逐词对比切换到视觉对比，这对于发现图片或版式中的变化很有用，而文字比对会漏掉这些变化。',
        },
      ],
      note: '对比一次只处理两个文档：如果要跟踪一系列版本，请对每一对相邻的版本，重新运行一次这个工具。',
    },
    pl: {
      titre: 'Jak porównać dwa pliki PDF, krok po kroku',
      intro:
        'Porównanie dwóch wersji tego samego dokumentu nie wymaga żadnego programu ani wysyłania online: wszystko jest obliczane na Twoim urządzeniu, strona po stronie.',
      steps: [
        {
          titre: 'Wyślij obie wersje',
          texte:
            'Przeciągnij jeden plik PDF do kolumny „Wersja oryginalna”, a drugi do kolumny „Wersja zmieniona”. Każdy plik jest odczytywany od razu: plik zabezpieczony hasłem jest natychmiast odrzucany, bez czekania na porównanie.',
        },
        {
          titre: 'Rozpocznij porównanie',
          texte:
            'Przycisk „Porównaj” staje się aktywny dopiero, gdy oba dokumenty są wczytane. VellumPDF wyodrębnia tekst z obu stron, a następnie porównuje też wygląd wizualny każdej strony, z paskiem postępu.',
        },
        {
          titre: 'Przeczytaj podsumowanie',
          texte:
            'Wynik wskazuje liczbę stron zmienionych, dodanych lub usuniętych na tle całości. Zaznacz „Pokaż też identyczne strony”, jeśli chcesz je przejrzeć: pole domyślnie jest odznaczone. „Eksportuj raport” zapisuje te różnice w pliku PDF do dołączenia lub zarchiwizowania.',
        },
        {
          titre: 'Przełączaj między Tekst i Wizualnie na każdej stronie',
          texte:
            'Każda karta strony ma swój własny przycisk do przechodzenia z porównania słowo po słowie do wizualnego, przydatny do zauważenia zmiany w obrazie lub układzie, którą porównanie tekstu by pominęło.',
        },
      ],
      note: 'Porównanie obejmuje tylko dwa dokumenty naraz: aby śledzić serię wersji, uruchom narzędzie ponownie dla każdej kolejnej pary.',
    },
    tr: {
      titre: 'İki PDF nasıl karşılaştırılır, adım adım',
      intro:
        'Aynı belgenin iki sürümünü karşılaştırmak için ne bir yazılım ne de çevrimiçi yükleme gerekir: her şey cihazınızda, sayfa sayfa hesaplanır.',
      steps: [
        {
          titre: 'İki sürümü yükleyin',
          texte:
            'Bir PDF’i «Özgün sürüm» sütununa, diğerini «Değiştirilmiş sürüm» sütununa sürükleyin. Her dosya yüklenir yüklenmez okunur: şifreyle korunan bir dosya, karşılaştırma başlamadan hemen reddedilir.',
        },
        {
          titre: 'Karşılaştırmayı başlatın',
          texte:
            '«Karşılaştır» düğmesi yalnızca iki belge de yüklendiğinde etkinleşir. VellumPDF her iki taraftan metni çıkarır, ardından her sayfanın görsel görünümünü de bir ilerleme çubuğuyla karşılaştırır.',
        },
        {
          titre: 'Özet şeridini okuyun',
          texte:
            'Sonuç, toplam içinde değiştirilen, eklenen veya silinen sayfa sayısını bildirir. Bunları da görmek isterseniz «Aynı sayfaları da göster» kutusunu işaretleyin: kutu varsayılan olarak işaretsizdir. «Raporu dışa aktar», bu farkları eklenecek veya arşivlenecek bir PDF’e kaydeder.',
        },
        {
          titre: 'Her sayfada Metin ve Görsel arasında geçiş yapın',
          texte:
            'Her sayfa kartının, kelime kelime karşılaştırmadan görsel karşılaştırmaya geçmek için kendi düğmesi vardır; bir metin karşılaştırmasının gözden kaçırabileceği bir görsel veya sayfa düzeni değişikliğini fark etmek için kullanışlıdır.',
        },
      ],
      note: 'Karşılaştırma aynı anda yalnızca iki belgeyi işler: bir sürüm dizisini takip etmek için aracı ardışık her çift için yeniden çalıştırın.',
    },
    id: {
      titre: 'Cara membandingkan dua PDF, langkah demi langkah',
      intro:
        'Membandingkan dua versi dokumen yang sama tidak memerlukan perangkat lunak maupun pengiriman daring: semuanya dihitung di perangkat Anda, halaman demi halaman.',
      steps: [
        {
          titre: 'Unggah kedua versi',
          texte:
            'Seret satu PDF ke kolom «Versi asli» dan yang lain ke kolom «Versi yang diubah». Setiap unggahan langsung dibaca: berkas yang dilindungi kata sandi ditolak seketika, tanpa menunggu perbandingan.',
        },
        {
          titre: 'Mulai perbandingan',
          texte:
            'Tombol «Bandingkan» hanya aktif setelah kedua dokumen dimuat. VellumPDF mengekstrak teks dari kedua sisi, lalu juga membandingkan tampilan visual setiap halaman, dengan bilah kemajuan.',
        },
        {
          titre: 'Baca ringkasan',
          texte:
            'Hasil mengumumkan jumlah halaman yang diubah, ditambahkan, atau dihapus dari total. Centang «Tampilkan juga halaman yang identik» jika Anda ingin meninjaunya kembali: kotak ini tidak tercentang secara baku. «Ekspor laporan» menyimpan perbedaan ini dalam sebuah PDF untuk dilampirkan atau diarsipkan.',
        },
        {
          titre: 'Beralih antara Teks dan Visual pada setiap halaman',
          texte:
            'Setiap kartu halaman memiliki tombolnya sendiri untuk beralih dari perbandingan kata demi kata ke perbandingan visual, berguna untuk mengenali perubahan pada gambar atau tata letak yang mungkin terlewat oleh perbedaan teks.',
        },
      ],
      note:
        'Membandingkan hanya memproses dua dokumen sekaligus: untuk mengikuti serangkaian versi, jalankan ulang alat ini untuk setiap pasangan berikutnya.',
    },
    nl: {
      titre: 'Hoe u twee PDF’s vergelijkt, stap voor stap',
      intro:
        'Twee versies van hetzelfde document vergelijken vereist geen enkel programma en geen online verzending: alles wordt op uw apparaat berekend, pagina voor pagina.',
      steps: [
        {
          titre: 'Stuur de twee versies',
          texte:
            'Sleep een PDF naar de kolom «Originele versie» en de andere naar de kolom «Gewijzigde versie». Elk bestand wordt meteen gelezen: een met wachtwoord beveiligd bestand wordt onmiddellijk geweigerd, zonder op de vergelijking te wachten.',
        },
        {
          titre: 'Start de vergelijking',
          texte:
            'De knop «Vergelijken» wordt pas actief zodra beide documenten zijn geladen. VellumPDF haalt de tekst van beide kanten en vergelijkt daarna ook het visuele uiterlijk van elke pagina, met een voortgangsbalk.',
        },
        {
          titre: 'Lees de samenvatting',
          texte:
            'Het resultaat toont het aantal gewijzigde, toegevoegde of verwijderde pagina’s ten opzichte van het totaal. Vink «Ook identieke pagina’s tonen» aan als u die wilt herbekijken: het vakje staat standaard uit. «Rapport exporteren» slaat deze verschillen op in een PDF om bij te voegen of te archiveren.',
        },
        {
          titre: 'Wissel per pagina tussen Tekst en Visueel',
          texte:
            'Elke paginakaart heeft zijn eigen knop om te wisselen van een woord-voor-woordvergelijking naar de visuele, handig om een wijziging in een afbeelding of in de opmaak op te merken die een tekstvergelijking zou missen.',
        },
      ],
      note:
        'De vergelijking behandelt slechts twee documenten tegelijk: volg een reeks versies door de tool voor elk opeenvolgend paar opnieuw uit te voeren.',
    },
    vi: {
      titre: 'Cách so sánh hai PDF, từng bước',
      intro:
        'So sánh hai phiên bản của cùng một tài liệu không cần phần mềm hay tải lên mạng: mọi thứ được tính toán ngay trên thiết bị của bạn, từng trang một.',
      steps: [
        {
          titre: 'Tải lên hai phiên bản',
          texte:
            'Kéo một PDF vào cột "Phiên bản gốc" và tệp còn lại vào cột "Phiên bản đã sửa". Mỗi tệp được đọc ngay lập tức: một tệp được bảo vệ bằng mật khẩu sẽ bị từ chối ngay, trước khi so sánh.',
        },
        {
          titre: 'Bắt đầu so sánh',
          texte:
            'Nút "So sánh" chỉ kích hoạt khi cả hai tài liệu đã được tải lên. VellumPDF trích xuất văn bản của cả hai bên, sau đó còn so sánh cả hình thức trực quan của từng trang, kèm thanh tiến trình.',
        },
        {
          titre: 'Đọc bảng tóm tắt',
          texte:
            'Kết quả cho biết số trang đã thay đổi, được thêm hoặc bị xóa trên tổng số. Chọn "Hiển thị cả các trang giống nhau" nếu muốn xem lại: ô này mặc định không được chọn. "Xuất báo cáo" lưu các khác biệt này vào một PDF để đính kèm hoặc lưu trữ.',
        },
        {
          titre: 'Chuyển đổi giữa Văn bản và Trực quan trên từng trang',
          texte:
            'Mỗi thẻ trang có nút riêng để chuyển từ so sánh từng chữ sang so sánh trực quan, hữu ích để phát hiện một thay đổi trong hình ảnh hoặc bố cục mà so sánh văn bản đơn thuần có thể bỏ sót.',
        },
      ],
      note: 'So sánh chỉ xử lý hai tài liệu mỗi lần: để theo dõi một loạt phiên bản, hãy chạy lại công cụ cho từng cặp kế tiếp.',
    },
  },

  lot: {
    fr: {
      titre: 'Comment traiter plusieurs PDF en une seule fois, étape par étape',
      intro:
        'L’outil « Lot » applique une même opération à tous les fichiers déposés, sans les ouvrir un par un, et rend une archive prête à télécharger.',
      steps: [
        {
          titre: 'Déposez tous les fichiers à traiter',
          texte:
            'Glissez-déposez autant de PDF que nécessaire : aucun plafond de nombre n’est imposé par l’outil.',
        },
        {
          titre: 'Choisissez une seule opération',
          texte:
            'La grille propose Compresser, Filigrane, Numéroter, Pivoter, Protéger ou Aplatir. Une seule opération s’applique à tous les fichiers du lot en un passage.',
        },
        {
          titre: 'Réglez les options de l’opération choisie',
          texte:
            'Selon le choix : texte et opacité pour un filigrane, angle pour une rotation, niveau Équilibré ou Maximum pour une compression, ou mot de passe et sa confirmation pour un chiffrement — deux champs distincts, jamais un seul.',
        },
        {
          titre: 'Lancez le traitement',
          texte:
            'Cliquez sur « Traiter les N documents ». Chaque fichier est traité l’un après l’autre, avec une barre de progression ; un fichier en échec est écarté et nommé, sans bloquer les autres.',
        },
        {
          titre: 'Téléchargez l’archive',
          texte:
            'Le résultat arrive sous forme de ZIP, même s’il ne contient qu’un seul fichier. Si aucun fichier n’a pu être traité, aucune archive n’est produite et la liste des échecs s’affiche à la place.',
        },
      ],
      note: 'La compression appliquée par le Lot rastérise systématiquement toutes les pages en image : elle n’offre pas le niveau « Léger » sans perte de l’outil Compresser dédié.',
    },
    de: {
      titre: 'Mehrere PDF auf einmal bearbeiten: Schritt für Schritt',
      intro:
        'Das Werkzeug «Stapel» wendet denselben Arbeitsschritt auf alle abgelegten Dateien an, ohne sie einzeln zu öffnen, und liefert ein herunterladbares Archiv.',
      steps: [
        {
          titre: 'Legen Sie alle zu bearbeitenden Dateien ab',
          texte:
            'Ziehen Sie so viele PDF wie nötig hinein: Das Werkzeug setzt keine Obergrenze für die Anzahl.',
        },
        {
          titre: 'Wählen Sie genau einen Arbeitsschritt',
          texte:
            'Zur Auswahl stehen Komprimieren, Wasserzeichen, Nummerieren, Drehen, Schützen oder Fixieren. Nur ein Arbeitsschritt wird in einem Durchgang auf alle Dateien des Stapels angewendet.',
        },
        {
          titre: 'Stellen Sie die passenden Optionen ein',
          texte:
            'Je nach Wahl: Text und Deckkraft für ein Wasserzeichen, Winkel für eine Drehung, Stufe Ausgewogen oder Maximum für eine Komprimierung, oder Passwort samt Bestätigung für eine Verschlüsselung — zwei getrennte Felder, nie ein einziges.',
        },
        {
          titre: 'Starten Sie die Verarbeitung',
          texte:
            'Klicken Sie auf «N Dokumente verarbeiten». Jede Datei wird nacheinander verarbeitet, mit Fortschrittsanzeige; eine fehlgeschlagene Datei wird namentlich ausgeschlossen, ohne die anderen zu blockieren.',
        },
        {
          titre: 'Laden Sie das Archiv herunter',
          texte:
            'Das Ergebnis kommt als ZIP, selbst wenn es nur eine einzige Datei enthält. Konnte keine Datei verarbeitet werden, wird kein Archiv erstellt — stattdessen erscheint die Liste der Fehlschläge.',
        },
      ],
      note: 'Die im Stapel angewendete Komprimierung rastert grundsätzlich alle Seiten als Bild: Die verlustfreie Stufe «Leicht» des eigenständigen Komprimieren-Werkzeugs steht hier nicht zur Verfügung.',
    },
    it: {
      titre: 'Come elaborare più PDF in una sola volta, passo dopo passo',
      intro:
        'Lo strumento «In blocco» applica la stessa operazione a tutti i file depositati, senza aprirli uno per uno, e restituisce un archivio pronto da scaricare.',
      steps: [
        {
          titre: 'Depositi tutti i file da elaborare',
          texte:
            'Trascini quanti PDF le servono: lo strumento non impone alcun limite al numero.',
        },
        {
          titre: 'Scelga una sola operazione',
          texte:
            'La griglia propone Comprimere, Filigrana, Numerare, Ruotare, Proteggere o Appiattire. Una sola operazione viene applicata a tutti i file del blocco in un unico passaggio.',
        },
        {
          titre: 'Regoli le opzioni dell’operazione scelta',
          texte:
            'A seconda della scelta: testo e opacità per una filigrana, angolo per una rotazione, livello Equilibrato o Massimo per una compressione, oppure password e relativa conferma per una cifratura — due campi distinti, mai uno solo.',
        },
        {
          titre: 'Avvii l’elaborazione',
          texte:
            'Clicchi su «Elabora N documenti». Ogni file viene elaborato uno dopo l’altro, con barra di avanzamento; un file fallito viene escluso e indicato per nome, senza bloccare gli altri.',
        },
        {
          titre: 'Scarichi l’archivio',
          texte:
            'Il risultato arriva come ZIP, anche se contiene un solo file. Se nessun file può essere elaborato, non viene prodotto alcun archivio e compare invece l’elenco degli errori.',
        },
      ],
      note: 'La compressione applicata in blocco rasterizza sempre tutte le pagine in immagine: non offre il livello «Leggero» senza perdita dello strumento Comprimere dedicato.',
    },
    en: {
      titre: 'How to process several PDFs at once, step by step',
      intro:
        'The “Batch” tool applies the same operation to every file you drop, without opening them one by one, and hands back a ready-to-download archive.',
      steps: [
        {
          titre: 'Drop in every file to process',
          texte:
            'Drag in as many PDFs as you need: the tool sets no limit on how many.',
        },
        {
          titre: 'Pick a single operation',
          texte:
            'The grid offers Compress, Watermark, Number, Rotate, Protect or Flatten. Only one operation is applied to every file in the batch, in one pass.',
        },
        {
          titre: 'Set that operation’s options',
          texte:
            'Depending on the choice: text and opacity for a watermark, an angle for rotation, level Balanced or Maximum for compression, or a password and its confirmation for encryption — two separate fields, never one.',
        },
        {
          titre: 'Start processing',
          texte:
            'Click “Process N documents”. Each file is handled one after another with a progress bar; a failed file is set aside and named without blocking the rest.',
        },
        {
          titre: 'Download the archive',
          texte:
            'The result arrives as a ZIP, even for a single file. If no file could be processed, no archive is produced and the list of failures is shown instead.',
        },
      ],
      note: 'Batch compression always rasterizes every page into an image: it does not offer the lossless “Light” level found in the standalone Compress tool.',
    },
    es: {
      titre: 'Cómo procesar varios PDF a la vez, paso a paso',
      intro:
        'La herramienta «Lote» aplica una misma operación a todos los archivos depositados, sin abrirlos uno por uno, y devuelve un archivo comprimido listo para descargar.',
      steps: [
        {
          titre: 'Suba todos los archivos a procesar',
          texte:
            'Arrastre tantos PDF como necesite: la herramienta no impone ningún límite de cantidad.',
        },
        {
          titre: 'Elija una sola operación',
          texte:
            'La cuadrícula ofrece Comprimir, Marca de agua, Numerar, Rotar, Proteger o Aplanar. Solo una operación se aplica a todos los archivos del lote en una sola pasada.',
        },
        {
          titre: 'Ajuste las opciones de la operación elegida',
          texte:
            'Según la elección: texto y opacidad para una marca de agua, ángulo para una rotación, nivel Equilibrado o Máximo para una compresión, o contraseña y su confirmación para un cifrado — dos campos distintos, nunca uno solo.',
        },
        {
          titre: 'Inicie el procesamiento',
          texte:
            'Haga clic en «Procesar los N documentos». Cada archivo se procesa uno tras otro, con una barra de progreso; un archivo fallido se descarta y se nombra, sin bloquear los demás.',
        },
        {
          titre: 'Descargue el archivo',
          texte:
            'El resultado llega como ZIP, incluso si contiene un solo archivo. Si no se pudo procesar ningún archivo, no se produce ningún archivo comprimido y en su lugar se muestra la lista de fallos.',
        },
      ],
      note: 'La compresión aplicada por el Lote rasteriza sistemáticamente todas las páginas como imagen: no ofrece el nivel «Ligero» sin pérdida de la herramienta Comprimir dedicada.',
    },
    pt: {
      titre: 'Como processar vários PDF de uma vez, passo a passo',
      intro:
        'A ferramenta «Lote» aplica uma mesma operação a todos os arquivos depositados, sem abri-los um a um, e devolve um arquivo compactado pronto para baixar.',
      steps: [
        {
          titre: 'Envie todos os arquivos a processar',
          texte:
            'Arraste quantos PDF precisar: a ferramenta não impõe nenhum limite de quantidade.',
        },
        {
          titre: 'Escolha uma única operação',
          texte:
            'A grade oferece Comprimir, Marca d’água, Numerar, Girar, Proteger ou Achatar. Só uma operação é aplicada a todos os arquivos do lote em uma única passagem.',
        },
        {
          titre: 'Ajuste as opções da operação escolhida',
          texte:
            'Conforme a escolha: texto e opacidade para uma marca d’água, ângulo para uma rotação, nível Equilibrada ou Máxima para uma compressão, ou senha e confirmação para uma criptografia — dois campos distintos, nunca um só.',
        },
        {
          titre: 'Inicie o processamento',
          texte:
            'Clique em «Processar os N documentos». Cada arquivo é processado um após o outro, com uma barra de progresso; um arquivo com falha é descartado e nomeado, sem bloquear os demais.',
        },
        {
          titre: 'Baixe o arquivo',
          texte:
            'O resultado chega como ZIP, mesmo que contenha um único arquivo. Se nenhum arquivo puder ser processado, nenhum arquivo compactado é produzido e a lista de falhas é exibida no lugar.',
        },
      ],
      note: 'A compressão aplicada pelo Lote rasteriza sistematicamente todas as páginas como imagem: ela não oferece o nível «Leve» sem perda da ferramenta Comprimir dedicada.',
    },
    hi: {
      titre: 'कई PDF को एक साथ कैसे प्रोसेस करें, चरण-दर-चरण',
      intro:
        '“बैच” टूल छोड़ी गई सभी फ़ाइलों पर एक ही क्रिया लागू करता है, उन्हें एक-एक करके खोले बिना, और डाउनलोड के लिए तैयार एक आर्काइव देता है।',
      steps: [
        {
          titre: 'प्रोसेस करने वाली सभी फ़ाइलें छोड़ें',
          texte:
            'जितनी ज़रूरत हो उतनी PDF खींचकर छोड़ें: टूल कोई संख्या-सीमा नहीं लगाता।',
        },
        {
          titre: 'सिर्फ़ एक क्रिया चुनें',
          texte:
            'ग्रिड में कंप्रेस करें, वॉटरमार्क, पृष्ठ संख्या, घुमाएँ, सुरक्षित करें या फ़्लैटन करें मिलते हैं। एक ही क्रिया बैच की सभी फ़ाइलों पर एक ही बार में लागू होती है।',
        },
        {
          titre: 'चुनी गई क्रिया के विकल्प तय करें',
          texte:
            'चुनाव के अनुसार: वॉटरमार्क के लिए टेक्स्ट और अपारदर्शिता, घुमाव के लिए कोण, कंप्रेशन के लिए संतुलित या अधिकतम स्तर, या एन्क्रिप्शन के लिए पासवर्ड और उसकी पुष्टि — दो अलग फ़ील्ड, कभी एक नहीं।',
        },
        {
          titre: 'प्रोसेसिंग शुरू करें',
          texte:
            '“N दस्तावेज़ प्रोसेस करें” पर क्लिक करें। हर फ़ाइल एक के बाद एक प्रोसेस होती है, प्रगति पट्टी के साथ; जो फ़ाइल विफल हो वह नाम के साथ अलग कर दी जाती है, बाकी को रोके बिना।',
        },
        {
          titre: 'आर्काइव डाउनलोड करें',
          texte:
            'नतीजा ZIP के रूप में आता है, भले ही उसमें सिर्फ़ एक फ़ाइल हो। अगर कोई फ़ाइल प्रोसेस न हो सके, तो कोई आर्काइव नहीं बनता और उसकी जगह विफलताओं की सूची दिखती है।',
        },
      ],
      note: 'बैच में लगाया गया कंप्रेशन हमेशा सभी पृष्ठों को इमेज के रूप में रास्टराइज़ करता है: वह समर्पित “PDF कंप्रेस करें” टूल का बिना क्षति वाला “हल्का” स्तर नहीं देता।',
    },
    ar: {
      titre: 'كيف تعالج عدة ملفات PDF دفعة واحدة، خطوة بخطوة',
      intro:
        'تطبّق أداة «المعالجة الدفعية» عملية واحدة على كل الملفات المُفلتة، دون فتحها واحدًا واحدًا، وتسلّم أرشيفًا جاهزًا للتنزيل.',
      steps: [
        {
          titre: 'أفلت كل الملفات المراد معالجتها',
          texte:
            'اسحب وأفلت ما تحتاجه من ملفات PDF: لا تفرض الأداة أي سقف لعددها.',
        },
        {
          titre: 'اختر عملية واحدة فقط',
          texte:
            'تعرض الشبكة ضغطًا وعلامة مائية وترقيمًا وتدويرًا وحماية وتسطيحًا. وتُطبَّق عملية واحدة على كل ملفات الدفعة في مرحلة واحدة.',
        },
        {
          titre: 'اضبط خيارات العملية المختارة',
          texte:
            'بحسب الاختيار: النص والشفافية للعلامة المائية، والزاوية للتدوير، ومستوى متوازن أو الحد الأقصى للضغط، أو كلمة المرور وتأكيدها للتشفير — حقلان منفصلان، لا حقل واحد أبدًا.',
        },
        {
          titre: 'ابدأ المعالجة',
          texte:
            'انقر على «معالجة المستندات (N)». يُعالَج كل ملف بعد الآخر، مع شريط تقدّم؛ ويُستبعد الملف الفاشل ويُذكر اسمه، دون أن يعطّل الباقي.',
        },
        {
          titre: 'نزّل الأرشيف',
          texte:
            'تصل النتيجة على شكل ZIP، حتى لو لم يحتو إلا على ملف واحد. وإذا تعذّرت معالجة أي ملف، فلا يُنتج أي أرشيف وتظهر قائمة الإخفاقات بدلًا منه.',
        },
      ],
      note: 'يحوّل الضغط المطبَّق في المعالجة الدفعية كل الصفحات إلى صور نقطية بصفة دائمة: فلا يوفّر المستوى «خفيف (دون فقدان)» الذي تقدمه أداة الضغط المخصصة.',
    },
    th: {
      titre: 'วิธีประมวลผลหลาย PDF ในครั้งเดียวทีละขั้นตอน',
      intro:
        'เครื่องมือ “ชุด” ใช้การดำเนินการเดียวกันกับทุกไฟล์ที่วาง โดยไม่ต้องเปิดทีละไฟล์ และให้ไฟล์เก็บถาวรพร้อมดาวน์โหลด',
      steps: [
        {
          titre: 'วางไฟล์ทั้งหมดที่ต้องการประมวลผล',
          texte:
            'ลากมาวาง PDF กี่ไฟล์ก็ได้ เครื่องมือไม่กำหนดเพดานจำนวน',
        },
        {
          titre: 'เลือกการดำเนินการเพียงอย่างเดียว',
          texte:
            'ตารางมี บีบอัด ลายน้ำ ใส่เลขหน้า หมุน ป้องกัน หรือแฟลตเทน ให้เลือก การดำเนินการเดียวจะใช้กับทุกไฟล์ในชุดในรอบเดียว',
        },
        {
          titre: 'ตั้งค่าตัวเลือกของการดำเนินการที่เลือก',
          texte:
            'ตามที่เลือก ได้แก่ ข้อความและความทึบสำหรับลายน้ำ มุมสำหรับการหมุน ระดับสมดุลหรือสูงสุดสำหรับการบีบอัด หรือรหัสผ่านและการยืนยันสำหรับการเข้ารหัส ซึ่งเป็นสองช่องแยกกัน ไม่ใช่ช่องเดียว',
        },
        {
          titre: 'เริ่มการประมวลผล',
          texte:
            'คลิก “ประมวลผล N เอกสาร” แต่ละไฟล์ถูกประมวลผลทีละไฟล์ พร้อมแถบความคืบหน้า ไฟล์ที่ล้มเหลวจะถูกข้ามและระบุชื่อ โดยไม่ขัดขวางไฟล์อื่น',
        },
        {
          titre: 'ดาวน์โหลดไฟล์เก็บถาวร',
          texte:
            'ผลลัพธ์มาในรูป ZIP แม้มีเพียงไฟล์เดียว หากไม่มีไฟล์ใดประมวลผลได้ จะไม่สร้างไฟล์เก็บถาวร และจะแสดงรายการที่ล้มเหลวแทน',
        },
      ],
      note: 'การบีบอัดที่ชุดใช้จะแรสเตอร์ไรซ์ทุกหน้าเป็นรูปภาพเสมอ ไม่มีระดับ “เบา” แบบไม่สูญเสียคุณภาพของเครื่องมือบีบอัดโดยเฉพาะ',
    },
    ja: {
      titre: '複数のPDFを一度に処理する手順',
      intro:
        '「バッチ処理」ツールは、ドロップしたすべてのファイルに、同じ操作を適用します。1つずつ開く必要はなく、ダウンロードできる圧縮ファイルが返されます。',
      steps: [
        {
          titre: '処理するファイルをすべて送る',
          texte:
            '必要なだけPDFをドラッグしてください。このツールは、数量の上限を設けていません。',
        },
        {
          titre: '操作を1つだけ選ぶ',
          texte:
            '一覧には、圧縮、透かし、ページ番号、回転、保護、フラット化があります。バッチのすべてのファイルに、1回の処理で適用されるのは、操作1つだけです。',
        },
        {
          titre: '選んだ操作のオプションを調整する',
          texte:
            '選択に応じて、透かしならテキストと不透明度、回転なら角度、圧縮なら「バランス型」または「最高」のレベル、暗号化ならパスワードとその確認を設定します。確認は、2つの別々の欄で、1つにはなりません。',
        },
        {
          titre: '処理を始める',
          texte:
            '「N件のドキュメントを処理」をクリックします。各ファイルは、1つずつ順に処理され、進行状況のバーが表示されます。失敗したファイルは、ほかを止めることなく、名前とともに外されます。',
        },
        {
          titre: 'ファイルをダウンロードする',
          texte:
            '結果は、ファイルが1つだけでも、ZIPで届きます。処理できたファイルが1つもなければ、圧縮ファイルは作られず、代わりに失敗の一覧が表示されます。',
        },
      ],
      note: 'バッチ処理の圧縮は、必ずすべてのページを画像としてラスター化します。専用の「PDFを圧縮」ツールにある、劣化のない「軽め」のレベルは、提供されません。',
    },
    uk: {
      titre: 'Як обробити кілька PDF за один раз, крок за кроком',
      intro:
        'Інструмент «Пакет» застосовує ту саму операцію до всіх перетягнутих файлів, не відкриваючи їх по одному, і повертає архів, готовий до завантаження.',
      steps: [
        {
          titre: 'Перетягніть усі файли для обробки',
          texte:
            'Перетягніть стільки PDF, скільки потрібно: інструмент не накладає жодної стелі за кількістю.',
        },
        {
          titre: 'Оберіть одну операцію',
          texte:
            'Сітка пропонує «Стиснути», «Водяний знак», «Пронумерувати», «Повернути», «Захистити» чи «Звести шари». Одна операція застосовується до всіх файлів пакета за один прохід.',
        },
        {
          titre: 'Налаштуйте опції обраної операції',
          texte:
            'Залежно від вибору: текст і прозорість для водяного знака, кут для повороту, рівень «Збалансований» чи «Максимальний» для стиснення, або пароль і його підтвердження для шифрування: два окремі поля, ніколи одне.',
        },
        {
          titre: 'Запустіть обробку',
          texte:
            'Натисніть «Обробити N документів». Кожен файл обробляється один за одним, із індикатором прогресу; файл із помилкою відкидається й називається, не блокуючи інших.',
        },
        {
          titre: 'Завантажте архів',
          texte:
            'Результат надходить у вигляді ZIP, навіть якщо містить лише один файл. Якщо жоден файл не вдалося обробити, архів не створюється, а замість нього показується список невдач.',
        },
      ],
      note: 'Стиснення, застосоване «Пакетом», систематично растеризує всі сторінки в зображення: воно не пропонує рівня «Легкий» без втрат окремого інструмента «Стиснути».',
    },
    ko: {
      titre: '여러 PDF를 한 번에 처리하는 방법, 단계별 안내',
      intro:
        '「일괄 처리」 도구는 올린 모든 파일에 같은 작업을 하나씩 열지 않고 적용하고, 바로 내려받을 수 있는 압축 파일 하나를 돌려줍니다.',
      steps: [
        {
          titre: '처리할 파일을 모두 올리세요',
          texte:
            '필요한 만큼의 PDF를 끌어다 놓으세요. 도구는 수량에 제한을 두지 않습니다.',
        },
        {
          titre: '작업을 하나만 선택하세요',
          texte:
            '격자에서 압축, 워터마크, 번호 매기기, 회전, 보호, 평면화 중 고를 수 있습니다. 한 번의 처리로 일괄 처리의 모든 파일에 작업 하나만 적용됩니다.',
        },
        {
          titre: '선택한 작업의 옵션을 조정하세요',
          texte:
            '선택에 따라 다릅니다: 워터마크는 텍스트와 불투명도, 회전은 각도, 압축은 「균형」 또는 「최대」 수준, 암호화는 비밀번호와 확인입니다. 입력란은 하나가 아니라 항상 두 개입니다.',
        },
        {
          titre: '처리를 시작하세요',
          texte:
            '「문서 N개 처리하기」를 클릭하세요. 각 파일은 진행 표시줄과 함께 차례로 처리됩니다. 실패한 파일은 이름과 함께 따로 표시되며 나머지를 막지 않습니다.',
        },
        {
          titre: '파일을 내려받으세요',
          texte:
            '파일이 하나뿐이어도 결과는 ZIP으로 도착합니다. 처리할 수 있는 파일이 하나도 없으면 압축 파일은 만들어지지 않고 그 대신 실패 목록이 표시됩니다.',
        },
      ],
      note: '일괄 처리의 압축은 모든 페이지를 항상 이미지로 래스터화합니다. 전용 압축 도구의 무손실 「가볍게」 수준은 제공하지 않습니다.',
    },
    ru: {
      titre: 'Как обработать несколько PDF за один раз, шаг за шагом',
      intro:
        'Инструмент «Пакетная обработка» применяет одну и ту же операцию ко всем загруженным файлам, не открывая их по одному, и выдаёт архив, готовый к скачиванию.',
      steps: [
        {
          titre: 'Перетащите все файлы для обработки',
          texte:
            'Перетаскивайте столько PDF, сколько нужно: инструмент не накладывает никакого предела по количеству.',
        },
        {
          titre: 'Выберите одну операцию',
          texte:
            'Сетка предлагает «Сжать», «Водяной знак», «Нумеровать», «Повернуть», «Защитить» или «Свести слои». Одна операция применяется ко всем файлам пакета за один проход.',
        },
        {
          titre: 'Настройте параметры выбранной операции',
          texte:
            'В зависимости от выбора: текст и непрозрачность для водяного знака, угол для поворота, уровень «Сбалансированное» или «Максимальное» для сжатия либо пароль и его подтверждение для шифрования — два отдельных поля, а не одно.',
        },
        {
          titre: 'Запустите обработку',
          texte:
            'Нажмите «Обработать документы». Каждый файл обрабатывается по очереди, с индикатором хода выполнения; файл, при обработке которого произошла ошибка, отбрасывается и называется по имени, не блокируя остальные.',
        },
        {
          titre: 'Скачайте архив',
          texte:
            'Результат приходит в виде ZIP, даже если в нём всего один файл. Если ни один файл не удалось обработать, архив не создаётся, а вместо него показывается список сбоев.',
        },
      ],
      note: 'Сжатие, применяемое пакетной обработкой, систематически растеризует все страницы в изображения: оно не предлагает уровня «Лёгкий» без потерь, как отдельный инструмент «Сжать».',
    },
    zh: {
      titre: '如何一次处理多个 PDF，一步一步来',
      intro:
        '“批量处理”工具会对放入的所有文件，执行同一种操作，无需逐个打开，并交付一个可以下载的压缩包。',
      steps: [
        {
          titre: '放入所有要处理的文件',
          texte:
            '想拖放多少个 PDF 都可以：这个工具不对数量设定任何上限。',
        },
        {
          titre: '只选择一种操作',
          texte:
            '网格提供压缩、水印、页码、旋转、密码保护或拼合。一种操作会一次性应用到这一批中的所有文件。',
        },
        {
          titre: '设置所选操作的选项',
          texte:
            '视所选操作而定：水印需要文字和不透明度，旋转需要角度，压缩需要“均衡”或“最高”级别，加密则需要密码及其确认——是两个分开的输入框，绝不是一个。',
        },
        {
          titre: '开始处理',
          texte:
            '点击“处理这 N 个文档”。每个文件会逐个处理，并带有进度条；失败的文件会被剔除并点名指出，不会妨碍其他文件。',
        },
        {
          titre: '下载压缩包',
          texte:
            '结果以 ZIP 的形式交付，即使其中只有一个文件。如果没有任何文件被成功处理，就不会生成压缩包，而是显示失败清单。',
        },
      ],
      note: '“批量处理”中的压缩，一律会把所有页面栅格化为图像：它不提供专用的“压缩 PDF”工具中无损的“轻度”级别。',
    },
    pl: {
      titre: 'Jak przetworzyć kilka plików PDF naraz, krok po kroku',
      intro:
        'Narzędzie „Wsadowe” stosuje tę samą operację do wszystkich przesłanych plików, bez otwierania ich pojedynczo, i zwraca spakowany plik gotowy do pobrania.',
      steps: [
        {
          titre: 'Wyślij wszystkie pliki do przetworzenia',
          texte:
            'Przeciągnij tyle plików PDF, ile potrzebujesz: narzędzie nie narzuca żadnego limitu liczby.',
        },
        {
          titre: 'Wybierz jedną operację',
          texte:
            'Siatka oferuje Skompresuj, Znak wodny, Numeruj, Obróć, Zabezpiecz albo Spłaszcz. Tylko jedna operacja jest stosowana do wszystkich plików partii w jednym przebiegu.',
        },
        {
          titre: 'Dostosuj opcje wybranej operacji',
          texte:
            'Zależnie od wyboru: tekst i przezroczystość dla znaku wodnego, kąt dla obrotu, poziom Zrównoważona albo Maksymalna dla kompresji, albo hasło i potwierdzenie dla szyfrowania — dwa osobne pola, nigdy jedno.',
        },
        {
          titre: 'Rozpocznij przetwarzanie',
          texte:
            'Kliknij „Przetwórz N dokumentów”. Każdy plik jest przetwarzany po kolei, z paskiem postępu; plik z błędem jest odrzucany i nazwany, bez blokowania pozostałych.',
        },
        {
          titre: 'Pobierz plik',
          texte:
            'Wynik przychodzi jako ZIP, nawet jeśli zawiera tylko jeden plik. Jeśli żaden plik nie mógł zostać przetworzony, żaden spakowany plik nie powstaje, a w jego miejsce wyświetlana jest lista błędów.',
        },
      ],
      note: 'Kompresja stosowana przez narzędzie wsadowe systematycznie rasteryzuje wszystkie strony jako obraz: nie oferuje poziomu „Lekki” bez strat dedykowanego narzędzia Skompresuj.',
    },
    tr: {
      titre: 'Birden çok PDF tek seferde nasıl işlenir, adım adım',
      intro:
        '«Toplu İşlem» aracı, yüklenen tüm dosyalara aynı işlemi onları teker teker açmadan uygular ve indirmeye hazır bir arşiv verir.',
      steps: [
        {
          titre: 'İşlenecek tüm dosyaları yükleyin',
          texte:
            'İhtiyacınız kadar PDF’i sürükleyip bırakın: araç, dosya sayısına herhangi bir üst sınır koymaz.',
        },
        {
          titre: 'Tek bir işlem seçin',
          texte:
            'Izgara; Sıkıştır, Filigran, Numaralandır, Döndür, Koru veya Düzleştir seçeneklerini sunar. Toplu işteki tüm dosyalara, tek bir geçişte yalnızca bir işlem uygulanır.',
        },
        {
          titre: 'Seçtiğiniz işlemin seçeneklerini ayarlayın',
          texte:
            'Seçime göre: filigran için metin ve opaklık, döndürme için açı, sıkıştırma için Dengeli veya Maksimum düzey, ya da şifreleme için parola ve onayı — iki ayrı alan, asla tek bir alan değil.',
        },
        {
          titre: 'İşlemi başlatın',
          texte:
            '«N belgeyi işle» üzerine tıklayın. Her dosya, ilerleme çubuğuyla birbiri ardına işlenir; başarısız olan bir dosya diğerlerini engellemeden bir kenara ayrılır ve adıyla belirtilir.',
        },
        {
          titre: 'Arşivi indirin',
          texte:
            'Sonuç, tek bir dosya içerse bile ZIP biçiminde gelir. Hiçbir dosya işlenemezse hiçbir arşiv üretilmez ve yerine başarısız olanların listesi görüntülenir.',
        },
      ],
      note: 'Toplu İşlem tarafından uygulanan sıkıştırma, tüm sayfaları sistematik olarak görüntüye dönüştürür: özel Sıkıştır aracının kayıpsız «Hafif» düzeyini sunmaz.',
    },
    id: {
      titre: 'Cara memproses beberapa PDF sekaligus, langkah demi langkah',
      intro:
        'Alat «Lot» menerapkan operasi yang sama pada semua berkas yang diunggah, tanpa membukanya satu per satu, dan menghasilkan arsip siap diunduh.',
      steps: [
        {
          titre: 'Unggah semua berkas yang ingin diproses',
          texte:
            'Seret dan lepas sebanyak PDF yang diperlukan: tidak ada batas jumlah yang ditetapkan alat ini.',
        },
        {
          titre: 'Pilih satu operasi',
          texte:
            'Kisi menawarkan Kompresi, Tanda air, Penomoran, Rotasi, Perlindungan, atau Perataan. Satu operasi diterapkan pada semua berkas dalam kumpulan sekaligus.',
        },
        {
          titre: 'Atur opsi operasi yang dipilih',
          texte:
            'Sesuai pilihan: teks dan opasitas untuk tanda air, sudut untuk rotasi, tingkat Seimbang atau Maksimum untuk kompresi, atau kata sandi beserta konfirmasinya untuk enkripsi — dua kolom terpisah, tidak pernah hanya satu.',
        },
        {
          titre: 'Mulai pemrosesan',
          texte:
            'Klik «Proses N dokumen». Setiap berkas diproses satu demi satu, dengan bilah kemajuan; berkas yang gagal disingkirkan dan disebutkan namanya, tanpa menghalangi yang lain.',
        },
        {
          titre: 'Unduh arsipnya',
          texte:
            'Hasilnya tiba dalam bentuk ZIP, meskipun hanya berisi satu berkas. Jika tidak ada berkas yang berhasil diproses, tidak ada arsip yang dihasilkan dan daftar kegagalan ditampilkan sebagai gantinya.',
        },
      ],
      note:
        'Kompresi yang diterapkan oleh Lot selalu merasterisasi semua halaman menjadi gambar: fitur ini tidak menawarkan tingkat «Ringan» tanpa kehilangan kualitas seperti alat Kompresi khusus.',
    },
    nl: {
      titre: 'Hoe u meerdere PDF’s tegelijk verwerkt, stap voor stap',
      intro:
        'De tool «Batch» past dezelfde bewerking toe op alle ingevoerde bestanden, zonder ze één voor één te openen, en levert een gecomprimeerd bestand klaar om te downloaden.',
      steps: [
        {
          titre: 'Stuur alle te verwerken bestanden',
          texte:
            'Sleep zoveel PDF’s als u nodig hebt: de tool legt geen enkele limiet op aan het aantal.',
        },
        {
          titre: 'Kies één enkele bewerking',
          texte:
            'Het rooster biedt Comprimeren, Watermerk, Nummeren, Draaien, Beveiligen of Afvlakken. Slechts één bewerking wordt in één keer toegepast op alle bestanden van de batch.',
        },
        {
          titre: 'Pas de opties van de gekozen bewerking aan',
          texte:
            'Afhankelijk van de keuze: tekst en dekking voor een watermerk, hoek voor een rotatie, niveau Gebalanceerd of Maximaal voor een compressie, of wachtwoord en bevestiging voor een versleuteling — twee aparte velden, nooit één.',
        },
        {
          titre: 'Start de verwerking',
          texte:
            'Klik op «N documenten verwerken». Elk bestand wordt na elkaar verwerkt, met een voortgangsbalk; een mislukt bestand wordt verwijderd uit de lijst en benoemd, zonder de andere te blokkeren.',
        },
        {
          titre: 'Download het bestand',
          texte:
            'Het resultaat komt altijd als ZIP-bestand, ook als het maar één bestand bevat. Kan geen enkel bestand worden verwerkt, dan wordt geen ZIP-bestand geproduceerd en wordt in plaats daarvan de lijst met mislukkingen getoond.',
        },
      ],
      note:
        'De compressie die de batch toepast, rasteriseert systematisch alle pagina’s als afbeelding: het niveau «Licht (zonder verlies)» van de aparte Comprimeer-tool wordt hier niet aangeboden.',
    },
    vi: {
      titre: 'Cách xử lý nhiều PDF cùng lúc, từng bước',
      intro:
        'Công cụ "Theo lô" áp dụng cùng một thao tác cho tất cả các tệp đã thả vào, mà không cần mở từng tệp một, và trả về một tệp nén sẵn sàng để tải xuống.',
      steps: [
        {
          titre: 'Tải lên tất cả các tệp cần xử lý',
          texte:
            'Kéo thả bao nhiêu PDF tùy ý: công cụ không giới hạn số lượng.',
        },
        {
          titre: 'Chọn một thao tác duy nhất',
          texte:
            'Lưới lựa chọn gồm Nén, Hình mờ, Đánh số, Xoay, Bảo vệ hoặc Làm phẳng. Chỉ một thao tác được áp dụng cho tất cả các tệp trong lô, trong một lần xử lý.',
        },
        {
          titre: 'Chỉnh các tùy chọn của thao tác đã chọn',
          texte:
            'Tùy theo lựa chọn: văn bản và độ mờ đối với hình mờ, góc xoay đối với xoay, mức Cân bằng hoặc Tối đa đối với nén, hoặc mật khẩu và xác nhận mật khẩu đối với mã hóa — hai ô riêng biệt, không bao giờ chỉ một.',
        },
        {
          titre: 'Bắt đầu xử lý',
          texte:
            'Nhấp vào "Xử lý N tài liệu". Mỗi tệp được xử lý lần lượt, kèm thanh tiến trình; một tệp bị lỗi sẽ bị loại ra và được nêu tên, mà không chặn các tệp còn lại.',
        },
        {
          titre: 'Tải xuống tệp nén',
          texte:
            'Kết quả được trả về dưới dạng ZIP, ngay cả khi chỉ chứa một tệp duy nhất. Nếu không tệp nào được xử lý thành công, không có tệp nén nào được tạo ra và danh sách lỗi sẽ hiển thị thay vào đó.',
        },
      ],
      note: 'Tính năng nén của Theo lô luôn biến mọi trang thành hình ảnh: nó không có mức "Nhẹ" không mất dữ liệu như công cụ Nén riêng.',
    },
  },

  chaine: {
    fr: {
      titre: 'Comment créer une chaîne de traitement pour vos PDF, étape par étape',
      intro:
        'Une chaîne enregistre une suite d’opérations à appliquer, dans l’ordre, à un ensemble de PDF — utile pour répéter chaque semaine la même préparation de documents.',
      steps: [
        {
          titre: 'Partez d’une recette prête ou composez la vôtre',
          texte:
            'Choisissez « Archivage annuel », « Envoi à un client » ou « Nettoyage avant publication », ou ajoutez vous-même des étapes parmi les douze disponibles (les six du Lot, plus niveaux de gris, nettoyer, métadonnées, PDF/A, pages blanches et redresser).',
        },
        {
          titre: 'Réordonnez et réglez chaque étape',
          texte:
            'Utilisez les flèches pour monter ou descendre une étape, la croix pour la retirer, et réglez ses options propres juste en dessous d’elle. Une même étape peut apparaître plusieurs fois dans la recette.',
        },
        {
          titre: 'Respectez les deux règles d’ordre imposées',
          texte:
            '« Protéger » doit toujours être la dernière étape, et PDF/A ne peut pas cohabiter avec « Protéger » dans la même recette. VellumPDF bloque le lancement et l’explique tant que l’une des deux règles n’est pas respectée.',
        },
        {
          titre: 'Nommez les fichiers de sortie',
          texte:
            'Le motif de nom accepte les jetons {nom}, {n}, {date} et {chaine}, avec un aperçu qui se met à jour au fur et à mesure que vous tapez.',
        },
        {
          titre: 'Déposez les documents et lancez la recette',
          texte:
            'Glissez-déposez vos fichiers ou choisissez un dossier entier, puis cliquez sur « Lancer la recette sur N documents ». Un bouton Annuler reste disponible pendant le traitement.',
        },
        {
          titre: 'Téléchargez, ou enregistrez la recette pour la réutiliser',
          texte:
            'Un fichier qui échoue à une étape s’arrête net à celle-ci, sans passer les suivantes. La recette peut être enregistrée localement ou exportée en fichier, sans jamais y inclure un mot de passe.',
        },
      ],
      note: 'La reconnaissance de texte (OCR) n’existe pas comme étape de chaîne, trop lourde à répéter sur des dizaines de fichiers : passez vos scans par l’outil OCR dédié, avant ou après la recette.',
    },
    de: {
      titre: 'PDF-Verarbeitungskette erstellen: Schritt für Schritt',
      intro:
        'Eine Kette speichert eine Abfolge von Arbeitsschritten, die in dieser Reihenfolge auf mehrere PDF angewendet werden — praktisch, um jede Woche dieselbe Dokumentenaufbereitung zu wiederholen.',
      steps: [
        {
          titre: 'Starten Sie mit einem vorgefertigten Rezept oder stellen Sie Ihr eigenes zusammen',
          texte:
            'Wählen Sie «Jahresarchivierung», «Versand an eine Kundschaft» oder «Bereinigung vor Veröffentlichung», oder fügen Sie selbst Schritte aus den zwölf verfügbaren hinzu (die sechs aus dem Stapel, plus Graustufen, Bereinigen, Metadaten, PDF/A, Leere Seiten und Ausrichten).',
        },
        {
          titre: 'Ordnen Sie die Schritte und stellen Sie sie ein',
          texte:
            'Mit den Pfeilen verschieben Sie einen Schritt nach oben oder unten, mit dem Kreuz entfernen Sie ihn, und direkt darunter stellen Sie seine eigenen Optionen ein. Derselbe Schritt kann mehrfach im Rezept vorkommen.',
        },
        {
          titre: 'Beachten Sie die beiden vorgegebenen Reihenfolgeregeln',
          texte:
            '«Schützen» muss immer der letzte Schritt sein, und PDF/A kann nicht zusammen mit «Schützen» im selben Rezept stehen. VellumPDF blockiert den Start und erklärt es, solange eine der beiden Regeln nicht eingehalten wird.',
        },
        {
          titre: 'Benennen Sie die Ausgabedateien',
          texte:
            'Das Namensmuster akzeptiert die Platzhalter {nom}, {n}, {date} und {chaine}, mit einer Vorschau, die sich beim Tippen laufend aktualisiert.',
        },
        {
          titre: 'Legen Sie die Dokumente ab und starten Sie das Rezept',
          texte:
            'Ziehen Sie Ihre Dateien hinein oder wählen Sie einen ganzen Ordner, dann klicken Sie auf «Rezept auf N Dokumente anwenden». Während der Verarbeitung bleibt eine Abbrechen-Schaltfläche verfügbar.',
        },
        {
          titre: 'Laden Sie herunter, oder speichern Sie das Rezept für später',
          texte:
            'Eine Datei, die an einem Schritt scheitert, bricht dort ab, ohne die folgenden Schritte zu durchlaufen. Das Rezept kann lokal gespeichert oder als Datei exportiert werden, ohne dass je ein Passwort mitgespeichert wird.',
        },
      ],
      note: 'Die Texterkennung (OCR) gibt es nicht als Kettenschritt — zu aufwendig, um auf Dutzenden Dateien wiederholt zu werden: Führen Sie Ihre Scans vor oder nach dem Rezept durch das eigenständige OCR-Werkzeug.',
    },
    it: {
      titre: 'Come creare una catena di elaborazione per i suoi PDF, passo dopo passo',
      intro:
        'Una catena memorizza una sequenza di operazioni da applicare, in ordine, a un insieme di PDF — utile per ripetere ogni settimana la stessa preparazione di documenti.',
      steps: [
        {
          titre: 'Parta da una ricetta pronta o ne componga una propria',
          texte:
            'Scelga «Archiviazione annuale», «Invio a un cliente» o «Pulizia prima della pubblicazione», oppure aggiunga lei stesso passaggi tra i dodici disponibili (i sei del blocco, più scala di grigi, pulire, metadati, PDF/A, pagine bianche e raddrizzare).',
        },
        {
          titre: 'Riordini e regoli ogni passaggio',
          texte:
            'Usi le frecce per spostare un passaggio su o giù, la crocetta per rimuoverlo, e regoli le sue opzioni proprio sotto di esso. Lo stesso passaggio può comparire più volte nella ricetta.',
        },
        {
          titre: 'Rispetti le due regole d’ordine imposte',
          texte:
            '«Proteggere» deve sempre essere l’ultimo passaggio, e PDF/A non può convivere con «Proteggere» nella stessa ricetta. VellumPDF blocca l’avvio e lo spiega finché una delle due regole non è rispettata.',
        },
        {
          titre: 'Nomini i file di output',
          texte:
            'Il modello di nome accetta i segnaposto {nom}, {n}, {date} e {chaine}, con un’anteprima che si aggiorna man mano che digita.',
        },
        {
          titre: 'Depositi i documenti e avvii la ricetta',
          texte:
            'Trascini i suoi file o scelga un’intera cartella, poi clicchi su «Avvii la ricetta su N documenti». Un pulsante Annulla resta disponibile durante l’elaborazione.',
        },
        {
          titre: 'Scarichi, oppure salvi la ricetta per riusarla',
          texte:
            'Un file che fallisce a un passaggio si ferma esattamente lì, senza proseguire con i successivi. La ricetta può essere salvata localmente o esportata come file, senza mai includervi una password.',
        },
      ],
      note: 'Il riconoscimento del testo (OCR) non esiste come passaggio della catena, troppo pesante da ripetere su decine di file: passi le sue scansioni dallo strumento OCR dedicato, prima o dopo la ricetta.',
    },
    en: {
      titre: 'How to build a PDF processing chain, step by step',
      intro:
        'A chain stores a sequence of operations to run, in order, across a set of PDFs — handy for repeating the same document prep every week.',
      steps: [
        {
          titre: 'Start from a ready-made recipe or build your own',
          texte:
            'Pick “Yearly archiving”, “Sending to a client” or “Cleanup before publishing”, or add your own steps from the twelve available (the six from Batch, plus grayscale, sanitize, metadata, PDF/A, blank pages and straighten).',
        },
        {
          titre: 'Reorder and configure each step',
          texte:
            'Use the arrows to move a step up or down, the cross to remove it, and set its own options right below it. The same step can appear more than once in a recipe.',
        },
        {
          titre: 'Follow the two enforced ordering rules',
          texte:
            '“Protect” must always be the last step, and PDF/A cannot coexist with “Protect” in the same recipe. VellumPDF blocks the run and explains why until one of the two rules is met.',
        },
        {
          titre: 'Name the output files',
          texte:
            'The naming pattern accepts the tokens {nom}, {n}, {date} and {chaine}, with a live preview that updates as you type.',
        },
        {
          titre: 'Drop in the documents and run the recipe',
          texte:
            'Drag in your files or pick an entire folder, then click “Run the recipe on N documents”. A Cancel button stays available while it runs.',
        },
        {
          titre: 'Download, or save the recipe for later',
          texte:
            'A file that fails at a step stops right there, without moving on to the next ones. The recipe can be saved locally or exported as a file, never with a password included.',
        },
      ],
      note: 'Text recognition (OCR) does not exist as a chain step — too heavy to repeat across dozens of files: run your scans through the dedicated OCR tool, before or after the recipe.',
    },
    es: {
      titre: 'Cómo crear una cadena de procesamiento para sus PDF, paso a paso',
      intro:
        'Una cadena guarda una serie de operaciones para aplicar, en orden, a un conjunto de PDF — útil para repetir cada semana la misma preparación de documentos.',
      steps: [
        {
          titre: 'Parta de una receta ya lista o cree la suya',
          texte:
            'Elija «Archivado anual», «Envío a un cliente» o «Limpieza antes de publicar», o añada usted mismo pasos entre los doce disponibles (los seis del Lote, más escala de grises, limpiar, metadatos, PDF/A, páginas en blanco y enderezar).',
        },
        {
          titre: 'Reordene y ajuste cada paso',
          texte:
            'Use las flechas para subir o bajar un paso, la cruz para eliminarlo, y ajuste sus opciones propias justo debajo. Un mismo paso puede aparecer varias veces en la receta.',
        },
        {
          titre: 'Respete las dos reglas de orden impuestas',
          texte:
            '«Proteger» debe ser siempre el último paso, y PDF/A no puede coexistir con «Proteger» en la misma receta. VellumPDF bloquea el inicio y lo explica mientras no se cumpla una de las dos reglas.',
        },
        {
          titre: 'Nombre los archivos de salida',
          texte:
            'El patrón de nombre acepta los marcadores {nom}, {n}, {date} y {chaine}, con una vista previa que se actualiza a medida que escribe.',
        },
        {
          titre: 'Suba los documentos e inicie la receta',
          texte:
            'Arrastre sus archivos o elija una carpeta entera, y haga clic en «Ejecutar la receta en N documentos». Un botón Cancelar permanece disponible durante el procesamiento.',
        },
        {
          titre: 'Descargue, o guarde la receta para reutilizarla',
          texte:
            'Un archivo que falla en un paso se detiene ahí mismo, sin pasar a los siguientes. La receta puede guardarse localmente o exportarse como archivo, sin incluir nunca una contraseña.',
        },
      ],
      note: 'El reconocimiento de texto (OCR) no existe como paso de cadena, demasiado pesado para repetirlo en decenas de archivos: pase sus escaneos por la herramienta OCR dedicada, antes o después de la receta.',
    },
    pt: {
      titre: 'Como criar uma cadeia de processamento para os seus PDF, passo a passo',
      intro:
        'Uma cadeia guarda uma série de operações a aplicar, em ordem, a um conjunto de PDF — útil para repetir toda semana a mesma preparação de documentos.',
      steps: [
        {
          titre: 'Parta de uma receita pronta ou crie a sua',
          texte:
            'Escolha «Arquivamento anual», «Envio a um cliente» ou «Limpeza antes de publicar», ou acrescente você mesmo etapas entre as doze disponíveis (as seis do Lote, mais tons de cinza, limpar, metadados, PDF/A, páginas em branco e endireitar).',
        },
        {
          titre: 'Reordene e ajuste cada etapa',
          texte:
            'Use as setas para subir ou descer uma etapa, o X para excluí-la, e ajuste as opções próprias dela logo abaixo. Uma mesma etapa pode aparecer várias vezes na receita.',
        },
        {
          titre: 'Respeite as duas regras de ordem impostas',
          texte:
            '«Proteger» deve ser sempre a última etapa, e PDF/A não pode coexistir com «Proteger» na mesma receita. O VellumPDF bloqueia o início e explica enquanto uma das duas regras não for cumprida.',
        },
        {
          titre: 'Dê nome aos arquivos de saída',
          texte:
            'O padrão de nome aceita os marcadores {nom}, {n}, {date} e {chaine}, com uma pré-visualização que se atualiza à medida que você digita.',
        },
        {
          titre: 'Envie os documentos e inicie a receita',
          texte:
            'Arraste os seus arquivos ou escolha uma pasta inteira, e clique em «Executar a receita em N documentos». Um botão Cancelar continua disponível durante o processamento.',
        },
        {
          titre: 'Baixe, ou guarde a receita para reutilizá-la',
          texte:
            'Um arquivo que falha em uma etapa para ali mesmo, sem passar às seguintes. A receita pode ser guardada localmente ou exportada como arquivo, sem nunca incluir uma senha.',
        },
      ],
      note: 'O reconhecimento de texto (OCR) não existe como etapa de cadeia, pesado demais para repetir em dezenas de arquivos: passe as suas digitalizações pela ferramenta de OCR dedicada, antes ou depois da receita.',
    },
    hi: {
      titre: 'अपनी PDF के लिए प्रोसेसिंग चेन कैसे बनाएँ, चरण-दर-चरण',
      intro:
        'चेन क्रियाओं की एक शृंखला सहेजती है, जिसे PDF के किसी सेट पर क्रम से लागू किया जाता है — हर हफ़्ते दस्तावेज़ों की वही तैयारी दोहराने के लिए उपयोगी।',
      steps: [
        {
          titre: 'तैयार रेसिपी से शुरू करें या अपनी बनाएँ',
          texte:
            '“वार्षिक संग्रह”, “ग्राहक को भेजना” या “प्रकाशन से पहले सफ़ाई” चुनें, या उपलब्ध बारह चरणों में से खुद चरण जोड़ें (बैच के छह, साथ में ग्रेस्केल, साफ़ करें, मेटाडेटा, PDF/A, खाली पृष्ठ और सीधा करें)।',
        },
        {
          titre: 'हर चरण का क्रम बदलें और उसे ठीक करें',
          texte:
            'किसी चरण को ऊपर या नीचे ले जाने के लिए तीरों का, हटाने के लिए क्रॉस का इस्तेमाल करें, और उसके अपने विकल्प ठीक उसके नीचे तय करें। एक ही चरण रेसिपी में कई बार आ सकता है।',
        },
        {
          titre: 'दो तयशुदा क्रम-नियमों का पालन करें',
          texte:
            '“सुरक्षित करें” हमेशा आख़िरी चरण होना चाहिए, और PDF/A एक ही रेसिपी में “सुरक्षित करें” के साथ नहीं रह सकता। जब तक इनमें से कोई नियम टूटा रहता है, VellumPDF शुरू करना रोक देता है और कारण बताता है।',
        },
        {
          titre: 'आउटपुट फ़ाइलों के नाम तय करें',
          texte:
            'नाम का पैटर्न {nom}, {n}, {date} और {chaine} टोकन स्वीकार करता है, एक प्रीव्यू के साथ जो आपके लिखते-लिखते अपडेट होता रहता है।',
        },
        {
          titre: 'दस्तावेज़ छोड़ें और रेसिपी चलाएँ',
          texte:
            'अपनी फ़ाइलें खींचकर छोड़ें या पूरा फ़ोल्डर चुनें, फिर “N दस्तावेज़ों पर रेसिपी चलाएँ” पर क्लिक करें। प्रोसेसिंग के दौरान रद्द करने का बटन उपलब्ध रहता है।',
        },
        {
          titre: 'डाउनलोड करें, या रेसिपी को दोबारा इस्तेमाल के लिए सहेजें',
          texte:
            'जो फ़ाइल किसी चरण पर विफल होती है, वह वहीं रुक जाती है, अगले चरणों से गुज़रे बिना। रेसिपी स्थानीय रूप से सहेजी या फ़ाइल के रूप में एक्सपोर्ट की जा सकती है, जिसमें पासवर्ड कभी शामिल नहीं होता।',
        },
      ],
      note: 'टेक्स्ट पहचान (OCR) चेन के चरण के रूप में नहीं है, दर्जनों फ़ाइलों पर दोहराने के लिए बहुत भारी: अपने स्कैन रेसिपी से पहले या बाद में समर्पित OCR टूल से गुज़ारें।',
    },
    ar: {
      titre: 'كيف تنشئ سلسلة معالجة لملفات PDF، خطوة بخطوة',
      intro:
        'تسجّل السلسلة مجموعة عمليات تُطبَّق، بالترتيب، على مجموعة من ملفات PDF — وهي مفيدة لتكرار تجهيز المستندات نفسه كل أسبوع.',
      steps: [
        {
          titre: 'انطلق من وصفة جاهزة أو ألّف وصفتك',
          texte:
            'اختر «أرشفة سنوية» أو «إرسال إلى عميل» أو «تنظيف قبل النشر»، أو أضف خطوات بنفسك من بين الاثنتي عشرة المتاحة (الست الخاصة بالمعالجة الدفعية، إضافة إلى تدرجات الرمادي والتنظيف والبيانات الوصفية وPDF/A والصفحات الفارغة وتصحيح الاتجاه).',
        },
        {
          titre: 'أعد ترتيب كل خطوة واضبطها',
          texte:
            'استخدم الأسهم لتحريك خطوة لأعلى أو لأسفل، والعلامة × لإزالتها، واضبط خياراتها الخاصة تحتها مباشرة. ويمكن أن تظهر الخطوة نفسها عدة مرات في الوصفة.',
        },
        {
          titre: 'التزم بقاعدتي الترتيب المفروضتين',
          texte:
            'يجب أن تكون «الحماية» الخطوة الأخيرة دائمًا، ولا يمكن أن يجتمع PDF/A مع «الحماية» في الوصفة نفسها. ويمنع VellumPDF البدء ويشرح السبب ما دامت إحدى القاعدتين غير مراعاة.',
        },
        {
          titre: 'سمِّ الملفات الناتجة',
          texte:
            'يقبل نمط الاسم الرموز {nom} و{n} و{date} و{chaine}، مع معاينة تتحدث أثناء الكتابة.',
        },
        {
          titre: 'أفلت المستندات وشغّل الوصفة',
          texte:
            'اسحب ملفاتك وأفلتها أو اختر مجلدًا كاملًا، ثم انقر على «تشغيل الوصفة على N مستندات». ويبقى الزر «إلغاء» متاحًا أثناء المعالجة.',
        },
        {
          titre: 'نزّل، أو احفظ الوصفة لإعادة استخدامها',
          texte:
            'الملف الذي يفشل عند خطوة يتوقف عندها فورًا، دون المرور بالخطوات التالية. ويمكن حفظ الوصفة محليًا أو تصديرها كملف، دون أن تتضمن كلمة مرور أبدًا.',
        },
      ],
      note: 'لا يوجد التعرّف على النص (OCR) كخطوة في السلسلة، فهو ثقيل جدًا بحيث لا يصح تكراره على عشرات الملفات: مرّر مسوحاتك الضوئية عبر أداة OCR المخصصة، قبل الوصفة أو بعدها.',
    },
    th: {
      titre: 'วิธีสร้างสายการประมวลผลสำหรับ PDF ของคุณทีละขั้นตอน',
      intro:
        'สายการประมวลผลบันทึกชุดการดำเนินการที่ใช้ตามลำดับกับ PDF หลายไฟล์ มีประโยชน์เมื่อต้องเตรียมเอกสารแบบเดิมซ้ำทุกสัปดาห์',
      steps: [
        {
          titre: 'เริ่มจากสูตรสำเร็จรูปหรือประกอบสูตรของคุณเอง',
          texte:
            'เลือก “เก็บถาวรประจำปี” “ส่งให้ลูกค้า” หรือ “ทำความสะอาดก่อนเผยแพร่” หรือเพิ่มขั้นตอนเองจากสิบสองขั้นตอนที่มี (หกขั้นตอนของชุด รวมระดับสีเทา ล้างข้อมูลอันตราย เมทาดาทา PDF/A หน้าว่าง และปรับให้ตรง)',
        },
        {
          titre: 'จัดลำดับใหม่และตั้งค่าแต่ละขั้นตอน',
          texte:
            'ใช้ลูกศรเลื่อนขั้นตอนขึ้นหรือลง กากบาทนำออก และตั้งค่าตัวเลือกของขั้นตอนนั้นไว้ใต้ขั้นตอนนั้นโดยตรง ขั้นตอนเดียวกันปรากฏหลายครั้งในสูตรได้',
        },
        {
          titre: 'ปฏิบัติตามกฎลำดับสองข้อที่กำหนด',
          texte:
            '“ป้องกัน” ต้องเป็นขั้นตอนสุดท้ายเสมอ และ PDF/A อยู่ร่วมกับ “ป้องกัน” ในสูตรเดียวกันไม่ได้ VellumPDF บล็อกการเริ่มและอธิบายเหตุผล ตราบที่ยังไม่ปฏิบัติตามกฎข้อใดข้อหนึ่ง',
        },
        {
          titre: 'ตั้งชื่อไฟล์ผลลัพธ์',
          texte:
            'รูปแบบชื่อรับโทเค็น {nom}, {n}, {date} และ {chaine} พร้อมตัวอย่างที่อัปเดตตามที่คุณพิมพ์',
        },
        {
          titre: 'วางเอกสารและเริ่มสูตร',
          texte:
            'ลากไฟล์มาวางหรือเลือกทั้งโฟลเดอร์ แล้วคลิก “เริ่มใช้สูตรกับ N เอกสาร” ปุ่มยกเลิกยังใช้ได้ระหว่างการประมวลผล',
        },
        {
          titre: 'ดาวน์โหลด หรือบันทึกสูตรไว้ใช้ซ้ำ',
          texte:
            'ไฟล์ที่ล้มเหลวในขั้นตอนใดจะหยุดที่ขั้นตอนนั้นทันที โดยไม่ผ่านขั้นตอนถัดไป สูตรบันทึกไว้ในเครื่องหรือส่งออกเป็นไฟล์ได้ โดยไม่รวมรหัสผ่านเลย',
        },
      ],
      note: 'การรู้จำข้อความ (OCR) ไม่มีเป็นขั้นตอนของสายการประมวลผล เพราะหนักเกินกว่าจะทำซ้ำกับไฟล์หลายสิบไฟล์ โปรดนำภาพสแกนของคุณไปผ่านเครื่องมือ OCR โดยเฉพาะ ก่อนหรือหลังสูตร',
    },
    ja: {
      titre: 'PDFの処理チェーンを作る手順',
      intro:
        'チェーンは、一連の操作を、一組のPDFに順番に適用するために、保存しておく仕組みです。毎週同じ書類の準備を繰り返すときに役立ちます。',
      steps: [
        {
          titre: '用意されたレシピから始めるか、自分で作る',
          texte:
            '「年次アーカイブ」「顧客への送付」「公開前のクリーンアップ」から選ぶか、12の工程（バッチ処理の6つに、グレースケール、クリーンアップ、メタデータ、PDF/A、白紙ページ、傾き補正を加えたもの）から、自分で工程を追加します。',
        },
        {
          titre: '各工程を並べ替えて、調整する',
          texte:
            '矢印で工程を上下に動かし、×印で削除し、そのすぐ下で、工程ごとのオプションを調整します。同じ工程が、1つのレシピに何度も現れてもかまいません。',
        },
        {
          titre: '課される2つの順序の規則を守る',
          texte:
            '「保護」は、必ず最後の工程にしてください。また、PDF/Aと「保護」は、同じレシピに共存できません。どちらかの規則が守られていない間、VellumPDFは、開始をブロックし、理由を説明します。',
        },
        {
          titre: '出力ファイルに名前を付ける',
          texte:
            '名前のパターンには、{nom}、{n}、{date}、{chaine}のプレースホルダーが使え、入力するにつれて更新されるプレビューが表示されます。',
        },
        {
          titre: 'ドキュメントを送って、レシピを開始する',
          texte:
            'ファイルをドラッグするか、フォルダーごと選び、「N件のドキュメントにレシピを実行」をクリックします。処理中も、キャンセルボタンが使えます。',
        },
        {
          titre: 'ダウンロードする、またはレシピを保存して再利用する',
          texte:
            '工程で失敗したファイルは、そこで止まり、あとの工程には進みません。レシピは、ローカルに保存することも、ファイルとして書き出すこともでき、パスワードが含まれることは決してありません。',
        },
      ],
      note: '文字認識（OCR）は、チェーンの工程としては存在しません。数十個のファイルに繰り返すには重すぎるためです。スキャンした書類は、レシピの前後どちらかで、専用のOCRツールに通してください。',
    },
    uk: {
      titre: 'Як створити ланцюг обробки для Ваших PDF, крок за кроком',
      intro:
        'Ланцюг зберігає послідовність операцій, які застосовуються по порядку до набору PDF: корисно, щоб щотижня повторювати ту саму підготовку документів.',
      steps: [
        {
          titre: 'Почніть із готового рецепта або складіть власний',
          texte:
            'Оберіть «Річне архівування», «Надсилання клієнтові» чи «Очищення перед публікацією» або самі додайте кроки з дванадцяти доступних (шість із «Пакета», а також відтінки сірого, очищення, метадані, PDF/A, порожні сторінки та вирівнювання).',
        },
        {
          titre: 'Змініть порядок і налаштуйте кожен крок',
          texte:
            'Скористайтеся стрілками, щоб підняти чи опустити крок, хрестиком, щоб його прибрати, і налаштуйте його власні опції безпосередньо під ним. Той самий крок може зʼявлятися в рецепті кілька разів.',
        },
        {
          titre: 'Дотримуйтеся двох обовʼязкових правил порядку',
          texte:
            '«Захистити» завжди має бути останнім кроком, а PDF/A не може співіснувати із «Захистити» в тому самому рецепті. VellumPDF блокує запуск і пояснює це, доки одне з двох правил не дотримано.',
        },
        {
          titre: 'Назвіть вихідні файли',
          texte:
            'Шаблон імені приймає мітки {nom}, {n}, {date} і {chaine}, із попереднім переглядом, що оновлюється в міру введення.',
        },
        {
          titre: 'Перетягніть документи й запустіть рецепт',
          texte:
            'Перетягніть Ваші файли або оберіть цілу папку, а потім натисніть «Виконати рецепт на N документах». Кнопка «Скасувати» залишається доступною під час обробки.',
        },
        {
          titre: 'Завантажте або збережіть рецепт, щоб використати його повторно',
          texte:
            'Файл, що зазнає невдачі на якомусь кроці, зупиняється на ньому, не проходячи наступних. Рецепт можна зберегти локально або експортувати у файл, ніколи не включаючи до нього пароль.',
        },
      ],
      note: 'Розпізнавання тексту (OCR) не існує як крок ланцюга: воно надто важке, щоб повторювати його на десятках файлів. Пропустіть Ваші скани через окремий інструмент OCR, до або після рецепта.',
    },
    ko: {
      titre: 'PDF 처리 체인을 만드는 방법, 단계별 안내',
      intro:
        '체인은 PDF 묶음에 순서대로 적용할 일련의 작업을 저장합니다. 매주 같은 문서 준비 작업을 반복할 때 유용합니다.',
      steps: [
        {
          titre: '준비된 레시피에서 시작하거나 직접 만드세요',
          texte:
            '「연간 보관」, 「고객에게 보내기」, 「게시 전 정리」를 선택하거나, 사용할 수 있는 열두 단계 중에서 직접 단계를 추가하세요(일괄 처리의 여섯 가지에 회색조, 정리, 메타데이터, PDF/A, 빈 페이지, 방향 바로잡기가 더해집니다).',
        },
        {
          titre: '각 단계의 순서를 바꾸고 조정하세요',
          texte:
            '화살표로 단계를 위나 아래로 옮기고, X로 삭제하며, 바로 아래에서 단계의 옵션을 조정하세요. 같은 단계가 레시피에 여러 번 나타날 수 있습니다.',
        },
        {
          titre: '두 가지 순서 규칙을 지키세요',
          texte:
            '「보호」는 항상 마지막 단계여야 하며, PDF/A는 같은 레시피에서 「보호」와 함께 있을 수 없습니다. 두 규칙 중 하나라도 지켜지지 않으면 VellumPDF가 시작을 막고 이유를 설명합니다.',
        },
        {
          titre: '출력 파일의 이름을 정하세요',
          texte:
            '이름 패턴은 {nom}, {n}, {date}, {chaine} 표시자를 받으며, 입력하는 대로 갱신되는 미리보기가 제공됩니다.',
        },
        {
          titre: '문서를 올리고 레시피를 시작하세요',
          texte:
            '파일을 끌어다 놓거나 폴더 전체를 선택한 다음 「문서 N개에 레시피 실행」을 클릭하세요. 처리하는 동안 취소 버튼을 계속 사용할 수 있습니다.',
        },
        {
          titre: '내려받거나, 다시 쓰도록 레시피를 저장하세요',
          texte:
            '단계 하나에서 실패한 파일은 그 자리에서 멈추고 다음 단계로 넘어가지 않습니다. 레시피는 로컬에 저장하거나 파일로 내보낼 수 있으며, 비밀번호는 절대 포함되지 않습니다.',
        },
      ],
      note: '텍스트 인식(OCR)은 수십 개의 파일에 반복하기에는 너무 무거워 체인의 단계로 존재하지 않습니다. 스캔한 문서는 레시피의 앞이나 뒤에서 전용 OCR 도구로 처리하세요.',
    },
    ru: {
      titre: 'Как создать цепочку обработки для ваших PDF, шаг за шагом',
      intro:
        'Цепочка сохраняет последовательность операций, которые применяются по порядку к набору PDF, — полезно, чтобы каждую неделю повторять одну и ту же подготовку документов.',
      steps: [
        {
          titre: 'Начните с готового рецепта или составьте свой',
          texte:
            'Выберите «Годовое архивирование», «Отправка клиенту» или «Очистка перед публикацией» либо добавьте шаги сами из двенадцати доступных (шесть из пакетной обработки плюс оттенки серого, очистка, метаданные, PDF/A, пустые страницы и выравнивание).',
        },
        {
          titre: 'Переставьте и настройте каждый шаг',
          texte:
            'Используйте стрелки, чтобы поднять или опустить шаг, крестик, чтобы убрать его, и настройте его собственные параметры прямо под ним. Один и тот же шаг может встречаться в рецепте несколько раз.',
        },
        {
          titre: 'Соблюдайте два обязательных правила порядка',
          texte:
            '«Защитить» всегда должно быть последним шагом, а PDF/A не может сочетаться с «Защитить» в одном рецепте. VellumPDF блокирует запуск и объясняет причину, пока одно из двух правил не соблюдено.',
        },
        {
          titre: 'Назовите выходные файлы',
          texte:
            'Шаблон имени принимает метки {nom}, {n}, {date} и {chaine}, с предварительным просмотром, который обновляется по мере ввода.',
        },
        {
          titre: 'Загрузите документы и запустите рецепт',
          texte:
            'Перетащите ваши файлы или выберите папку целиком, затем нажмите «Запустить рецепт для документов». Во время обработки доступна кнопка «Отмена».',
        },
        {
          titre: 'Скачайте или сохраните рецепт, чтобы использовать его снова',
          texte:
            'Файл, на котором какой-либо шаг завершился ошибкой, останавливается на нём и не проходит следующие. Рецепт можно сохранить локально или экспортировать в файл, никогда не включая в него пароль.',
        },
      ],
      note: 'Распознавания текста (OCR) как шага цепочки нет: оно слишком тяжёлое, чтобы повторять его на десятках файлов; пропускайте сканы через отдельный инструмент OCR — до или после рецепта.',
    },
    zh: {
      titre: '如何为您的 PDF 创建处理流程，一步一步来',
      intro:
        '处理流程会记录一系列按顺序应用到一组 PDF 上的操作——适合每周重复同样的文档准备工作。',
      steps: [
        {
          titre: '从现成的配方出发，或自己组合',
          texte:
            '选择“年度归档”“发送给客户”或“发布前清理”，也可以自己从十二个可用的步骤中添加（批量处理的六个，加上灰度、清理、元数据、PDF/A、空白页和校正）。',
        },
        {
          titre: '调整顺序并设置每个步骤',
          texte:
            '用箭头上移或下移一个步骤，用叉号移除它，并在它的正下方设置它自己的选项。同一个步骤可以在配方中出现多次。',
        },
        {
          titre: '遵守规定的两条顺序规则',
          texte:
            '“密码保护”必须始终是最后一步，而且在同一个配方中，PDF/A 不能与“密码保护”并存。只要这两条规则中有一条没有遵守，VellumPDF 就会阻止运行，并作出说明。',
        },
        {
          titre: '为输出文件命名',
          texte:
            '名称模式接受 {nom}、{n}、{date} 和 {chaine} 这几个占位符，预览会随着您的输入而更新。',
        },
        {
          titre: '放入文档，并运行配方',
          texte:
            '拖放您的文件，或选择一整个文件夹，然后点击“对 N 个文档运行配方”。处理期间，始终可以使用“取消”按钮。',
        },
        {
          titre: '下载，或保存配方以便再次使用',
          texte:
            '某个文件在某一步失败，就会在这一步当场停下，不再进行后面的步骤。配方可以保存在本地，也可以导出为文件，其中绝不会包含密码。',
        },
      ],
      note: '文字识别（OCR）不作为流程的步骤，因为在几十个文件上重复运行太耗资源：请在配方之前或之后，把您的扫描件交给专门的 OCR 工具处理。',
    },
    pl: {
      titre: 'Jak utworzyć łańcuch przetwarzania dla swoich plików PDF, krok po kroku',
      intro:
        'Łańcuch przechowuje serię operacji do zastosowania, po kolei, do zestawu plików PDF — przydatne, aby co tydzień powtarzać to samo przygotowanie dokumentów.',
      steps: [
        {
          titre: 'Zacznij od gotowego przepisu albo utwórz własny',
          texte:
            'Wybierz „Archiwizacja roczna”, „Wysyłka do klienta” albo „Czyszczenie przed publikacją”, albo samodzielnie dodaj kroki spośród dwunastu dostępnych (sześć z narzędzia wsadowego, plus odcienie szarości, czyszczenie, metadane, PDF/A, puste strony i wyprostowanie).',
        },
        {
          titre: 'Zmień kolejność i dostosuj każdy krok',
          texte:
            'Użyj strzałek, aby przesunąć krok w górę lub w dół, X, aby go usunąć, i dostosuj jego własne opcje tuż poniżej. Ten sam krok może pojawić się w przepisie kilka razy.',
        },
        {
          titre: 'Przestrzegaj dwóch narzuconych reguł kolejności',
          texte:
            '„Zabezpiecz” musi być zawsze ostatnim krokiem, a PDF/A nie może współistnieć z „Zabezpiecz” w tym samym przepisie. VellumPDF blokuje rozpoczęcie i wyjaśnia, dopóki jedna z dwóch reguł nie zostanie spełniona.',
        },
        {
          titre: 'Nadaj nazwę plikom wyjściowym',
          texte:
            'Wzorzec nazwy akceptuje znaczniki {nom}, {n}, {date} i {chaine}, z podglądem aktualizującym się w miarę pisania.',
        },
        {
          titre: 'Wyślij dokumenty i uruchom przepis',
          texte:
            'Przeciągnij swoje pliki albo wybierz cały folder, a następnie kliknij „Uruchom przepis na N dokumentach”. Przycisk Anuluj pozostaje dostępny podczas przetwarzania.',
        },
        {
          titre: 'Pobierz albo zachowaj przepis do ponownego użycia',
          texte:
            'Plik, który zawodzi na jakimś kroku, zatrzymuje się właśnie tam, nie przechodząc do kolejnych. Przepis można zachować lokalnie albo wyeksportować jako plik, nigdy nie zawierając hasła.',
        },
      ],
      note: 'Rozpoznawanie tekstu (OCR) nie istnieje jako krok łańcucha, zbyt obciążające, by powtarzać je dla dziesiątek plików: przepuść swoje skany przez dedykowane narzędzie OCR, przed lub po przepisie.',
    },
    tr: {
      titre: 'PDF’leriniz için bir işlem zinciri nasıl oluşturulur, adım adım',
      intro:
        'Bir zincir, bir PDF grubuna sırayla uygulanacak işlemler dizisini kaydeder — her hafta aynı belge hazırlığını tekrarlamak için kullanışlıdır.',
      steps: [
        {
          titre: 'Hazır bir tarifle başlayın veya kendi tarifinizi oluşturun',
          texte:
            '«Yıllık arşivleme», «Müşteriye gönderim» veya «Yayından önce temizlik» seçeneklerinden birini seçin, ya da mevcut on iki adım arasından kendiniz ekleyin (Toplu İşlem’deki altı adım, artı gri tonlama, temizleme, üst veriler, PDF/A, boş sayfalar ve doğrultma).',
        },
        {
          titre: 'Her adımı yeniden sıralayın ve ayarlayın',
          texte:
            'Bir adımı yukarı veya aşağı taşımak için okları, kaldırmak için çarpı işaretini kullanın ve kendi seçeneklerini hemen altında ayarlayın. Aynı adım tarifte birden çok kez görünebilir.',
        },
        {
          titre: 'Uygulanan iki sıralama kuralına uyun',
          texte:
            '«Koru» her zaman son adım olmalıdır ve PDF/A, aynı tarifte «Koru» ile bir arada bulunamaz. Bu iki kuraldan biri sağlanmadığı sürece VellumPDF başlatmayı engeller ve nedenini açıklar.',
        },
        {
          titre: 'Çıktı dosyalarını adlandırın',
          texte:
            'Adlandırma kalıbı {nom}, {n}, {date} ve {chaine} jetonlarını kabul eder; siz yazdıkça güncellenen bir önizleme eşlik eder.',
        },
        {
          titre: 'Belgeleri yükleyin ve tarifi başlatın',
          texte:
            'Dosyalarınızı sürükleyip bırakın veya bütün bir klasör seçin, ardından «Tarifi N belgede çalıştır» üzerine tıklayın. İşlem sürerken bir İptal düğmesi kullanılabilir kalır.',
        },
        {
          titre: 'İndirin veya tarifi yeniden kullanmak üzere kaydedin',
          texte:
            'Bir adımda başarısız olan dosya tam orada durur, sonraki adımlara geçmez. Tarif, hiçbir zaman bir parola içermeden yerel olarak kaydedilebilir veya dosya olarak dışa aktarılabilir.',
        },
      ],
      note: 'Metin tanıma (OCR), düzinelerce dosyada tekrarlamak için fazla ağır olduğundan bir zincir adımı olarak bulunmaz: taramalarınızı tarifin öncesinde veya sonrasında özel OCR aracından geçirin.',
    },
    id: {
      titre: 'Cara membuat rantai pemrosesan untuk PDF Anda, langkah demi langkah',
      intro:
        'Sebuah rantai menyimpan serangkaian operasi yang diterapkan, secara berurutan, pada sekumpulan PDF — berguna untuk mengulang persiapan dokumen yang sama setiap minggu.',
      steps: [
        {
          titre: 'Mulai dari resep siap pakai atau susun resep Anda sendiri',
          texte:
            'Pilih «Pengarsipan tahunan», «Pengiriman ke klien», atau «Pembersihan sebelum publikasi», atau tambahkan sendiri langkah-langkah dari dua belas yang tersedia (enam dari Lot, ditambah skala abu-abu, bersihkan, metadata, PDF/A, halaman kosong, dan luruskan).',
        },
        {
          titre: 'Susun ulang dan atur setiap langkah',
          texte:
            'Gunakan panah untuk menaikkan atau menurunkan sebuah langkah, tanda silang untuk menghapusnya, dan atur opsinya sendiri tepat di bawahnya. Langkah yang sama dapat muncul beberapa kali dalam resep.',
        },
        {
          titre: 'Patuhi dua aturan urutan yang diwajibkan',
          texte:
            '«Lindungi» harus selalu menjadi langkah terakhir, dan PDF/A tidak dapat digabung dengan «Lindungi» dalam resep yang sama. VellumPDF memblokir peluncuran dan menjelaskannya selama salah satu dari kedua aturan ini belum dipatuhi.',
        },
        {
          titre: 'Beri nama berkas keluaran',
          texte:
            'Pola nama menerima token {nom}, {n}, {date}, dan {chaine}, dengan pratinjau yang diperbarui seiring Anda mengetik.',
        },
        {
          titre: 'Unggah dokumen dan jalankan resep',
          texte:
            'Seret dan lepas berkas Anda atau pilih seluruh folder, lalu klik «Jalankan resep pada N dokumen». Tombol Batalkan tetap tersedia selama pemrosesan.',
        },
        {
          titre: 'Unduh, atau simpan resep untuk digunakan kembali',
          texte:
            'Berkas yang gagal pada suatu langkah langsung berhenti di situ, tanpa melalui langkah berikutnya. Resep dapat disimpan secara lokal atau diekspor sebagai berkas, tanpa pernah menyertakan kata sandi di dalamnya.',
        },
      ],
      note:
        'Pengenalan teks (OCR) tidak tersedia sebagai langkah rantai, karena terlalu berat untuk diulang pada puluhan berkas: jalankan hasil pindai Anda melalui alat OCR khusus, sebelum atau sesudah resep.',
    },
    nl: {
      titre: 'Hoe u een verwerkingsketen voor uw PDF’s maakt, stap voor stap',
      intro:
        'Een keten bewaart een reeks bewerkingen die in volgorde worden toegepast op een set PDF’s — handig om elke week dezelfde documentvoorbereiding te herhalen.',
      steps: [
        {
          titre: 'Vertrek van een kant-en-klaar recept of maak uw eigen recept',
          texte:
            'Kies «Jaarlijkse archivering», «Verzending naar een klant» of «Opschonen vóór publicatie», of voeg zelf stappen toe uit de twaalf beschikbare (de zes van de batch, plus grijswaarden, opschonen, metagegevens, PDF/A, lege pagina’s en rechtzetten).',
        },
        {
          titre: 'Herorden en pas elke stap aan',
          texte:
            'Gebruik de pijlen om een stap omhoog of omlaag te zetten, het kruisje om deze te verwijderen, en pas de eigen opties eronder aan. Dezelfde stap kan meerdere keren in het recept voorkomen.',
        },
        {
          titre: 'Respecteer de twee opgelegde volgorderegels',
          texte:
            '«Beveiligen» moet altijd de laatste stap zijn, en PDF/A kan niet samen met «Beveiligen» in hetzelfde recept voorkomen. VellumPDF blokkeert de start en legt uit zolang een van de twee regels niet wordt nageleefd.',
        },
        {
          titre: 'Geef de uitvoerbestanden een naam',
          texte:
            'Het naampatroon accepteert de plaatshouders {nom}, {n}, {date} en {chaine}, met een voorvertoning die wordt bijgewerkt terwijl u typt.',
        },
        {
          titre: 'Stuur de documenten en start het recept',
          texte:
            'Sleep uw bestanden of kies een hele map, en klik op «Recept uitvoeren op N documenten». Een knop Annuleren blijft beschikbaar tijdens de verwerking.',
        },
        {
          titre: 'Download, of bewaar het recept om het opnieuw te gebruiken',
          texte:
            'Een bestand dat bij een stap mislukt, stopt daar meteen, zonder naar de volgende stappen te gaan. Het recept kan lokaal worden bewaard of als bestand worden geëxporteerd, zonder ooit een wachtwoord te bevatten.',
        },
      ],
      note:
        'Tekstherkenning (OCR) bestaat niet als stap in een keten, te zwaar om op tientallen bestanden te herhalen: laat uw scans eerst door de aparte OCR-tool gaan, vóór of na het recept.',
    },
    vi: {
      titre: 'Cách tạo một chuỗi xử lý cho PDF của bạn, từng bước',
      intro:
        'Một chuỗi lưu lại một loạt thao tác để áp dụng, theo thứ tự, cho một tập hợp PDF — hữu ích để lặp lại mỗi tuần cùng một quy trình chuẩn bị tài liệu.',
      steps: [
        {
          titre: 'Bắt đầu từ một công thức có sẵn hoặc tự tạo công thức riêng',
          texte:
            'Chọn "Lưu trữ hằng năm", "Gửi cho khách hàng" hoặc "Dọn dẹp trước khi công bố", hoặc tự thêm các bước trong số mười hai bước có sẵn (sáu bước của Theo lô, cộng thêm thang xám, dọn dẹp, siêu dữ liệu, PDF/A, trang trắng và làm thẳng trang).',
        },
        {
          titre: 'Sắp xếp lại và chỉnh từng bước',
          texte:
            'Dùng các mũi tên để đưa một bước lên hoặc xuống, dấu X để xóa bước đó, và chỉnh các tùy chọn riêng của bước ngay bên dưới nó. Cùng một bước có thể xuất hiện nhiều lần trong công thức.',
        },
        {
          titre: 'Tuân thủ hai quy tắc thứ tự bắt buộc',
          texte:
            '"Bảo vệ" luôn phải là bước cuối cùng, và PDF/A không thể cùng tồn tại với "Bảo vệ" trong cùng một công thức. VellumPDF chặn việc chạy và giải thích lý do cho đến khi một trong hai quy tắc được tuân thủ.',
        },
        {
          titre: 'Đặt tên cho các tệp đầu ra',
          texte:
            'Mẫu đặt tên chấp nhận các mã {nom}, {n}, {date} và {chaine}, kèm bản xem trước cập nhật ngay khi bạn gõ.',
        },
        {
          titre: 'Tải lên tài liệu và chạy công thức',
          texte:
            'Kéo thả các tệp của bạn hoặc chọn cả một thư mục, sau đó nhấp vào "Chạy công thức trên N tài liệu". Nút Hủy vẫn khả dụng trong suốt quá trình xử lý.',
        },
        {
          titre: 'Tải xuống, hoặc lưu công thức để dùng lại',
          texte:
            'Một tệp bị lỗi ở một bước sẽ dừng ngay tại đó, không tiếp tục các bước sau. Công thức có thể được lưu cục bộ hoặc xuất ra tệp, không bao giờ kèm mật khẩu trong đó.',
        },
      ],
      note: 'Nhận dạng văn bản (OCR) không tồn tại như một bước trong chuỗi, vì quá nặng để lặp lại trên hàng chục tệp: hãy đưa các bản scan của bạn qua công cụ OCR riêng, trước hoặc sau công thức.',
    },
  },

  compresser: {
    fr: {
      titre: 'Comment compresser un PDF, étape par étape',
      intro:
        'Quatre niveaux de compression, chacun avec une contrepartie différente sur le poids et sur le texte du document : le choix se fait en connaissance de cause.',
      steps: [
        {
          titre: 'Déposez le PDF à compresser',
          texte:
            'Le poids initial s’affiche aussitôt ; un fichier protégé par mot de passe est refusé.',
        },
        {
          titre: 'Choisissez un niveau',
          texte:
            '« Recommandé », proposé d’office, recompresse les images trop lourdes et garde le texte sélectionnable ; « Léger (sans perte) » réécrit le fichier sans toucher aux images. « Équilibré » et « Maximum » reconstruisent chaque page en image, à une échelle et une qualité JPEG plus ou moins poussées.',
        },
        {
          titre: 'Réglez les options et lisez les avertissements',
          texte:
            'Avec « Recommandé », « Images en niveaux de gris » passe les images en gris ; « Retirer les métadonnées » vaut pour tous les niveaux. Équilibré et Maximum préviennent que le texte ne sera plus sélectionnable une fois les pages transformées en images. « Taille visée » fixe un poids maximal que l’outil cherche à atteindre ; « Retirer les annotations » supprime commentaires et surlignages.',
        },
        {
          titre: 'Cliquez sur « Compresser le PDF »',
          texte:
            'Le traitement se fait entièrement sur votre appareil.',
        },
        {
          titre: 'Comparez et téléchargez',
          texte:
            'Le résultat affiche la taille avant et après, avec le pourcentage de gain, ou de perte si le fichier d’origine était déjà très optimisé : « Garder l’original » télécharge alors le fichier de départ.',
        },
      ],
      note:
        'Sur un PDF déjà bien optimisé, le résultat peut être plus lourd que l’original : VellumPDF l’indique clairement et propose de garder l’original plutôt que de le cacher.',
    },
    de: {
      titre: 'PDF komprimieren: Schritt für Schritt',
      intro:
        'Vier Komprimierungsstufen, jede mit einem anderen Preis für Gewicht und Text des Dokuments: Die Wahl erfolgt in voller Kenntnis.',
      steps: [
        {
          titre: 'Legen Sie das zu komprimierende PDF ab',
          texte:
            'Die ursprüngliche Grösse wird sofort angezeigt; eine passwortgeschützte Datei wird abgelehnt.',
        },
        {
          titre: 'Wählen Sie eine Stufe',
          texte:
            '«Empfohlen», voreingestellt, komprimiert zu schwere Bilder neu und lässt den Text auswählbar; «Leicht (verlustfrei)» schreibt die Datei neu, ohne die Bilder anzutasten. «Ausgewogen» und «Maximal» bauen jede Seite als Bild neu auf, mit mehr oder weniger starkem Massstab und JPEG-Qualität.',
        },
        {
          titre: 'Stellen Sie die Optionen ein und lesen Sie die Hinweise',
          texte:
            'Mit «Empfohlen» wandelt «Bilder in Graustufen» die Bilder in Grau um; «Metadaten entfernen» gilt für alle Stufen. Ausgewogen und Maximal weisen darauf hin, dass der Text nach der Umwandlung der Seiten in Bilder nicht mehr auswählbar ist. «Angestrebte Grösse» legt ein Höchstgewicht fest, das das Werkzeug zu erreichen versucht; «Anmerkungen entfernen» löscht Kommentare und Hervorhebungen.',
        },
        {
          titre: 'Klicken Sie auf «PDF komprimieren»',
          texte:
            'Die Verarbeitung läuft vollständig auf Ihrem Gerät.',
        },
        {
          titre: 'Vergleichen Sie und laden Sie herunter',
          texte:
            'Das Ergebnis zeigt die Grösse vorher und nachher mit dem Gewinn in Prozent, oder dem Verlust, wenn die Ausgangsdatei schon stark optimiert war: «Original behalten» lädt dann die Ausgangsdatei herunter.',
        },
      ],
      note:
        'Bei einem bereits gut optimierten PDF kann das Ergebnis schwerer sein als das Original: VellumPDF zeigt dies deutlich an und bietet an, das Original zu behalten, statt es zu verschweigen.',
    },
    it: {
      titre: 'Come comprimere un PDF, passo dopo passo',
      intro:
        'Quattro livelli di compressione, ciascuno con una contropartita diversa sul peso e sul testo del documento: la scelta si fa con cognizione di causa.',
      steps: [
        {
          titre: 'Depositi il PDF da comprimere',
          texte:
            'Il peso iniziale appare subito; un file protetto da password viene rifiutato.',
        },
        {
          titre: 'Scelga un livello',
          texte:
            '«Consigliato», proposto di default, ricomprime le immagini troppo pesanti e lascia il testo selezionabile; «Leggero (senza perdita)» riscrive il file senza toccare le immagini. «Bilanciato» e «Massimo» ricostruiscono ogni pagina come immagine, con scala e qualità JPEG più o meno spinte.',
        },
        {
          titre: 'Regoli le opzioni e legga gli avvisi',
          texte:
            'Con «Consigliato», «Immagini in scala di grigi» converte le immagini in grigio; «Rimuovi i metadati» vale per tutti i livelli. Bilanciato e Massimo avvisano che il testo non sarà più selezionabile una volta trasformate le pagine in immagini. «Dimensione desiderata» fissa un peso massimo che lo strumento cerca di raggiungere; «Rimuovi le annotazioni» elimina commenti ed evidenziazioni.',
        },
        {
          titre: 'Clicchi su «Comprimi il PDF»',
          texte:
            'L’elaborazione avviene interamente sul suo dispositivo.',
        },
        {
          titre: 'Confronti e scarichi',
          texte:
            'Il risultato mostra la dimensione prima e dopo, con la percentuale di guadagno, o di perdita se il file d’origine era già molto ottimizzato: «Mantieni l’originale» scarica allora il file di partenza.',
        },
      ],
      note:
        'Su un PDF già ben ottimizzato il risultato può essere più pesante dell’originale: VellumPDF lo indica chiaramente e propone di mantenere l’originale anziché nasconderlo.',
    },
    en: {
      titre: 'How to compress a PDF, step by step',
      intro:
        'Four compression levels, each with a different trade-off on the document’s weight and text: you choose knowing what you give up.',
      steps: [
        {
          titre: 'Drop in the PDF to compress',
          texte:
            'The starting size appears right away; a password-protected file is refused.',
        },
        {
          titre: 'Choose a level',
          texte:
            '“Recommended”, the default, recompresses oversized images and keeps the text selectable; “Light (lossless)” rewrites the file without touching the images. “Balanced” and “Maximum” rebuild every page as an image, at a more or less aggressive scale and JPEG quality.',
        },
        {
          titre: 'Set the options and read the warnings',
          texte:
            'With “Recommended”, “Grayscale images” turns the images grey; “Remove metadata” works at every level. Balanced and Maximum warn that the text will no longer be selectable once the pages become images. “Target size” sets a maximum weight the tool tries to reach; “Remove annotations” deletes comments and highlights.',
        },
        {
          titre: 'Click “Compress the PDF”',
          texte: 'Processing happens entirely on your own device.',
        },
        {
          titre: 'Compare and download',
          texte:
            'The result shows the size before and after, with the percentage gained, or lost if the original file was already highly optimised: “Keep the original” then downloads the starting file.',
        },
      ],
      note:
        'On an already well-optimised PDF, the result can be heavier than the original: VellumPDF says so plainly and offers to keep the original rather than hiding it.',
    },
    es: {
      titre: 'Cómo comprimir un PDF, paso a paso',
      intro:
        'Cuatro niveles de compresión, cada uno con una contrapartida distinta sobre el peso y el texto del documento: la elección se hace con conocimiento de causa.',
      steps: [
        {
          titre: 'Suba el PDF a comprimir',
          texte:
            'El peso inicial se muestra de inmediato; un archivo protegido con contraseña se rechaza.',
        },
        {
          titre: 'Elija un nivel',
          texte:
            '«Recomendado», propuesto por defecto, recomprime las imágenes demasiado pesadas y mantiene el texto seleccionable; «Ligero (sin pérdida)» reescribe el archivo sin tocar las imágenes. «Equilibrado» y «Máximo» reconstruyen cada página como imagen, con una escala y una calidad JPEG más o menos agresivas.',
        },
        {
          titre: 'Ajuste las opciones y lea los avisos',
          texte:
            'Con «Recomendado», «Imágenes en escala de grises» pasa las imágenes a gris; «Quitar los metadatos» vale para todos los niveles. Equilibrado y Máximo avisan de que el texto dejará de ser seleccionable una vez convertidas las páginas en imágenes. «Tamaño deseado» fija un peso máximo que la herramienta intenta alcanzar; «Quitar las anotaciones» elimina comentarios y resaltados.',
        },
        {
          titre: 'Haga clic en «Comprimir el PDF»',
          texte: 'El procesamiento se realiza íntegramente en su dispositivo.',
        },
        {
          titre: 'Compare y descargue',
          texte:
            'El resultado muestra el tamaño antes y después, con el porcentaje de ganancia, o de pérdida si el archivo original ya estaba muy optimizado: «Conservar el original» descarga entonces el archivo de partida.',
        },
      ],
      note:
        'En un PDF ya bien optimizado, el resultado puede pesar más que el original: VellumPDF lo indica con claridad y propone conservar el original en lugar de ocultarlo.',
    },
    pt: {
      titre: 'Como comprimir um PDF, passo a passo',
      intro:
        'Quatro níveis de compressão, cada um com uma contrapartida diferente sobre o peso e o texto do documento: a escolha é feita com conhecimento de causa.',
      steps: [
        {
          titre: 'Envie o PDF a comprimir',
          texte:
            'O peso inicial é exibido na hora; um arquivo protegido por senha é recusado.',
        },
        {
          titre: 'Escolha um nível',
          texte:
            '«Recomendado», proposto por padrão, recomprime as imagens pesadas demais e mantém o texto selecionável; «Leve (sem perda)» regrava o arquivo sem mexer nas imagens. «Equilibrado» e «Máximo» reconstroem cada página como imagem, com escala e qualidade JPEG mais ou menos agressivas.',
        },
        {
          titre: 'Ajuste as opções e leia os avisos',
          texte:
            'Com «Recomendado», «Imagens em escala de cinza» passa as imagens para cinza; «Remover os metadados» vale para todos os níveis. Equilibrado e Máximo avisam que o texto deixará de ser selecionável depois que as páginas virarem imagens. «Tamanho desejado» fixa um peso máximo que a ferramenta tenta atingir; «Remover as anotações» apaga comentários e destaques.',
        },
        {
          titre: 'Clique em «Comprimir o PDF»',
          texte: 'O processamento é feito inteiramente no seu dispositivo.',
        },
        {
          titre: 'Compare e baixe',
          texte:
            'O resultado mostra o tamanho antes e depois, com a porcentagem de ganho, ou de perda se o arquivo original já estava muito otimizado: «Manter o original» baixa então o arquivo de partida.',
        },
      ],
      note:
        'Em um PDF já bem otimizado, o resultado pode ficar mais pesado que o original: o VellumPDF indica isso com clareza e propõe manter o original em vez de esconder.',
    },
    hi: {
      titre: 'PDF को कंप्रेस कैसे करें, चरण-दर-चरण',
      intro:
        'कंप्रेशन के चार स्तर, हर एक का आकार और दस्तावेज़ के टेक्स्ट पर अलग समझौता: चुनाव सोच-समझकर किया जाता है।',
      steps: [
        {
          titre: 'कंप्रेस करने वाली PDF छोड़ें',
          texte:
            'शुरुआती आकार तुरंत दिखता है; पासवर्ड से सुरक्षित फ़ाइल अस्वीकार कर दी जाती है।',
        },
        {
          titre: 'कोई स्तर चुनें',
          texte:
            '“अनुशंसित”, जो पहले से चुना रहता है, बहुत भारी इमेज को दोबारा कंप्रेस करता है और टेक्स्ट चुनने योग्य रखता है; “हल्का (बिना क्षति)” इमेज को छुए बिना फ़ाइल को दोबारा लिखता है। “संतुलित” और “अधिकतम” हर पृष्ठ को इमेज के रूप में दोबारा बनाते हैं, कुछ ज़्यादा या कम कड़े स्केल और JPEG गुणवत्ता पर।',
        },
        {
          titre: 'विकल्प तय करें और चेतावनियाँ पढ़ें',
          texte:
            '“अनुशंसित” के साथ, “इमेज ग्रेस्केल में” इमेज को ग्रे कर देता है; “मेटाडेटा हटाएँ” सभी स्तरों पर लागू होता है। संतुलित और अधिकतम चेताते हैं कि पृष्ठों के इमेज बन जाने के बाद टेक्स्ट चुना नहीं जा सकेगा। “लक्षित आकार” एक अधिकतम आकार तय करता है जिस तक पहुँचने की टूल कोशिश करता है; “एनोटेशन हटाएँ” टिप्पणियाँ और हाइलाइट हटा देता है।',
        },
        {
          titre: '“PDF कंप्रेस करें” पर क्लिक करें',
          texte:
            'प्रोसेसिंग पूरी तरह आपके डिवाइस पर होती है।',
        },
        {
          titre: 'तुलना करें और डाउनलोड करें',
          texte:
            'नतीजा पहले और बाद का आकार दिखाता है, बचत के प्रतिशत के साथ, या हानि के प्रतिशत के साथ अगर मूल फ़ाइल पहले से ही बहुत ऑप्टिमाइज़ थी: तब “मूल रखें” शुरुआती फ़ाइल डाउनलोड करता है।',
        },
      ],
      note:
        'पहले से अच्छी तरह ऑप्टिमाइज़ की गई PDF पर नतीजा मूल से भारी हो सकता है: VellumPDF इसे साफ़ बताता है और उसे छिपाने के बजाय मूल रखने का विकल्प देता है।',
    },
    ar: {
      titre: 'كيف تضغط ملف PDF، خطوة بخطوة',
      intro:
        'أربعة مستويات للضغط، لكل منها مقابل مختلف في الحجم وفي نص المستند: فيتم الاختيار عن علم.',
      steps: [
        {
          titre: 'أفلت ملف PDF المراد ضغطه',
          texte:
            'يظهر الحجم الأولي فورًا؛ ويُرفض الملف المحمي بكلمة مرور.',
        },
        {
          titre: 'اختر مستوى',
          texte:
            'يعيد «موصى به»، المقترح تلقائيًا، ضغط الصور الثقيلة جدًا ويُبقي النص قابلًا للتحديد؛ ويعيد «خفيف (دون فقدان)» كتابة الملف دون المساس بالصور. أما «متوازن» و«الحد الأقصى» فيعيدان بناء كل صفحة كصورة، بمقياس وجودة JPEG أكثر أو أقل شدة.',
        },
        {
          titre: 'اضبط الخيارات واقرأ التنبيهات',
          texte:
            'مع «موصى به»، يحوّل «الصور بتدرجات الرمادي» الصور إلى الرمادي؛ ويسري «إزالة البيانات الوصفية» على كل المستويات. وينبّه «متوازن» و«الحد الأقصى» إلى أن النص لن يبقى قابلًا للتحديد بعد تحويل الصفحات إلى صور. ويحدد «الحجم المستهدف» حجمًا أقصى تسعى الأداة إلى بلوغه؛ ويحذف «إزالة التعليقات» التعليقات والتظليلات.',
        },
        {
          titre: 'انقر على «ضغط ملف PDF»',
          texte:
            'تجري المعالجة بالكامل على جهازك.',
        },
        {
          titre: 'قارن ونزّل',
          texte:
            'تعرض النتيجة الحجم قبل الضغط وبعده، مع نسبة الربح، أو الخسارة إذا كان الملف الأصلي محسَّنًا أصلًا إلى حد كبير: وينزّل «الاحتفاظ بالأصل» حينئذ ملف البداية.',
        },
      ],
      note:
        'في ملف PDF محسَّن جيدًا أصلًا، قد تكون النتيجة أثقل من الأصل: يبيّن VellumPDF ذلك بوضوح ويقترح الاحتفاظ بالأصل بدل إخفائه.',
    },
    th: {
      titre: 'วิธีบีบอัด PDF ทีละขั้นตอน',
      intro:
        'การบีบอัดสี่ระดับ แต่ละระดับมีข้อแลกเปลี่ยนต่างกันเรื่องน้ำหนักและข้อความของเอกสาร คุณเลือกโดยรู้ข้อมูล',
      steps: [
        {
          titre: 'วาง PDF ที่ต้องการบีบอัด',
          texte:
            'น้ำหนักเดิมจะแสดงทันที ไฟล์ที่ป้องกันด้วยรหัสผ่านจะถูกปฏิเสธ',
        },
        {
          titre: 'เลือกระดับ',
          texte:
            '“แนะนำ” ซึ่งเสนอไว้เป็นค่าเริ่มต้น บีบอัดซ้ำรูปภาพที่ใหญ่เกินไปและคงข้อความให้เลือกได้ “เบา (ไม่สูญเสียคุณภาพ)” เขียนไฟล์ใหม่โดยไม่แตะต้องรูปภาพ “สมดุล” และ “สูงสุด” สร้างแต่ละหน้าใหม่เป็นรูปภาพ ด้วยอัตราส่วนและคุณภาพ JPEG ที่เข้มข้นต่างกัน',
        },
        {
          titre: 'ตั้งค่าตัวเลือกและอ่านคำเตือน',
          texte:
            'กับ “แนะนำ” ตัวเลือก “รูปภาพเป็นระดับสีเทา” แปลงรูปภาพเป็นสีเทา “ลบเมทาดาทา” ใช้กับทุกระดับ สมดุลและสูงสุดเตือนว่าข้อความจะเลือกไม่ได้อีกเมื่อหน้าถูกแปลงเป็นรูปภาพ “ขนาดเป้าหมาย” กำหนดน้ำหนักสูงสุดที่เครื่องมือพยายามทำให้ได้ “ลบคำอธิบายประกอบ” ลบความคิดเห็นและไฮไลต์',
        },
        {
          titre: 'คลิก “บีบอัด PDF”',
          texte:
            'การประมวลผลเกิดขึ้นทั้งหมดบนอุปกรณ์ของคุณ',
        },
        {
          titre: 'เปรียบเทียบและดาวน์โหลด',
          texte:
            'ผลลัพธ์แสดงขนาดก่อนและหลัง พร้อมเปอร์เซ็นต์ที่ลดลง หรือที่เพิ่มขึ้นหากไฟล์ต้นฉบับถูกปรับแต่งมาอย่างดีแล้ว “เก็บต้นฉบับ” จะดาวน์โหลดไฟล์เริ่มต้น',
        },
      ],
      note:
        'กับ PDF ที่ปรับแต่งมาอย่างดีแล้ว ผลลัพธ์อาจใหญ่กว่าต้นฉบับ VellumPDF แจ้งให้เห็นชัดเจนและเสนอให้เก็บต้นฉบับ แทนที่จะปกปิด',
    },
    ja: {
      titre: 'PDFを圧縮する手順',
      intro:
        '4つの圧縮レベルがあり、それぞれ、ドキュメントの重さとテキストに対する引き換えが異なります。内容をよく理解したうえで選んでください。',
      steps: [
        {
          titre: '圧縮するPDFを送る',
          texte:
            '元のサイズがすぐに表示されます。パスワードで保護されたファイルは、拒否されます。',
        },
        {
          titre: 'レベルを選ぶ',
          texte:
            '「おすすめ」は、既定で提示され、重すぎる画像を再圧縮し、テキストは選択できるままにします。「軽め（劣化なし）」は、画像に手を加えずにファイルを書き直します。「バランス型」と「最大」は、各ページを画像として再構築し、拡大縮小とJPEG品質の強さが異なります。',
        },
        {
          titre: 'オプションを調整し、警告を読む',
          texte:
            '「おすすめ」では、「画像をグレースケールにする」が、画像を灰色にします。「メタデータを削除」は、すべてのレベルで有効です。「バランス型」と「最大」では、ページが画像になるため、テキストが選択できなくなると警告されます。「目標サイズ」は、ツールが達成しようとする最大のサイズを決めます。「注釈を削除」は、コメントとハイライトを消します。',
        },
        {
          titre: '「PDFを圧縮」をクリックする',
          texte: '処理は、すべてお使いのデバイス上で行われます。',
        },
        {
          titre: '比較して、ダウンロードする',
          texte:
            '結果には、前後のサイズと、軽くなった割合が表示されます。元のファイルがすでにかなり最適化されていた場合は、逆に重くなった割合が表示されます。その場合は、「元のファイルを保持」で、元のファイルがダウンロードされます。',
        },
      ],
      note:
        'すでによく最適化されたPDFでは、結果が元より重くなることがあります。VellumPDFはそれを隠さず、はっきり示し、元のファイルを保持することを提案します。',
    },
    uk: {
      titre: 'Як стиснути PDF, крок за кроком',
      intro:
        'Чотири рівні стиснення, кожен зі своїм зворотним боком щодо ваги й тексту документа: вибір робиться свідомо.',
      steps: [
        {
          titre: 'Перетягніть PDF, який треба стиснути',
          texte:
            'Початкова вага зʼявляється одразу; файл, захищений паролем, відхиляється.',
        },
        {
          titre: 'Оберіть рівень',
          texte:
            '«Рекомендований», що пропонується за замовчуванням, повторно стискає надто важкі зображення й залишає текст придатним для виділення; «Легкий (без втрат)» перезаписує файл, не торкаючись зображень. «Збалансований» і «Максимальний» перебудовують кожну сторінку як зображення, у більшому чи меншому масштабі й якості JPEG.',
        },
        {
          titre: 'Налаштуйте опції й прочитайте попередження',
          texte:
            'З «Рекомендований» «Зображення у відтінках сірого» переводить зображення в сірий; «Видалити метадані» діє для всіх рівнів. «Збалансований» і «Максимальний» попереджають, що текст перестане бути придатним для виділення, коли сторінки стануть зображеннями. «Бажаний розмір» задає максимальну вагу, якої інструмент намагається досягти; «Видалити анотації» прибирає коментарі та виділення.',
        },
        {
          titre: 'Натисніть «Стиснути PDF»',
          texte:
            'Обробка відбувається цілком на Вашому пристрої.',
        },
        {
          titre: 'Порівняйте й завантажте',
          texte:
            'Результат показує розмір до й після, із відсотком виграшу, або втрати, якщо початковий файл уже був дуже оптимізований: тоді «Залишити оригінал» завантажує вихідний файл.',
        },
      ],
      note:
        'На PDF, який уже добре оптимізований, результат може бути важчим за оригінал: VellumPDF чітко про це повідомляє й пропонує залишити оригінал, а не приховує це.',
    },
    ko: {
      titre: 'PDF를 압축하는 방법, 단계별 안내',
      intro:
        '압축 수준은 네 가지이며, 각각 문서의 용량과 텍스트에 대해 서로 다른 절충을 하므로 충분히 알고 선택할 수 있습니다.',
      steps: [
        {
          titre: '압축할 PDF를 올리세요',
          texte:
            '처음 용량이 바로 표시되며, 비밀번호로 보호된 파일은 거부됩니다.',
        },
        {
          titre: '수준을 선택하세요',
          texte:
            '기본으로 제안되는 「권장」은 너무 큰 이미지를 다시 압축하고 텍스트를 계속 선택할 수 있게 유지합니다. 「가볍게(무손실)」는 이미지를 건드리지 않고 파일을 다시 씁니다. 「균형」과 「최대」는 각 페이지를 이미지로 다시 만들며, 배율과 JPEG 화질이 덜 또는 더 공격적입니다.',
        },
        {
          titre: '옵션을 조정하고 경고를 확인하세요',
          texte:
            '「권장」에서는 「회색조 이미지」가 이미지를 회색으로 바꾸고, 「메타데이터 제거」는 모든 수준에서 사용할 수 있습니다. 「균형」과 「최대」는 페이지가 이미지가 되면 텍스트를 더 이상 선택할 수 없다고 경고합니다. 「목표 용량」은 도구가 도달하려고 시도할 최대 용량을 정하고, 「주석 제거」는 댓글과 강조 표시를 지웁니다.',
        },
        {
          titre: '「PDF 압축」을 클릭하세요',
          texte: '처리는 전적으로 사용자의 기기에서 이루어집니다.',
        },
        {
          titre: '비교하고 내려받으세요',
          texte:
            '결과는 전후 용량과 줄어든 비율을 보여 줍니다. 원본 파일이 이미 매우 최적화되어 있었다면 오히려 늘어난 비율이 표시되며, 이 경우 「원본 유지」가 처음 파일을 내려받게 합니다.',
        },
      ],
      note:
        '이미 잘 최적화된 PDF에서는 결과가 원본보다 무거워질 수 있습니다. VellumPDF는 이를 숨기지 않고 분명히 알리며 원본을 유지하라고 제안합니다.',
    },
    ru: {
      titre: 'Как сжать PDF, шаг за шагом',
      intro:
        'Четыре уровня сжатия, у каждого своя плата за вес и за текст документа: выбор делается осознанно.',
      steps: [
        {
          titre: 'Перетащите PDF, который нужно сжать',
          texte:
            'Исходный вес сразу отображается; файл, защищённый паролем, отклоняется.',
        },
        {
          titre: 'Выберите уровень',
          texte:
            '«Рекомендуемый», предлагаемый по умолчанию, пересжимает слишком тяжёлые изображения и сохраняет текст выделяемым; «Лёгкий (без потерь)» переписывает файл, не затрагивая изображения. «Сбалансированный» и «Максимальный» заново собирают каждую страницу как изображение, с более или менее сильным масштабом и качеством JPEG.',
        },
        {
          titre: 'Настройте параметры и прочтите предупреждения',
          texte:
            'При «Рекомендуемом» «Изображения в оттенках серого» переводит изображения в серый; «Удалить метаданные» действует на всех уровнях. «Сбалансированный» и «Максимальный» предупреждают, что текст перестанет выделяться после преобразования страниц в изображения. «Целевой размер» задаёт максимальный вес, которого инструмент старается достичь; «Удалить аннотации» убирает комментарии и выделения.',
        },
        {
          titre: 'Нажмите «Сжать PDF»',
          texte:
            'Обработка полностью выполняется на вашем устройстве.',
        },
        {
          titre: 'Сравните и скачайте',
          texte:
            'Результат показывает размер до и после с процентом выигрыша или проигрыша, если исходный файл уже был сильно оптимизирован: тогда «Оставить оригинал» скачивает исходный файл.',
        },
      ],
      note:
        'У PDF, уже хорошо оптимизированного, результат может оказаться тяжелее оригинала: VellumPDF прямо об этом говорит и предлагает оставить оригинал, а не скрывает это.',
    },
    zh: {
      titre: '如何压缩 PDF，一步一步来',
      intro:
        '四个压缩级别，每个在体积和文档文字方面，各有不同的代价：请在了解情况的前提下作出选择。',
      steps: [
        {
          titre: '放入要压缩的 PDF',
          texte:
            '原始大小会立刻显示出来；受密码保护的文件会被拒绝。',
        },
        {
          titre: '选择级别',
          texte:
            '默认提供的“推荐”，会重新压缩过大的图片，并保持文字可选中；“轻度（无损）”会重写文件，而不触及图片。“均衡”和“最高”会把每一页重建为图像，缩放比例和 JPEG 质量的调整力度各不相同。',
        },
        {
          titre: '设置选项，并阅读警告',
          texte:
            '在“推荐”下，“图片转为灰度”会把图片变成灰色；“移除元数据”对所有级别都有效。“均衡”和“最高”会提醒您：页面一旦变成图像，文字就不能再被选中。“目标大小”设定一个工具要设法达到的最大体积；“移除批注”会删除评论和高亮。',
        },
        {
          titre: '点击“压缩 PDF”',
          texte:
            '处理完全在您的设备上进行。',
        },
        {
          titre: '对比并下载',
          texte:
            '结果会显示处理前后的大小，以及节省的百分比；如果原始文件已经高度优化而变大了，则显示增加的百分比：这时，“保留原文件”会下载起始的文件。',
        },
      ],
      note:
        '对于已经优化得很好的 PDF，结果可能比原件更大：VellumPDF 会明确说明，并建议保留原件，而不是把这一点隐瞒起来。',
    },
    pl: {
      titre: 'Jak skompresować plik PDF, krok po kroku',
      intro:
        'Cztery poziomy kompresji, każdy z inną ceną dla wagi i tekstu dokumentu: wybór dokonuje się ze świadomością konsekwencji.',
      steps: [
        {
          titre: 'Wyślij plik PDF do skompresowania',
          texte:
            'Początkowa waga jest wyświetlana od razu; plik zabezpieczony hasłem jest odrzucany.',
        },
        {
          titre: 'Wybierz poziom',
          texte:
            '„Zalecany”, proponowany domyślnie, ponownie kompresuje zbyt ciężkie obrazy i zachowuje zaznaczalny tekst; „Lekki (bez strat)” zapisuje plik od nowa, nie ruszając obrazów. „Zrównoważony” i „Maksymalny” odbudowują każdą stronę jako obraz, z mniej lub bardziej agresywną skalą i jakością JPEG.',
        },
        {
          titre: 'Dostosuj opcje i przeczytaj ostrzeżenia',
          texte:
            'Przy „Zalecanym” „Obrazy w skali szarości” zamienia obrazy na szarość; „Usuń metadane” dotyczy wszystkich poziomów. Zrównoważony i Maksymalny ostrzegają, że tekst przestanie być zaznaczalny, gdy strony zamienią się w obrazy. „Docelowy rozmiar” ustala maksymalną wagę, którą narzędzie próbuje osiągnąć; „Usuń adnotacje” usuwa komentarze i zakreślenia.',
        },
        {
          titre: 'Kliknij „Skompresuj plik PDF”',
          texte: 'Przetwarzanie odbywa się całkowicie na Twoim urządzeniu.',
        },
        {
          titre: 'Porównaj i pobierz',
          texte:
            'Wynik pokazuje rozmiar przed i po, z procentem zysku, albo straty, jeśli oryginalny plik był już bardzo zoptymalizowany: „Zachowaj oryginał” pobiera wtedy plik wyjściowy.',
        },
      ],
      note:
        'W już dobrze zoptymalizowanym pliku PDF wynik może okazać się cięższy niż oryginał: VellumPDF wyraźnie to wskazuje i proponuje zachowanie oryginału zamiast to ukrywać.',
    },
    tr: {
      titre: 'Bir PDF nasıl sıkıştırılır, adım adım',
      intro:
        'Her biri belgenin boyutu ve metni üzerinde farklı bir bedel getiren dört sıkıştırma düzeyi vardır: seçimi bunu bilerek yaparsınız.',
      steps: [
        {
          titre: 'Sıkıştırılacak PDF’i yükleyin',
          texte:
            'Başlangıç boyutu hemen görüntülenir; şifreyle korunan bir dosya reddedilir.',
        },
        {
          titre: 'Bir düzey seçin',
          texte:
            'Varsayılan olarak önerilen «Önerilen», aşırı ağır görüntüleri yeniden sıkıştırır ve metni seçilebilir bırakır; «Hafif (kayıpsız)» görüntülere dokunmadan dosyayı yeniden yazar. «Dengeli» ve «Maksimum» ise her sayfayı, az ya da çok agresif bir ölçek ve JPEG kalitesiyle görüntü olarak yeniden oluşturur.',
        },
        {
          titre: 'Seçenekleri ayarlayın ve uyarıları okuyun',
          texte:
            '«Önerilen» ile «Görüntüleri gri tonlamaya çevir», görüntüleri griye çevirir; «Üst verileri kaldır» her düzeyde geçerlidir. Dengeli ve Maksimum, sayfalar görüntüye dönüştürüldükten sonra metnin artık seçilemeyeceği konusunda uyarır. «Hedef boyut», aracın ulaşmaya çalıştığı azami bir ağırlık belirler; «Ek açıklamaları kaldır» yorumları ve vurgulamaları siler.',
        },
        {
          titre: '«PDF’i sıkıştır» üzerine tıklayın',
          texte: 'İşlem tamamen kendi cihazınızda gerçekleşir.',
        },
        {
          titre: 'Karşılaştırın ve indirin',
          texte:
            'Sonuç, öncesi ve sonrası boyutu, kazanç yüzdesiyle — özgün dosya zaten çok optimize edilmişse kayıp yüzdesiyle — birlikte gösterir: bu durumda «Özgünü koru», başlangıç dosyasını indirir.',
        },
      ],
      note:
        'Zaten iyi optimize edilmiş bir PDF’te sonuç, özgün dosyadan daha ağır çıkabilir: VellumPDF bunu açıkça belirtir ve gizlemek yerine özgünü korumayı önerir.',
    },
    id: {
      titre: 'Cara mengompresi PDF, langkah demi langkah',
      intro:
        'Empat tingkat kompresi, masing-masing dengan konsekuensi berbeda pada ukuran dan teks dokumen: pilihan dibuat dengan pemahaman penuh.',
      steps: [
        {
          titre: 'Unggah PDF yang ingin dikompresi',
          texte:
            'Ukuran awal langsung ditampilkan; berkas yang dilindungi kata sandi ditolak.',
        },
        {
          titre: 'Pilih sebuah tingkat',
          texte:
            '«Direkomendasikan», ditawarkan secara baku, mengompresi ulang gambar yang terlalu berat dan mempertahankan teks yang dapat dipilih; «Ringan (tanpa kehilangan)» menulis ulang berkas tanpa menyentuh gambar. «Seimbang» dan «Maksimum» membangun ulang setiap halaman menjadi gambar, dengan skala dan kualitas JPEG yang lebih atau kurang tinggi.',
        },
        {
          titre: 'Atur opsi dan baca peringatan',
          texte:
            'Dengan «Direkomendasikan», «Gambar dalam skala abu-abu» mengubah gambar menjadi abu-abu; «Hapus metadata» berlaku untuk semua tingkat. Seimbang dan Maksimum memperingatkan bahwa teks tidak akan lagi dapat dipilih setelah halaman diubah menjadi gambar. «Ukuran target» menetapkan batas ukuran maksimum yang coba dicapai alat ini; «Hapus anotasi» menghapus komentar dan sorotan.',
        },
        {
          titre: 'Klik «Kompresi PDF»',
          texte:
            'Pemrosesan dilakukan sepenuhnya di perangkat Anda.',
        },
        {
          titre: 'Bandingkan dan unduh',
          texte:
            'Hasilnya menampilkan ukuran sebelum dan sesudah, dengan persentase penghematan, atau kerugian jika berkas asli sudah sangat optimal: «Simpan yang asli» kemudian mengunduh berkas awal.',
        },
      ],
      note:
        'Pada PDF yang sudah sangat optimal, hasilnya bisa lebih berat daripada aslinya: VellumPDF menunjukkannya dengan jelas dan menawarkan untuk menyimpan yang asli alih-alih menyembunyikannya.',
    },
    nl: {
      titre: 'Hoe u een PDF comprimeert, stap voor stap',
      intro:
        'Vier compressieniveaus, elk met een andere afweging tussen de bestandsgrootte en de tekst van het document: de keuze wordt met kennis van zaken gemaakt.',
      steps: [
        {
          titre: 'Stuur de te comprimeren PDF',
          texte:
            'De oorspronkelijke grootte wordt meteen getoond; een met wachtwoord beveiligd bestand wordt geweigerd.',
        },
        {
          titre: 'Kies een niveau',
          texte:
            '«Aanbevolen», standaard voorgesteld, comprimeert opnieuw de te zware afbeeldingen en houdt de tekst selecteerbaar; «Licht (zonder verlies)» herschrijft het bestand zonder de afbeeldingen aan te raken. «Gebalanceerd» en «Maximaal» bouwen elke pagina opnieuw op als afbeelding, met een min of meer agressieve schaal en JPEG-kwaliteit.',
        },
        {
          titre: 'Pas de opties aan en lees de waarschuwingen',
          texte:
            'Bij «Aanbevolen» zet «Afbeeldingen in grijswaarden» de afbeeldingen om naar grijs; «Metagegevens verwijderen» geldt voor alle niveaus. Gebalanceerd en Maximaal waarschuwen dat de tekst niet meer selecteerbaar zal zijn zodra de pagina’s afbeeldingen worden. «Gewenste grootte» legt een maximumgewicht vast dat de tool probeert te bereiken; «Annotaties verwijderen» wist opmerkingen en markeringen.',
        },
        {
          titre: 'Klik op «PDF comprimeren»',
          texte:
            'De verwerking gebeurt volledig op uw apparaat.',
        },
        {
          titre: 'Vergelijk en download',
          texte:
            'Het resultaat toont de grootte voor en na, met het winstpercentage, of het verliespercentage als het oorspronkelijke bestand al sterk geoptimaliseerd was: «Origineel behouden» downloadt dan het uitgangsbestand.',
        },
      ],
      note:
        'Bij een al goed geoptimaliseerde PDF kan het resultaat zwaarder uitvallen dan het origineel: VellumPDF geeft dit duidelijk aan en stelt voor het origineel te behouden in plaats van dit te verbergen.',
    },
    vi: {
      titre: 'Cách nén PDF, từng bước',
      intro:
        'Bốn mức nén, mỗi mức đánh đổi khác nhau giữa dung lượng và văn bản của tài liệu: bạn chọn khi đã hiểu rõ điều đó.',
      steps: [
        {
          titre: 'Tải lên PDF cần nén',
          texte:
            'Dung lượng ban đầu hiển thị ngay lập tức; một tệp được bảo vệ bằng mật khẩu sẽ bị từ chối.',
        },
        {
          titre: 'Chọn một mức',
          texte:
            '"Khuyến nghị", được chọn sẵn, nén lại các hình ảnh quá nặng và giữ văn bản có thể chọn được; "Nhẹ (không mất dữ liệu)" ghi lại tệp mà không đụng đến hình ảnh. "Cân bằng" và "Tối đa" dựng lại từng trang thành hình ảnh, với tỉ lệ và chất lượng JPEG mạnh yếu khác nhau.',
        },
        {
          titre: 'Chỉnh các tùy chọn và đọc các cảnh báo',
          texte:
            'Với "Khuyến nghị", "Hình ảnh thang xám" chuyển hình ảnh sang màu xám; "Xóa siêu dữ liệu" áp dụng cho mọi mức. Cân bằng và Tối đa cảnh báo rằng văn bản sẽ không còn chọn được nữa sau khi các trang biến thành hình ảnh. "Dung lượng mong muốn" đặt một mức tối đa mà công cụ cố đạt tới; "Xóa chú thích" xóa các bình luận và phần tô sáng.',
        },
        {
          titre: 'Nhấp vào "Nén PDF"',
          texte: 'Việc xử lý diễn ra hoàn toàn trên thiết bị của bạn.',
        },
        {
          titre: 'So sánh và tải xuống',
          texte:
            'Kết quả hiển thị dung lượng trước và sau, kèm phần trăm giảm được, hoặc phần trăm tăng nếu tệp gốc đã được tối ưu rất kỹ: "Giữ bản gốc" khi đó sẽ tải xuống tệp ban đầu.',
        },
      ],
      note:
        'Với một PDF đã được tối ưu tốt, kết quả có thể nặng hơn bản gốc: VellumPDF nêu rõ điều này và đề xuất giữ bản gốc thay vì giấu đi.',
    },
  },

  rogner: {
    fr: {
      titre: 'Comment rogner un PDF, étape par étape',
      intro:
        'Le rognage se règle en millimètres ou en traçant la zone à garder sur l’aperçu ; un bouton détecte aussi les marges blanches.',
      steps: [
        {
          titre: 'Déposez le PDF',
          texte:
            'Un aperçu de la première page apparaît aussitôt, avec un cadre doré superposé qui reflète les marges saisies.',
        },
        {
          titre: 'Saisissez les marges à retirer',
          texte:
            'Quatre champs, en millimètres : Haut, Bas, Gauche, Droite, tous à 0 par défaut.',
        },
        {
          titre: 'Vérifiez le cadre sur l’aperçu',
          texte:
            'Si les marges dépassent la taille de la page, un message le signale et bloque le bouton — ce contrôle se fait sur la première page seulement.',
        },
        {
          titre: 'Cliquez sur « Rogner le PDF »',
          texte:
            'Chaque page du document est vérifiée et rognée individuellement au moment du traitement, pas seulement la première.',
        },
        {
          titre: 'Téléchargez le résultat',
          texte: 'Le fichier rogné se télécharge aussitôt le traitement terminé.',
        },
      ],
      note: 'Sur un document aux pages de tailles différentes, une marge validée sur l’aperçu peut être refusée au moment du rognage réel si une autre page est plus petite : réduisez-la alors. Le rognage change seulement le cadre d’affichage ; pour faire réellement disparaître un contenu, utilisez l’outil de caviardage.',
    },
    de: {
      titre: 'PDF zuschneiden: Schritt für Schritt',
      intro:
        'Der Beschnitt wird in Millimetern eingestellt oder durch Aufziehen des zu behaltenden Bereichs in der Vorschau; ein Knopf erkennt zudem weisse Ränder.',
      steps: [
        {
          titre: 'Legen Sie das PDF ab',
          texte:
            'Eine Vorschau der ersten Seite erscheint sofort, mit einem goldenen Rahmen, der die eingegebenen Ränder wiedergibt.',
        },
        {
          titre: 'Geben Sie die zu entfernenden Ränder ein',
          texte:
            'Vier Felder, in Millimetern: Oben, Unten, Links, Rechts, standardmässig alle auf 0.',
        },
        {
          titre: 'Prüfen Sie den Rahmen in der Vorschau',
          texte:
            'Überschreiten die Ränder die Seitengrösse, erscheint eine Meldung und blockiert die Schaltfläche — diese Prüfung erfolgt nur anhand der ersten Seite.',
        },
        {
          titre: 'Klicken Sie auf «PDF zuschneiden»',
          texte:
            'Jede Seite des Dokuments wird bei der eigentlichen Verarbeitung einzeln geprüft und zugeschnitten, nicht nur die erste.',
        },
        {
          titre: 'Laden Sie das Ergebnis herunter',
          texte: 'Die zugeschnittene Datei steht sofort nach Abschluss der Verarbeitung zum Download bereit.',
        },
      ],
      note: 'Bei einem Dokument mit unterschiedlich grossen Seiten kann ein in der Vorschau gültiger Rand beim eigentlichen Zuschnitt abgelehnt werden, wenn eine andere Seite kleiner ist: Verringern Sie ihn dann. Der Zuschnitt ändert nur den Anzeigerahmen; um einen Inhalt wirklich verschwinden zu lassen, verwenden Sie das Schwärzen-Werkzeug.',
    },
    it: {
      titre: 'Come ritagliare un PDF, passo dopo passo',
      intro:
        'Il ritaglio si regola in millimetri oppure tracciando la zona da tenere sull’anteprima; un pulsante rileva anche i margini bianchi.',
      steps: [
        {
          titre: 'Depositi il PDF',
          texte:
            'Un’anteprima della prima pagina appare subito, con un riquadro dorato sovrapposto che riflette i margini inseriti.',
        },
        {
          titre: 'Inserisca i margini da togliere',
          texte:
            'Quattro campi, in millimetri: Alto, Basso, Sinistra, Destra, tutti a 0 di default.',
        },
        {
          titre: 'Verifichi il riquadro sull’anteprima',
          texte:
            'Se i margini superano le dimensioni della pagina, un messaggio lo segnala e blocca il pulsante — questo controllo avviene solo sulla prima pagina.',
        },
        {
          titre: 'Clicchi su «Ritaglia il PDF»',
          texte:
            'Ogni pagina del documento viene verificata e ritagliata singolarmente al momento dell’elaborazione, non solo la prima.',
        },
        {
          titre: 'Scarichi il risultato',
          texte: 'Il file ritagliato si scarica non appena l’elaborazione è terminata.',
        },
      ],
      note: 'Su un documento con pagine di dimensioni diverse, un margine valido nell’anteprima può essere rifiutato al momento del ritaglio reale se un’altra pagina è più piccola: in tal caso lo riduca. Il ritaglio cambia solo il riquadro di visualizzazione; per far sparire davvero un contenuto, usi lo strumento di oscuramento.',
    },
    en: {
      titre: 'How to crop a PDF, step by step',
      intro:
        'Cropping is set in millimetres or by drawing the area to keep on the preview; a button can also detect the white margins.',
      steps: [
        {
          titre: 'Drop in the PDF',
          texte:
            'A preview of the first page appears right away, with a gold frame overlay reflecting the margins you enter.',
        },
        {
          titre: 'Enter the margins to remove',
          texte: 'Four fields, in millimeters: Top, Bottom, Left, Right, all starting at 0.',
        },
        {
          titre: 'Check the frame on the preview',
          texte:
            'If the margins exceed the page size, a message says so and blocks the button — this check runs against the first page only.',
        },
        {
          titre: 'Click “Crop the PDF”',
          texte:
            'Every page of the document is checked and cropped individually when the file is actually processed, not just the first.',
        },
        {
          titre: 'Download the result',
          texte: 'The cropped file downloads as soon as processing finishes.',
        },
      ],
      note: 'On a document with mixed page sizes, a margin that passed on the preview can still be rejected at actual crop time if another page is smaller: reduce it in that case. Cropping only changes the display frame; to truly make content disappear, use the redaction tool.',
    },
    es: {
      titre: 'Cómo recortar un PDF, paso a paso',
      intro:
        'El recorte se ajusta en milímetros o trazando la zona que se conserva en la vista previa; un botón también detecta los márgenes blancos.',
      steps: [
        {
          titre: 'Suba el PDF',
          texte:
            'Aparece de inmediato una vista previa de la primera página, con un marco dorado superpuesto que refleja los márgenes introducidos.',
        },
        {
          titre: 'Introduzca los márgenes a retirar',
          texte: 'Cuatro campos, en milímetros: Superior, Inferior, Izquierda, Derecha, todos en 0 por defecto.',
        },
        {
          titre: 'Verifique el marco en la vista previa',
          texte:
            'Si los márgenes superan el tamaño de la página, un mensaje lo indica y bloquea el botón — esta comprobación se realiza solo sobre la primera página.',
        },
        {
          titre: 'Haga clic en «Recortar el PDF»',
          texte:
            'Cada página del documento se verifica y se recorta individualmente en el momento del procesamiento, no solo la primera.',
        },
        {
          titre: 'Descargue el resultado',
          texte: 'El archivo recortado se descarga en cuanto termina el procesamiento.',
        },
      ],
      note: 'En un documento con páginas de tamaños distintos, un margen válido en la vista previa puede ser rechazado en el recorte real si otra página es más pequeña: redúzcalo entonces. El recorte solo cambia el marco de visualización; para hacer desaparecer realmente un contenido, use la herramienta de censura.',
    },
    pt: {
      titre: 'Como cortar um PDF, passo a passo',
      intro:
        'O recorte é ajustado em milímetros ou traçando a área a manter na pré-visualização; um botão também detecta as margens brancas.',
      steps: [
        {
          titre: 'Envie o PDF',
          texte:
            'Uma pré-visualização da primeira página aparece na hora, com uma moldura dourada sobreposta que reflete as margens digitadas.',
        },
        {
          titre: 'Digite as margens a retirar',
          texte: 'Quatro campos, em milímetros: Superior, Inferior, Esquerda, Direita, todos em 0 por padrão.',
        },
        {
          titre: 'Confira a moldura na pré-visualização',
          texte:
            'Se as margens ultrapassarem o tamanho da página, uma mensagem avisa e bloqueia o botão — essa verificação é feita só na primeira página.',
        },
        {
          titre: 'Clique em «Cortar o PDF»',
          texte:
            'Cada página do documento é verificada e cortada individualmente no momento do processamento, não só a primeira.',
        },
        {
          titre: 'Baixe o resultado',
          texte: 'O arquivo cortado é baixado assim que o processamento termina.',
        },
      ],
      note: 'Em um documento com páginas de tamanhos diferentes, uma margem válida na pré-visualização pode ser recusada no corte real se outra página for menor: reduza-a nesse caso. O corte só muda a moldura de exibição; para fazer um conteúdo desaparecer de verdade, use a ferramenta de ocultação.',
    },
    hi: {
      titre: 'PDF को क्रॉप कैसे करें, चरण-दर-चरण',
      intro:
        'क्रॉपिंग मिलीमीटर में तय की जाती है, या प्रीव्यू पर रखने वाला हिस्सा खींचकर; एक बटन सफ़ेद हाशिये भी पहचान लेता है।',
      steps: [
        {
          titre: 'PDF छोड़ें',
          texte:
            'पहले पृष्ठ का प्रीव्यू तुरंत दिखता है, उस पर चढ़े एक सुनहरे फ़्रेम के साथ, जो लिखे गए हाशियों को दर्शाता है।',
        },
        {
          titre: 'हटाने वाले हाशिये लिखें',
          texte:
            'मिलीमीटर में चार फ़ील्ड: ऊपर, नीचे, बाएँ, दाएँ, सब डिफ़ॉल्ट रूप से 0।',
        },
        {
          titre: 'प्रीव्यू पर फ़्रेम जाँचें',
          texte:
            'अगर हाशिये पृष्ठ के आकार से ज़्यादा हों, तो एक संदेश यह बताता है और बटन रोक देता है — यह जाँच सिर्फ़ पहले पृष्ठ पर होती है।',
        },
        {
          titre: '“PDF क्रॉप करें” पर क्लिक करें',
          texte:
            'दस्तावेज़ का हर पृष्ठ प्रोसेसिंग के समय अलग-अलग जाँचा और क्रॉप किया जाता है, सिर्फ़ पहला नहीं।',
        },
        {
          titre: 'नतीजा डाउनलोड करें',
          texte: 'प्रोसेसिंग पूरी होते ही क्रॉप की गई फ़ाइल डाउनलोड होती है।',
        },
      ],
      note: 'अलग-अलग आकार के पृष्ठों वाले दस्तावेज़ में, प्रीव्यू पर मान्य हुआ कोई हाशिया असली क्रॉपिंग के समय अस्वीकार हो सकता है अगर कोई दूसरा पृष्ठ छोटा हो: तब उसे घटाएँ। क्रॉपिंग सिर्फ़ दिखने का फ़्रेम बदलती है; किसी सामग्री को सचमुच गायब करने के लिए रिडैक्शन टूल इस्तेमाल करें।',
    },
    ar: {
      titre: 'كيف تقص هوامش ملف PDF، خطوة بخطوة',
      intro:
        'يُضبط القص بالمليمتر أو برسم المنطقة المراد الاحتفاظ بها على المعاينة؛ ويكتشف زر أيضًا الهوامش البيضاء.',
      steps: [
        {
          titre: 'أفلت ملف PDF',
          texte:
            'تظهر معاينة للصفحة الأولى فورًا، مع إطار ذهبي متراكب يعكس الهوامش المُدخَلة.',
        },
        {
          titre: 'أدخل الهوامش المراد إزالتها',
          texte:
            'أربعة حقول، بالمليمتر: أعلى وأسفل ويسار ويمين، وكلها 0 افتراضيًا.',
        },
        {
          titre: 'تحقق من الإطار على المعاينة',
          texte:
            'إذا تجاوزت الهوامش حجم الصفحة، نبّهت رسالة وعُطّل الزر — ويُجرى هذا الفحص على الصفحة الأولى فقط.',
        },
        {
          titre: 'انقر على «قص هوامش PDF»',
          texte:
            'تُفحص كل صفحة من المستند وتُقصّ هوامشها بمفردها لحظة المعالجة، لا الأولى فقط.',
        },
        {
          titre: 'نزّل النتيجة',
          texte: 'يُنزَّل الملف المقصوص فور انتهاء المعالجة.',
        },
      ],
      note: 'في مستند صفحاته بأحجام مختلفة، قد يُرفض هامش اعتُمد على المعاينة لحظة القص الفعلي إذا كانت صفحة أخرى أصغر: قلّله حينئذ. ولا يغيّر القص سوى إطار العرض؛ ولإخفاء محتوى فعلًا، استخدم أداة التسويد.',
    },
    th: {
      titre: 'วิธีตัดขอบ PDF ทีละขั้นตอน',
      intro:
        'การตัดขอบตั้งเป็นมิลลิเมตรหรือวาดพื้นที่ที่ต้องการเก็บบนตัวอย่าง และมีปุ่มตรวจจับขอบสีขาวด้วย',
      steps: [
        {
          titre: 'วาง PDF',
          texte:
            'ตัวอย่างหน้าแรกจะปรากฏทันที พร้อมกรอบสีทองซ้อนอยู่ ซึ่งสะท้อนระยะขอบที่ป้อน',
        },
        {
          titre: 'ป้อนขอบที่ต้องการตัด',
          texte:
            'สี่ช่อง เป็นมิลลิเมตร ได้แก่ บน ล่าง ซ้าย ขวา ทั้งหมดเป็น 0 ตามค่าเริ่มต้น',
        },
        {
          titre: 'ตรวจสอบกรอบบนตัวอย่าง',
          texte:
            'หากระยะขอบเกินขนาดของหน้า จะมีข้อความแจ้งและบล็อกปุ่ม การตรวจนี้ทำกับหน้าแรกเท่านั้น',
        },
        {
          titre: 'คลิก “ตัดขอบ PDF”',
          texte:
            'ทุกหน้าของเอกสารถูกตรวจและตัดขอบทีละหน้าเมื่อประมวลผล ไม่ใช่แค่หน้าแรก',
        },
        {
          titre: 'ดาวน์โหลดผลลัพธ์',
          texte: 'ไฟล์ที่ตัดขอบแล้วจะถูกดาวน์โหลดทันทีที่ประมวลผลเสร็จ',
        },
      ],
      note: 'กับเอกสารที่หน้ามีขนาดต่างกัน ระยะขอบที่ผ่านการตรวจบนตัวอย่างอาจถูกปฏิเสธเมื่อตัดขอบจริง หากหน้าอื่นเล็กกว่า โปรดลดค่าลง การตัดขอบเปลี่ยนเพียงกรอบการแสดงผล หากต้องการให้เนื้อหาหายไปจริง ให้ใช้เครื่องมือปกปิดข้อมูล',
    },
    ja: {
      titre: 'PDFをトリミングする手順',
      intro:
        'トリミングは、ミリメートルで調整するか、プレビュー上で残す範囲をなぞって指定します。ボタンで、白い余白を検出することもできます。',
      steps: [
        {
          titre: 'PDFを送る',
          texte:
            '1ページ目のプレビューがすぐに表示され、入力した余白を反映した金色の枠が重なります。',
        },
        {
          titre: '切り取る余白を入力する',
          texte: 'ミリメートルで4つの欄があります。上、下、左、右で、既定はすべて0です。',
        },
        {
          titre: 'プレビュー上で枠を確認する',
          texte:
            '余白がページのサイズを超えると、メッセージで知らされ、ボタンがロックされます。この確認は、1ページ目についてだけ行われます。',
        },
        {
          titre: '「PDFをトリミング」をクリックする',
          texte:
            'ドキュメントの各ページは、処理の際に、1ページずつ確認され、切り取られます。1ページ目だけではありません。',
        },
        {
          titre: '結果をダウンロードする',
          texte: '処理が終わると、すぐに、トリミングしたファイルがダウンロードされます。',
        },
      ],
      note: 'ページのサイズが異なるドキュメントでは、プレビューでは有効だった余白が、より小さい別のページがあると、実際のトリミングで拒否されることがあります。その場合は、余白を小さくしてください。トリミングが変えるのは、表示される枠だけです。内容を本当に消すには、墨消しのツールを使ってください。',
    },
    uk: {
      titre: 'Як обрізати PDF, крок за кроком',
      intro:
        'Обрізання налаштовується в міліметрах або окресленням ділянки, яку треба залишити, на попередньому перегляді; кнопка також виявляє білі поля.',
      steps: [
        {
          titre: 'Перетягніть PDF',
          texte:
            'Попередній перегляд першої сторінки зʼявляється одразу, із золотистою рамкою поверх, що відображає введені поля.',
        },
        {
          titre: 'Введіть поля, які треба прибрати',
          texte:
            'Чотири поля в міліметрах: «Верхнє», «Нижнє», «Ліве», «Праве», усі за замовчуванням 0.',
        },
        {
          titre: 'Перевірте рамку на попередньому перегляді',
          texte:
            'Якщо поля перевищують розмір сторінки, повідомлення про це зʼявляється й блокує кнопку: ця перевірка виконується лише на першій сторінці.',
        },
        {
          titre: 'Натисніть «Обрізати PDF»',
          texte:
            'Кожна сторінка документа перевіряється й обрізається окремо в момент обробки, а не лише перша.',
        },
        {
          titre: 'Завантажте результат',
          texte: 'Обрізаний файл завантажується одразу після завершення обробки.',
        },
      ],
      note: 'У документі зі сторінками різних розмірів поле, підтверджене на попередньому перегляді, може бути відхилене під час справжнього обрізання, якщо інша сторінка менша: тоді зменште його. Обрізання змінює лише рамку відображення; щоб справді прибрати вміст, скористайтеся інструментом приховування даних.',
    },
    ko: {
      titre: 'PDF를 자르는 방법, 단계별 안내',
      intro:
        '자르기는 밀리미터 단위로 조정하거나 미리보기에서 남길 영역을 그려서 정하며, 버튼 하나로 흰 여백을 감지할 수도 있습니다.',
      steps: [
        {
          titre: 'PDF를 올리세요',
          texte:
            '첫 페이지의 미리보기가 바로 나타나며, 입력한 여백을 반영하는 금색 테두리가 겹쳐 표시됩니다.',
        },
        {
          titre: '제거할 여백을 입력하세요',
          texte: '밀리미터 단위의 입력란 네 개입니다: 위, 아래, 왼쪽, 오른쪽이며 기본값은 모두 0입니다.',
        },
        {
          titre: '미리보기에서 테두리를 확인하세요',
          texte:
            '여백이 페이지 크기를 넘으면 메시지가 알려 주고 버튼이 막힙니다. 이 확인은 첫 페이지에서만 이루어집니다.',
        },
        {
          titre: '「PDF 자르기」를 클릭하세요',
          texte:
            '문서의 각 페이지는 첫 페이지만이 아니라 처리하는 시점에 하나씩 확인되고 잘립니다.',
        },
        {
          titre: '결과를 내려받으세요',
          texte: '처리가 끝나는 즉시 잘린 파일이 내려받아집니다.',
        },
      ],
      note: '크기가 서로 다른 페이지가 있는 문서에서는 미리보기에서는 유효한 여백이 다른 페이지가 더 작으면 실제 자르기에서 거부될 수 있습니다. 그런 경우 값을 줄이세요. 자르기는 표시 테두리만 바꿉니다. 내용을 정말로 없애려면 가리기 도구를 사용하세요.',
    },
    ru: {
      titre: 'Как обрезать PDF, шаг за шагом',
      intro:
        'Обрезка настраивается в миллиметрах или обведением области, которую нужно оставить, на предварительном просмотре; кнопка также определяет белые поля.',
      steps: [
        {
          titre: 'Перетащите PDF',
          texte:
            'Сразу появляется предварительный просмотр первой страницы с наложенной золотой рамкой, отражающей введённые поля.',
        },
        {
          titre: 'Введите поля, которые нужно убрать',
          texte:
            'Четыре поля в миллиметрах: сверху, снизу, слева, справа — все по умолчанию 0.',
        },
        {
          titre: 'Проверьте рамку на предварительном просмотре',
          texte:
            'Если поля превышают размер страницы, сообщение об этом предупреждает и блокирует кнопку — эта проверка выполняется только на первой странице.',
        },
        {
          titre: 'Нажмите «Обрезать PDF»',
          texte:
            'Каждая страница документа проверяется и обрезается отдельно в момент обработки, а не только первая.',
        },
        {
          titre: 'Скачайте результат',
          texte: 'Обрезанный файл скачивается сразу по окончании обработки.',
        },
      ],
      note: 'В документе со страницами разных размеров поле, принятое на предварительном просмотре, может быть отклонено при реальной обрезке, если другая страница меньше: тогда уменьшите его. Обрезка меняет только рамку отображения; чтобы содержимое действительно исчезло, воспользуйтесь инструментом скрытия данных.',
    },
    zh: {
      titre: '如何裁剪 PDF，一步一步来',
      intro:
        '裁剪可以用毫米来设定，也可以在预览上划出要保留的区域；还有一个按钮可以检测白边。',
      steps: [
        {
          titre: '放入 PDF',
          texte:
            '第一页的预览会立刻出现，上面叠加着一个金色的框，反映出所填写的页边距。',
        },
        {
          titre: '填写要去掉的页边距',
          texte:
            '四个输入框，单位为毫米：上、下、左、右，默认都是 0。',
        },
        {
          titre: '在预览上核对这个框',
          texte:
            '如果页边距超过了页面的尺寸，会有消息提示，并禁用按钮——这项检查只针对第一页。',
        },
        {
          titre: '点击“裁剪 PDF”',
          texte:
            '在处理时，文档的每一页都会被逐页检查并裁剪，而不仅仅是第一页。',
        },
        {
          titre: '下载结果',
          texte: '处理完成后，裁剪后的文件会立刻下载。',
        },
      ],
      note: '对于各页尺寸不同的文档，在预览上通过的页边距，在实际裁剪时，如果另一页更小，可能会被拒绝：这时请调小它。裁剪只改变显示的取景框；若要真正让某些内容消失，请使用涂黑工具。',
    },
    pl: {
      titre: 'Jak przyciąć plik PDF, krok po kroku',
      intro:
        'Przycięcie dostosowuje się w milimetrach albo poprzez zaznaczenie obszaru do zachowania na podglądzie; przycisk wykrywa też białe marginesy.',
      steps: [
        {
          titre: 'Wyślij plik PDF',
          texte:
            'Podgląd pierwszej strony pojawia się od razu, z nałożoną złotą ramką odzwierciedlającą wpisane marginesy.',
        },
        {
          titre: 'Wpisz marginesy do usunięcia',
          texte: 'Cztery pola, w milimetrach: Górny, Dolny, Lewy, Prawy, wszystkie domyślnie na 0.',
        },
        {
          titre: 'Sprawdź ramkę na podglądzie',
          texte:
            'Jeśli marginesy przekraczają rozmiar strony, pojawia się komunikat i blokuje przycisk — ta weryfikacja odbywa się tylko na pierwszej stronie.',
        },
        {
          titre: 'Kliknij „Przytnij plik PDF”',
          texte:
            'Każda strona dokumentu jest sprawdzana i przycinana indywidualnie w momencie przetwarzania, nie tylko pierwsza.',
        },
        {
          titre: 'Pobierz wynik',
          texte: 'Przycięty plik zostaje pobrany zaraz po zakończeniu przetwarzania.',
        },
      ],
      note:
        'W dokumencie ze stronami o różnych rozmiarach margines prawidłowy na podglądzie może zostać odrzucony przy rzeczywistym przycinaniu, jeśli inna strona jest mniejsza: w takim przypadku zmniejsz go. Przycięcie zmienia tylko ramkę wyświetlania; aby treść naprawdę zniknęła, użyj narzędzia zaczerniania.',
    },
    tr: {
      titre: 'Bir PDF nasıl kırpılır, adım adım',
      intro:
        'Kırpma, milimetre cinsinden ayarlanır veya önizlemede korunacak alan çizilerek belirlenir; bir düğme beyaz kenar boşluklarını da algılar.',
      steps: [
        {
          titre: 'PDF’i yükleyin',
          texte:
            'İlk sayfanın önizlemesi hemen görünür; girdiğiniz kenar boşluklarını yansıtan altın rengi bir çerçeve üzerine bindirilir.',
        },
        {
          titre: 'Kaldırılacak kenar boşluklarını girin',
          texte: 'Milimetre cinsinden dört alan: Üst, Alt, Sol, Sağ; hepsi varsayılan olarak 0’dır.',
        },
        {
          titre: 'Çerçeveyi önizlemede kontrol edin',
          texte:
            'Kenar boşlukları sayfa boyutunu aşarsa bir mesaj bunu bildirir ve düğmeyi engeller — bu kontrol yalnızca ilk sayfa üzerinden yapılır.',
        },
        {
          titre: '«PDF’i kırp» üzerine tıklayın',
          texte:
            'Belgenin her sayfası, yalnızca ilki değil, işlem sırasında tek tek kontrol edilir ve kırpılır.',
        },
        {
          titre: 'Sonucu indirin',
          texte: 'İşlem biter bitmez kırpılmış dosya indirilir.',
        },
      ],
      note: 'Sayfa boyutları farklı olan bir belgede, önizlemede geçerli görünen bir kenar boşluğu, başka bir sayfa daha küçükse gerçek kırpma sırasında reddedilebilir: bu durumda değerini azaltın. Kırpma yalnızca görüntüleme çerçevesini değiştirir; bir içeriği gerçekten yok etmek için karartma aracını kullanın.',
    },
    id: {
      titre: 'Cara memotong PDF, langkah demi langkah',
      intro:
        'Pemotongan diatur dalam milimeter atau dengan menggambar area yang ingin dipertahankan pada pratinjau; sebuah tombol juga mendeteksi margin putih.',
      steps: [
        {
          titre: 'Unggah PDF',
          texte:
            'Pratinjau halaman pertama langsung muncul, dengan bingkai emas yang ditumpangkan mencerminkan margin yang dimasukkan.',
        },
        {
          titre: 'Masukkan margin yang akan dihapus',
          texte:
            'Empat kolom, dalam milimeter: Atas, Bawah, Kiri, Kanan, semuanya 0 secara baku.',
        },
        {
          titre: 'Periksa bingkai pada pratinjau',
          texte:
            'Jika margin melebihi ukuran halaman, sebuah pesan menandakannya dan memblokir tombol — pemeriksaan ini hanya dilakukan pada halaman pertama.',
        },
        {
          titre: 'Klik «Potong PDF»',
          texte:
            'Setiap halaman dokumen diperiksa dan dipotong secara individual saat pemrosesan, bukan hanya halaman pertama.',
        },
        {
          titre: 'Unduh hasilnya',
          texte:
            'Berkas yang dipotong langsung diunduh setelah pemrosesan selesai.',
        },
      ],
      note:
        'Pada dokumen dengan halaman berukuran berbeda-beda, margin yang divalidasi pada pratinjau bisa ditolak saat pemotongan sesungguhnya jika ada halaman lain yang lebih kecil: kurangi nilainya dalam kasus itu. Pemotongan hanya mengubah bingkai tampilan; untuk benar-benar menghilangkan suatu isi, gunakan alat penyensoran.',
    },
    nl: {
      titre: 'Hoe u een PDF bijsnijdt, stap voor stap',
      intro:
        'Het bijsnijden wordt ingesteld in millimeter of door het te behouden gebied op de voorvertoning te tekenen; een knop detecteert ook de witte marges.',
      steps: [
        {
          titre: 'Stuur de PDF',
          texte:
            'Een voorvertoning van de eerste pagina verschijnt meteen, met een gouden kader eroverheen dat de ingevoerde marges weergeeft.',
        },
        {
          titre: 'Voer de te verwijderen marges in',
          texte:
            'Vier velden, in millimeter: Boven, Onder, Links, Rechts, allemaal standaard op 0.',
        },
        {
          titre: 'Controleer het kader op de voorvertoning',
          texte:
            'Overschrijden de marges de paginagrootte, dan waarschuwt een melding en wordt de knop geblokkeerd — deze controle gebeurt alleen op de eerste pagina.',
        },
        {
          titre: 'Klik op «PDF bijsnijden»',
          texte:
            'Elke pagina van het document wordt afzonderlijk gecontroleerd en bijgesneden op het moment van verwerking, niet alleen de eerste.',
        },
        {
          titre: 'Download het resultaat',
          texte:
            'Het bijgesneden bestand wordt gedownload zodra de verwerking is voltooid.',
        },
      ],
      note:
        'Bij een document met pagina’s van verschillende afmetingen kan een marge die geldig is op de voorvertoning bij het echte bijsnijden worden geweigerd als een andere pagina kleiner is: verklein deze in dat geval. Het bijsnijden verandert alleen het weergavekader; om inhoud echt te laten verdwijnen, gebruikt u de zwartlaktool.',
    },
    vi: {
      titre: 'Cách xén PDF, từng bước',
      intro:
        'Việc xén được chỉnh bằng milimét hoặc bằng cách vẽ vùng cần giữ lại trên bản xem trước; một nút cũng có thể tự phát hiện lề trắng.',
      steps: [
        {
          titre: 'Tải lên PDF',
          texte:
            'Bản xem trước của trang đầu tiên hiện ra ngay lập tức, với khung viền vàng chồng lên phản ánh các lề đã nhập.',
        },
        {
          titre: 'Nhập các lề cần xén bỏ',
          texte: 'Bốn ô, tính bằng milimét: Trên, Dưới, Trái, Phải, tất cả mặc định là 0.',
        },
        {
          titre: 'Kiểm tra khung viền trên bản xem trước',
          texte:
            'Nếu lề vượt quá kích thước trang, một thông báo sẽ báo và khóa nút bấm lại — việc kiểm tra này chỉ thực hiện trên trang đầu tiên.',
        },
        {
          titre: 'Nhấp vào "Xén PDF"',
          texte:
            'Từng trang của tài liệu được kiểm tra và xén riêng lẻ vào lúc xử lý thực sự, không chỉ trang đầu.',
        },
        {
          titre: 'Tải xuống kết quả',
          texte: 'Tệp đã xén được tải xuống ngay khi xử lý xong.',
        },
      ],
      note: 'Với một tài liệu có các trang kích thước khác nhau, một lề đã hợp lệ trên bản xem trước có thể bị từ chối lúc xén thật nếu một trang khác nhỏ hơn: khi đó hãy giảm lề lại. Việc xén chỉ thay đổi khung hiển thị; để thực sự làm biến mất một nội dung, hãy dùng công cụ bôi đen.',
    },
  },

  aplatir: {
    fr: {
      titre: 'Comment aplatir un PDF, étape par étape',
      intro:
        'Aplatir un PDF fige ses champs de formulaire et ses annotations dans le contenu de la page, en un seul geste, sans réglage à faire.',
      steps: [
        {
          titre: 'Déposez le PDF à aplatir',
          texte:
            'Le nombre de pages et le nombre de champs de formulaire détectés s’affichent aussitôt.',
        },
        {
          titre: 'Repérez l’avertissement si aucun champ n’est trouvé',
          texte:
            'VellumPDF le signale clairement — l’effet sera limité, mais rien n’empêche de continuer.',
        },
        {
          titre: 'Cliquez sur « Aplatir le document »',
          texte:
            'Il n’y a aucune case à cocher ni option à choisir : VellumPDF fond en une fois les champs de formulaire et les annotations dans le contenu de chaque page.',
        },
        {
          titre: 'Téléchargez le fichier aplati',
          texte:
            'Le document obtenu s’affiche désormais de façon identique partout, et ses champs ne sont plus modifiables.',
        },
      ],
      note: 'Si le PDF ne contient aucun champ de formulaire, VellumPDF l’aplatit quand même sans erreur : le fichier produit est alors simplement identique à celui déposé. L’aplatissement ne supprime pas un texte caché sous une annotation — pour retirer un contenu, utilisez l’outil de caviardage.',
    },
    de: {
      titre: 'PDF fixieren (aplatir): Schritt für Schritt',
      intro:
        'Ein PDF zu fixieren verschmilzt seine Formularfelder und Anmerkungen mit dem Seiteninhalt, in einem einzigen Schritt, ohne irgendeine Einstellung.',
      steps: [
        {
          titre: 'Legen Sie das zu fixierende PDF ab',
          texte:
            'Die Anzahl Seiten und die Anzahl erkannter Formularfelder werden sofort angezeigt.',
        },
        {
          titre: 'Beachten Sie den Hinweis, falls kein Feld gefunden wird',
          texte:
            'VellumPDF weist klar darauf hin — die Wirkung wird begrenzt sein, doch nichts hindert Sie am Fortfahren.',
        },
        {
          titre: 'Klicken Sie auf «Dokument fixieren»',
          texte:
            'Es gibt keine Checkbox und keine Option zur Auswahl: VellumPDF verschmilzt in einem Zug die Formularfelder und Anmerkungen mit dem Inhalt jeder Seite.',
        },
        {
          titre: 'Laden Sie die fixierte Datei herunter',
          texte:
            'Das erhaltene Dokument sieht nun überall identisch aus, und seine Felder sind nicht mehr veränderbar.',
        },
      ],
      note: 'Enthält das PDF keine Formularfelder, fixiert VellumPDF es trotzdem ohne Fehler: Die erzeugte Datei ist dann schlicht identisch mit der abgelegten. Das Fixieren entfernt keinen Text, der unter einer Anmerkung verborgen ist — um einen Inhalt zu entfernen, verwenden Sie das Schwärzen-Werkzeug.',
    },
    it: {
      titre: 'Come appiattire un PDF, passo dopo passo',
      intro:
        'Appiattire un PDF fonde i suoi campi modulo e le sue annotazioni nel contenuto della pagina, in un unico gesto, senza alcuna impostazione da fare.',
      steps: [
        {
          titre: 'Depositi il PDF da appiattire',
          texte:
            'Il numero di pagine e il numero di campi modulo rilevati appaiono subito.',
        },
        {
          titre: 'Noti l’avviso se non viene trovato alcun campo',
          texte:
            'VellumPDF lo segnala chiaramente — l’effetto sarà limitato, ma nulla impedisce di proseguire.',
        },
        {
          titre: 'Clicchi su «Appiattire il documento»',
          texte:
            'Non c’è alcuna casella da spuntare né opzione da scegliere: VellumPDF fonde in un colpo solo i campi modulo e le annotazioni nel contenuto di ogni pagina.',
        },
        {
          titre: 'Scarichi il file appiattito',
          texte:
            'Il documento ottenuto appare ora identico ovunque, e i suoi campi non sono più modificabili.',
        },
      ],
      note: 'Se il PDF non contiene alcun campo modulo, VellumPDF lo appiattisce comunque senza errori: il file prodotto è allora semplicemente identico a quello depositato. L’appiattimento non rimuove un testo nascosto sotto un’annotazione — per togliere un contenuto, usi lo strumento di oscuramento.',
    },
    en: {
      titre: 'How to flatten a PDF, step by step',
      intro:
        'Flattening a PDF merges its form fields and annotations into the page content, in a single action, with nothing to configure.',
      steps: [
        {
          titre: 'Drop in the PDF to flatten',
          texte: 'The page count and the number of detected form fields appear right away.',
        },
        {
          titre: 'Note the warning if no field is found',
          texte:
            'VellumPDF states it plainly — the effect will be limited, but nothing stops you from continuing.',
        },
        {
          titre: 'Click “Flatten the document”',
          texte:
            'There is no checkbox and no option to pick: VellumPDF merges the form fields and annotations into every page’s content in one go.',
        },
        {
          titre: 'Download the flattened file',
          texte:
            'The resulting document now looks identical everywhere, and its fields can no longer be edited.',
        },
      ],
      note: 'If the PDF has no form fields, VellumPDF flattens it anyway without error: the produced file is then simply identical to the one dropped in. Flattening does not remove text hidden under an annotation — to remove content, use the redaction tool.',
    },
    es: {
      titre: 'Cómo aplanar un PDF, paso a paso',
      intro:
        'Aplanar un PDF fija sus campos de formulario y sus anotaciones en el contenido de la página, en un solo gesto, sin ningún ajuste que hacer.',
      steps: [
        {
          titre: 'Suba el PDF a aplanar',
          texte: 'El número de páginas y el número de campos de formulario detectados se muestran de inmediato.',
        },
        {
          titre: 'Observe la advertencia si no se encuentra ningún campo',
          texte: 'VellumPDF lo indica claramente — el efecto será limitado, pero nada impide continuar.',
        },
        {
          titre: 'Haga clic en «Aplanar el documento»',
          texte:
            'No hay ninguna casilla ni opción que elegir: VellumPDF fusiona de una vez los campos de formulario y las anotaciones en el contenido de cada página.',
        },
        {
          titre: 'Descargue el archivo aplanado',
          texte:
            'El documento obtenido se muestra ahora de forma idéntica en todas partes, y sus campos ya no son modificables.',
        },
      ],
      note: 'Si el PDF no contiene ningún campo de formulario, VellumPDF lo aplana igualmente sin error: el archivo producido es entonces simplemente idéntico al depositado. El aplanado no elimina un texto oculto bajo una anotación — para retirar un contenido, use la herramienta de censura.',
    },
    pt: {
      titre: 'Como achatar um PDF, passo a passo',
      intro:
        'Achatar um PDF fixa os campos de formulário e as anotações dele no conteúdo da página, em um único gesto, sem nenhum ajuste a fazer.',
      steps: [
        {
          titre: 'Envie o PDF a achatar',
          texte: 'O número de páginas e o número de campos de formulário detectados aparecem na hora.',
        },
        {
          titre: 'Observe o aviso se nenhum campo for encontrado',
          texte: 'O VellumPDF indica isso claramente — o efeito será limitado, mas nada impede de continuar.',
        },
        {
          titre: 'Clique em «Achatar o documento»',
          texte:
            'Não há nenhuma caixa nem opção a escolher: o VellumPDF funde de uma vez os campos de formulário e as anotações ao conteúdo de cada página.',
        },
        {
          titre: 'Baixe o arquivo achatado',
          texte:
            'O documento obtido passa a ser exibido de forma idêntica em todo lugar, e os campos dele não podem mais ser alterados.',
        },
      ],
      note: 'Se o PDF não tiver nenhum campo de formulário, o VellumPDF o achata mesmo assim, sem erro: o arquivo produzido fica então simplesmente idêntico ao depositado. O achatamento não remove um texto escondido sob uma anotação — para retirar um conteúdo, use a ferramenta de ocultação.',
    },
    hi: {
      titre: 'PDF को फ़्लैटन कैसे करें, चरण-दर-चरण',
      intro:
        'PDF को फ़्लैटन करना उसके फ़ॉर्म फ़ील्ड और एनोटेशन को पृष्ठ की सामग्री में स्थिर कर देता है, एक ही क्रिया में, बिना कोई सेटिंग किए।',
      steps: [
        {
          titre: 'फ़्लैटन करने वाली PDF छोड़ें',
          texte:
            'पृष्ठों की संख्या और पहचाने गए फ़ॉर्म फ़ील्ड की संख्या तुरंत दिखती है।',
        },
        {
          titre: 'अगर कोई फ़ील्ड न मिले तो चेतावनी पर ध्यान दें',
          texte:
            'VellumPDF इसे साफ़ बताता है — असर सीमित रहेगा, पर जारी रखने से कोई नहीं रोकता।',
        },
        {
          titre: '“दस्तावेज़ फ़्लैटन करें” पर क्लिक करें',
          texte:
            'कोई खाना चुनना या कोई विकल्प तय करना नहीं है: VellumPDF एक ही बार में फ़ॉर्म फ़ील्ड और एनोटेशन को हर पृष्ठ की सामग्री में मिला देता है।',
        },
        {
          titre: 'फ़्लैटन की गई फ़ाइल डाउनलोड करें',
          texte:
            'बना हुआ दस्तावेज़ अब हर जगह एक जैसा दिखता है, और उसके फ़ील्ड बदले नहीं जा सकते।',
        },
      ],
      note: 'अगर PDF में कोई फ़ॉर्म फ़ील्ड नहीं है, तब भी VellumPDF उसे बिना त्रुटि के फ़्लैटन कर देता है: तब बनने वाली फ़ाइल बस डाली गई फ़ाइल जैसी ही होती है। फ़्लैटन करना किसी एनोटेशन के नीचे छिपे टेक्स्ट को नहीं हटाता — किसी सामग्री को हटाने के लिए रिडैक्शन टूल इस्तेमाल करें।',
    },
    ar: {
      titre: 'كيف تسطّح ملف PDF، خطوة بخطوة',
      intro:
        'يثبّت تسطيح ملف PDF حقول نموذجه وتعليقاته في محتوى الصفحة، بحركة واحدة، دون أي ضبط.',
      steps: [
        {
          titre: 'أفلت ملف PDF المراد تسطيحه',
          texte:
            'يظهر عدد الصفحات وعدد حقول النموذج المكتشفة فورًا.',
        },
        {
          titre: 'لاحظ التنبيه إذا لم يُعثر على أي حقل',
          texte:
            'يبيّن VellumPDF ذلك بوضوح — سيكون الأثر محدودًا، لكن لا شيء يمنع المتابعة.',
        },
        {
          titre: 'انقر على «تسطيح المستند»',
          texte:
            'لا توجد أي خانة يجب تحديدها ولا خيار يجب اختياره: يدمج VellumPDF دفعة واحدة حقول النموذج والتعليقات في محتوى كل صفحة.',
        },
        {
          titre: 'نزّل الملف المسطَّح',
          texte:
            'يُعرض المستند الناتج الآن بشكل متطابق في كل مكان، ولا تعود حقوله قابلة للتعديل.',
        },
      ],
      note: 'إذا لم يحتو ملف PDF على أي حقل نموذج، فإن VellumPDF يسطّحه مع ذلك دون خطأ: فيكون الملف الناتج مطابقًا للملف المُفلَت ببساطة. ولا يحذف التسطيح نصًا مخفيًا تحت تعليق — ولإزالة محتوى، استخدم أداة التسويد.',
    },
    th: {
      titre: 'วิธีแฟลตเทน PDF ทีละขั้นตอน',
      intro:
        'การแฟลตเทน PDF ตรึงช่องแบบฟอร์มและคำอธิบายประกอบไว้ในเนื้อหาของหน้า ในการกระทำเดียว โดยไม่ต้องตั้งค่าใด',
      steps: [
        {
          titre: 'วาง PDF ที่ต้องการแฟลตเทน',
          texte:
            'จำนวนหน้าและจำนวนช่องแบบฟอร์มที่ตรวจพบจะแสดงทันที',
        },
        {
          titre: 'สังเกตคำเตือนหากไม่พบช่อง',
          texte:
            'VellumPDF แจ้งอย่างชัดเจน ผลที่ได้จะมีจำกัด แต่ไม่มีอะไรห้ามไม่ให้ดำเนินการต่อ',
        },
        {
          titre: 'คลิก “แฟลตเทนเอกสาร”',
          texte:
            'ไม่มีช่องทำเครื่องหมายหรือตัวเลือกให้เลือก VellumPDF รวมช่องแบบฟอร์มและคำอธิบายประกอบเข้ากับเนื้อหาของแต่ละหน้าในครั้งเดียว',
        },
        {
          titre: 'ดาวน์โหลดไฟล์ที่แฟลตเทนแล้ว',
          texte:
            'เอกสารที่ได้จะแสดงผลเหมือนกันทุกที่ และช่องต่าง ๆ แก้ไขไม่ได้อีก',
        },
      ],
      note: 'หาก PDF ไม่มีช่องแบบฟอร์ม VellumPDF ก็ยังแฟลตเทนให้โดยไม่เกิดข้อผิดพลาด ไฟล์ที่ได้จะเหมือนกับไฟล์ที่วางทุกประการ การแฟลตเทนไม่ลบข้อความที่ซ่อนอยู่ใต้คำอธิบายประกอบ หากต้องการนำเนื้อหาออก ให้ใช้เครื่องมือปกปิดข้อมูล',
    },
    ja: {
      titre: 'PDFをフラット化する手順',
      intro:
        'PDFをフラット化すると、フォーム項目と注釈が、ページの内容に固定されます。1回の操作で済み、調整するものはありません。',
      steps: [
        {
          titre: 'フラット化するPDFを送る',
          texte: 'ページ数と、検出されたフォーム項目の数が、すぐに表示されます。',
        },
        {
          titre: '項目が見つからなかった場合の警告を見る',
          texte: 'VellumPDFは、それをはっきり示します。効果は限定的ですが、続けることは妨げられません。',
        },
        {
          titre: '「ドキュメントをフラット化」をクリックする',
          texte:
            'チェックボックスも、選ぶオプションもありません。VellumPDFは、フォーム項目と注釈を、各ページの内容に、一度に統合します。',
        },
        {
          titre: 'フラット化したファイルをダウンロードする',
          texte:
            '得られたドキュメントは、どこでも同じ見た目で表示され、その項目は、もう変更できません。',
        },
      ],
      note: 'PDFにフォーム項目がまったくない場合でも、VellumPDFは、エラーなしでフラット化します。作成されるファイルは、そのときは、ドロップしたものとまったく同じになります。フラット化は、注釈の下に隠れたテキストを取り除きません。内容を取り除くには、墨消しのツールを使ってください。',
    },
    uk: {
      titre: 'Як звести шари PDF, крок за кроком',
      intro:
        'Зведення шарів PDF фіксує його поля форм і анотації у вмісті сторінки одним жестом, без жодних налаштувань.',
      steps: [
        {
          titre: 'Перетягніть PDF, у якому треба звести шари',
          texte:
            'Кількість сторінок і кількість виявлених полів форм зʼявляються одразу.',
        },
        {
          titre: 'Зверніть увагу на попередження, якщо полів не знайдено',
          texte:
            'VellumPDF чітко про це повідомляє: ефект буде обмеженим, але ніщо не заважає продовжити.',
        },
        {
          titre: 'Натисніть «Звести шари документа»',
          texte:
            'Немає жодного прапорця чи опції для вибору: VellumPDF одразу зливає поля форм і анотації з вмістом кожної сторінки.',
        },
        {
          titre: 'Завантажте файл зі зведеними шарами',
          texte:
            'Отриманий документ тепер скрізь відображається однаково, а його поля більше не можна змінити.',
        },
      ],
      note: 'Якщо PDF не містить жодного поля форми, VellumPDF усе одно зводить шари без помилки: створений файл тоді просто ідентичний завантаженому. Зведення шарів не видаляє текст, схований під анотацією: щоб прибрати вміст, скористайтеся інструментом приховування даних.',
    },
    ko: {
      titre: 'PDF를 평면화하는 방법, 단계별 안내',
      intro:
        'PDF를 평면화하면 양식 필드와 주석이 페이지 내용에 고정됩니다. 동작은 한 번으로 끝나며 조정할 설정은 없습니다.',
      steps: [
        {
          titre: '평면화할 PDF를 올리세요',
          texte: '페이지 수와 감지된 양식 필드 수가 바로 나타납니다.',
        },
        {
          titre: '필드가 발견되지 않으면 안내를 확인하세요',
          texte: 'VellumPDF가 이를 분명히 알려 줍니다. 효과는 제한적이겠지만 계속 진행하는 데는 문제가 없습니다.',
        },
        {
          titre: '「문서 평면화」를 클릭하세요',
          texte:
            '선택할 체크 박스도 옵션도 없습니다. VellumPDF가 양식 필드와 주석을 각 페이지의 내용에 한 번에 합칩니다.',
        },
        {
          titre: '평면화된 파일을 내려받으세요',
          texte:
            '만들어진 문서는 어디서나 똑같이 표시되며, 필드를 더 이상 수정할 수 없습니다.',
        },
      ],
      note: 'PDF에 양식 필드가 하나도 없어도 VellumPDF는 오류 없이 평면화합니다. 이 경우 만들어진 파일은 올린 파일과 똑같습니다. 평면화는 주석 아래에 숨은 텍스트를 제거하지 않습니다. 내용을 없애려면 가리기 도구를 사용하세요.',
    },
    ru: {
      titre: 'Как свести слои PDF, шаг за шагом',
      intro:
        'Сведение слоёв PDF фиксирует его поля формы и аннотации в содержимом страницы одним действием, без настроек.',
      steps: [
        {
          titre: 'Перетащите PDF, слои которого нужно свести',
          texte:
            'Число страниц и число обнаруженных полей формы сразу отображаются.',
        },
        {
          titre: 'Обратите внимание на предупреждение, если полей не найдено',
          texte:
            'VellumPDF сообщает об этом прямо — эффект будет ограничен, но ничто не мешает продолжить.',
        },
        {
          titre: 'Нажмите «Свести слои документа»',
          texte:
            'Нет ни флажков, ни параметров для выбора: VellumPDF разом объединяет поля формы и аннотации с содержимым каждой страницы.',
        },
        {
          titre: 'Скачайте файл со сведёнными слоями',
          texte:
            'Полученный документ теперь отображается одинаково везде, а его поля больше нельзя изменить.',
        },
      ],
      note: 'Если в PDF нет ни одного поля формы, VellumPDF всё равно сводит слои без ошибки: созданный файл тогда просто совпадает с загруженным. Сведение слоёв не удаляет текст, спрятанный под аннотацией, — чтобы убрать содержимое, воспользуйтесь инструментом скрытия данных.',
    },
    zh: {
      titre: '如何拼合 PDF，一步一步来',
      intro:
        '拼合 PDF，会一步到位地把它的表单字段和批注固定到页面内容中，无需任何设置。',
      steps: [
        {
          titre: '放入要拼合的 PDF',
          texte:
            '页数和检测到的表单字段数量会立刻显示出来。',
        },
        {
          titre: '如果没有找到任何字段，请留意警告',
          texte:
            'VellumPDF 会明确指出这一点——效果会很有限，但不妨碍继续。',
        },
        {
          titre: '点击“拼合文档”',
          texte:
            '没有需要勾选的选项，也没有需要选择的设置：VellumPDF 会一次性把表单字段和批注，融入每一页的内容。',
        },
        {
          titre: '下载拼合后的文件',
          texte:
            '得到的文档，此后在任何地方的显示都完全一致，其中的字段也不能再被修改。',
        },
      ],
      note: '如果 PDF 不含任何表单字段，VellumPDF 也会照常拼合，不会报错：这时生成的文件，只是与放入的文件完全相同。拼合不会删除藏在批注下面的文字——若要移除内容，请使用涂黑工具。',
    },
    pl: {
      titre: 'Jak spłaszczyć plik PDF, krok po kroku',
      intro:
        'Spłaszczenie utrwala pola formularza i adnotacje w treści strony, jednym gestem, bez żadnego ustawienia do wyboru.',
      steps: [
        {
          titre: 'Wyślij plik PDF do spłaszczenia',
          texte: 'Liczba stron i liczba wykrytych pól formularza pojawiają się od razu.',
        },
        {
          titre: 'Zwróć uwagę na ostrzeżenie, jeśli nie znaleziono żadnego pola',
          texte: 'VellumPDF wyraźnie to wskazuje — efekt będzie ograniczony, ale nic nie stoi na przeszkodzie, aby kontynuować.',
        },
        {
          titre: 'Kliknij „Spłaszcz dokument”',
          texte:
            'Nie ma żadnego pola ani opcji do wyboru: VellumPDF od razu scala pola formularza i adnotacje z treścią każdej strony.',
        },
        {
          titre: 'Pobierz spłaszczony plik',
          texte: 'Uzyskany dokument wyświetla się odtąd identycznie wszędzie, a jego pól nie da się już zmienić.',
        },
      ],
      note:
        'Jeśli plik PDF nie ma żadnego pola formularza, VellumPDF i tak go spłaszcza, bez błędu: wygenerowany plik jest wtedy po prostu identyczny z przesłanym. Spłaszczenie nie usuwa tekstu ukrytego pod adnotacją — aby usunąć treść, użyj narzędzia zaczerniania.',
    },
    tr: {
      titre: 'Bir PDF nasıl düzleştirilir, adım adım',
      intro:
        'Bir PDF’i düzleştirmek, form alanlarını ve ek açıklamalarını tek bir hamlede, hiçbir ayar yapmadan sayfa içeriğine sabitler.',
      steps: [
        {
          titre: 'Düzleştirilecek PDF’i yükleyin',
          texte: 'Sayfa sayısı ve algılanan form alanı sayısı hemen görüntülenir.',
        },
        {
          titre: 'Hiçbir alan bulunamazsa uyarıyı fark edin',
          texte: 'VellumPDF bunu açıkça belirtir — etki sınırlı olacaktır, ama devam etmenizi engelleyen hiçbir şey yoktur.',
        },
        {
          titre: '«Belgeyi düzleştir» üzerine tıklayın',
          texte:
            'İşaretlenecek hiçbir kutu veya seçilecek hiçbir seçenek yoktur: VellumPDF, form alanlarını ve ek açıklamaları tek seferde her sayfanın içeriğiyle birleştirir.',
        },
        {
          titre: 'Düzleştirilmiş dosyayı indirin',
          texte:
            'Elde edilen belge artık her yerde aynı görünür ve alanları bir daha değiştirilemez.',
        },
      ],
      note: 'PDF hiçbir form alanı içermiyorsa VellumPDF onu yine de hatasız düzleştirir: üretilen dosya bu durumda yüklenenle tıpatıp aynıdır. Düzleştirme, bir ek açıklamanın altına gizlenmiş bir metni kaldırmaz — bir içeriği kaldırmak için karartma aracını kullanın.',
    },
    id: {
      titre: 'Cara meratakan PDF, langkah demi langkah',
      intro:
        'Meratakan PDF membekukan kolom formulir dan anotasinya ke dalam isi halaman, dalam satu gerakan, tanpa pengaturan apa pun yang perlu dilakukan.',
      steps: [
        {
          titre: 'Unggah PDF yang ingin diratakan',
          texte:
            'Jumlah halaman dan jumlah kolom formulir yang terdeteksi langsung ditampilkan.',
        },
        {
          titre: 'Perhatikan peringatan jika tidak ada kolom yang ditemukan',
          texte:
            'VellumPDF menandainya dengan jelas — efeknya akan terbatas, tetapi tidak ada yang menghalangi Anda untuk melanjutkan.',
        },
        {
          titre: 'Klik «Ratakan dokumen»',
          texte:
            'Tidak ada kotak centang maupun opsi untuk dipilih: VellumPDF langsung menggabungkan kolom formulir dan anotasi ke dalam isi setiap halaman.',
        },
        {
          titre: 'Unduh berkas yang telah diratakan',
          texte:
            'Dokumen yang dihasilkan kini tampil sama di mana pun, dan kolomnya tidak lagi dapat diubah.',
        },
      ],
      note:
        'Jika PDF tidak mengandung kolom formulir sama sekali, VellumPDF tetap meratakannya tanpa kesalahan: berkas yang dihasilkan kemudian identik dengan yang diunggah. Perataan tidak menghapus teks yang tersembunyi di bawah anotasi — untuk menghilangkan suatu isi, gunakan alat penyensoran.',
    },
    nl: {
      titre: 'Hoe u een PDF afvlakt, stap voor stap',
      intro:
        'Een PDF afvlakken legt de formuliervelden en de annotaties ervan vast in de inhoud van de pagina, in één handeling, zonder enige instelling.',
      steps: [
        {
          titre: 'Stuur de af te vlakken PDF',
          texte:
            'Het aantal pagina’s en het aantal gedetecteerde formuliervelden verschijnen meteen.',
        },
        {
          titre: 'Bekijk de waarschuwing als er geen enkel veld wordt gevonden',
          texte:
            'VellumPDF geeft dit duidelijk aan — het effect zal beperkt zijn, maar niets belet u om door te gaan.',
        },
        {
          titre: 'Klik op «Document afvlakken»',
          texte:
            'Er is geen enkel vakje of optie te kiezen: VellumPDF voegt in één keer de formuliervelden en de annotaties samen met de inhoud van elke pagina.',
        },
        {
          titre: 'Download het afgevlakte bestand',
          texte:
            'Het verkregen document wordt overal identiek weergegeven, en de velden ervan kunnen niet meer worden gewijzigd.',
        },
      ],
      note:
        'Heeft de PDF geen enkel formulierveld, dan vlakt VellumPDF hem toch af, zonder fout: het geproduceerde bestand blijft dan simpelweg identiek aan het ingevoerde bestand. Het afvlakken verwijdert geen tekst die onder een annotatie verborgen zit — gebruik voor het verwijderen van inhoud de zwartlaktool.',
    },
    vi: {
      titre: 'Cách làm phẳng PDF, từng bước',
      intro:
        'Làm phẳng một PDF sẽ cố định các trường biểu mẫu và chú thích vào nội dung trang, chỉ trong một thao tác, không cần chỉnh gì thêm.',
      steps: [
        {
          titre: 'Tải lên PDF cần làm phẳng',
          texte: 'Số trang và số trường biểu mẫu được phát hiện hiển thị ngay lập tức.',
        },
        {
          titre: 'Chú ý cảnh báo nếu không tìm thấy trường nào',
          texte: 'VellumPDF nêu rõ điều này — hiệu quả sẽ hạn chế, nhưng không có gì ngăn bạn tiếp tục.',
        },
        {
          titre: 'Nhấp vào "Làm phẳng tài liệu"',
          texte:
            'Không có ô nào để chọn cũng không có tùy chọn nào: VellumPDF gộp một lần các trường biểu mẫu và chú thích vào nội dung của từng trang.',
        },
        {
          titre: 'Tải xuống tệp đã làm phẳng',
          texte:
            'Tài liệu thu được giờ đây hiển thị giống hệt nhau ở mọi nơi, và các trường của nó không thể chỉnh sửa được nữa.',
        },
      ],
      note: 'Nếu PDF không chứa trường biểu mẫu nào, VellumPDF vẫn làm phẳng bình thường mà không báo lỗi: tệp tạo ra khi đó đơn giản là giống hệt tệp đã tải lên. Việc làm phẳng không xóa văn bản bị ẩn dưới một chú thích — để loại bỏ một nội dung, hãy dùng công cụ bôi đen.',
    },
  },

  reparer: {
    fr: {
      titre: 'Comment réparer un PDF endommagé, étape par étape',
      intro:
        'Un fichier tronqué, mal fermé par une imprimante ou refusé par votre lecteur habituel passe par deux moteurs de reconstruction avant que VellumPDF ne renonce.',
      steps: [
        {
          titre: 'Déposez le PDF endommagé',
          texte:
            'VellumPDF ne le lit pas au préalable : il le confie tel quel au moteur de réparation, justement pour ne pas échouer là où celui-ci sait encore travailler.',
        },
        {
          titre: 'Cliquez sur « Réparer »',
          texte:
            'Le premier moteur, qpdf, reconstruit la table des références croisées et réassemble les objets du fichier.',
        },
        {
          titre: 'Laissez le second moteur prendre le relais si besoin',
          texte:
            'Si qpdf échoue, VellumPDF tente automatiquement de reconstruire le document à partir des objets encore lisibles. Un message le signale et invite à vérifier le résultat avant de le diffuser.',
        },
        {
          titre: 'Téléchargez le fichier réparé, ou réessayez',
          texte:
            'Si les deux moteurs échouent, le message d’erreur détaillé s’affiche et un bouton permet d’essayer un autre fichier.',
        },
      ],
      note: 'Les deux moteurs échouent sur des cas différents ; aucun ne peut recréer des données réellement perdues. La réparation retire au passage les restrictions d’impression et de copie du fichier, mais jamais un mot de passe d’ouverture.',
    },
    de: {
      titre: 'Beschädigtes PDF reparieren: Schritt für Schritt',
      intro:
        'Eine abgeschnittene, von einem Drucker fehlerhaft geschlossene oder vom üblichen Reader abgelehnte Datei durchläuft zwei Wiederherstellungs-Engines, bevor VellumPDF aufgibt.',
      steps: [
        {
          titre: 'Legen Sie das beschädigte PDF ab',
          texte:
            'VellumPDF liest es vorher nicht: Es übergibt es unverändert der Reparatur-Engine, gerade damit es nicht dort scheitert, wo diese noch arbeiten kann.',
        },
        {
          titre: 'Klicken Sie auf «Reparieren»',
          texte:
            'Die erste Engine, qpdf, baut die Querverweistabelle neu auf und setzt die Objekte der Datei neu zusammen.',
        },
        {
          titre: 'Lassen Sie bei Bedarf die zweite Engine übernehmen',
          texte:
            'Scheitert qpdf, versucht VellumPDF automatisch, das Dokument aus den noch lesbaren Objekten wiederherzustellen. Eine Meldung weist darauf hin und empfiehlt, das Ergebnis vor der Weitergabe zu prüfen.',
        },
        {
          titre: 'Laden Sie die reparierte Datei herunter, oder versuchen Sie es erneut',
          texte:
            'Scheitern beide Engines, erscheint die ausführliche Fehlermeldung, und eine Schaltfläche erlaubt, eine andere Datei zu versuchen.',
        },
      ],
      note: 'Die beiden Engines scheitern an unterschiedlichen Fällen; keine kann wirklich verlorene Daten wiederherstellen. Die Reparatur entfernt dabei Druck- und Kopierbeschränkungen der Datei, aber nie ein Öffnungspasswort.',
    },
    it: {
      titre: 'Come riparare un PDF danneggiato, passo dopo passo',
      intro:
        'Un file troncato, chiuso in modo scorretto da una stampante o rifiutato dal suo lettore abituale passa attraverso due motori di ricostruzione prima che VellumPDF rinunci.',
      steps: [
        {
          titre: 'Depositi il PDF danneggiato',
          texte:
            'VellumPDF non lo legge preventivamente: lo affida così com’è al motore di riparazione, proprio per non fallire dove questo sa ancora lavorare.',
        },
        {
          titre: 'Clicchi su «Riparare»',
          texte:
            'Il primo motore, qpdf, ricostruisce la tabella dei riferimenti incrociati e riassembla gli oggetti del file.',
        },
        {
          titre: 'Lasci che il secondo motore subentri se necessario',
          texte:
            'Se qpdf fallisce, VellumPDF tenta automaticamente di ricostruire il documento a partire dagli oggetti ancora leggibili. Un messaggio lo segnala e invita a verificare il risultato prima di diffonderlo.',
        },
        {
          titre: 'Scarichi il file riparato, oppure riprovi',
          texte:
            'Se entrambi i motori falliscono, appare il messaggio di errore dettagliato e un pulsante permette di provare un altro file.',
        },
      ],
      note: 'I due motori falliscono su casi diversi; nessuno dei due può ricreare dati realmente perduti. La riparazione toglie anche le restrizioni di stampa e copia del file, ma mai una password di apertura.',
    },
    en: {
      titre: 'How to repair a damaged PDF, step by step',
      intro:
        'A truncated file, one closed incorrectly by a printer, or one your usual reader refuses goes through two rebuilding engines before VellumPDF gives up.',
      steps: [
        {
          titre: 'Drop in the damaged PDF',
          texte:
            'VellumPDF does not read it beforehand: it hands it over as-is to the repair engine, precisely so it does not fail where that engine can still work.',
        },
        {
          titre: 'Click “Repair”',
          texte:
            'The first engine, qpdf, rebuilds the cross-reference table and reassembles the file’s objects.',
        },
        {
          titre: 'Let the second engine take over if needed',
          texte:
            'If qpdf fails, VellumPDF automatically tries to rebuild the document from whatever objects are still readable. A message states this and suggests checking the result before sharing it.',
        },
        {
          titre: 'Download the repaired file, or try again',
          texte:
            'If both engines fail, the detailed error message is shown and a button lets you try a different file.',
        },
      ],
      note: 'The two engines fail on different edge cases; neither can recreate data that is truly gone. Repair also strips the file’s printing and copying restrictions along the way, but never an opening password.',
    },
    es: {
      titre: 'Cómo reparar un PDF dañado, paso a paso',
      intro:
        'Un archivo truncado, mal cerrado por una impresora o rechazado por su lector habitual pasa por dos motores de reconstrucción antes de que VellumPDF se dé por vencido.',
      steps: [
        {
          titre: 'Suba el PDF dañado',
          texte:
            'VellumPDF no lo lee previamente: lo entrega tal cual al motor de reparación, precisamente para no fallar donde este todavía sabe trabajar.',
        },
        {
          titre: 'Haga clic en «Reparar»',
          texte:
            'El primer motor, qpdf, reconstruye la tabla de referencias cruzadas y reensambla los objetos del archivo.',
        },
        {
          titre: 'Deje que el segundo motor tome el relevo si es necesario',
          texte:
            'Si qpdf falla, VellumPDF intenta automáticamente reconstruir el documento a partir de los objetos aún legibles. Un mensaje lo indica e invita a verificar el resultado antes de difundirlo.',
        },
        {
          titre: 'Descargue el archivo reparado, o vuelva a intentarlo',
          texte:
            'Si ambos motores fallan, se muestra el mensaje de error detallado y un botón permite probar con otro archivo.',
        },
      ],
      note: 'Los dos motores fallan en casos distintos; ninguno puede recrear datos realmente perdidos. La reparación retira de paso las restricciones de impresión y copia del archivo, pero nunca una contraseña de apertura.',
    },
    pt: {
      titre: 'Como reparar um PDF danificado, passo a passo',
      intro:
        'Um arquivo truncado, mal fechado por uma impressora ou recusado pelo seu leitor habitual passa por dois motores de reconstrução antes de o VellumPDF desistir.',
      steps: [
        {
          titre: 'Envie o PDF danificado',
          texte:
            'O VellumPDF não o lê antes: ele o entrega como está ao motor de reparo, justamente para não falhar onde esse motor ainda sabe trabalhar.',
        },
        {
          titre: 'Clique em «Reparar»',
          texte:
            'O primeiro motor, o qpdf, reconstrói a tabela de referências cruzadas e remonta os objetos do arquivo.',
        },
        {
          titre: 'Deixe o segundo motor assumir, se necessário',
          texte:
            'Se o qpdf falhar, o VellumPDF tenta automaticamente reconstruir o documento a partir dos objetos ainda legíveis. Uma mensagem indica isso e convida a conferir o resultado antes de divulgá-lo.',
        },
        {
          titre: 'Baixe o arquivo reparado, ou tente de novo',
          texte:
            'Se os dois motores falharem, a mensagem de erro detalhada é exibida e um botão permite tentar com outro arquivo.',
        },
      ],
      note: 'Os dois motores falham em casos diferentes; nenhum consegue recriar dados realmente perdidos. O reparo remove de passagem as restrições de impressão e cópia do arquivo, mas nunca uma senha de abertura.',
    },
    hi: {
      titre: 'क्षतिग्रस्त PDF की मरम्मत कैसे करें, चरण-दर-चरण',
      intro:
        'कोई कटी-फटी फ़ाइल, जो प्रिंटर द्वारा ठीक से बंद नहीं की गई या आपके सामान्य रीडर से अस्वीकार हुई, VellumPDF के हार मानने से पहले दो पुनर्निर्माण इंजनों से गुज़रती है।',
      steps: [
        {
          titre: 'क्षतिग्रस्त PDF छोड़ें',
          texte:
            'VellumPDF उसे पहले से पढ़ता नहीं: वह उसे जस का तस मरम्मत इंजन को सौंप देता है, ठीक इसलिए कि वह वहाँ विफल न हो जहाँ इंजन अब भी काम कर सकता है।',
        },
        {
          titre: '“रिपेयर करें” पर क्लिक करें',
          texte:
            'पहला इंजन, qpdf, क्रॉस-रेफ़रेंस तालिका दोबारा बनाता है और फ़ाइल के ऑब्जेक्ट फिर से जोड़ता है।',
        },
        {
          titre: 'ज़रूरत हो तो दूसरे इंजन को कमान लेने दें',
          texte:
            'अगर qpdf विफल हो, तो VellumPDF अपने आप दस्तावेज़ को उन ऑब्जेक्ट से दोबारा बनाने की कोशिश करता है जो अब भी पढ़े जा सकते हैं। एक संदेश यह बताता है और बाँटने से पहले नतीजा जाँचने को कहता है।',
        },
        {
          titre: 'मरम्मत की हुई फ़ाइल डाउनलोड करें, या फिर कोशिश करें',
          texte:
            'अगर दोनों इंजन विफल हों, तो विस्तृत त्रुटि-संदेश दिखता है और एक बटन दूसरी फ़ाइल आज़माने देता है।',
        },
      ],
      note: 'दोनों इंजन अलग-अलग मामलों में विफल होते हैं; कोई भी सचमुच खोए डेटा को दोबारा नहीं बना सकता। मरम्मत साथ-साथ फ़ाइल के प्रिंट और कॉपी की पाबंदियाँ हटा देती है, पर खोलने का पासवर्ड कभी नहीं।',
    },
    ar: {
      titre: 'كيف تصلح ملف PDF تالفًا، خطوة بخطوة',
      intro:
        'ملف مقطوع، أو أغلقته طابعة إغلاقًا خاطئًا، أو رفضه قارئك المعتاد، يمرّ بمحركي إعادة بناء قبل أن يستسلم VellumPDF.',
      steps: [
        {
          titre: 'أفلت ملف PDF التالف',
          texte:
            'لا يقرؤه VellumPDF مسبقًا: بل يسلّمه كما هو إلى محرك الإصلاح، تحديدًا حتى لا يفشل حيث يستطيع هذا المحرك أن يعمل.',
        },
        {
          titre: 'انقر على «إصلاح»',
          texte:
            'يعيد المحرك الأول، qpdf، بناء جدول المراجع المتقاطعة ويعيد تجميع كائنات الملف.',
        },
        {
          titre: 'دع المحرك الثاني يتولى الأمر عند الحاجة',
          texte:
            'إذا فشل qpdf، يحاول VellumPDF تلقائيًا إعادة بناء المستند انطلاقًا من الكائنات التي ما زالت مقروءة. وتنبّه رسالة إلى ذلك وتدعو إلى التحقق من النتيجة قبل نشرها.',
        },
        {
          titre: 'نزّل الملف المُصلَح، أو أعد المحاولة',
          texte:
            'إذا فشل المحركان، تظهر رسالة الخطأ المفصّلة ويتيح زر تجربة ملف آخر.',
        },
      ],
      note: 'يفشل المحركان في حالات مختلفة؛ ولا يستطيع أي منهما إعادة إنشاء بيانات فُقدت فعلًا. ويزيل الإصلاح في أثنائه قيود الطباعة والنسخ من الملف، لكن لا يزيل كلمة مرور الفتح أبدًا.',
    },
    th: {
      titre: 'วิธีซ่อมแซม PDF ที่เสียหายทีละขั้นตอน',
      intro:
        'ไฟล์ที่ขาดหาย ปิดไม่สมบูรณ์โดยเครื่องพิมพ์ หรือถูกปฏิเสธโดยโปรแกรมอ่านที่คุณใช้อยู่ จะผ่านเอนจินสร้างใหม่สองตัว ก่อนที่ VellumPDF จะยอมแพ้',
      steps: [
        {
          titre: 'วาง PDF ที่เสียหาย',
          texte:
            'VellumPDF ไม่อ่านไฟล์ล่วงหน้า แต่ส่งให้เอนจินซ่อมแซมตามที่เป็น เพื่อไม่ให้ล้มเหลวในจุดที่เอนจินยังทำงานได้',
        },
        {
          titre: 'คลิก “ซ่อมแซม”',
          texte:
            'เอนจินแรกคือ qpdf สร้างตารางอ้างอิงไขว้ขึ้นใหม่และประกอบวัตถุของไฟล์ใหม่',
        },
        {
          titre: 'ให้เอนจินที่สองรับช่วงต่อหากจำเป็น',
          texte:
            'หาก qpdf ล้มเหลว VellumPDF จะลองสร้างเอกสารขึ้นใหม่โดยอัตโนมัติจากวัตถุที่ยังอ่านได้ ข้อความจะแจ้งและเชิญให้ตรวจสอบผลลัพธ์ก่อนเผยแพร่',
        },
        {
          titre: 'ดาวน์โหลดไฟล์ที่ซ่อมแล้ว หรือลองอีกครั้ง',
          texte:
            'หากเอนจินทั้งสองล้มเหลว จะแสดงข้อความผิดพลาดโดยละเอียด และมีปุ่มให้ลองไฟล์อื่น',
        },
      ],
      note: 'เอนจินทั้งสองล้มเหลวในกรณีต่างกัน ไม่มีตัวใดสร้างข้อมูลที่สูญหายไปจริงขึ้นใหม่ได้ การซ่อมแซมลบข้อจำกัดการพิมพ์และการคัดลอกของไฟล์ไปด้วย แต่ไม่เคยลบรหัสผ่านสำหรับเปิดไฟล์',
    },
    ja: {
      titre: '破損したPDFを修復する手順',
      intro:
        '途中で切れている、プリンターで閉じ方が不完全、またはいつものビューアーで拒否されるファイルは、VellumPDFが諦める前に、2つの再構築エンジンを通ります。',
      steps: [
        {
          titre: '破損したPDFを送る',
          texte:
            'VellumPDFは、事前にそれを読み取りません。修復エンジンがまだ扱える部分で失敗しないよう、そのままの状態で、エンジンに渡します。',
        },
        {
          titre: '「修復」をクリックする',
          texte:
            '1つ目のエンジンであるqpdfが、相互参照テーブルを再構築し、ファイルのオブジェクトを組み直します。',
        },
        {
          titre: '必要なら、2つ目のエンジンに引き継ぐ',
          texte:
            'qpdfが失敗した場合、VellumPDFは、まだ読み取れるオブジェクトから、自動的にドキュメントの再構築を試みます。メッセージがそれを知らせ、公開する前に結果を確認するよう促します。',
        },
        {
          titre: '修復したファイルをダウンロードする、またはもう一度試す',
          texte:
            '2つのエンジンがどちらも失敗した場合は、詳しいエラーメッセージが表示され、ボタンで、別のファイルを試せます。',
        },
      ],
      note: '2つのエンジンは、それぞれ違う場合に失敗します。どちらも、本当に失われたデータを作り出すことはできません。修復は、ついでに、ファイルの印刷とコピーの制限を取り除きますが、開くためのパスワードを取り除くことは決してありません。',
    },
    uk: {
      titre: 'Як відновити пошкоджений PDF, крок за кроком',
      intro:
        'Файл, обрізаний, неправильно закритий принтером чи відхилений Вашим звичайним переглядачем, проходить через два рушії відтворення, перш ніж VellumPDF здасться.',
      steps: [
        {
          titre: 'Перетягніть пошкоджений PDF',
          texte:
            'VellumPDF заздалегідь його не читає: він передає його як є рушієві відновлення, саме щоб не зазнати невдачі там, де той ще вміє працювати.',
        },
        {
          titre: 'Натисніть «Відновити»',
          texte:
            'Перший рушій, qpdf, відтворює таблицю перехресних посилань і перескладає обʼєкти файлу.',
        },
        {
          titre: 'За потреби дозвольте другому рушієві перейняти',
          texte:
            'Якщо qpdf зазнає невдачі, VellumPDF автоматично намагається відтворити документ із обʼєктів, які ще можна прочитати. Повідомлення про це зʼявляється й закликає перевірити результат перед поширенням.',
        },
        {
          titre: 'Завантажте відновлений файл або спробуйте ще раз',
          texte:
            'Якщо обидва рушії зазнають невдачі, докладне повідомлення про помилку зʼявляється, а кнопка дає змогу спробувати інший файл.',
        },
      ],
      note: 'Обидва рушії зазнають невдачі в різних випадках; жоден не може відтворити справді втрачені дані. Відновлення попутно знімає з файлу обмеження друку й копіювання, але ніколи не пароль для відкриття.',
    },
    ko: {
      titre: '손상된 PDF를 복구하는 방법, 단계별 안내',
      intro:
        '잘렸거나, 프린터가 제대로 닫지 못했거나, 평소 쓰는 뷰어가 열지 못하는 파일은 VellumPDF가 포기하기 전에 두 가지 복원 엔진을 거칩니다.',
      steps: [
        {
          titre: '손상된 PDF를 올리세요',
          texte:
            'VellumPDF는 먼저 읽지 않고 파일을 그대로 복구 엔진에 넘깁니다. 이 엔진이 아직 작업할 수 있는 부분에서 실패하지 않도록 하기 위해서입니다.',
        },
        {
          titre: '「복구」를 클릭하세요',
          texte:
            '첫 번째 엔진인 qpdf가 상호 참조 테이블을 다시 만들고 파일의 개체를 다시 조립합니다.',
        },
        {
          titre: '필요하면 두 번째 엔진이 이어받게 하세요',
          texte:
            'qpdf가 실패하면 VellumPDF는 아직 읽을 수 있는 개체에서 문서를 자동으로 다시 만들어 보려 합니다. 메시지가 이를 알려 주며, 공개하기 전에 결과를 확인하라고 안내합니다.',
        },
        {
          titre: '복구된 파일을 내려받거나 다시 시도하세요',
          texte:
            '두 엔진이 모두 실패하면 자세한 오류 메시지가 표시되고, 버튼으로 다른 파일을 시도할 수 있습니다.',
        },
      ],
      note: '두 엔진은 서로 다른 경우에 실패하며, 어느 쪽도 정말로 잃어버린 데이터를 되살리지 못합니다. 복구는 파일의 인쇄 및 복사 제한을 함께 제거하지만 열기 비밀번호는 절대 제거하지 않습니다.',
    },
    ru: {
      titre: 'Как восстановить повреждённый PDF, шаг за шагом',
      intro:
        'Обрезанный файл, неправильно закрытый принтером или отвергаемый вашей обычной программой просмотра, проходит через два движка восстановления, прежде чем VellumPDF откажется.',
      steps: [
        {
          titre: 'Перетащите повреждённый PDF',
          texte:
            'VellumPDF не читает его заранее: он передаёт его движку восстановления как есть, именно чтобы не споткнуться там, где этот движок ещё умеет работать.',
        },
        {
          titre: 'Нажмите «Восстановить»',
          texte:
            'Первый движок, qpdf, восстанавливает таблицу перекрёстных ссылок и заново собирает объекты файла.',
        },
        {
          titre: 'При необходимости позвольте второму движку подхватить работу',
          texte:
            'Если qpdf не справляется, VellumPDF автоматически пытается заново собрать документ из объектов, которые ещё можно прочитать. Сообщение об этом предупреждает и предлагает проверить результат, прежде чем его распространять.',
        },
        {
          titre: 'Скачайте восстановленный файл или повторите попытку',
          texte:
            'Если оба движка потерпели неудачу, отображается подробное сообщение об ошибке, а кнопка позволяет попробовать другой файл.',
        },
      ],
      note: 'Два движка не справляются в разных случаях; ни один не может воссоздать действительно утраченные данные. Восстановление заодно снимает с файла ограничения на печать и копирование, но никогда — пароль на открытие.',
    },
    zh: {
      titre: '如何修复损坏的 PDF，一步一步来',
      intro:
        '被截断的文件、被打印机没有正确关闭的文件，或被您常用阅读器拒绝的文件，在 VellumPDF 放弃之前，会经过两个重建引擎。',
      steps: [
        {
          titre: '放入损坏的 PDF',
          texte:
            'VellumPDF 不会事先读取它：而是原样交给修复引擎，恰恰是为了不在引擎仍有办法处理的地方失败。',
        },
        {
          titre: '点击“修复”',
          texte:
            '第一个引擎 qpdf，会重建交叉引用表，并重新组装文件中的对象。',
        },
        {
          titre: '如有需要，让第二个引擎接手',
          texte:
            '如果 qpdf 失败，VellumPDF 会自动尝试根据仍可读取的对象来重建文档。一条消息会指出这一点，并请您在分发之前先检查结果。',
        },
        {
          titre: '下载修复后的文件，或重试',
          texte:
            '如果两个引擎都失败了，会显示详细的错误消息，还有一个按钮可以让您试试另一个文件。',
        },
      ],
      note: '两个引擎在不同的情形下会失败；没有任何一个能够重新创造真正丢失的数据。修复时会顺带去除文件的打印和复制限制，但绝不会去除打开密码。',
    },
    pl: {
      titre: 'Jak naprawić uszkodzony plik PDF, krok po kroku',
      intro:
        'Plik obcięty, źle zamknięty przez drukarkę albo odrzucany przez zwykłą przeglądarkę przechodzi przez dwa silniki odbudowy, zanim VellumPDF się podda.',
      steps: [
        {
          titre: 'Wyślij uszkodzony plik PDF',
          texte:
            'VellumPDF nie odczytuje go wcześniej: przekazuje go w niezmienionej postaci silnikowi naprawy, właśnie po to, by nie zawieść tam, gdzie ten silnik wciąż potrafi działać.',
        },
        {
          titre: 'Kliknij „Napraw”',
          texte:
            'Pierwszy silnik, qpdf, odbudowuje tabelę odniesień krzyżowych i składa na nowo obiekty pliku.',
        },
        {
          titre: 'W razie potrzeby pozwól przejąć drugiemu silnikowi',
          texte:
            'Jeśli qpdf zawiedzie, VellumPDF automatycznie próbuje odbudować dokument z obiektów wciąż czytelnych. Komunikat o tym informuje i zachęca do sprawdzenia wyniku przed jego udostępnieniem.',
        },
        {
          titre: 'Pobierz naprawiony plik albo spróbuj ponownie',
          texte:
            'Jeśli oba silniki zawiodą, wyświetlany jest szczegółowy komunikat błędu, a przycisk pozwala spróbować z innym plikiem.',
        },
      ],
      note: 'Oba silniki zawodzą w różnych przypadkach; żaden nie potrafi odtworzyć naprawdę utraconych danych. Naprawa przy okazji usuwa ograniczenia drukowania i kopiowania pliku, ale nigdy hasło otwarcia.',
    },
    tr: {
      titre: 'Bozuk bir PDF nasıl onarılır, adım adım',
      intro:
        'Kesilmiş, bir yazıcı tarafından hatalı kapatılmış veya her zamanki okuyucunuz tarafından reddedilen bir dosya, VellumPDF vazgeçmeden önce iki yeniden yapılandırma motorundan geçer.',
      steps: [
        {
          titre: 'Bozuk PDF’i yükleyin',
          texte:
            'VellumPDF onu önceden okumaz: hâlâ çalışabildiği yerde başarısız olmamak için, dosyayı olduğu gibi onarım motoruna teslim eder.',
        },
        {
          titre: '«Onar» üzerine tıklayın',
          texte:
            'İlk motor olan qpdf, çapraz referans tablosunu yeniden kurar ve dosyanın nesnelerini yeniden birleştirir.',
        },
        {
          titre: 'Gerekirse ikinci motorun devralmasına izin verin',
          texte:
            'qpdf başarısız olursa VellumPDF, hâlâ okunabilir nesnelerden yola çıkarak belgeyi otomatik olarak yeniden oluşturmayı dener. Bir mesaj bunu bildirir ve paylaşmadan önce sonucu kontrol etmeye davet eder.',
        },
        {
          titre: 'Onarılmış dosyayı indirin veya yeniden deneyin',
          texte:
            'İki motor da başarısız olursa ayrıntılı hata mesajı görüntülenir ve bir düğme başka bir dosya denemenize olanak tanır.',
        },
      ],
      note: 'İki motor farklı durumlarda başarısız olur; hiçbiri gerçekten kaybolmuş verileri yeniden oluşturamaz. Onarım, dosyanın yazdırma ve kopyalama kısıtlamalarını da bu arada kaldırır, ama asla bir açılış parolasını kaldırmaz.',
    },
    id: {
      titre: 'Cara memperbaiki PDF yang rusak, langkah demi langkah',
      intro:
        'Berkas yang terpotong, tidak ditutup dengan benar oleh printer, atau ditolak oleh pembaca biasa Anda melewati dua mesin rekonstruksi sebelum VellumPDF menyerah.',
      steps: [
        {
          titre: 'Unggah PDF yang rusak',
          texte:
            'VellumPDF tidak membacanya terlebih dahulu: berkas diserahkan apa adanya ke mesin perbaikan, justru agar tidak gagal di tempat yang masih bisa ditangani mesin itu.',
        },
        {
          titre: 'Klik «Perbaiki»',
          texte:
            'Mesin pertama, qpdf, membangun ulang tabel referensi silang dan menyusun ulang objek-objek berkas.',
        },
        {
          titre: 'Biarkan mesin kedua mengambil alih jika perlu',
          texte:
            'Jika qpdf gagal, VellumPDF secara otomatis mencoba membangun ulang dokumen dari objek yang masih dapat dibaca. Sebuah pesan menandakannya dan mengajak Anda memeriksa hasilnya sebelum membagikannya.',
        },
        {
          titre: 'Unduh berkas yang telah diperbaiki, atau coba lagi',
          texte:
            'Jika kedua mesin gagal, pesan kesalahan rinci ditampilkan dan sebuah tombol memungkinkan Anda mencoba berkas lain.',
        },
      ],
      note:
        'Kedua mesin gagal pada kasus yang berbeda; tidak satu pun dapat membuat ulang data yang benar-benar hilang. Perbaikan sekaligus menghapus pembatasan pencetakan dan penyalinan berkas, tetapi tidak pernah kata sandi pembuka.',
    },
    nl: {
      titre: 'Hoe u een beschadigde PDF herstelt, stap voor stap',
      intro:
        'Een afgekapt bestand, slecht afgesloten door een printer of geweigerd door uw gebruikelijke lezer, doorloopt twee reconstructiemotoren voordat VellumPDF het opgeeft.',
      steps: [
        {
          titre: 'Stuur de beschadigde PDF',
          texte:
            'VellumPDF leest het bestand vooraf niet: het geeft het zoals het is door aan de reparatiemotor, juist om niet te falen waar die motor nog wel kan werken.',
        },
        {
          titre: 'Klik op «Herstellen»',
          texte:
            'De eerste motor, qpdf, bouwt de kruisverwijzingstabel opnieuw op en zet de objecten van het bestand weer in elkaar.',
        },
        {
          titre: 'Laat de tweede motor overnemen, indien nodig',
          texte:
            'Faalt qpdf, dan probeert VellumPDF automatisch het document te reconstrueren op basis van de nog leesbare objecten. Een melding geeft dit aan en nodigt u uit het resultaat te controleren voordat u het verspreidt.',
        },
        {
          titre: 'Download het herstelde bestand, of probeer opnieuw',
          texte:
            'Falen beide motoren, dan wordt de gedetailleerde foutmelding getoond en kunt u met een knop een ander bestand proberen.',
        },
      ],
      note:
        'De twee motoren falen in verschillende gevallen; geen van beide kan werkelijk verloren gegevens opnieuw creëren. Het herstel verwijdert terloops de afdruk- en kopieerbeperkingen van het bestand, maar nooit een openingswachtwoord.',
    },
    vi: {
      titre: 'Cách sửa một PDF bị hỏng, từng bước',
      intro:
        'Một tệp bị cắt cụt, đóng sai bởi máy in, hoặc bị trình đọc thường dùng của bạn từ chối sẽ đi qua hai công cụ dựng lại trước khi VellumPDF chịu bỏ cuộc.',
      steps: [
        {
          titre: 'Tải lên PDF bị hỏng',
          texte:
            'VellumPDF không đọc tệp trước: nó giao nguyên trạng cho công cụ sửa chữa, chính là để không thất bại ở chỗ mà công cụ đó vẫn còn xử lý được.',
        },
        {
          titre: 'Nhấp vào "Sửa"',
          texte:
            'Công cụ đầu tiên, qpdf, dựng lại bảng tham chiếu chéo và ráp lại các đối tượng của tệp.',
        },
        {
          titre: 'Để công cụ thứ hai tiếp quản nếu cần',
          texte:
            'Nếu qpdf thất bại, VellumPDF tự động thử dựng lại tài liệu từ các đối tượng còn đọc được. Một thông báo sẽ nêu rõ điều này và khuyên bạn kiểm tra kết quả trước khi phát tán nó.',
        },
        {
          titre: 'Tải xuống tệp đã sửa, hoặc thử lại',
          texte:
            'Nếu cả hai công cụ đều thất bại, thông báo lỗi chi tiết sẽ hiển thị và một nút cho phép bạn thử với một tệp khác.',
        },
      ],
      note: 'Hai công cụ thất bại ở những trường hợp khác nhau; không công cụ nào có thể tạo lại dữ liệu đã thực sự mất. Việc sửa chữa cũng gỡ bỏ luôn các hạn chế in và sao chép của tệp, nhưng không bao giờ gỡ mật khẩu mở tệp.',
    },
  },

  'ameliorer-scan': {
    fr: {
      titre: 'Comment améliorer un scan PDF, étape par étape',
      intro:
        'Une page photographiée dans l’ombre, un scan flou ou une photocopie pâle redeviennent lisibles, et vous voyez le résultat avant de le générer.',
      steps: [
        {
          titre: 'Déposez un PDF scanné ou une photo',
          texte:
            'JPG, PNG et WEBP sont acceptés en plus du PDF. Un curseur compare aussitôt la page avant et après ; cliquez sur la page pour l’agrandir et juger la netteté.',
        },
        {
          titre: 'Choisissez le rendu',
          texte: 'Couleur, Gris ou Noir et blanc.',
        },
        {
          titre: 'Réglez l’intensité',
          texte:
            'Léger, Normal ou Fort pilotent la force du blanchiment du fond et du contraste appliqués au texte.',
        },
        {
          titre: 'Gardez la netteté et le redressement',
          texte:
            'Les deux options sont cochées par défaut : l’une rend les lettres plus nettes, l’autre remet à l’horizontale une page de travers.',
        },
        {
          titre: 'Cliquez sur « Améliorer et générer le PDF »',
          texte:
            'Chaque page est retraitée en pleine résolution, puis reconstruite en JPEG dans un nouveau document.',
        },
      ],
      note: 'Le fichier produit est un PDF image. Pour chercher ou copier le texte, cliquez ensuite sur « Rendre le texte sélectionnable » : le document passe à la reconnaissance de texte sans nouveau dépôt.',
    },
    de: {
      titre: 'Gescanntes PDF verbessern: Schritt für Schritt',
      intro:
        'Eine im Schatten fotografierte Seite, ein unscharfer Scan oder eine blasse Fotokopie wird wieder lesbar, und Sie sehen das Ergebnis, bevor es erzeugt wird.',
      steps: [
        {
          titre: 'Legen Sie ein gescanntes PDF oder ein Foto ab',
          texte:
            'JPG, PNG und WEBP werden zusätzlich zum PDF akzeptiert. Ein Schieber vergleicht die Seite sofort vorher und nachher; klicken Sie auf die Seite, um sie zu vergrössern und die Schärfe zu beurteilen.',
        },
        {
          titre: 'Wählen Sie die Darstellung',
          texte: 'Farbe, Grau oder Schwarzweiss.',
        },
        {
          titre: 'Stellen Sie die Intensität ein',
          texte:
            'Leicht, Normal oder Stark bestimmen die Stärke der Aufhellung des Hintergrunds und des auf den Text angewendeten Kontrasts.',
        },
        {
          titre: 'Lassen Sie Schärfe und Geraderichten aktiviert',
          texte:
            'Beide Optionen sind standardmässig aktiviert: Die eine macht die Buchstaben schärfer, die andere richtet eine schiefe Seite waagrecht aus.',
        },
        {
          titre: 'Klicken Sie auf «Verbessern und PDF erstellen»',
          texte:
            'Jede Seite wird in voller Auflösung neu verarbeitet und anschliessend als JPEG in einem neuen Dokument zusammengesetzt.',
        },
      ],
      note: 'Die erzeugte Datei ist ein Bild-PDF. Um den Text zu durchsuchen oder zu kopieren, klicken Sie danach auf «Text markierbar machen»: Das Dokument geht ohne erneutes Ablegen an die Texterkennung.',
    },
    it: {
      titre: 'Come migliorare una scansione PDF, passo dopo passo',
      intro:
        'Una pagina fotografata in ombra, una scansione sfocata o una fotocopia sbiadita tornano leggibili, e Lei vede il risultato prima di generarlo.',
      steps: [
        {
          titre: 'Depositi un PDF scansionato o una foto',
          texte:
            'JPG, PNG e WEBP sono accettati oltre al PDF. Un cursore confronta subito la pagina prima e dopo; clicchi sulla pagina per ingrandirla e giudicare la nitidezza.',
        },
        {
          titre: 'Scelga la resa',
          texte: 'Colore, Grigio o Bianco e nero.',
        },
        {
          titre: 'Regoli l’intensità',
          texte:
            'Leggera, Normale o Forte determinano la forza dello sbiancamento del fondo e del contrasto applicati al testo.',
        },
        {
          titre: 'Lasci attive nitidezza e raddrizzamento',
          texte:
            'Le due opzioni sono attive per impostazione predefinita: una rende le lettere più nitide, l’altra riporta in orizzontale una pagina storta.',
        },
        {
          titre: 'Clicchi su «Migliorare e generare il PDF»',
          texte:
            'Ogni pagina viene rielaborata a piena risoluzione, poi ricostruita in JPEG in un nuovo documento.',
        },
      ],
      note: 'Il file prodotto è un PDF immagine. Per cercare o copiare il testo, clicchi poi su «Rendere il testo selezionabile»: il documento passa al riconoscimento del testo senza un nuovo deposito.',
    },
    en: {
      titre: 'How to enhance a scanned PDF, step by step',
      intro:
        'A page photographed in the shade, a blurry scan or a faint photocopy becomes readable again, and you see the result before generating it.',
      steps: [
        {
          titre: 'Drop in a scanned PDF or a photo',
          texte:
            'JPG, PNG and WEBP are accepted as well as PDF. A slider compares the page before and after right away; click the page to zoom in and judge the sharpness.',
        },
        {
          titre: 'Choose the rendering',
          texte: 'Color, Grayscale or Black & white.',
        },
        {
          titre: 'Set the intensity',
          texte:
            'Light, Normal or Strong drive how much the background is whitened and how much contrast is applied to the text.',
        },
        {
          titre: 'Keep sharpness and straightening on',
          texte:
            'Both options are ticked by default: one makes the letters crisper, the other levels a crooked page.',
        },
        {
          titre: 'Click “Enhance and generate PDF”',
          texte:
            'Every page is reprocessed at full resolution, then rebuilt as JPEG in a new document.',
        },
      ],
      note: 'The file produced is an image PDF. To search or copy the text, click “Make the text selectable” afterwards: the document moves on to text recognition without a new upload step.',
    },
    es: {
      titre: 'Cómo mejorar un escaneo PDF, paso a paso',
      intro:
        'Una página fotografiada con sombra, un escaneo borroso o una fotocopia pálida vuelven a ser legibles, y usted ve el resultado antes de generarlo.',
      steps: [
        {
          titre: 'Suba un PDF escaneado o una foto',
          texte:
            'Se aceptan JPG, PNG y WEBP además del PDF. Un cursor compara al instante la página antes y después; haga clic en la página para ampliarla y juzgar la nitidez.',
        },
        {
          titre: 'Elija el acabado',
          texte: 'Color, Gris o Blanco y negro.',
        },
        {
          titre: 'Ajuste la intensidad',
          texte:
            'Ligera, Normal o Fuerte controlan la fuerza del blanqueado del fondo y del contraste aplicados al texto.',
        },
        {
          titre: 'Mantenga activadas la nitidez y el enderezado',
          texte:
            'Las dos opciones están activadas por defecto: una hace las letras más nítidas, la otra pone en horizontal una página torcida.',
        },
        {
          titre: 'Haga clic en «Mejorar y generar el PDF»',
          texte:
            'Cada página se reprocesa a plena resolución y luego se reconstruye en JPEG en un nuevo documento.',
        },
      ],
      note: 'El archivo producido es un PDF de imagen. Para buscar o copiar el texto, haga clic después en «Hacer el texto seleccionable»: el documento pasa al reconocimiento de texto sin volver a cargarlo.',
    },
    pt: {
      titre: 'Como melhorar uma digitalização em PDF, passo a passo',
      intro:
        'Uma página fotografada na sombra, uma digitalização borrada ou uma fotocópia fraca voltam a ser legíveis, e você vê o resultado antes de gerá-lo.',
      steps: [
        {
          titre: 'Envie um PDF digitalizado ou uma foto',
          texte:
            'JPG, PNG e WEBP são aceitos além do PDF. Um cursor compara na hora a página antes e depois; clique na página para ampliá-la e avaliar a nitidez.',
        },
        {
          titre: 'Escolha o acabamento',
          texte: 'Cor, Cinza ou Preto e branco.',
        },
        {
          titre: 'Ajuste a intensidade',
          texte:
            'Leve, Normal ou Forte controlam a força do clareamento do fundo e do contraste aplicados ao texto.',
        },
        {
          titre: 'Mantenha a nitidez e o endireitamento ativados',
          texte:
            'As duas opções vêm marcadas por padrão: uma deixa as letras mais nítidas, a outra deixa na horizontal uma página torta.',
        },
        {
          titre: 'Clique em «Melhorar e gerar o PDF»',
          texte:
            'Cada página é reprocessada em resolução total e depois reconstruída em JPEG em um novo documento.',
        },
      ],
      note: 'O arquivo produzido é um PDF de imagem. Para buscar ou copiar o texto, clique depois em «Tornar o texto selecionável»: o documento passa ao reconhecimento de texto sem novo envio à página.',
    },
    hi: {
      titre: 'PDF स्कैन को बेहतर कैसे बनाएँ, चरण-दर-चरण',
      intro:
        'छाया में खींची गई फ़ोटो, धुँधला स्कैन या फीकी फ़ोटोकॉपी फिर से पढ़ने योग्य बनती है, और नतीजा बनाने से पहले आपको दिखता है।',
      steps: [
        {
          titre: 'स्कैन की हुई PDF या फ़ोटो छोड़ें',
          texte:
            'PDF के अलावा JPG, PNG और WEBP भी चलते हैं। एक स्लाइडर तुरंत पृष्ठ की पहले और बाद की तुलना दिखाता है; पृष्ठ पर क्लिक करके उसे बड़ा करें और साफ़पन परखें।',
        },
        {
          titre: 'रंग-रूप चुनें',
          texte: 'रंगीन, ग्रे या श्वेत-श्याम।',
        },
        {
          titre: 'तीव्रता तय करें',
          texte:
            'हल्की, सामान्य या तेज़ टेक्स्ट पर लगाए गए बैकग्राउंड की सफ़ेदी और कंट्रास्ट की ताकत तय करती हैं।',
        },
        {
          titre: 'तीखापन और सीधा करना चालू रखें',
          texte:
            'दोनों विकल्प पहले से चुने होते हैं: एक अक्षरों को ज़्यादा साफ़ बनाता है, दूसरा टेढ़े पृष्ठ को सीधा करता है।',
        },
        {
          titre: '“बेहतर बनाएँ और PDF बनाएँ” पर क्लिक करें',
          texte:
            'हर पृष्ठ को पूरे रिज़ॉल्यूशन पर दोबारा प्रोसेस किया जाता है, फिर एक नए दस्तावेज़ में JPEG के रूप में दोबारा बनाया जाता है।',
        },
      ],
      note: 'बनी फ़ाइल इमेज वाली PDF होती है। टेक्स्ट खोजने या कॉपी करने के लिए बाद में “टेक्स्ट को चुनने योग्य बनाएँ” पर क्लिक करें: दस्तावेज़ फ़ाइल दोबारा छोड़े बिना टेक्स्ट पहचान में चला जाता है।',
    },
    ar: {
      titre: 'كيف تحسّن مسحًا ضوئيًا بصيغة PDF، خطوة بخطوة',
      intro:
        'صفحة مصوَّرة في الظل أو مسح ضبابي أو نسخة باهتة تعود مقروءة، وترى النتيجة قبل إنشائها.',
      steps: [
        {
          titre: 'أفلت ملف PDF ممسوحًا ضوئيًا أو صورة',
          texte:
            'تُقبل صيغ JPG وPNG وWEBP إلى جانب PDF. ويقارن مؤشر منزلق الصفحة قبل وبعد على الفور؛ انقر على الصفحة لتكبيرها والحكم على وضوحها.',
        },
        {
          titre: 'اختر النمط',
          texte: 'ملوّن أو رمادي أو أبيض وأسود.',
        },
        {
          titre: 'اضبط الشدة',
          texte:
            'تتحكم الخيارات خفيفة وعادية وقوية في قوة تبييض الخلفية والتباين المطبّقين على النص.',
        },
        {
          titre: 'أبقِ الحدّة والتقويم مفعّلين',
          texte:
            'الخياران محددان افتراضيًا: أحدهما يجعل الحروف أوضح، والآخر يعيد الصفحة المائلة إلى وضعها الأفقي.',
        },
        {
          titre: 'انقر على «تحسين وإنشاء ملف PDF»',
          texte:
            'تُعاد معالجة كل صفحة بالدقة الكاملة، ثم تُعاد بناؤها بصيغة JPEG في مستند جديد.',
        },
      ],
      note: 'الملف الناتج هو PDF من صور. للبحث في النص أو نسخه، انقر بعد ذلك على «جعل النص قابلًا للتحديد»: ينتقل المستند إلى التعرّف على النص دون إفلاته من جديد.',
    },
    th: {
      titre: 'วิธีปรับปรุงภาพสแกน PDF ทีละขั้นตอน',
      intro:
        'หน้าที่ถ่ายในที่มีเงา ภาพสแกนเบลอ หรือสำเนาจาง กลับมาอ่านได้ และคุณเห็นผลลัพธ์ก่อนสร้างไฟล์',
      steps: [
        {
          titre: 'วาง PDF ที่สแกนหรือรูปถ่าย',
          texte:
            'รับไฟล์ JPG, PNG และ WEBP นอกเหนือจาก PDF แถบเลื่อนจะเปรียบเทียบหน้าก่อนและหลังทันที คลิกที่หน้าเพื่อขยายและดูความคมชัด',
        },
        {
          titre: 'เลือกการแสดงผล',
          texte: 'สี เทา หรือขาวดำ',
        },
        {
          titre: 'ตั้งค่าความเข้ม',
          texte:
            'เบา ปกติ หรือแรง ควบคุมความแรงของการทำให้พื้นหลังขาวและคอนทราสต์ที่ใช้กับข้อความ',
        },
        {
          titre: 'เปิดความคมชัดและการปรับให้ตรงไว้',
          texte:
            'ทั้งสองตัวเลือกถูกเลือกไว้ตั้งแต่ต้น อย่างหนึ่งทำให้ตัวอักษรคมชัดขึ้น อีกอย่างปรับหน้าที่เอียงให้อยู่ในแนวราบ',
        },
        {
          titre: 'คลิก “ปรับปรุงและสร้าง PDF”',
          texte:
            'แต่ละหน้าถูกประมวลผลใหม่ที่ความละเอียดเต็ม แล้วสร้างเป็น JPEG ในเอกสารใหม่',
        },
      ],
      note: 'ไฟล์ที่ได้เป็น PDF แบบรูปภาพ หากต้องการค้นหาหรือคัดลอกข้อความ ให้คลิก “ทำให้เลือกข้อความได้” ต่อ เอกสารจะส่งต่อไปยังการรู้จำข้อความโดยไม่ต้องวางไฟล์ใหม่',
    },
    ja: {
      titre: 'スキャンしたPDFを補正する手順',
      intro:
        '影の中で撮ったページ、ぼやけたスキャン、薄いコピーが、また読めるようになります。結果は、作成する前に確認できます。',
      steps: [
        {
          titre: 'スキャンしたPDFまたは写真を送る',
          texte:
            'PDFのほか、JPG、PNG、WEBPに対応しています。スライダーで、ページの補正前と補正後をすぐに比べられます。ページをクリックすると拡大し、鮮明さを確かめられます。',
        },
        {
          titre: '仕上がりを選ぶ',
          texte: 'カラー、グレー、白黒です。',
        },
        {
          titre: '強さを調整する',
          texte:
            '弱、標準、強で、背景を明るくする強さと、テキストに適用するコントラストの強さを調整します。',
        },
        {
          titre: 'シャープネスと傾き補正は、オンのままにします',
          texte:
            'どちらも、初めからオンです。一方は文字をくっきりさせ、もう一方は傾いたページを水平に戻します。',
        },
        {
          titre: '「補正してPDFを作成」をクリックする',
          texte:
            '各ページが、フル解像度で処理し直され、そのあと、新しいドキュメントの中で、JPEGとして再構築されます。',
        },
      ],
      note: '作成されるファイルは、画像のPDFです。テキストを検索したりコピーしたりするには、続けて「テキストを選択できるようにする」をクリックします。ファイルをもう一度ドロップしなくても、書類は文字認識に進みます。',
    },
    uk: {
      titre: 'Як покращити скан PDF, крок за кроком',
      intro:
        'Сторінка, сфотографована в тіні, розмитий скан чи бліда ксерокопія знову стають читабельними, і Ви бачите результат перед його створенням.',
      steps: [
        {
          titre: 'Перетягніть відсканований PDF чи фото',
          texte:
            'Крім PDF, приймаються JPG, PNG і WEBP. Повзунок одразу порівнює сторінку до й після; натисніть на сторінку, щоб збільшити її та оцінити чіткість.',
        },
        {
          titre: 'Оберіть вигляд',
          texte: '«Колір», «Сірий» чи «Чорно-білий».',
        },
        {
          titre: 'Налаштуйте інтенсивність',
          texte:
            '«Легка», «Нормальна» чи «Сильна» керують силою освітлення тла й контрасту, застосованих до тексту.',
        },
        {
          titre: 'Залиште чіткість і вирівнювання ввімкненими',
          texte:
            'Обидва параметри позначено за замовчуванням: один робить літери чіткішими, інший вирівнює перекошену сторінку.',
        },
        {
          titre: 'Натисніть «Покращити й створити PDF»',
          texte:
            'Кожна сторінка обробляється заново в повній роздільній здатності, а потім перебудовується як JPEG у новому документі.',
        },
      ],
      note: 'Створений файл є PDF із зображень. Щоб шукати чи копіювати текст, натисніть потім «Зробити текст придатним для виділення»: документ перейде до розпізнавання тексту без повторного додавання файлу.',
    },
    ko: {
      titre: 'PDF 스캔을 개선하는 방법, 단계별 안내',
      intro:
        '그늘에서 찍은 페이지, 흐린 스캔, 옅은 복사본을 다시 읽을 수 있게 되며, 결과는 만들기 전에 확인할 수 있습니다.',
      steps: [
        {
          titre: '스캔한 PDF 또는 사진을 올리세요',
          texte:
            'PDF 외에 JPG, PNG, WEBP도 사용할 수 있습니다. 슬라이더로 페이지의 보정 전과 후를 바로 비교하고, 페이지를 클릭해 확대하여 선명도를 확인하세요.',
        },
        {
          titre: '마무리를 선택하세요',
          texte: '컬러, 회색, 흑백 중에서 고르세요.',
        },
        {
          titre: '강도를 조정하세요',
          texte:
            '약하게, 보통, 강하게는 배경의 밝기 보정과 텍스트에 적용되는 대비의 세기를 조절합니다.',
        },
        {
          titre: '선명도와 바로잡기를 켜 두세요',
          texte:
            '두 옵션은 기본으로 선택되어 있습니다. 하나는 글자를 더 또렷하게 하고, 다른 하나는 기울어진 페이지를 수평으로 맞춥니다.',
        },
        {
          titre: '「개선하고 PDF 만들기」를 클릭하세요',
          texte:
            '각 페이지는 원래 해상도로 다시 처리된 다음 JPEG로 새 문서에 다시 구성됩니다.',
        },
      ],
      note: '만들어지는 파일은 이미지 PDF입니다. 텍스트를 검색하거나 복사하려면 이어서 「텍스트를 선택할 수 있게 만들기」를 클릭하세요. 파일을 다시 놓지 않아도 문서가 텍스트 인식으로 넘어갑니다.',
    },
    ru: {
      titre: 'Как улучшить скан PDF, шаг за шагом',
      intro:
        'Страница, снятая в тени, размытый скан или бледная ксерокопия снова читаются, и вы видите результат до его создания.',
      steps: [
        {
          titre: 'Перетащите отсканированный PDF или фото',
          texte:
            'Кроме PDF, принимаются JPG, PNG и WEBP. Ползунок сразу сравнивает страницу до и после; нажмите на страницу, чтобы увеличить её и оценить чёткость.',
        },
        {
          titre: 'Выберите вид',
          texte: 'Цветной, Серый или Чёрно-белый.',
        },
        {
          titre: 'Настройте интенсивность',
          texte:
            'Слабая, Обычная или Сильная управляют силой отбеливания фона и контраста, применяемых к тексту.',
        },
        {
          titre: 'Оставьте резкость и выравнивание включёнными',
          texte:
            'Оба параметра отмечены по умолчанию: один делает буквы чётче, другой выравнивает перекошенную страницу.',
        },
        {
          titre: 'Нажмите «Улучшить и создать PDF»',
          texte:
            'Каждая страница обрабатывается заново в полном разрешении, а затем собирается как JPEG в новом документе.',
        },
      ],
      note: 'Созданный файл — это PDF из изображений. Чтобы искать или копировать текст, нажмите затем «Сделать текст выделяемым»: документ перейдёт к распознаванию текста без повторной загрузки на страницу.',
    },
    zh: {
      titre: '如何优化扫描的 PDF，一步一步来',
      intro:
        '在阴影中拍摄的页面、模糊的扫描件或很淡的复印件，都能重新变得可读，而且在生成之前就能看到结果。',
      steps: [
        {
          titre: '放入扫描的 PDF 或照片',
          texte:
            '除 PDF 外，还接受 JPG、PNG 和 WEBP。滑块会立即对比页面处理前后的效果；点击页面即可放大，判断文字是否清晰。',
        },
        {
          titre: '选择效果',
          texte: '彩色、灰度或黑白。',
        },
        {
          titre: '设置强度',
          texte:
            '轻、中或强，决定对背景的漂白力度，以及对文字所用的对比度。',
        },
        {
          titre: '保持锐度和摆正选项开启',
          texte:
            '这两个选项默认勾选：一个让文字更清晰锐利，另一个把歪斜的页面恢复水平。',
        },
        {
          titre: '点击“优化并生成 PDF”',
          texte:
            '每一页都会以完整的分辨率重新处理，然后在新的文档中重建为 JPEG。',
        },
      ],
      note: '生成的文件是图像型 PDF。如需搜索或复制文字，请接着点击“让文字可以选中”：文档会直接进入文字识别，无需重新放入文件。',
    },
    pl: {
      titre: 'Jak poprawić skan w pliku PDF, krok po kroku',
      intro:
        'Strona sfotografowana w cieniu, rozmazany skan albo blada kserokopia znów są czytelne, a wynik widzisz, zanim go utworzysz.',
      steps: [
        {
          titre: 'Wyślij zeskanowany plik PDF albo zdjęcie',
          texte:
            'Oprócz PDF przyjmowane są JPG, PNG i WEBP. Suwak od razu porównuje stronę przed i po; kliknij stronę, aby ją powiększyć i ocenić ostrość.',
        },
        {
          titre: 'Wybierz wykończenie',
          texte: 'Kolor, Szarość albo Czarno-białe.',
        },
        {
          titre: 'Dostosuj intensywność',
          texte:
            'Delikatna, Normalna albo Mocna kontrolują siłę rozjaśnienia tła i kontrastu zastosowanego do tekstu.',
        },
        {
          titre: 'Zostaw włączoną ostrość i prostowanie',
          texte:
            'Obie opcje są domyślnie zaznaczone: jedna wyostrza litery, druga ustawia krzywą stronę w poziomie.',
        },
        {
          titre: 'Kliknij „Popraw i utwórz plik PDF”',
          texte: 'Każda strona jest przetwarzana ponownie w pełnej rozdzielczości, a następnie odbudowywana w formacie JPEG w nowym dokumencie.',
        },
      ],
      note: 'Utworzony plik to PDF złożony z obrazów. Aby wyszukiwać lub kopiować tekst, kliknij potem „Umożliw zaznaczanie tekstu”: dokument przejdzie do rozpoznawania tekstu bez ponownego upuszczania pliku.',
    },
    tr: {
      titre: 'Bir PDF taraması nasıl iyileştirilir, adım adım',
      intro:
        'Gölgede çekilmiş bir sayfa, bulanık bir tarama veya soluk bir fotokopi yeniden okunaklı olur; sonucu oluşturmadan önce görürsünüz.',
      steps: [
        {
          titre: 'Taranmış bir PDF veya bir fotoğraf yükleyin',
          texte:
            'PDF’in yanı sıra JPG, PNG ve WEBP kabul edilir. Bir kaydırıcı sayfanın öncesini ve sonrasını hemen karşılaştırır; büyütmek ve netliği değerlendirmek için sayfaya tıklayın.',
        },
        {
          titre: 'Görünümü seçin',
          texte: 'Renkli, Gri tonlama veya Siyah beyaz.',
        },
        {
          titre: 'Yoğunluğu ayarlayın',
          texte:
            'Hafif, Normal veya Güçlü seçenekleri, arka planın beyazlatılma gücünü ve metne uygulanan kontrastı belirler.',
        },
        {
          titre: 'Netliği ve düzeltmeyi açık bırakın',
          texte:
            'İki seçenek de varsayılan olarak işaretlidir: biri harfleri daha keskin yapar, diğeri eğri duran sayfayı yatay konuma getirir.',
        },
        {
          titre: '«İyileştir ve PDF oluştur» üzerine tıklayın',
          texte:
            'Her sayfa tam çözünürlükte yeniden işlenir, ardından yeni bir belgede JPEG olarak yeniden oluşturulur.',
        },
      ],
      note: 'Oluşturulan dosya, görsellerden oluşan bir PDF’tir. Metni aramak veya kopyalamak için ardından «Metni seçilebilir yap» düğmesine tıklayın: belge, dosyayı yeniden bırakmanıza gerek kalmadan metin tanımaya geçer.',
    },
    id: {
      titre: 'Cara meningkatkan kualitas hasil pindai PDF, langkah demi langkah',
      intro:
        'Halaman yang difoto di tempat berbayang, hasil pindai buram, atau fotokopi pucat kembali terbaca, dan Anda melihat hasilnya sebelum membuatnya.',
      steps: [
        {
          titre: 'Unggah PDF hasil pindai atau sebuah foto',
          texte:
            'Selain PDF, JPG, PNG, dan WEBP juga diterima. Sebuah penggeser langsung membandingkan halaman sebelum dan sesudah; klik halaman untuk memperbesar dan menilai ketajamannya.',
        },
        {
          titre: 'Pilih rendering',
          texte:
            'Warna, Abu-abu, atau Hitam putih.',
        },
        {
          titre: 'Atur intensitas',
          texte:
            'Ringan, Normal, atau Kuat mengendalikan kekuatan pemutihan latar dan kontras yang diterapkan pada teks.',
        },
        {
          titre: 'Biarkan ketajaman dan pelurusan tetap aktif',
          texte:
            'Kedua opsi dicentang secara bawaan: yang satu membuat huruf lebih tajam, yang lain mendatarkan kembali halaman yang miring.',
        },
        {
          titre: 'Klik «Tingkatkan dan buat PDF»',
          texte:
            'Setiap halaman diproses ulang dalam resolusi penuh, lalu dibangun ulang menjadi JPEG dalam dokumen baru.',
        },
      ],
      note: 'Berkas yang dihasilkan adalah PDF berupa gambar. Untuk mencari atau menyalin teks, klik «Jadikan teks dapat dipilih» setelahnya: dokumen berlanjut ke pengenalan teks tanpa perlu meletakkan berkas lagi.',
    },
    nl: {
      titre: 'Hoe u een scan in PDF verbetert, stap voor stap',
      intro:
        'Een pagina die in de schaduw is gefotografeerd, een wazige scan of een bleke fotokopie wordt weer leesbaar, en u ziet het resultaat voordat u het genereert.',
      steps: [
        {
          titre: 'Stuur een gescande PDF of een foto',
          texte:
            'Naast PDF worden ook JPG, PNG en WEBP geaccepteerd. Een schuifregelaar vergelijkt de pagina meteen voor en na; klik op de pagina om ze te vergroten en de scherpte te beoordelen.',
        },
        {
          titre: 'Kies de afwerking',
          texte:
            'Kleur, Grijs of Zwart-wit.',
        },
        {
          titre: 'Pas de intensiteit aan',
          texte:
            'Licht, Normaal of Sterk regelen de kracht van de achtergrondopheldering en het contrast dat op de tekst wordt toegepast.',
        },
        {
          titre: 'Laat scherpte en rechtzetten aan staan',
          texte:
            'Beide opties zijn standaard aangevinkt: de ene maakt de letters scherper, de andere zet een scheve pagina weer horizontaal.',
        },
        {
          titre: 'Klik op «Verbeteren en PDF genereren»',
          texte:
            'Elke pagina wordt in volledige resolutie opnieuw verwerkt en daarna in JPEG herbouwd in een nieuw document.',
        },
      ],
      note: 'Het gemaakte bestand is een PDF met afbeeldingen. Wilt u de tekst doorzoeken of kopiëren, klik dan daarna op «Tekst selecteerbaar maken»: het document gaat door naar de tekstherkenning zonder dat u het bestand opnieuw hoeft te slepen.',
    },
    vi: {
      titre: 'Cách cải thiện một bản scan PDF, từng bước',
      intro:
        'Một trang chụp trong bóng tối, một bản quét mờ hay một bản photocopy nhạt sẽ dễ đọc trở lại, và bạn thấy kết quả trước khi tạo tệp.',
      steps: [
        {
          titre: 'Tải lên một PDF đã scan hoặc một bức ảnh',
          texte:
            'Ngoài PDF, công cụ nhận cả JPG, PNG và WEBP. Một thanh trượt so sánh ngay trang trước và sau; hãy nhấp vào trang để phóng to và đánh giá độ sắc nét.',
        },
        {
          titre: 'Chọn kiểu hiển thị',
          texte: 'Màu, Xám hoặc Đen trắng.',
        },
        {
          titre: 'Chỉnh cường độ',
          texte:
            'Nhẹ, Bình thường hoặc Mạnh điều khiển mức độ làm trắng nền và độ tương phản áp dụng cho văn bản.',
        },
        {
          titre: 'Giữ bật độ sắc nét và làm thẳng',
          texte:
            'Cả hai tùy chọn được đánh dấu sẵn: một cái làm cho chữ sắc nét hơn, cái kia đưa trang bị nghiêng về vị trí nằm ngang.',
        },
        {
          titre: 'Nhấp vào "Cải thiện và tạo PDF"',
          texte:
            'Mỗi trang được xử lý lại ở độ phân giải đầy đủ, sau đó dựng lại thành JPEG trong một tài liệu mới.',
        },
      ],
      note: 'Tệp tạo ra là một PDF dạng ảnh. Để tìm kiếm hoặc sao chép văn bản, hãy nhấp tiếp vào «Làm cho văn bản chọn được»: tài liệu chuyển sang nhận dạng văn bản mà không cần thả lại tệp.',
    },
  },

  'pages-blanches': {
    fr: {
      titre: 'Comment supprimer les pages blanches d’un PDF, étape par étape',
      intro:
        'La détection tourne seule dès le dépôt du fichier ; c’est ensuite à vous de valider ou de corriger ce qu’elle propose.',
      steps: [
        {
          titre: 'Déposez le PDF',
          texte:
            'L’analyse démarre automatiquement, page par page, avec une barre de progression que vous pouvez annuler.',
        },
        {
          titre: 'Repérez les pages proposées',
          texte:
            'Les pages jugées blanches selon le seuil de sensibilité en cours sont cochées par défaut pour la suppression.',
        },
        {
          titre: 'Ajustez la sensibilité si besoin',
          texte:
            'Le curseur recalcule instantanément la proposition, sans relancer l’analyse des pages.',
        },
        {
          titre: 'Corrigez les cases à la main',
          texte:
            'Chaque vignette reste cochable ou décochable individuellement, quel que soit le verdict automatique.',
        },
        {
          titre: 'Cliquez sur « Supprimer N page(s) »',
          texte:
            'Le bouton refuse de vider entièrement le document : au moins une page doit rester.',
        },
      ],
      note: 'Une page presque vide mais portant un en-tête, un tampon ou un numéro de page peut ne pas être proposée : baissez la sensibilité pour l’inclure, ou cochez-la simplement à la main.',
    },
    de: {
      titre: 'Leere Seiten aus einem PDF entfernen: Schritt für Schritt',
      intro:
        'Die Erkennung läuft von selbst, sobald die Datei abgelegt wird; danach liegt es an Ihnen, den Vorschlag zu bestätigen oder zu korrigieren.',
      steps: [
        {
          titre: 'Legen Sie das PDF ab',
          texte:
            'Die Analyse startet automatisch, Seite für Seite, mit einer Fortschrittsanzeige, die Sie abbrechen können.',
        },
        {
          titre: 'Sehen Sie sich die vorgeschlagenen Seiten an',
          texte:
            'Die gemäss aktueller Empfindlichkeit als leer eingestuften Seiten sind standardmässig zur Entfernung angehakt.',
        },
        {
          titre: 'Passen Sie bei Bedarf die Empfindlichkeit an',
          texte:
            'Der Regler berechnet den Vorschlag sofort neu, ohne die Seitenanalyse erneut zu starten.',
        },
        {
          titre: 'Korrigieren Sie die Häkchen von Hand',
          texte:
            'Jede Miniaturansicht bleibt einzeln an- und abwählbar, unabhängig vom automatischen Ergebnis.',
        },
        {
          titre: 'Klicken Sie auf «N Seite(n) entfernen»',
          texte:
            'Die Schaltfläche verweigert das vollständige Leeren des Dokuments: Mindestens eine Seite muss bestehen bleiben.',
        },
      ],
      note: 'Eine fast leere Seite mit Briefkopf, Stempel oder Seitenzahl wird möglicherweise nicht vorgeschlagen: Senken Sie die Empfindlichkeit, um sie einzuschliessen, oder haken Sie sie einfach von Hand an.',
    },
    it: {
      titre: 'Come rimuovere le pagine bianche da un PDF, passo dopo passo',
      intro:
        'Il rilevamento parte da solo appena il file viene depositato; sta poi a lei confermare o correggere la proposta.',
      steps: [
        {
          titre: 'Depositi il PDF',
          texte:
            'L’analisi parte automaticamente, pagina per pagina, con una barra di avanzamento che può annullare.',
        },
        {
          titre: 'Osservi le pagine proposte',
          texte:
            'Le pagine giudicate bianche secondo la sensibilità attuale sono selezionate di default per la rimozione.',
        },
        {
          titre: 'Regoli la sensibilità se necessario',
          texte:
            'Il cursore ricalcola istantaneamente la proposta, senza rilanciare l’analisi delle pagine.',
        },
        {
          titre: 'Corregga le caselle a mano',
          texte:
            'Ogni miniatura resta selezionabile o deselezionabile singolarmente, indipendentemente dal verdetto automatico.',
        },
        {
          titre: 'Clicchi su «Rimuovere N pagine»',
          texte:
            'Il pulsante rifiuta di svuotare interamente il documento: almeno una pagina deve restare.',
        },
      ],
      note: 'Una pagina quasi vuota ma con un’intestazione, un timbro o un numero di pagina potrebbe non essere proposta: abbassi la sensibilità per includerla, oppure la selezioni semplicemente a mano.',
    },
    en: {
      titre: 'How to remove blank pages from a PDF, step by step',
      intro:
        'Detection runs on its own as soon as the file is dropped; it is then up to you to confirm or correct what it proposes.',
      steps: [
        {
          titre: 'Drop in the PDF',
          texte:
            'Analysis starts automatically, page by page, with a progress bar you can cancel.',
        },
        {
          titre: 'Look over the pages proposed',
          texte:
            'Pages judged blank at the current sensitivity are ticked by default for removal.',
        },
        {
          titre: 'Adjust the sensitivity if needed',
          texte: 'The slider recalculates the proposal instantly, without re-running the page analysis.',
        },
        {
          titre: 'Correct the checkboxes by hand',
          texte:
            'Every thumbnail stays individually tickable or untickable, regardless of the automatic verdict.',
        },
        {
          titre: 'Click “Remove N page(s)”',
          texte: 'The button refuses to empty the document entirely: at least one page must remain.',
        },
      ],
      note: 'A near-empty page carrying a letterhead, a stamp or a page number may not be proposed: lower the sensitivity to include it, or simply tick it by hand.',
    },
    es: {
      titre: 'Cómo eliminar las páginas en blanco de un PDF, paso a paso',
      intro:
        'La detección se ejecuta sola en cuanto se sube el archivo; después le corresponde a usted validar o corregir lo que propone.',
      steps: [
        {
          titre: 'Suba el PDF',
          texte:
            'El análisis se inicia automáticamente, página por página, con una barra de progreso que puede cancelar.',
        },
        {
          titre: 'Observe las páginas propuestas',
          texte:
            'Las páginas consideradas en blanco según el umbral de sensibilidad vigente están marcadas por defecto para su eliminación.',
        },
        {
          titre: 'Ajuste la sensibilidad si es necesario',
          texte:
            'El control deslizante recalcula al instante la propuesta, sin volver a ejecutar el análisis de las páginas.',
        },
        {
          titre: 'Corrija las casillas a mano',
          texte:
            'Cada miniatura sigue siendo marcable o desmarcable individualmente, sea cual sea el veredicto automático.',
        },
        {
          titre: 'Haga clic en «Eliminar N página(s)»',
          texte: 'El botón se niega a vaciar por completo el documento: debe quedar al menos una página.',
        },
      ],
      note: 'Una página casi vacía pero con un membrete, un sello o un número de página puede no ser propuesta: baje la sensibilidad para incluirla, o simplemente márquela a mano.',
    },
    pt: {
      titre: 'Como excluir as páginas em branco de um PDF, passo a passo',
      intro:
        'A detecção é executada sozinha assim que o arquivo é enviado; depois cabe a você validar ou corrigir o que ela propõe.',
      steps: [
        {
          titre: 'Envie o PDF',
          texte:
            'A análise começa automaticamente, página por página, com uma barra de progresso que pode ser cancelada.',
        },
        {
          titre: 'Observe as páginas propostas',
          texte:
            'As páginas consideradas em branco segundo o limite de sensibilidade em vigor vêm marcadas por padrão para exclusão.',
        },
        {
          titre: 'Ajuste a sensibilidade, se necessário',
          texte:
            'O controle deslizante recalcula na hora a proposta, sem executar de novo a análise das páginas.',
        },
        {
          titre: 'Corrija as caixas à mão',
          texte:
            'Cada miniatura continua podendo ser marcada ou desmarcada individualmente, qualquer que seja o veredito automático.',
        },
        {
          titre: 'Clique em «Excluir N página(s)»',
          texte: 'O botão se recusa a esvaziar completamente o documento: pelo menos uma página precisa ficar.',
        },
      ],
      note: 'Uma página quase vazia, mas com um timbre, um carimbo ou um número de página, pode não ser proposta: diminua a sensibilidade para incluí-la, ou simplesmente marque-a à mão.',
    },
    hi: {
      titre: 'PDF के खाली पृष्ठ कैसे हटाएँ, चरण-दर-चरण',
      intro:
        'पहचान फ़ाइल डालते ही अपने आप चलती है; उसके बाद उसके सुझाव को पक्का करना या सुधारना आपका काम है।',
      steps: [
        {
          titre: 'PDF छोड़ें',
          texte:
            'विश्लेषण अपने आप शुरू होता है, पृष्ठ-दर-पृष्ठ, एक प्रगति पट्टी के साथ जिसे आप रद्द कर सकते हैं।',
        },
        {
          titre: 'सुझाए गए पृष्ठ देखें',
          texte:
            'चालू संवेदनशीलता सीमा के अनुसार जो पृष्ठ खाली माने गए हैं, वे हटाने के लिए डिफ़ॉल्ट रूप से चुने रहते हैं।',
        },
        {
          titre: 'ज़रूरत हो तो संवेदनशीलता ठीक करें',
          texte:
            'स्लाइडर पृष्ठों का विश्लेषण दोबारा चलाए बिना सुझाव को तुरंत फिर से निकाल देता है।',
        },
        {
          titre: 'खानों को हाथ से सुधारें',
          texte:
            'स्वचालित फ़ैसला चाहे जो हो, हर थंबनेल को अलग-अलग चुना या हटाया जा सकता है।',
        },
        {
          titre: '“N पृष्ठ हटाएँ” पर क्लिक करें',
          texte:
            'बटन पूरे दस्तावेज़ को खाली करने से इनकार करता है: कम से कम एक पृष्ठ बचना चाहिए।',
        },
      ],
      note: 'लगभग खाली पर हेडर, मुहर या पृष्ठ संख्या वाला पृष्ठ सुझाया न जाए, ऐसा हो सकता है: उसे शामिल करने के लिए संवेदनशीलता घटाएँ, या उसे बस हाथ से चुन लें।',
    },
    ar: {
      titre: 'كيف تحذف الصفحات الفارغة من ملف PDF، خطوة بخطوة',
      intro:
        'يعمل الاكتشاف وحده منذ إفلات الملف؛ ثم يعود إليك أنت أن تؤكد ما يقترحه أو تصححه.',
      steps: [
        {
          titre: 'أفلت ملف PDF',
          texte:
            'يبدأ التحليل تلقائيًا، صفحة بصفحة، مع شريط تقدّم يمكنك إلغاؤه.',
        },
        {
          titre: 'لاحظ الصفحات المقترحة',
          texte:
            'تُحدَّد افتراضيًا للحذف الصفحات التي تُعدّ فارغة بحسب عتبة الحساسية الحالية.',
        },
        {
          titre: 'اضبط الحساسية عند الحاجة',
          texte:
            'يعيد المنزلق حساب الاقتراح فورًا، دون إعادة تحليل الصفحات.',
        },
        {
          titre: 'صحّح الخانات يدويًا',
          texte:
            'تبقى كل صورة مصغّرة قابلة للتحديد أو لإلغاء التحديد بمفردها، أيًّا كان الحكم التلقائي.',
        },
        {
          titre: 'انقر على «حذف N صفحة»',
          texte:
            'يرفض الزر إفراغ المستند بالكامل: يجب أن تبقى صفحة واحدة على الأقل.',
        },
      ],
      note: 'قد لا تُقترح صفحة شبه فارغة لكنها تحمل ترويسة أو ختمًا أو رقم صفحة: اخفض الحساسية لإدراجها، أو حدّدها ببساطة يدويًا.',
    },
    th: {
      titre: 'วิธีลบหน้าว่างจาก PDF ทีละขั้นตอน',
      intro:
        'การตรวจจับทำงานเองทันทีที่วางไฟล์ จากนั้นคุณเป็นผู้ยืนยันหรือแก้ไขสิ่งที่ระบบเสนอ',
      steps: [
        {
          titre: 'วาง PDF',
          texte:
            'การวิเคราะห์เริ่มโดยอัตโนมัติ ทีละหน้า พร้อมแถบความคืบหน้าที่คุณยกเลิกได้',
        },
        {
          titre: 'ดูหน้าที่ระบบเสนอ',
          texte:
            'หน้าที่ถือว่าว่างตามเกณฑ์ความไวปัจจุบันจะถูกติ๊กไว้เพื่อลบตามค่าเริ่มต้น',
        },
        {
          titre: 'ปรับความไวหากต้องการ',
          texte:
            'แถบเลื่อนคำนวณข้อเสนอใหม่ทันที โดยไม่ต้องวิเคราะห์หน้าใหม่',
        },
        {
          titre: 'แก้ไขช่องด้วยมือ',
          texte:
            'แต่ละภาพขนาดย่อยังติ๊กหรือยกเลิกการติ๊กได้เป็นรายภาพ ไม่ว่าผลตัดสินอัตโนมัติจะเป็นอย่างไร',
        },
        {
          titre: 'คลิก “ลบ N หน้า”',
          texte:
            'ปุ่มจะไม่ยอมให้ล้างเอกสารทั้งหมด ต้องเหลืออย่างน้อยหนึ่งหน้า',
        },
      ],
      note: 'หน้าที่แทบว่างแต่มีส่วนหัว ตราประทับ หรือเลขหน้า อาจไม่ถูกเสนอ ลดความไวเพื่อให้รวมหน้านั้น หรือติ๊กด้วยมือก็ได้',
    },
    ja: {
      titre: 'PDFから白紙ページを削除する手順',
      intro:
        '検出は、ファイルを送ると、自動で実行されます。そのあと、提案された内容を確定するか、直すのは、あなたの役目です。',
      steps: [
        {
          titre: 'PDFを送る',
          texte:
            '解析は、ページごとに、自動で始まります。キャンセルできる進行状況のバーが表示されます。',
        },
        {
          titre: '提案されたページを確認する',
          texte:
            '現在の感度のしきい値で、白紙とみなされたページには、既定で、削除の印が付いています。',
        },
        {
          titre: '必要なら、感度を調整する',
          texte:
            'スライダーは、ページの解析をやり直さずに、提案を、その場で計算し直します。',
        },
        {
          titre: 'チェックボックスを手で直す',
          texte:
            '各サムネイルは、自動の判定にかかわらず、個別にチェックを入れたり外したりできます。',
        },
        {
          titre: '「Nページを削除」をクリックする',
          texte: 'ボタンは、ドキュメントを完全に空にすることを拒みます。少なくとも1ページは、残す必要があります。',
        },
      ],
      note: 'ほぼ空白でも、レターヘッド、スタンプ、ページ番号のあるページは、提案されないことがあります。そのようなページを含めたいときは、感度を下げるか、単に手で印を付けてください。',
    },
    uk: {
      titre: 'Як видалити порожні сторінки з PDF, крок за кроком',
      intro:
        'Виявлення працює саме, щойно файл перетягнуто; далі Вам належить підтвердити чи виправити те, що воно пропонує.',
      steps: [
        {
          titre: 'Перетягніть PDF',
          texte:
            'Аналіз починається автоматично, сторінка за сторінкою, із індикатором прогресу, який можна скасувати.',
        },
        {
          titre: 'Знайдіть запропоновані сторінки',
          texte:
            'Сторінки, які вважаються порожніми за поточним порогом чутливості, за замовчуванням позначені для видалення.',
        },
        {
          titre: 'За потреби налаштуйте чутливість',
          texte:
            'Повзунок миттєво перераховує пропозицію, не запускаючи аналіз сторінок заново.',
        },
        {
          titre: 'Виправте прапорці вручну',
          texte:
            'Кожну мініатюру можна позначити чи зняти окремо, незалежно від автоматичного вердикту.',
        },
        {
          titre: 'Натисніть «Видалити N сторінок»',
          texte:
            'Кнопка відмовляється повністю спорожнити документ: принаймні одна сторінка має залишитися.',
        },
      ],
      note: 'Майже порожня сторінка, що має колонтитул, штамп чи номер сторінки, може не бути запропонованою: знизьте чутливість, щоб її включити, або просто позначте її вручну.',
    },
    ko: {
      titre: 'PDF에서 빈 페이지를 삭제하는 방법, 단계별 안내',
      intro:
        '감지는 파일을 올리는 즉시 저절로 실행됩니다. 이후 제안된 내용을 확인하거나 바로잡는 것은 사용자의 몫입니다.',
      steps: [
        {
          titre: 'PDF를 올리세요',
          texte:
            '분석이 페이지별로 자동으로 시작되며, 취소할 수 있는 진행 표시줄이 나타납니다.',
        },
        {
          titre: '제안된 페이지를 확인하세요',
          texte:
            '현재 민감도 기준으로 비어 있다고 판단된 페이지는 기본으로 삭제하도록 표시됩니다.',
        },
        {
          titre: '필요하면 민감도를 조정하세요',
          texte:
            '슬라이더는 페이지 분석을 다시 실행하지 않고 제안을 즉시 다시 계산합니다.',
        },
        {
          titre: '체크 박스를 직접 바로잡으세요',
          texte:
            '자동 판정과 관계없이 각 축소판을 개별적으로 선택하거나 해제할 수 있습니다.',
        },
        {
          titre: '「N페이지 삭제」를 클릭하세요',
          texte: '버튼은 문서를 완전히 비우는 것을 거부합니다. 최소한 한 페이지는 남아야 합니다.',
        },
      ],
      note: '거의 비어 있지만 레터헤드, 스탬프, 페이지 번호가 있는 페이지는 제안되지 않을 수 있습니다. 포함하려면 민감도를 낮추거나 직접 표시하세요.',
    },
    ru: {
      titre: 'Как удалить пустые страницы из PDF, шаг за шагом',
      intro:
        'Обнаружение работает само сразу после загрузки файла; затем вам остаётся подтвердить или исправить то, что оно предложит.',
      steps: [
        {
          titre: 'Перетащите PDF',
          texte:
            'Анализ начинается автоматически, страница за страницей, с индикатором хода выполнения, который можно отменить.',
        },
        {
          titre: 'Обратите внимание на предложенные страницы',
          texte:
            'Страницы, признанные пустыми по текущему порогу чувствительности, по умолчанию отмечены для удаления.',
        },
        {
          titre: 'При необходимости настройте чувствительность',
          texte:
            'Ползунок мгновенно пересчитывает предложение, не запуская анализ страниц заново.',
        },
        {
          titre: 'Исправьте отметки вручную',
          texte:
            'Каждую миниатюру можно отметить или снять отметку отдельно, независимо от автоматического решения.',
        },
        {
          titre: 'Нажмите «Удалить страниц: N»',
          texte:
            'Кнопка отказывается полностью опустошить документ: хотя бы одна страница должна остаться.',
        },
      ],
      note: 'Почти пустая страница, но с колонтитулом, штампом или номером страницы может не быть предложена: снизьте чувствительность, чтобы включить её, или просто отметьте её вручную.',
    },
    zh: {
      titre: '如何删除 PDF 中的空白页，一步一步来',
      intro:
        '检测在文件放入之后就会自动运行；之后由您来确认或更正它给出的建议。',
      steps: [
        {
          titre: '放入 PDF',
          texte:
            '分析会自动开始，逐页进行，带有您可以取消的进度条。',
        },
        {
          titre: '查看建议的页面',
          texte:
            '按当前的灵敏度阈值被判定为空白的页面，默认已勾选为待删除。',
        },
        {
          titre: '如有需要，调整灵敏度',
          texte:
            '滑块会立刻重新计算建议，而不必重新分析页面。',
        },
        {
          titre: '手动更正勾选框',
          texte:
            '无论自动判断的结果如何，每张缩略图仍然可以单独勾选或取消勾选。',
        },
        {
          titre: '点击“删除 N 页”',
          texte:
            '按钮会拒绝把整个文档清空：至少要保留一页。',
        },
      ],
      note: '几乎空白、但带有页眉、印章或页码的页面，可能不会被建议：调低灵敏度可以把它纳入，或者直接手动勾选它。',
    },
    pl: {
      titre: 'Jak usunąć puste strony z pliku PDF, krok po kroku',
      intro:
        'Wykrywanie uruchamia się samo zaraz po wysłaniu pliku; potem to Ty zatwierdzasz albo poprawiasz to, co proponuje.',
      steps: [
        {
          titre: 'Wyślij plik PDF',
          texte: 'Analiza zaczyna się automatycznie, strona po stronie, z paskiem postępu, który można anulować.',
        },
        {
          titre: 'Przyjrzyj się zaproponowanym stronom',
          texte:
            'Strony uznane za puste według obowiązującego progu czułości są domyślnie oznaczone do usunięcia.',
        },
        {
          titre: 'W razie potrzeby dostosuj czułość',
          texte: 'Suwak od razu przelicza propozycję, bez ponownego uruchamiania analizy stron.',
        },
        {
          titre: 'Popraw zaznaczenia ręcznie',
          texte:
            'Każdą miniaturę można nadal zaznaczyć lub odznaczyć indywidualnie, niezależnie od automatycznego werdyktu.',
        },
        {
          titre: 'Kliknij „Usuń N stron(ę)”',
          texte: 'Przycisk nie pozwala całkowicie opróżnić dokumentu: przynajmniej jedna strona musi pozostać.',
        },
      ],
      note: 'Prawie pusta strona, ale z nagłówkiem, pieczątką lub numerem strony, może nie zostać zaproponowana: zmniejsz czułość, aby ją uwzględnić, albo po prostu zaznacz ją ręcznie.',
    },
    tr: {
      titre: 'Bir PDF’in boş sayfaları nasıl silinir, adım adım',
      intro:
        'Algılama, dosya yüklenir yüklenmez kendiliğinden çalışır; önerdiğini onaylamak veya düzeltmek ise size düşer.',
      steps: [
        {
          titre: 'PDF’i yükleyin',
          texte: 'Analiz, iptal edilebilir bir ilerleme çubuğuyla, sayfa sayfa otomatik olarak başlar.',
        },
        {
          titre: 'Önerilen sayfalara bakın',
          texte:
            'Geçerli duyarlılık eşiğine göre boş sayılan sayfalar, silinmek üzere varsayılan olarak işaretlenir.',
        },
        {
          titre: 'Gerekirse duyarlılığı ayarlayın',
          texte: 'Kaydırıcı, sayfa analizini yeniden çalıştırmadan öneriyi anında yeniden hesaplar.',
        },
        {
          titre: 'Kutuları elle düzeltin',
          texte:
            'Her küçük görsel, otomatik sonuç ne olursa olsun, tek tek işaretlenebilir veya işareti kaldırılabilir kalır.',
        },
        {
          titre: '«N sayfayı sil» üzerine tıklayın',
          texte: 'Düğme, belgeyi tamamen boşaltmayı reddeder: en az bir sayfa kalmalıdır.',
        },
      ],
      note: 'Antetli, kaşeli veya sayfa numaralı, neredeyse boş bir sayfa önerilmeyebilir: onu dahil etmek için duyarlılığı düşürün, ya da yalnızca elle işaretleyin.',
    },
    id: {
      titre: 'Cara menghapus halaman kosong dari PDF, langkah demi langkah',
      intro:
        'Deteksi berjalan sendiri segera setelah berkas diunggah; selanjutnya Anda yang memvalidasi atau memperbaiki apa yang diusulkannya.',
      steps: [
        {
          titre: 'Unggah PDF',
          texte:
            'Analisis dimulai secara otomatis, halaman demi halaman, dengan bilah kemajuan yang dapat Anda batalkan.',
        },
        {
          titre: 'Perhatikan halaman yang diusulkan',
          texte:
            'Halaman yang dinilai kosong sesuai ambang sensitivitas saat ini tercentang secara baku untuk dihapus.',
        },
        {
          titre: 'Sesuaikan sensitivitas jika perlu',
          texte:
            'Penggeser langsung menghitung ulang usulan, tanpa menjalankan ulang analisis halaman.',
        },
        {
          titre: 'Perbaiki kotak secara manual',
          texte:
            'Setiap miniatur tetap dapat dicentang atau dibatalkan centangnya secara individual, apa pun keputusan otomatisnya.',
        },
        {
          titre: 'Klik «Hapus N halaman»',
          texte:
            'Tombol menolak mengosongkan seluruh dokumen: setidaknya satu halaman harus tersisa.',
        },
      ],
      note:
        'Halaman yang hampir kosong tetapi memiliki header, stempel, atau nomor halaman mungkin tidak diusulkan: turunkan sensitivitas untuk menyertakannya, atau centang saja secara manual.',
    },
    nl: {
      titre: 'Hoe u de lege pagina’s uit een PDF verwijdert, stap voor stap',
      intro:
        'De detectie wordt automatisch uitgevoerd zodra het bestand wordt verstuurd; daarna is het aan u om te bevestigen of te corrigeren wat er wordt voorgesteld.',
      steps: [
        {
          titre: 'Stuur de PDF',
          texte:
            'De analyse begint automatisch, pagina voor pagina, met een annuleerbare voortgangsbalk.',
        },
        {
          titre: 'Bekijk de voorgestelde pagina’s',
          texte:
            'De pagina’s die volgens de geldende gevoeligheidsdrempel als leeg worden beschouwd, staan standaard gemarkeerd voor verwijdering.',
        },
        {
          titre: 'Pas de gevoeligheid aan, indien nodig',
          texte:
            'De schuifregelaar berekent het voorstel meteen opnieuw, zonder de analyse van de pagina’s opnieuw uit te voeren.',
        },
        {
          titre: 'Corrigeer de vakjes met de hand',
          texte:
            'Elke miniatuur kan afzonderlijk worden aan- of uitgevinkt, ongeacht het automatische oordeel.',
        },
        {
          titre: 'Klik op «N pagina(’s) verwijderen»',
          texte:
            'De knop weigert het document volledig leeg te maken: er moet ten minste één pagina overblijven.',
        },
      ],
      note:
        'Een bijna lege pagina met alleen een briefhoofd, een stempel of een paginanummer wordt mogelijk niet voorgesteld: verlaag de gevoeligheid om deze op te nemen, of markeer ze gewoon met de hand.',
    },
    vi: {
      titre: 'Cách xóa các trang trắng khỏi một PDF, từng bước',
      intro:
        'Việc phát hiện tự chạy ngay khi tệp được thả vào; sau đó việc xác nhận hoặc chỉnh sửa đề xuất là của bạn.',
      steps: [
        {
          titre: 'Tải lên PDF',
          texte:
            'Quá trình phân tích tự động bắt đầu, từng trang một, kèm thanh tiến trình mà bạn có thể hủy.',
        },
        {
          titre: 'Xem các trang được đề xuất',
          texte:
            'Các trang được coi là trắng theo ngưỡng độ nhạy hiện tại được đánh dấu sẵn để xóa.',
        },
        {
          titre: 'Chỉnh độ nhạy nếu cần',
          texte:
            'Thanh trượt tính lại ngay đề xuất, mà không phải chạy lại việc phân tích các trang.',
        },
        {
          titre: 'Tự chỉnh lại các ô đánh dấu',
          texte:
            'Mỗi hình thu nhỏ vẫn có thể được đánh dấu hoặc bỏ đánh dấu riêng lẻ, bất kể kết quả tự động là gì.',
        },
        {
          titre: 'Nhấp vào "Xóa N trang"',
          texte:
            'Nút này từ chối xóa sạch toàn bộ tài liệu: phải còn lại ít nhất một trang.',
        },
      ],
      note: 'Một trang gần như trống nhưng có tiêu đề, con dấu hoặc số trang có thể không được đề xuất: hãy giảm độ nhạy để bao gồm nó, hoặc đơn giản là tự đánh dấu bằng tay.',
    },
  },

  'pages-en-double': {
    fr: {
      titre: 'Comment supprimer les pages en double d’un PDF, étape par étape',
      intro:
        'La détection compare l’aspect visuel des pages entre elles, pas seulement leur texte, et propose un premier tri à valider.',
      steps: [
        {
          titre: 'Déposez le PDF',
          texte:
            'L’analyse démarre automatiquement, avec une barre de progression annulable.',
        },
        {
          titre: 'Repérez les groupes proposés',
          texte:
            'Les pages jugées identiques sont regroupées, la première occurrence de chaque groupe étant conservée par défaut et les autres cochées pour suppression.',
        },
        {
          titre: 'Ajustez la tolérance si besoin',
          texte:
            'Un chiffre plus élevé rapproche des pages plus différentes l’une de l’autre.',
        },
        {
          titre: 'Vérifiez chaque groupe',
          texte:
            'Original à gauche, doublons proposés à droite : corrigez les cases à la main si un rapprochement ne convient pas.',
        },
        {
          titre: 'Cliquez sur « Supprimer »',
          texte: 'Au moins une page doit rester dans le document.',
        },
      ],
      note: 'Sur un scan qui n’a jamais été passé à l’OCR, aucun texte n’est disponible pour confirmer un doublon : seule la ressemblance visuelle tranche alors, et deux formulaires identiques remplis différemment peuvent être confondus. Vérifiez les vignettes avant de valider.',
    },
    de: {
      titre: 'Doppelte Seiten aus einem PDF entfernen: Schritt für Schritt',
      intro:
        'Die Erkennung vergleicht das visuelle Erscheinungsbild der Seiten untereinander, nicht nur ihren Text, und schlägt eine erste Vorsortierung vor, die Sie bestätigen.',
      steps: [
        {
          titre: 'Legen Sie das PDF ab',
          texte: 'Die Analyse startet automatisch, mit einer abbrechbaren Fortschrittsanzeige.',
        },
        {
          titre: 'Sehen Sie sich die vorgeschlagenen Gruppen an',
          texte:
            'Als identisch eingestufte Seiten werden gruppiert; das erste Vorkommen jeder Gruppe bleibt standardmässig erhalten, die übrigen sind zur Entfernung angehakt.',
        },
        {
          titre: 'Passen Sie bei Bedarf die Toleranz an',
          texte: 'Ein höherer Wert bringt einander stärker unterschiedliche Seiten näher zusammen.',
        },
        {
          titre: 'Prüfen Sie jede Gruppe',
          texte:
            'Original links, vorgeschlagene Duplikate rechts: Korrigieren Sie die Häkchen von Hand, falls eine Zuordnung nicht passt.',
        },
        {
          titre: 'Klicken Sie auf «Entfernen»',
          texte: 'Mindestens eine Seite muss im Dokument bestehen bleiben.',
        },
      ],
      note: 'Bei einem Scan, der nie durch die Texterkennung lief, steht kein Text zur Bestätigung eines Duplikats zur Verfügung: Dann entscheidet allein die visuelle Ähnlichkeit, und zwei identische, aber unterschiedlich ausgefüllte Formulare können verwechselt werden. Prüfen Sie die Miniaturansichten, bevor Sie bestätigen.',
    },
    it: {
      titre: 'Come rimuovere le pagine doppie da un PDF, passo dopo passo',
      intro:
        'Il rilevamento confronta l’aspetto visivo delle pagine tra loro, non solo il testo, e propone una prima selezione da convalidare.',
      steps: [
        {
          titre: 'Depositi il PDF',
          texte: 'L’analisi parte automaticamente, con una barra di avanzamento annullabile.',
        },
        {
          titre: 'Osservi i gruppi proposti',
          texte:
            'Le pagine giudicate identiche vengono raggruppate; la prima occorrenza di ogni gruppo resta conservata di default, le altre sono selezionate per la rimozione.',
        },
        {
          titre: 'Regoli la tolleranza se necessario',
          texte: 'Un valore più alto avvicina pagine tra loro più diverse.',
        },
        {
          titre: 'Verifichi ogni gruppo',
          texte:
            'Originale a sinistra, doppioni proposti a destra: corregga le caselle a mano se un accostamento non è corretto.',
        },
        {
          titre: 'Clicchi su «Rimuovere»',
          texte: 'Almeno una pagina deve restare nel documento.',
        },
      ],
      note: 'Su una scansione mai passata dall’OCR, non è disponibile alcun testo per confermare un doppione: decide allora solo la somiglianza visiva, e due moduli identici compilati in modo diverso possono essere confusi. Verifichi le miniature prima di confermare.',
    },
    en: {
      titre: 'How to remove duplicate pages from a PDF, step by step',
      intro:
        'Detection compares how pages look against one another, not just their text, and proposes a first sort for you to confirm.',
      steps: [
        {
          titre: 'Drop in the PDF',
          texte: 'Analysis starts automatically, with a cancellable progress bar.',
        },
        {
          titre: 'Look over the proposed groups',
          texte:
            'Pages judged identical are grouped together; the first occurrence of each group stays kept by default, the rest are ticked for removal.',
        },
        {
          titre: 'Adjust the tolerance if needed',
          texte: 'A higher number brings more visually different pages closer together.',
        },
        {
          titre: 'Check each group',
          texte:
            'Original on the left, proposed duplicates on the right: correct the checkboxes by hand if a match is wrong.',
        },
        {
          titre: 'Click “Remove”',
          texte: 'At least one page must remain in the document.',
        },
      ],
      note: 'On a scan that was never run through OCR, no text is available to confirm a duplicate: visual resemblance alone then decides, and two identical forms filled in differently can be mixed up. Check the thumbnails before confirming.',
    },
    es: {
      titre: 'Cómo eliminar las páginas duplicadas de un PDF, paso a paso',
      intro:
        'La detección compara el aspecto visual de las páginas entre sí, no solo su texto, y propone una primera selección para validar.',
      steps: [
        {
          titre: 'Suba el PDF',
          texte: 'El análisis se inicia automáticamente, con una barra de progreso cancelable.',
        },
        {
          titre: 'Observe los grupos propuestos',
          texte:
            'Las páginas consideradas idénticas se agrupan, conservándose por defecto la primera aparición de cada grupo y marcándose las demás para su eliminación.',
        },
        {
          titre: 'Ajuste la tolerancia si es necesario',
          texte: 'Un valor más alto acerca páginas más distintas entre sí.',
        },
        {
          titre: 'Verifique cada grupo',
          texte:
            'Original a la izquierda, duplicados propuestos a la derecha: corrija las casillas a mano si un emparejamiento no es correcto.',
        },
        {
          titre: 'Haga clic en «Eliminar»',
          texte: 'Debe quedar al menos una página en el documento.',
        },
      ],
      note: 'En un escaneo que nunca ha pasado por el OCR, no hay ningún texto disponible para confirmar un duplicado: solo decide entonces la semejanza visual, y dos formularios idénticos rellenados de forma distinta pueden confundirse. Verifique las miniaturas antes de confirmar.',
    },
    pt: {
      titre: 'Como excluir as páginas duplicadas de um PDF, passo a passo',
      intro:
        'A detecção compara o aspecto visual das páginas entre si, não só o texto, e propõe uma primeira seleção para validar.',
      steps: [
        {
          titre: 'Envie o PDF',
          texte: 'A análise começa automaticamente, com uma barra de progresso que pode ser cancelada.',
        },
        {
          titre: 'Observe os grupos propostos',
          texte:
            'As páginas consideradas idênticas são agrupadas; por padrão, a primeira ocorrência de cada grupo é mantida e as demais são marcadas para exclusão.',
        },
        {
          titre: 'Ajuste a tolerância, se necessário',
          texte: 'Um valor mais alto aproxima páginas mais diferentes entre si.',
        },
        {
          titre: 'Confira cada grupo',
          texte:
            'Original à esquerda, duplicatas propostas à direita: corrija as caixas à mão se um pareamento não estiver certo.',
        },
        {
          titre: 'Clique em «Excluir N página(s)»',
          texte: 'Pelo menos uma página precisa ficar no documento.',
        },
      ],
      note: 'Em uma digitalização que nunca passou pelo OCR, não há nenhum texto disponível para confirmar uma duplicata: só a semelhança visual decide, e dois formulários idênticos preenchidos de forma diferente podem ser confundidos. Confira as miniaturas antes de confirmar.',
    },
    hi: {
      titre: 'PDF के डुप्लिकेट पृष्ठ कैसे हटाएँ, चरण-दर-चरण',
      intro:
        'पहचान पृष्ठों के दृश्य रूप की आपस में तुलना करती है, सिर्फ़ उनके टेक्स्ट की नहीं, और पुष्टि के लिए एक शुरुआती छँटाई सुझाती है।',
      steps: [
        {
          titre: 'PDF छोड़ें',
          texte:
            'विश्लेषण अपने आप शुरू होता है, एक रद्द की जा सकने वाली प्रगति पट्टी के साथ।',
        },
        {
          titre: 'सुझाए गए समूह देखें',
          texte:
            'एक जैसे माने गए पृष्ठ एक समूह में रखे जाते हैं, हर समूह का पहला पृष्ठ डिफ़ॉल्ट रूप से रखा जाता है और बाकी हटाने के लिए चुने रहते हैं।',
        },
        {
          titre: 'ज़रूरत हो तो सहनशीलता ठीक करें',
          texte:
            'ज़्यादा संख्या एक-दूसरे से ज़्यादा अलग पृष्ठों को भी पास ले आती है।',
        },
        {
          titre: 'हर समूह जाँचें',
          texte:
            'बाएँ मूल, दाएँ सुझाए गए डुप्लिकेट: अगर कोई मेल ठीक न लगे तो खानों को हाथ से सुधारें।',
        },
        {
          titre: '“हटाएँ” पर क्लिक करें',
          texte: 'दस्तावेज़ में कम से कम एक पृष्ठ बचना चाहिए।',
        },
      ],
      note: 'जिस स्कैन पर कभी OCR नहीं हुआ, उसमें डुप्लिकेट की पुष्टि के लिए कोई टेक्स्ट उपलब्ध नहीं होता: तब सिर्फ़ दृश्य समानता फ़ैसला करती है, और अलग-अलग भरे दो एक जैसे फ़ॉर्म आपस में गडमड हो सकते हैं। पक्का करने से पहले थंबनेल जाँच लें।',
    },
    ar: {
      titre: 'كيف تحذف الصفحات المكررة من ملف PDF، خطوة بخطوة',
      intro:
        'يقارن الاكتشاف المظهر البصري للصفحات ببعضها، لا نصها فقط، ويقترح فرزًا أوليًا يجب اعتماده.',
      steps: [
        {
          titre: 'أفلت ملف PDF',
          texte:
            'يبدأ التحليل تلقائيًا، مع شريط تقدّم قابل للإلغاء.',
        },
        {
          titre: 'لاحظ المجموعات المقترحة',
          texte:
            'تُجمَّع الصفحات التي تُعدّ متطابقة، ويُحتفَظ افتراضيًا بأول ورود في كل مجموعة وتُحدَّد الأخرى للحذف.',
        },
        {
          titre: 'اضبط التسامح عند الحاجة',
          texte:
            'يقرّب رقم أعلى بين صفحات أكثر اختلافًا عن بعضها.',
        },
        {
          titre: 'تحقق من كل مجموعة',
          texte:
            'الأصل على اليسار، والنسخ المكررة المقترحة على اليمين: صحّح الخانات يدويًا إذا لم يناسبك تقريب.',
        },
        {
          titre: 'انقر على «حذف»',
          texte: 'يجب أن تبقى صفحة واحدة على الأقل في المستند.',
        },
      ],
      note: 'في مسح ضوئي لم يُمرَّر أبدًا على OCR، لا يتوفر أي نص لتأكيد تكرار: فيحسم التشابه البصري وحده، وقد يُخلط بين نموذجين متطابقين عُبِّئا بشكل مختلف. تحقق من الصور المصغّرة قبل الاعتماد.',
    },
    th: {
      titre: 'วิธีลบหน้าซ้ำใน PDF ทีละขั้นตอน',
      intro:
        'การตรวจจับเปรียบเทียบรูปลักษณ์ทางสายตาของหน้าเข้าด้วยกัน ไม่ใช่แค่ข้อความ และเสนอการคัดกรองเบื้องต้นให้คุณยืนยัน',
      steps: [
        {
          titre: 'วาง PDF',
          texte:
            'การวิเคราะห์เริ่มโดยอัตโนมัติ พร้อมแถบความคืบหน้าที่ยกเลิกได้',
        },
        {
          titre: 'ดูกลุ่มที่ระบบเสนอ',
          texte:
            'หน้าที่ถือว่าเหมือนกันถูกจัดเป็นกลุ่ม โดยหน้าที่พบก่อนของแต่ละกลุ่มถูกเก็บไว้ตามค่าเริ่มต้น และหน้าอื่นถูกติ๊กไว้เพื่อลบ',
        },
        {
          titre: 'ปรับความคลาดเคลื่อนหากต้องการ',
          texte:
            'ตัวเลขที่สูงขึ้นจะจัดหน้าที่ต่างกันมากขึ้นเข้าด้วยกัน',
        },
        {
          titre: 'ตรวจสอบแต่ละกลุ่ม',
          texte:
            'ต้นฉบับทางซ้าย หน้าซ้ำที่เสนอทางขวา แก้ไขช่องด้วยมือหากการจัดกลุ่มใดไม่เหมาะสม',
        },
        {
          titre: 'คลิก “ลบ”',
          texte: 'ต้องเหลืออย่างน้อยหนึ่งหน้าในเอกสาร',
        },
      ],
      note: 'กับภาพสแกนที่ไม่เคยผ่าน OCR ไม่มีข้อความให้ยืนยันหน้าซ้ำ จึงตัดสินด้วยความคล้ายทางภาพเท่านั้น และแบบฟอร์มที่เหมือนกันสองฉบับซึ่งกรอกต่างกันอาจถูกสับสนได้ โปรดตรวจดูภาพขนาดย่อก่อนยืนยัน',
    },
    ja: {
      titre: 'PDFから重複ページを削除する手順',
      intro:
        '検出は、テキストだけでなく、ページの見た目を互いに比べて、確定のための最初の選択を提案します。',
      steps: [
        {
          titre: 'PDFを送る',
          texte: '解析は自動で始まります。キャンセルできる進行状況のバーが表示されます。',
        },
        {
          titre: '提案されたグループを確認する',
          texte:
            '同一とみなされたページが、グループにまとめられます。既定では、各グループの最初のものが残され、ほかは削除の印が付きます。',
        },
        {
          titre: '必要なら、許容度を調整する',
          texte: '値を上げると、互いにより違うページも、近いものとして扱われます。',
        },
        {
          titre: '各グループを確認する',
          texte:
            '左に原本、右に提案された重複があります。組み合わせが正しくなければ、チェックボックスを手で直してください。',
        },
        {
          titre: '「Nページを削除」をクリックする',
          texte: 'ドキュメントには、少なくとも1ページが残る必要があります。',
        },
      ],
      note: 'OCRを一度も通していないスキャンでは、重複を確かめるためのテキストが、まったくありません。見た目の類似だけで判断され、記入内容の違う、同一の2つのフォームが、混同されることがあります。確定する前に、サムネイルをご確認ください。',
    },
    uk: {
      titre: 'Як видалити дубльовані сторінки з PDF, крок за кроком',
      intro:
        'Виявлення порівнює візуальний вигляд сторінок між собою, а не лише їхній текст, і пропонує перше сортування для підтвердження.',
      steps: [
        {
          titre: 'Перетягніть PDF',
          texte:
            'Аналіз починається автоматично, із індикатором прогресу, який можна скасувати.',
        },
        {
          titre: 'Знайдіть запропоновані групи',
          texte:
            'Сторінки, визнані ідентичними, групуються: перше входження кожної групи залишається за замовчуванням, а інші позначаються для видалення.',
        },
        {
          titre: 'За потреби налаштуйте толерантність',
          texte:
            'Більше число зближує сторінки, що більше відрізняються одна від одної.',
        },
        {
          titre: 'Перевірте кожну групу',
          texte:
            'Оригінал ліворуч, запропоновані дублікати праворуч: виправте прапорці вручну, якщо зближення не підходить.',
        },
        {
          titre: 'Натисніть «Видалити»',
          texte: 'Принаймні одна сторінка має залишитися в документі.',
        },
      ],
      note: 'У скані, який ніколи не проходив OCR, немає тексту, що підтвердив би дублікат: тоді вирішує лише візуальна схожість, і дві ідентичні форми, заповнені по-різному, можна сплутати. Перевірте мініатюри перед підтвердженням.',
    },
    ko: {
      titre: 'PDF에서 중복 페이지를 삭제하는 방법, 단계별 안내',
      intro:
        '감지는 텍스트만이 아니라 페이지의 시각적 모습을 서로 비교하여, 확인할 첫 번째 선택을 제안합니다.',
      steps: [
        {
          titre: 'PDF를 올리세요',
          texte: '분석이 자동으로 시작되며, 취소할 수 있는 진행 표시줄이 나타납니다.',
        },
        {
          titre: '제안된 그룹을 확인하세요',
          texte:
            '동일하다고 판단된 페이지가 묶이며, 기본적으로 각 그룹의 첫 번째 페이지는 유지되고 나머지는 삭제하도록 표시됩니다.',
        },
        {
          titre: '필요하면 허용 오차를 조정하세요',
          texte: '값이 높을수록 서로 더 다른 페이지까지 가깝게 묶입니다.',
        },
        {
          titre: '각 그룹을 확인하세요',
          texte:
            '왼쪽은 원본, 오른쪽은 제안된 중복 페이지입니다. 짝이 맞지 않으면 체크 박스를 직접 바로잡으세요.',
        },
        {
          titre: '「N페이지 삭제」를 클릭하세요',
          texte: '문서에는 최소한 한 페이지가 남아 있어야 합니다.',
        },
      ],
      note: 'OCR을 거친 적이 없는 스캔본에서는 중복을 확인할 수 있는 텍스트가 없어 시각적 유사성만으로 판단합니다. 서로 다르게 작성된 동일한 양식 두 개가 혼동될 수 있으므로, 확정하기 전에 축소판을 확인하세요.',
    },
    ru: {
      titre: 'Как удалить повторяющиеся страницы из PDF, шаг за шагом',
      intro:
        'Обнаружение сравнивает внешний вид страниц между собой, а не только их текст, и предлагает первую сортировку, которую нужно подтвердить.',
      steps: [
        {
          titre: 'Перетащите PDF',
          texte:
            'Анализ начинается автоматически, с индикатором хода выполнения, который можно отменить.',
        },
        {
          titre: 'Обратите внимание на предложенные группы',
          texte:
            'Страницы, признанные идентичными, объединяются в группы; первое вхождение каждой группы по умолчанию сохраняется, а остальные отмечены для удаления.',
        },
        {
          titre: 'При необходимости настройте допуск',
          texte:
            'Более высокое число сближает страницы, сильнее отличающиеся друг от друга.',
        },
        {
          titre: 'Проверьте каждую группу',
          texte:
            'Оригинал слева, предложенные дубликаты справа: исправьте отметки вручную, если какое-то сближение не подходит.',
        },
        {
          titre: 'Нажмите «Удалить»',
          texte: 'В документе должна остаться хотя бы одна страница.',
        },
      ],
      note: 'На скане, который ни разу не пропускали через OCR, нет текста для подтверждения дубликата: тогда решает только визуальное сходство, и две одинаковые формы, заполненные по-разному, могут быть приняты за одну. Проверьте миниатюры, прежде чем подтверждать.',
    },
    zh: {
      titre: '如何删除 PDF 中的重复页面，一步一步来',
      intro:
        '检测比较的是页面之间的视觉外观，而不仅仅是文字，并给出需要您确认的初步筛选。',
      steps: [
        {
          titre: '放入 PDF',
          texte:
            '分析会自动开始，带有可以取消的进度条。',
        },
        {
          titre: '查看建议的分组',
          texte:
            '被判定为相同的页面会被归为一组，每组中第一次出现的页面默认保留，其余的则勾选为待删除。',
        },
        {
          titre: '如有需要，调整容差',
          texte:
            '数值越高，差异越大的页面也会被归到一起。',
        },
        {
          titre: '核对每一组',
          texte:
            '原件在左，建议删除的重复页在右：如果某个归并不合适，请手动更正勾选框。',
        },
        {
          titre: '点击“删除”',
          texte: '文档中至少要保留一页。',
        },
      ],
      note: '对于从未做过 OCR 的扫描件，没有任何文字可以用来确认重复：这时只能靠视觉上的相似来判断，而填写内容不同的两份相同表格，可能会被混淆。确认之前，请先核对缩略图。',
    },
    pl: {
      titre: 'Jak usunąć zduplikowane strony z pliku PDF, krok po kroku',
      intro:
        'Wykrywanie porównuje wygląd wizualny stron między sobą, nie tylko tekst, i proponuje wstępny wybór do zatwierdzenia.',
      steps: [
        {
          titre: 'Wyślij plik PDF',
          texte: 'Analiza zaczyna się automatycznie, z paskiem postępu, który można anulować.',
        },
        {
          titre: 'Przyjrzyj się zaproponowanym grupom',
          texte:
            'Strony uznane za identyczne są grupowane; domyślnie pierwsze wystąpienie każdej grupy jest zachowywane, a pozostałe oznaczane do usunięcia.',
        },
        {
          titre: 'W razie potrzeby dostosuj tolerancję',
          texte: 'Wyższa wartość zbliża do siebie bardziej różniące się strony.',
        },
        {
          titre: 'Sprawdź każdą grupę',
          texte:
            'Oryginał po lewej, zaproponowane duplikaty po prawej: popraw zaznaczenia ręcznie, jeśli dopasowanie nie jest trafne.',
        },
        {
          titre: 'Kliknij „Usuń N stron(ę)”',
          texte: 'Przynajmniej jedna strona musi pozostać w dokumencie.',
        },
      ],
      note:
        'W skanie, który nigdy nie przeszedł przez OCR, nie ma żadnego dostępnego tekstu do potwierdzenia duplikatu: decyduje tylko podobieństwo wizualne, a dwa identyczne formularze wypełnione inaczej mogą zostać pomylone. Sprawdź miniatury przed zatwierdzeniem.',
    },
    tr: {
      titre: 'Bir PDF’in yinelenen sayfaları nasıl silinir, adım adım',
      intro:
        'Algılama, sayfaların yalnızca metnini değil görsel görünümünü de birbiriyle karşılaştırır ve onaylamanız için ilk bir ayıklama önerir.',
      steps: [
        {
          titre: 'PDF’i yükleyin',
          texte: 'Analiz, iptal edilebilir bir ilerleme çubuğuyla otomatik olarak başlar.',
        },
        {
          titre: 'Önerilen gruplara bakın',
          texte:
            'Aynı sayılan sayfalar gruplanır; her grubun ilk örneği varsayılan olarak korunur, diğerleri silinmek üzere işaretlenir.',
        },
        {
          titre: 'Gerekirse toleransı ayarlayın',
          texte: 'Daha yüksek bir değer, birbirinden daha farklı sayfaları da birbirine yaklaştırır.',
        },
        {
          titre: 'Her grubu kontrol edin',
          texte:
            'Solda özgün, sağda önerilen kopyalar: bir eşleştirme uygun değilse kutuları elle düzeltin.',
        },
        {
          titre: '«Sil» üzerine tıklayın',
          texte: 'Belgede en az bir sayfa kalmalıdır.',
        },
      ],
      note: 'Hiç OCR’dan geçmemiş bir taramada, bir kopyayı doğrulamak için hiçbir metin yoktur: bu durumda yalnızca görsel benzerlik karar verir ve farklı şekilde doldurulmuş iki özdeş form birbirine karıştırılabilir. Onaylamadan önce küçük görselleri kontrol edin.',
    },
    id: {
      titre: 'Cara menghapus halaman duplikat dari PDF, langkah demi langkah',
      intro:
        'Deteksi membandingkan tampilan visual halaman satu sama lain, bukan hanya teksnya, dan mengusulkan penyortiran awal untuk divalidasi.',
      steps: [
        {
          titre: 'Unggah PDF',
          texte:
            'Analisis dimulai secara otomatis, dengan bilah kemajuan yang dapat dibatalkan.',
        },
        {
          titre: 'Perhatikan kelompok yang diusulkan',
          texte:
            'Halaman yang dinilai identik dikelompokkan, dengan kemunculan pertama setiap kelompok dipertahankan secara baku dan yang lainnya tercentang untuk dihapus.',
        },
        {
          titre: 'Sesuaikan toleransi jika perlu',
          texte:
            'Angka yang lebih tinggi mendekatkan halaman yang lebih berbeda satu sama lain.',
        },
        {
          titre: 'Periksa setiap kelompok',
          texte:
            'Asli di sebelah kiri, duplikat yang diusulkan di sebelah kanan: perbaiki kotaknya secara manual jika sebuah pencocokan tidak sesuai.',
        },
        {
          titre: 'Klik «Hapus»',
          texte:
            'Setidaknya satu halaman harus tersisa dalam dokumen.',
        },
      ],
      note:
        'Pada hasil pindai yang belum pernah di-OCR, tidak ada teks yang tersedia untuk mengonfirmasi duplikat: hanya kemiripan visual yang menentukan, dan dua formulir identik yang diisi berbeda bisa saja tertukar. Periksa miniaturnya sebelum mengonfirmasi.',
    },
    nl: {
      titre: 'Hoe u de dubbele pagina’s uit een PDF verwijdert, stap voor stap',
      intro:
        'De detectie vergelijkt het visuele uiterlijk van de pagina’s onderling, niet alleen de tekst, en stelt een eerste selectie voor om te bevestigen.',
      steps: [
        {
          titre: 'Stuur de PDF',
          texte:
            'De analyse begint automatisch, met een annuleerbare voortgangsbalk.',
        },
        {
          titre: 'Bekijk de voorgestelde groepen',
          texte:
            'De pagina’s die als identiek worden beschouwd, worden gegroepeerd; standaard blijft het eerste exemplaar van elke groep behouden en worden de andere gemarkeerd voor verwijdering.',
        },
        {
          titre: 'Pas de tolerantie aan, indien nodig',
          texte:
            'Een hogere waarde brengt pagina’s dichter bij elkaar die meer van elkaar verschillen.',
        },
        {
          titre: 'Controleer elke groep',
          texte:
            'Origineel links, voorgestelde duplicaten rechts: corrigeer de vakjes met de hand als een koppeling niet klopt.',
        },
        {
          titre: 'Klik op «N pagina(’s) verwijderen»',
          texte:
            'Er moet ten minste één pagina in het document overblijven.',
        },
      ],
      note:
        'Bij een scan die nooit door OCR is gegaan, is er geen tekst beschikbaar om een duplicaat te bevestigen: alleen de visuele gelijkenis beslist, en twee identieke formulieren die anders zijn ingevuld kunnen worden verward. Controleer de miniaturen voordat u bevestigt.',
    },
    vi: {
      titre: 'Cách xóa các trang trùng lặp khỏi một PDF, từng bước',
      intro:
        'Việc phát hiện so sánh hình thức trực quan của các trang với nhau, không chỉ văn bản, và đề xuất một cách phân loại ban đầu để bạn xác nhận.',
      steps: [
        {
          titre: 'Tải lên PDF',
          texte: 'Quá trình phân tích tự động bắt đầu, kèm thanh tiến trình có thể hủy.',
        },
        {
          titre: 'Xem các nhóm được đề xuất',
          texte:
            'Các trang được coi là giống hệt nhau được gom nhóm lại, lần xuất hiện đầu tiên của mỗi nhóm được giữ lại mặc định và các trang còn lại được đánh dấu để xóa.',
        },
        {
          titre: 'Chỉnh mức dung sai nếu cần',
          texte: 'Một con số cao hơn sẽ gộp lại các trang khác biệt nhau nhiều hơn.',
        },
        {
          titre: 'Kiểm tra từng nhóm',
          texte:
            'Bản gốc ở bên trái, các bản trùng được đề xuất ở bên phải: tự chỉnh lại các ô đánh dấu bằng tay nếu một sự ghép cặp không phù hợp.',
        },
        {
          titre: 'Nhấp vào "Xóa"',
          texte: 'Phải còn lại ít nhất một trang trong tài liệu.',
        },
      ],
      note: 'Với một bản scan chưa từng qua OCR, không có văn bản nào để xác nhận một bản trùng: khi đó chỉ có sự giống nhau về hình thức quyết định, và hai biểu mẫu giống hệt nhau nhưng được điền khác nhau có thể bị nhầm lẫn. Hãy kiểm tra các hình thu nhỏ trước khi xác nhận.',
    },
  },

  redresser: {
    fr: {
      titre: 'Comment redresser un PDF scanné, étape par étape',
      intro:
        'VellumPDF cherche d’abord le bon sens de lecture à partir des lignes de texte, et ne fait appel à la reconnaissance de caractères que si cela ne suffit pas.',
      steps: [
        {
          titre: 'Déposez le PDF scanné',
          texte:
            'L’analyse démarre aussitôt, page par page, avec une barre de progression annulable.',
        },
        {
          titre: 'Laissez VellumPDF mesurer la structure du texte',
          texte:
            'Si les lignes donnent un signal net, l’axe de rotation (0°/180° contre 90°/270°) est tranché sans recourir à l’OCR.',
        },
        {
          titre: 'Laissez l’OCR trancher le sens si besoin',
          texte:
            'En cas d’ambiguïté restante (0° ou 180°, 90° ou 270°), la reconnaissance de texte embarquée lit une bande centrale de la page dans les deux sens et retient le verdict le plus confiant.',
        },
        {
          titre: 'Parcourez la grille de vignettes',
          texte:
            'Chaque page affiche l’angle retenu et la méthode utilisée : lignes de texte, OCR, ou « pas de texte repéré ».',
        },
        {
          titre: 'Corrigez une page à la main si besoin',
          texte:
            'Un clic sur une vignette la fait tourner d’un quart de tour supplémentaire, indépendamment du verdict automatique.',
        },
        {
          titre: 'Cliquez sur « Redresser N page(s) »',
          texte: 'Téléchargez ensuite le document corrigé.',
        },
      ],
      note: 'Une page sans texte — photo, illustration, page vierge — n’offre rien à mesurer et reste inchangée : c’est à vous de la tourner à la main. La rotation appliquée est une simple consigne d’affichage inscrite dans le PDF, jamais une rastérisation.',
    },
    de: {
      titre: 'Gescanntes PDF ausrichten: Schritt für Schritt',
      intro:
        'VellumPDF sucht zunächst anhand der Textzeilen nach der richtigen Leserichtung und greift nur bei Bedarf auf die Texterkennung zurück.',
      steps: [
        {
          titre: 'Legen Sie das gescannte PDF ab',
          texte:
            'Die Analyse startet sofort, Seite für Seite, mit einer abbrechbaren Fortschrittsanzeige.',
        },
        {
          titre: 'Lassen Sie VellumPDF die Textstruktur messen',
          texte:
            'Geben die Zeilen ein klares Signal, wird die Drehachse (0°/180° gegenüber 90°/270°) ohne OCR entschieden.',
        },
        {
          titre: 'Lassen Sie bei Bedarf die OCR die Richtung entscheiden',
          texte:
            'Bleibt eine Unklarheit (0° oder 180°, 90° oder 270°), liest die eingebaute Texterkennung einen mittleren Seitenstreifen in beiden Richtungen und übernimmt das sicherere Ergebnis.',
        },
        {
          titre: 'Gehen Sie die Miniaturansichten durch',
          texte:
            'Jede Seite zeigt den gewählten Winkel und die verwendete Methode: Textzeilen, OCR, oder «kein Text erkannt».',
        },
        {
          titre: 'Korrigieren Sie eine Seite bei Bedarf von Hand',
          texte:
            'Ein Klick auf eine Miniatur dreht sie um eine weitere Vierteldrehung, unabhängig vom automatischen Ergebnis.',
        },
        {
          titre: 'Klicken Sie auf «N Seite(n) ausrichten»',
          texte: 'Laden Sie anschliessend das korrigierte Dokument herunter.',
        },
      ],
      note: 'Eine Seite ohne Text — Foto, Illustration, leere Seite — bietet nichts zum Messen und bleibt unverändert: Sie können sie jederzeit von Hand drehen. Die angewendete Drehung ist lediglich eine im PDF vermerkte Anzeigeangabe, nie eine Rasterung.',
    },
    it: {
      titre: 'Come raddrizzare un PDF scansionato, passo dopo passo',
      intro:
        'VellumPDF cerca prima il giusto senso di lettura a partire dalle righe di testo, e ricorre al riconoscimento dei caratteri solo se necessario.',
      steps: [
        {
          titre: 'Depositi il PDF scansionato',
          texte:
            'L’analisi parte subito, pagina per pagina, con una barra di avanzamento annullabile.',
        },
        {
          titre: 'Lasci che VellumPDF misuri la struttura del testo',
          texte:
            'Se le righe danno un segnale netto, l’asse di rotazione (0°/180° contro 90°/270°) viene deciso senza ricorrere all’OCR.',
        },
        {
          titre: 'Lasci che l’OCR decida il verso se necessario',
          texte:
            'In caso di ambiguità residua (0° o 180°, 90° o 270°), il riconoscimento del testo integrato legge una fascia centrale della pagina in entrambi i sensi e adotta il verdetto più affidabile.',
        },
        {
          titre: 'Scorra la griglia di miniature',
          texte:
            'Ogni pagina mostra l’angolo scelto e il metodo usato: righe di testo, OCR, oppure «nessun testo rilevato».',
        },
        {
          titre: 'Corregga una pagina a mano se necessario',
          texte:
            'Un clic su una miniatura la ruota di un ulteriore quarto di giro, indipendentemente dal verdetto automatico.',
        },
        {
          titre: 'Clicchi su «Raddrizzare N pagine»',
          texte: 'Scarichi quindi il documento corretto.',
        },
      ],
      note: 'Una pagina senza testo — foto, illustrazione, pagina vuota — non offre nulla da misurare e resta invariata: sta a lei ruotarla a mano. La rotazione applicata è una semplice indicazione di visualizzazione registrata nel PDF, mai una rasterizzazione.',
    },
    en: {
      titre: 'How to straighten a scanned PDF, step by step',
      intro:
        'VellumPDF first looks for the right reading direction from the text lines, and only calls on character recognition when that is not enough.',
      steps: [
        {
          titre: 'Drop in the scanned PDF',
          texte: 'Analysis starts right away, page by page, with a cancellable progress bar.',
        },
        {
          titre: 'Let VellumPDF measure the text structure',
          texte:
            'If the lines give a clear signal, the rotation axis (0°/180° versus 90°/270°) is decided without OCR.',
        },
        {
          titre: 'Let OCR settle the direction if needed',
          texte:
            'If ambiguity remains (0° or 180°, 90° or 270°), the built-in text recognition reads a middle strip of the page both ways and keeps the more confident verdict.',
        },
        {
          titre: 'Go through the grid of thumbnails',
          texte:
            'Every page shows the angle chosen and the method used: text lines, OCR, or “No text found”.',
        },
        {
          titre: 'Correct a page by hand if needed',
          texte:
            'Clicking a thumbnail rotates it a further quarter turn, independently of the automatic verdict.',
        },
        {
          titre: 'Click “Straighten N page(s)”',
          texte: 'Then download the corrected document.',
        },
      ],
      note: 'A page with no text — a photo, an illustration, a blank page — offers nothing to measure and stays unchanged: you can always rotate it by hand. The rotation applied is just a display instruction stored in the PDF, never a rasterization.',
    },
    es: {
      titre: 'Cómo enderezar un PDF escaneado, paso a paso',
      intro:
        'VellumPDF busca primero el sentido de lectura correcto a partir de las líneas de texto, y solo recurre al reconocimiento de caracteres cuando eso no basta.',
      steps: [
        {
          titre: 'Suba el PDF escaneado',
          texte: 'El análisis se inicia de inmediato, página por página, con una barra de progreso cancelable.',
        },
        {
          titre: 'Deje que VellumPDF mida la estructura del texto',
          texte:
            'Si las líneas dan una señal clara, el eje de rotación (0°/180° frente a 90°/270°) se decide sin recurrir al OCR.',
        },
        {
          titre: 'Deje que el OCR decida el sentido si es necesario',
          texte:
            'En caso de ambigüedad persistente (0° o 180°, 90° o 270°), el reconocimiento de texto integrado lee una franja central de la página en ambos sentidos y conserva el veredicto más seguro.',
        },
        {
          titre: 'Recorra la cuadrícula de miniaturas',
          texte:
            'Cada página muestra el ángulo elegido y el método utilizado: líneas de texto, OCR, o «no se detectó texto».',
        },
        {
          titre: 'Corrija una página a mano si es necesario',
          texte:
            'Un clic en una miniatura la gira un cuarto de vuelta adicional, independientemente del veredicto automático.',
        },
        {
          titre: 'Haga clic en «Enderezar N página(s)»',
          texte: 'Descargue después el documento corregido.',
        },
      ],
      note: 'Una página sin texto — foto, ilustración, página en blanco — no ofrece nada que medir y permanece sin cambios: le corresponde a usted girarla a mano. La rotación aplicada es una simple instrucción de visualización registrada en el PDF, nunca una rasterización.',
    },
    pt: {
      titre: 'Como endireitar um PDF digitalizado, passo a passo',
      intro:
        'O VellumPDF procura primeiro o sentido de leitura certo a partir das linhas de texto, e só recorre ao reconhecimento de caracteres quando isso não basta.',
      steps: [
        {
          titre: 'Envie o PDF digitalizado',
          texte: 'A análise começa na hora, página por página, com uma barra de progresso que pode ser cancelada.',
        },
        {
          titre: 'Deixe o VellumPDF medir a estrutura do texto',
          texte:
            'Se as linhas derem um sinal claro, o eixo de rotação (0°/180° contra 90°/270°) é decidido sem recorrer ao OCR.',
        },
        {
          titre: 'Deixe o OCR decidir o sentido, se necessário',
          texte:
            'Em caso de ambiguidade persistente (0° ou 180°, 90° ou 270°), o reconhecimento de texto integrado lê uma faixa central da página nos dois sentidos e fica com o veredito mais seguro.',
        },
        {
          titre: 'Percorra a grade de miniaturas',
          texte:
            'Cada página mostra o ângulo escolhido e o método usado: linhas de texto, reconhecimento de texto, ou «Nenhum texto detectado».',
        },
        {
          titre: 'Corrija uma página à mão, se necessário',
          texte:
            'Um clique em uma miniatura a gira mais um quarto de volta, independentemente do veredito automático.',
        },
        {
          titre: 'Clique em «Endireitar N página(s)»',
          texte: 'Depois baixe o documento corrigido.',
        },
      ],
      note: 'Uma página sem texto — foto, ilustração, página em branco — não oferece nada a medir e fica sem mudanças: cabe a você girá-la à mão. A rotação aplicada é uma simples instrução de exibição registrada no PDF, nunca uma rasterização.',
    },
    hi: {
      titre: 'स्कैन की हुई PDF को सीधा कैसे करें, चरण-दर-चरण',
      intro:
        'VellumPDF पहले टेक्स्ट की पंक्तियों से पढ़ने की सही दिशा खोजता है, और अक्षर पहचान का सहारा तभी लेता है जब वह काफ़ी न हो।',
      steps: [
        {
          titre: 'स्कैन की हुई PDF छोड़ें',
          texte:
            'विश्लेषण तुरंत शुरू होता है, पृष्ठ-दर-पृष्ठ, एक रद्द की जा सकने वाली प्रगति पट्टी के साथ।',
        },
        {
          titre: 'VellumPDF को टेक्स्ट की संरचना नापने दें',
          texte:
            'अगर पंक्तियाँ साफ़ संकेत दें, तो घुमाव की धुरी (0°/180° बनाम 90°/270°) OCR के बिना ही तय हो जाती है।',
        },
        {
          titre: 'ज़रूरत हो तो OCR को दिशा तय करने दें',
          texte:
            'अगर फिर भी कोई उलझन बची हो (0° या 180°, 90° या 270°), तो जुड़ी हुई टेक्स्ट पहचान पृष्ठ की बीच की एक पट्टी को दोनों दिशाओं में पढ़ती है और जिस फ़ैसले पर सबसे ज़्यादा भरोसा हो उसे रखती है।',
        },
        {
          titre: 'थंबनेल का ग्रिड देखें',
          texte:
            'हर पृष्ठ चुना गया कोण और इस्तेमाल हुआ तरीका दिखाता है: टेक्स्ट की पंक्तियाँ, OCR, या “कोई टेक्स्ट नहीं मिला”।',
        },
        {
          titre: 'ज़रूरत हो तो किसी पृष्ठ को हाथ से सुधारें',
          texte:
            'किसी थंबनेल पर क्लिक उसे स्वचालित फ़ैसले से स्वतंत्र, एक और चौथाई घुमाव देता है।',
        },
        {
          titre: '“N पृष्ठ सीधे करें” पर क्लिक करें',
          texte: 'फिर सुधारा हुआ दस्तावेज़ डाउनलोड करें।',
        },
      ],
      note: 'जिस पृष्ठ में टेक्स्ट नहीं है — फ़ोटो, चित्र, खाली पृष्ठ — उसमें नापने को कुछ नहीं होता और वह अपरिवर्तित रहता है: उसे हाथ से घुमाना आपका काम है। लागू किया गया घुमाव PDF में लिखा सादा डिस्प्ले-निर्देश है, कभी रास्टराइज़ेशन नहीं।',
    },
    ar: {
      titre: 'كيف تصحّح اتجاه ملف PDF ممسوح ضوئيًا، خطوة بخطوة',
      intro:
        'يبحث VellumPDF أولًا عن اتجاه القراءة الصحيح انطلاقًا من أسطر النص، ولا يلجأ إلى التعرّف على الحروف إلا إذا لم يكفِ ذلك.',
      steps: [
        {
          titre: 'أفلت ملف PDF الممسوح ضوئيًا',
          texte:
            'يبدأ التحليل فورًا، صفحة بصفحة، مع شريط تقدّم قابل للإلغاء.',
        },
        {
          titre: 'دع VellumPDF يقيس بنية النص',
          texte:
            'إذا أعطت الأسطر إشارة واضحة، حُسم محور التدوير (0°/180° مقابل 90°/270°) دون اللجوء إلى OCR.',
        },
        {
          titre: 'دع OCR يحسم الاتجاه عند الحاجة',
          texte:
            'عند بقاء لبس (0° أو 180°، 90° أو 270°)، يقرأ التعرّف على النص المضمَّن شريطًا مركزيًا من الصفحة في الاتجاهين ويعتمد الحكم الأكثر ثقة.',
        },
        {
          titre: 'تصفّح شبكة الصور المصغّرة',
          texte:
            'تعرض كل صفحة الزاوية المعتمدة والطريقة المستخدمة: أسطر النص، أو OCR، أو «لم يُرصد نص».',
        },
        {
          titre: 'صحّح صفحة يدويًا عند الحاجة',
          texte:
            'تدوّر نقرة على صورة مصغّرة الصفحة ربع دورة إضافية، بغض النظر عن الحكم التلقائي.',
        },
        {
          titre: 'انقر على «تصحيح N صفحة»',
          texte: 'ثم نزّل المستند المصحَّح.',
        },
      ],
      note: 'الصفحة التي لا نص فيها — صورة أو رسم أو صفحة فارغة — لا تقدّم شيئًا للقياس وتبقى كما هي: وعليك أنت تدويرها يدويًا. والتدوير المطبَّق مجرد تعليمة عرض مكتوبة في ملف PDF، لا تحويلًا إلى نقاط أبدًا.',
    },
    th: {
      titre: 'วิธีปรับ PDF ที่สแกนให้ตรงทีละขั้นตอน',
      intro:
        'VellumPDF หาทิศทางการอ่านที่ถูกต้องจากบรรทัดข้อความก่อน และใช้การรู้จำอักขระเฉพาะเมื่อวิธีนั้นไม่พอ',
      steps: [
        {
          titre: 'วาง PDF ที่สแกน',
          texte:
            'การวิเคราะห์เริ่มทันที ทีละหน้า พร้อมแถบความคืบหน้าที่ยกเลิกได้',
        },
        {
          titre: 'ให้ VellumPDF วัดโครงสร้างของข้อความ',
          texte:
            'หากบรรทัดให้สัญญาณชัดเจน แกนการหมุน (0°/180° เทียบกับ 90°/270°) จะถูกตัดสินโดยไม่ต้องใช้ OCR',
        },
        {
          titre: 'ให้ OCR ตัดสินทิศทางหากจำเป็น',
          texte:
            'เมื่อยังกำกวมอยู่ (0° หรือ 180°, 90° หรือ 270°) การรู้จำข้อความในตัวจะอ่านแถบกลางของหน้าทั้งสองทิศทาง และเลือกผลที่มั่นใจที่สุด',
        },
        {
          titre: 'ดูตารางภาพขนาดย่อ',
          texte:
            'แต่ละหน้าแสดงมุมที่เลือกและวิธีที่ใช้ ได้แก่ บรรทัดข้อความ OCR หรือ “ไม่พบข้อความ”',
        },
        {
          titre: 'แก้หน้าด้วยมือหากต้องการ',
          texte:
            'การคลิกที่ภาพขนาดย่อจะหมุนหน้านั้นเพิ่มอีกหนึ่งในสี่รอบ โดยไม่ขึ้นกับผลตัดสินอัตโนมัติ',
        },
        {
          titre: 'คลิก “ปรับ N หน้าให้ตรง”',
          texte: 'จากนั้นดาวน์โหลดเอกสารที่แก้ไขแล้ว',
        },
      ],
      note: 'หน้าที่ไม่มีข้อความ เช่น ภาพถ่าย ภาพประกอบ หรือหน้าว่าง ไม่มีสิ่งใดให้วัดและคงไว้ตามเดิม คุณเป็นผู้หมุนด้วยมือ การหมุนที่ใช้เป็นเพียงคำสั่งการแสดงผลที่เขียนลงใน PDF ไม่ใช่การแรสเตอร์ไรซ์',
    },
    ja: {
      titre: 'スキャンしたPDFの傾きを補正する手順',
      intro:
        'VellumPDFは、まず、テキストの行から、正しい読む向きを探し、それで足りないときにだけ、文字認識を使います。',
      steps: [
        {
          titre: 'スキャンしたPDFを送る',
          texte: '解析は、すぐに、ページごとに始まります。キャンセルできる進行状況のバーが表示されます。',
        },
        {
          titre: 'VellumPDFに、テキストの構造を測らせる',
          texte:
            '行がはっきりした手がかりを与えれば、回転の軸（0°／180°か、90°／270°か）は、OCRを使わずに決まります。',
        },
        {
          titre: '必要なら、OCRに向きを決めさせる',
          texte:
            '曖昧さが残る場合（0°か180°か、90°か270°か）、組み込みの文字認識が、ページの中央の帯を、両方の向きで読み取り、より確かな判定を採用します。',
        },
        {
          titre: 'サムネイルの一覧をたどる',
          texte:
            '各ページに、選ばれた角度と、使われた方法が表示されます。テキスト行、文字認識、または「テキストは検出されませんでした」です。',
        },
        {
          titre: '必要なら、1ページを手で直す',
          texte:
            'サムネイルを1回クリックすると、自動の判定にかかわらず、さらに90度回転します。',
        },
        {
          titre: '「Nページの向きを補正」をクリックする',
          texte: 'そのあと、補正したドキュメントをダウンロードします。',
        },
      ],
      note: 'テキストのないページ（写真、イラスト、白紙のページ）には、測るものがなく、そのままになります。手で回してください。適用される回転は、PDFに記録される表示上の簡単な指示であり、ラスター化ではありません。',
    },
    uk: {
      titre: 'Як вирівняти відсканований PDF, крок за кроком',
      intro:
        'VellumPDF спершу шукає правильний напрям читання за рядками тексту й звертається до розпізнавання символів, лише якщо цього недостатньо.',
      steps: [
        {
          titre: 'Перетягніть відсканований PDF',
          texte:
            'Аналіз починається одразу, сторінка за сторінкою, із індикатором прогресу, який можна скасувати.',
        },
        {
          titre: 'Дозвольте VellumPDF виміряти структуру тексту',
          texte:
            'Якщо рядки дають чіткий сигнал, вісь повороту (0°/180° чи 90°/270°) визначається без звернення до OCR.',
        },
        {
          titre: 'За потреби дозвольте OCR визначити напрям',
          texte:
            'У разі залишкової неоднозначності (0° чи 180°, 90° чи 270°) вбудоване розпізнавання тексту читає центральну смугу сторінки в обох напрямах і зупиняється на найпевнішому вердикті.',
        },
        {
          titre: 'Перегляньте сітку мініатюр',
          texte:
            'Кожна сторінка показує обраний кут і використаний метод: рядки тексту, OCR чи «текст не виявлено».',
        },
        {
          titre: 'За потреби виправте сторінку вручну',
          texte:
            'Натискання на мініатюру повертає її ще на чверть оберту, незалежно від автоматичного вердикту.',
        },
        {
          titre: 'Натисніть «Вирівняти N сторінок»',
          texte: 'Потім завантажте виправлений документ.',
        },
      ],
      note: 'Сторінка без тексту (фото, ілюстрація, чиста сторінка) не має що вимірювати й залишається без змін: повернути її треба вручну. Застосований поворот — це проста інструкція відображення, записана в PDF, а ніколи не растеризація.',
    },
    ko: {
      titre: '스캔한 PDF의 방향을 바로잡는 방법, 단계별 안내',
      intro:
        'VellumPDF는 먼저 텍스트 줄에서 올바른 읽는 방향을 찾고, 그것으로 충분하지 않을 때만 문자 인식을 사용합니다.',
      steps: [
        {
          titre: '스캔한 PDF를 올리세요',
          texte: '분석이 페이지별로 바로 시작되며, 취소할 수 있는 진행 표시줄이 나타납니다.',
        },
        {
          titre: 'VellumPDF가 텍스트의 구조를 측정하게 하세요',
          texte:
            '줄에서 분명한 신호가 나오면 OCR을 쓰지 않고 회전 축(0°/180°와 90°/270°)이 결정됩니다.',
        },
        {
          titre: '필요하면 OCR이 방향을 결정하게 하세요',
          texte:
            '애매함이 계속되면(0° 또는 180°, 90° 또는 270°) 내장된 텍스트 인식이 페이지 가운데의 띠를 양쪽 방향으로 읽고 더 확실한 판정을 택합니다.',
        },
        {
          titre: '축소판 격자를 확인하세요',
          texte:
            '각 페이지에 선택된 각도와 사용된 방법이 표시됩니다: 텍스트 줄, 텍스트 인식, 또는 「텍스트가 감지되지 않음」입니다.',
        },
        {
          titre: '필요하면 페이지를 직접 바로잡으세요',
          texte:
            '축소판을 클릭하면 자동 판정과 관계없이 90도 더 회전합니다.',
        },
        {
          titre: '「N페이지 바로잡기」를 클릭하세요',
          texte: '그런 다음 바로잡힌 문서를 내려받으세요.',
        },
      ],
      note: '사진, 일러스트, 빈 페이지처럼 텍스트가 없는 페이지는 측정할 것이 없어 변경되지 않습니다. 직접 회전하는 것은 사용자의 몫입니다. 적용되는 회전은 PDF에 기록되는 단순한 표시 지침이며, 래스터화가 아닙니다.',
    },
    ru: {
      titre: 'Как выровнять отсканированный PDF, шаг за шагом',
      intro:
        'VellumPDF сначала ищет правильное направление чтения по строкам текста и обращается к распознаванию символов, только если этого недостаточно.',
      steps: [
        {
          titre: 'Перетащите отсканированный PDF',
          texte:
            'Анализ начинается сразу, страница за страницей, с индикатором хода выполнения, который можно отменить.',
        },
        {
          titre: 'Позвольте VellumPDF измерить структуру текста',
          texte:
            'Если строки дают чёткий сигнал, ось поворота (0°/180° против 90°/270°) определяется без обращения к OCR.',
        },
        {
          titre: 'При необходимости позвольте OCR определить направление',
          texte:
            'Если неоднозначность остаётся (0° или 180°, 90° или 270°), встроенное распознавание текста читает центральную полосу страницы в обоих направлениях и выбирает наиболее уверенный вывод.',
        },
        {
          titre: 'Просмотрите сетку миниатюр',
          texte:
            'Каждая страница показывает выбранный угол и использованный метод: строки текста, OCR или «Текст не найден».',
        },
        {
          titre: 'При необходимости исправьте страницу вручную',
          texte:
            'Щелчок по миниатюре поворачивает её ещё на четверть оборота независимо от автоматического решения.',
        },
        {
          titre: 'Нажмите «Выровнять страниц: N»',
          texte: 'Затем скачайте исправленный документ.',
        },
      ],
      note: 'Страница без текста — фотография, иллюстрация, пустая страница — не даёт ничего для измерения и остаётся без изменений: повернуть её вручную предстоит вам. Применяемый поворот — это простое указание для отображения, записанное в PDF, а не растеризация.',
    },
    zh: {
      titre: '如何校正扫描的 PDF，一步一步来',
      intro:
        'VellumPDF 首先根据文字行来寻找正确的阅读方向，只有在这样还不够的时候，才会借助字符识别。',
      steps: [
        {
          titre: '放入扫描的 PDF',
          texte:
            '分析会立刻开始，逐页进行，带有可以取消的进度条。',
        },
        {
          titre: '让 VellumPDF 测量文字的结构',
          texte:
            '如果文字行给出了明确的信号，旋转轴（0°/180° 对 90°/270°）就能在不借助 OCR 的情况下确定。',
        },
        {
          titre: '如有需要，让 OCR 来判断方向',
          texte:
            '如果仍有歧义（0° 或 180°，90° 或 270°），内置的文字识别会朝两个方向读取页面中央的一条区域，并采用置信度更高的结论。',
        },
        {
          titre: '浏览缩略图网格',
          texte:
            '每一页都会显示所采用的角度和所用的方法：文字行、OCR，或者“未发现文字”。',
        },
        {
          titre: '如有需要，手动更正某一页',
          texte:
            '点击一张缩略图，会让它再多转四分之一圈，与自动判断的结果无关。',
        },
        {
          titre: '点击“校正 N 页”',
          texte: '然后下载更正后的文档。',
        },
      ],
      note: '没有文字的页面——照片、插图、空白页——没有可以测量的内容，保持不变：需要您自己手动旋转它。所应用的旋转只是写入 PDF 的一条显示指令，绝不是栅格化。',
    },
    pl: {
      titre: 'Jak wyprostować zeskanowany plik PDF, krok po kroku',
      intro:
        'VellumPDF najpierw szuka właściwego kierunku czytania na podstawie linii tekstu i sięga po rozpoznawanie znaków dopiero wtedy, gdy to nie wystarcza.',
      steps: [
        {
          titre: 'Wyślij zeskanowany plik PDF',
          texte: 'Analiza zaczyna się od razu, strona po stronie, z paskiem postępu, który można anulować.',
        },
        {
          titre: 'Pozwól VellumPDF zmierzyć strukturę tekstu',
          texte:
            'Jeśli linie dają jasny sygnał, oś obrotu (0°/180° kontra 90°/270°) jest ustalana bez sięgania po OCR.',
        },
        {
          titre: 'W razie potrzeby pozwól OCR zdecydować o kierunku',
          texte:
            'W przypadku utrzymującej się niejednoznaczności (0° albo 180°, 90° albo 270°) wbudowane rozpoznawanie tekstu odczytuje środkowy pas strony w obu kierunkach i wybiera pewniejszy werdykt.',
        },
        {
          titre: 'Przejrzyj siatkę miniatur',
          texte:
            'Każda strona pokazuje wybrany kąt i zastosowaną metodę: linie tekstu, rozpoznawanie tekstu albo „Nie wykryto tekstu”.',
        },
        {
          titre: 'W razie potrzeby popraw stronę ręcznie',
          texte: 'Kliknięcie miniatury obraca ją o kolejną ćwiartkę obrotu, niezależnie od automatycznego werdyktu.',
        },
        {
          titre: 'Kliknij „Wyprostuj N stron(ę)”',
          texte: 'Następnie pobierz poprawiony dokument.',
        },
      ],
      note: 'Strona bez tekstu — zdjęcie, ilustracja, pusta strona — nie daje nic do zmierzenia i pozostaje bez zmian: to Ty musisz obrócić ją ręcznie. Zastosowany obrót to zwykła instrukcja wyświetlania zapisana w pliku PDF, nigdy rasteryzacja.',
    },
    tr: {
      titre: 'Taranmış bir PDF nasıl doğrultulur, adım adım',
      intro:
        'VellumPDF önce metin satırlarından yola çıkarak doğru okuma yönünü arar ve karakter tanımaya ancak bu yeterli olmazsa başvurur.',
      steps: [
        {
          titre: 'Taranmış PDF’i yükleyin',
          texte: 'Analiz, iptal edilebilir bir ilerleme çubuğuyla, sayfa sayfa hemen başlar.',
        },
        {
          titre: 'VellumPDF’in metin yapısını ölçmesine izin verin',
          texte:
            'Satırlar net bir sinyal veriyorsa, döndürme ekseni (0°/180° ile 90°/270° arasında) OCR’a başvurmadan belirlenir.',
        },
        {
          titre: 'Gerekirse yönü OCR’ın belirlemesine izin verin',
          texte:
            'Kalan bir belirsizlik durumunda (0° veya 180°, 90° veya 270°) yerleşik metin tanıma, sayfanın orta bandını her iki yönde de okur ve en güvenilir sonucu benimser.',
        },
        {
          titre: 'Küçük görsel ızgarasını gözden geçirin',
          texte:
            'Her sayfa, seçilen açıyı ve kullanılan yöntemi gösterir: metin satırları, OCR veya «metin bulunamadı».',
        },
        {
          titre: 'Gerekirse bir sayfayı elle düzeltin',
          texte:
            'Bir küçük görsele tıklamak, otomatik sonuçtan bağımsız olarak onu bir çeyrek tur daha döndürür.',
        },
        {
          titre: '«N sayfayı doğrult» üzerine tıklayın',
          texte: 'Ardından düzeltilmiş belgeyi indirin.',
        },
      ],
      note: 'Metinsiz bir sayfa — fotoğraf, resim, boş sayfa — ölçülecek hiçbir şey sunmaz ve değişmeden kalır: onu elle döndürmek size kalır. Uygulanan döndürme, PDF içine kaydedilmiş basit bir görüntüleme talimatıdır, asla bir rasterleştirme değildir.',
    },
    id: {
      titre: 'Cara meluruskan PDF hasil pindai, langkah demi langkah',
      intro:
        'VellumPDF pertama-tama mencari arah baca yang benar dari baris teks, dan hanya menggunakan pengenalan karakter jika itu tidak cukup.',
      steps: [
        {
          titre: 'Unggah PDF hasil pindai',
          texte:
            'Analisis langsung dimulai, halaman demi halaman, dengan bilah kemajuan yang dapat dibatalkan.',
        },
        {
          titre: 'Biarkan VellumPDF mengukur struktur teks',
          texte:
            'Jika baris memberikan sinyal yang jelas, sumbu rotasi (0°/180° versus 90°/270°) diputuskan tanpa menggunakan OCR.',
        },
        {
          titre: 'Biarkan OCR menentukan arah jika perlu',
          texte:
            'Jika masih ambigu (0° atau 180°, 90° atau 270°), pengenalan teks bawaan membaca satu jalur di tengah halaman dalam kedua arah dan mempertahankan keputusan yang paling meyakinkan.',
        },
        {
          titre: 'Telusuri kisi miniatur',
          texte:
            'Setiap halaman menampilkan sudut yang dipilih dan metode yang digunakan: baris teks, OCR, atau «tidak ada teks yang terdeteksi».',
        },
        {
          titre: 'Perbaiki sebuah halaman secara manual jika perlu',
          texte:
            'Klik pada sebuah miniatur memutarnya seperempat putaran tambahan, terlepas dari keputusan otomatisnya.',
        },
        {
          titre: 'Klik «Luruskan N halaman»',
          texte:
            'Unduh kemudian dokumen yang telah diperbaiki.',
        },
      ],
      note:
        'Halaman tanpa teks — foto, ilustrasi, halaman kosong — tidak menawarkan apa pun untuk diukur dan tetap tidak berubah: Anda perlu memutarnya sendiri secara manual. Rotasi yang diterapkan hanyalah instruksi tampilan sederhana yang dituliskan dalam PDF, bukan rasterisasi.',
    },
    nl: {
      titre: 'Hoe u een gescande PDF rechtzet, stap voor stap',
      intro:
        'VellumPDF zoekt eerst de juiste leesrichting op basis van de tekstregels, en doet pas een beroep op tekstherkenning als dat niet volstaat.',
      steps: [
        {
          titre: 'Stuur de gescande PDF',
          texte:
            'De analyse begint meteen, pagina voor pagina, met een annuleerbare voortgangsbalk.',
        },
        {
          titre: 'Laat VellumPDF de tekststructuur meten',
          texte:
            'Geven de regels een duidelijk signaal, dan wordt de rotatie-as (0°/180° tegenover 90°/270°) bepaald zonder OCR.',
        },
        {
          titre: 'Laat de OCR de richting bepalen, indien nodig',
          texte:
            'Bij aanhoudende twijfel (0° of 180°, 90° of 270°) leest de ingebouwde tekstherkenning een middenstrook van de pagina in beide richtingen en houdt het zekerste oordeel aan.',
        },
        {
          titre: 'Doorloop het miniaturenrooster',
          texte:
            'Elke pagina toont de gekozen hoek en de gebruikte methode: tekstregels, tekstherkenning, of «Geen tekst gedetecteerd».',
        },
        {
          titre: 'Corrigeer een pagina met de hand, indien nodig',
          texte:
            'Een klik op een miniatuur draait deze nog een kwartslag verder, ongeacht het automatische oordeel.',
        },
        {
          titre: 'Klik op «N pagina(’s) rechtzetten»',
          texte:
            'Download daarna het gecorrigeerde document.',
        },
      ],
      note:
        'Een pagina zonder tekst — foto, illustratie, lege pagina — biedt niets om te meten en blijft ongewijzigd: het is aan u om deze met de hand te draaien. De toegepaste rotatie is een eenvoudige weergave-instructie die in de PDF wordt vastgelegd, nooit een rasterisatie.',
    },
    vi: {
      titre: 'Cách làm thẳng một PDF đã scan, từng bước',
      intro:
        'VellumPDF trước tiên tìm hướng đọc đúng dựa trên các dòng văn bản, và chỉ dùng đến nhận dạng ký tự khi cách đó chưa đủ.',
      steps: [
        {
          titre: 'Tải lên PDF đã scan',
          texte: 'Quá trình phân tích bắt đầu ngay, từng trang một, kèm thanh tiến trình có thể hủy.',
        },
        {
          titre: 'Để VellumPDF đo cấu trúc văn bản',
          texte:
            'Nếu các dòng cho tín hiệu rõ ràng, trục xoay (0°/180° so với 90°/270°) được quyết định mà không cần dùng OCR.',
        },
        {
          titre: 'Để OCR quyết định hướng nếu cần',
          texte:
            'Trong trường hợp còn mơ hồ (0° hay 180°, 90° hay 270°), tính năng nhận dạng văn bản tích hợp đọc một dải giữa trang theo cả hai hướng và giữ lại kết quả đáng tin cậy hơn.',
        },
        {
          titre: 'Duyệt qua lưới hình thu nhỏ',
          texte:
            'Mỗi trang hiển thị góc xoay được chọn và phương pháp đã dùng: dòng văn bản, OCR, hoặc "không tìm thấy văn bản".',
        },
        {
          titre: 'Tự chỉnh một trang bằng tay nếu cần',
          texte:
            'Nhấp vào một hình thu nhỏ sẽ xoay thêm một phần tư vòng nữa, độc lập với kết quả tự động.',
        },
        {
          titre: 'Nhấp vào "Làm thẳng N trang"',
          texte: 'Sau đó tải xuống tài liệu đã chỉnh.',
        },
      ],
      note: 'Một trang không có văn bản — ảnh, hình minh họa, trang trắng — không có gì để đo và giữ nguyên không đổi: việc xoay trang đó bằng tay là của bạn. Việc xoay áp dụng chỉ là một chỉ dẫn hiển thị được ghi trong PDF, không bao giờ là rasterize.',
    },
  },

  scanner: {
    fr: {
      titre: 'Comment scanner un document avec son téléphone ou son ordinateur, étape par étape',
      intro:
        'Pas d’application à installer : la caméra du navigateur suffit à transformer une pile de feuilles en un seul PDF.',
      steps: [
        {
          titre: 'Activez la caméra',
          texte:
            'Cliquez sur « Activer la caméra » et autorisez l’accès — VellumPDF demande la caméra arrière sur mobile.',
        },
        {
          titre: 'Laissez le repli automatique faire son travail si besoin',
          texte:
            'Sans connexion sécurisée, sans caméra accessible ou en cas de refus, l’outil bascule seul sur l’appareil photo natif de votre téléphone.',
        },
        {
          titre: 'Photographiez chaque page',
          texte:
            'Le bouton « Prendre une photo » ajoute une page à la fois à votre liste.',
        },
        {
          titre: 'Réordonnez ou supprimez une page',
          texte: 'Chaque vignette de la liste se déplace ou s’efface individuellement.',
        },
        {
          titre: 'Laissez ou décochez « Améliorer le scan »',
          texte:
            'Cochée par défaut, l’option nettoie le fond et le contraste, en niveaux de gris.',
        },
        {
          titre: 'Cliquez sur « Générer le PDF »',
          texte: 'Toutes les photos s’assemblent en un seul PDF au format A4, prêt à télécharger.',
        },
      ],
      note: 'L’amélioration proposée ici ne connaît que le rendu niveaux de gris, sans le choix couleur/noir et blanc de l’outil « Rendre un document lisible » dédié, et il n’y a aucun recadrage manuel : cadrez bien avant de photographier.',
    },
    de: {
      titre: 'Dokument mit Handy oder Computer scannen: Schritt für Schritt',
      intro:
        'Keine App nötig: Die Kamera des Browsers genügt, um einen Stapel Blätter in ein einziges PDF zu verwandeln.',
      steps: [
        {
          titre: 'Aktivieren Sie die Kamera',
          texte:
            'Klicken Sie auf «Kamera aktivieren» und erlauben Sie den Zugriff — VellumPDF fragt auf dem Mobilgerät die Rückkamera an.',
        },
        {
          titre: 'Lassen Sie bei Bedarf den automatischen Rückfall wirken',
          texte:
            'Ohne sichere Verbindung, ohne zugängliche Kamera oder bei Ablehnung wechselt das Werkzeug selbständig zur systemeigenen Kamera-App Ihres Telefons.',
        },
        {
          titre: 'Fotografieren Sie jede Seite',
          texte: 'Die Schaltfläche «Foto aufnehmen» fügt jeweils eine Seite zur Liste hinzu.',
        },
        {
          titre: 'Ordnen Sie eine Seite um oder löschen Sie sie',
          texte: 'Jede Miniatur in der Liste lässt sich einzeln verschieben oder entfernen.',
        },
        {
          titre: 'Lassen Sie «Scan verbessern» aktiv oder deaktivieren Sie es',
          texte:
            'Standardmässig aktiviert, bereinigt die Option Hintergrund und Kontrast, in Graustufen.',
        },
        {
          titre: 'Klicken Sie auf «PDF erstellen»',
          texte: 'Alle Fotos werden zu einem einzigen PDF im A4-Format zusammengefügt, bereit zum Download.',
        },
      ],
      note: 'Die hier angebotene Verbesserung kennt nur die Graustufen-Darstellung, ohne die Farb-/Schwarzweiss-Wahl des eigenständigen Werkzeugs «Dokument lesbar machen», und es gibt keinen manuellen Zuschnitt: Rahmen Sie das Bild vor der Aufnahme sorgfältig.',
    },
    it: {
      titre: 'Come scansionare un documento con telefono o computer, passo dopo passo',
      intro:
        'Nessuna app da installare: la fotocamera del browser basta per trasformare una pila di fogli in un unico PDF.',
      steps: [
        {
          titre: 'Attivi la fotocamera',
          texte:
            'Clicchi su «Attivare la fotocamera» e autorizzi l’accesso — VellumPDF richiede la fotocamera posteriore su mobile.',
        },
        {
          titre: 'Lasci agire il ripiego automatico se necessario',
          texte:
            'Senza connessione sicura, senza fotocamera accessibile o in caso di rifiuto, lo strumento passa da solo alla fotocamera nativa del suo telefono.',
        },
        {
          titre: 'Fotografi ogni pagina',
          texte: 'Il pulsante «Scattare una foto» aggiunge una pagina alla volta alla sua lista.',
        },
        {
          titre: 'Riordini o elimini una pagina',
          texte: 'Ogni miniatura della lista si sposta o si elimina singolarmente.',
        },
        {
          titre: 'Lasci attiva o deselezioni «Migliorare lo scan»',
          texte:
            'Selezionata di default, l’opzione pulisce il fondo e il contrasto, in scala di grigi.',
        },
        {
          titre: 'Clicchi su «Generare il PDF»',
          texte: 'Tutte le foto si uniscono in un unico PDF in formato A4, pronto da scaricare.',
        },
      ],
      note: 'Il miglioramento qui proposto conosce solo la resa in scala di grigi, senza la scelta colore/bianco e nero dello strumento dedicato «Rendere leggibile un documento», e non c’è alcun ritaglio manuale: inquadri bene prima di fotografare.',
    },
    en: {
      titre: 'How to scan a document with your phone or computer, step by step',
      intro:
        'No app to install: the browser’s camera is enough to turn a stack of paper into a single PDF.',
      steps: [
        {
          titre: 'Turn on the camera',
          texte:
            'Click “Activate camera” and allow access — VellumPDF asks for the rear camera on mobile.',
        },
        {
          titre: 'Let the automatic fallback take over if needed',
          texte:
            'Without a secure connection, without an accessible camera, or if access is denied, the tool switches on its own to your phone’s native camera app.',
        },
        {
          titre: 'Photograph each page',
          texte: 'The “Take a photo” button adds one page at a time to your list.',
        },
        {
          titre: 'Reorder or delete a page',
          texte: 'Every thumbnail in the list can be moved or removed individually.',
        },
        {
          titre: 'Leave “Enhance the scan” on, or turn it off',
          texte: 'On by default, it cleans up the background and contrast, in grayscale.',
        },
        {
          titre: 'Click “Generate PDF (N pages)”',
          texte: 'All the photos are assembled into a single A4 PDF, ready to download.',
        },
      ],
      note: 'The enhancement offered here only knows grayscale rendering, without the color/black & white choice of the dedicated “Make a document readable” tool, and there is no manual cropping: frame the shot well before photographing.',
    },
    es: {
      titre: 'Cómo escanear un documento con su teléfono o su computadora, paso a paso',
      intro:
        'Sin aplicación que instalar: la cámara del navegador basta para transformar una pila de hojas en un solo PDF.',
      steps: [
        {
          titre: 'Active la cámara',
          texte:
            'Haga clic en «Activar la cámara» y autorice el acceso — VellumPDF solicita la cámara trasera en el teléfono.',
        },
        {
          titre: 'Deje que el repliegue automático haga su trabajo si es necesario',
          texte:
            'Sin conexión segura, sin cámara accesible o en caso de rechazo, la herramienta cambia sola a la aplicación de cámara nativa de su teléfono.',
        },
        {
          titre: 'Fotografíe cada página',
          texte: 'El botón «Hacer una foto» añade una página a la vez a su lista.',
        },
        {
          titre: 'Reordene o elimine una página',
          texte: 'Cada miniatura de la lista se mueve o se borra individualmente.',
        },
        {
          titre: 'Deje activada o desmarque «Mejorar el escaneo»',
          texte: 'Activada por defecto, la opción limpia el fondo y el contraste, en escala de grises.',
        },
        {
          titre: 'Haga clic en «Generar el PDF»',
          texte: 'Todas las fotos se ensamblan en un solo PDF en formato A4, listo para descargar.',
        },
      ],
      note: 'La mejora ofrecida aquí solo conoce el acabado en escala de grises, sin la opción color/blanco y negro de la herramienta dedicada «Hacer legible un documento», y no hay ningún recorte manual: encuadre bien antes de fotografiar.',
    },
    pt: {
      titre: 'Como digitalizar um documento com o celular ou o computador, passo a passo',
      intro:
        'Sem aplicativo a instalar: a câmera do navegador basta para transformar uma pilha de folhas em um único PDF.',
      steps: [
        {
          titre: 'Ative a câmera',
          texte:
            'Clique em «Ativar a câmera» e autorize o acesso — no celular, o VellumPDF pede a câmera traseira.',
        },
        {
          titre: 'Deixe a alternativa automática agir, se necessário',
          texte:
            'Sem conexão segura, sem câmera acessível ou em caso de recusa, a ferramenta passa sozinha para o aplicativo de câmera nativo do seu celular.',
        },
        {
          titre: 'Fotografe cada página',
          texte: 'O botão «Fotografar esta página» acrescenta uma página de cada vez à sua lista.',
        },
        {
          titre: 'Reordene ou exclua uma página',
          texte: 'Cada miniatura da lista é movida ou apagada individualmente.',
        },
        {
          titre: 'Deixe marcada ou desmarque «Melhorar a digitalização»',
          texte: 'Ativada por padrão, a opção limpa o fundo e o contraste, em tons de cinza.',
        },
        {
          titre: 'Clique em «Gerar o PDF»',
          texte: 'Todas as fotos são montadas em um único PDF em formato A4, pronto para baixar.',
        },
      ],
      note: 'A melhoria oferecida aqui só conhece o acabamento em tons de cinza, sem a opção cor/preto e branco da ferramenta dedicada «Tornar um documento legível», e não há nenhum corte manual: enquadre bem antes de fotografar.',
    },
    hi: {
      titre: 'फ़ोन या कंप्यूटर से दस्तावेज़ कैसे स्कैन करें, चरण-दर-चरण',
      intro:
        'कोई ऐप इंस्टॉल नहीं करनी: ब्राउज़र का कैमरा ही चादरों के ढेर को एक अकेली PDF में बदलने के लिए काफ़ी है।',
      steps: [
        {
          titre: 'कैमरा चालू करें',
          texte:
            '“कैमरा चालू करें” पर क्लिक करें और पहुँच की अनुमति दें — VellumPDF मोबाइल पर पिछला कैमरा माँगता है।',
        },
        {
          titre: 'ज़रूरत हो तो स्वचालित विकल्प को अपना काम करने दें',
          texte:
            'सुरक्षित कनेक्शन के बिना, कैमरा उपलब्ध न होने पर या अनुमति अस्वीकार होने पर, टूल खुद आपके फ़ोन के नेटिव कैमरे पर चला जाता है।',
        },
        {
          titre: 'हर पृष्ठ की फ़ोटो लें',
          texte:
            '“फ़ोटो लें” बटन आपकी सूची में एक बार में एक पृष्ठ जोड़ता है।',
        },
        {
          titre: 'किसी पृष्ठ का क्रम बदलें या उसे हटाएँ',
          texte: 'सूची का हर थंबनेल अलग-अलग हिलाया या मिटाया जा सकता है।',
        },
        {
          titre: '“स्कैन बेहतर बनाएँ” रखें या हटाएँ',
          texte:
            'डिफ़ॉल्ट रूप से चुना रहने वाला यह विकल्प बैकग्राउंड और कंट्रास्ट को साफ़ करता है, ग्रेस्केल में।',
        },
        {
          titre: '“PDF बनाएँ” पर क्लिक करें',
          texte: 'सारी फ़ोटो एक ही A4 PDF में जुड़ जाती हैं, डाउनलोड के लिए तैयार।',
        },
      ],
      note: 'यहाँ दिया गया सुधार सिर्फ़ ग्रेस्केल रूप जानता है, समर्पित “दस्तावेज़ को पढ़ने योग्य बनाएँ” टूल के रंगीन/श्वेत-श्याम चुनाव के बिना, और कोई हाथ से क्रॉपिंग नहीं है: फ़ोटो लेने से पहले ठीक से फ़्रेम करें।',
    },
    ar: {
      titre: 'كيف تمسح مستندًا ضوئيًا بهاتفك أو حاسوبك، خطوة بخطوة',
      intro:
        'لا حاجة إلى تثبيت تطبيق: تكفي كاميرا المتصفح لتحويل كومة أوراق إلى ملف PDF واحد.',
      steps: [
        {
          titre: 'فعّل الكاميرا',
          texte:
            'انقر على «تفعيل الكاميرا» واسمح بالوصول — ويطلب VellumPDF الكاميرا الخلفية على الهاتف.',
        },
        {
          titre: 'دع البديل التلقائي يؤدي عمله عند الحاجة',
          texte:
            'عند غياب اتصال آمن، أو عدم توفر كاميرا، أو في حالة الرفض، تنتقل الأداة وحدها إلى كاميرا هاتفك الأصلية.',
        },
        {
          titre: 'صوّر كل صفحة',
          texte:
            'يضيف الزر «التقاط صورة» صفحة واحدة في كل مرة إلى قائمتك.',
        },
        {
          titre: 'أعد ترتيب صفحة أو احذفها',
          texte: 'تُنقل كل صورة مصغّرة في القائمة أو تُمحى بمفردها.',
        },
        {
          titre: 'أبقِ «تحسين المسح الضوئي» أو ألغِ تحديده',
          texte:
            'وهو محدَّد افتراضيًا، فينظّف الخيار الخلفية والتباين، بتدرجات الرمادي.',
        },
        {
          titre: 'انقر على «إنشاء ملف PDF»',
          texte: 'تُجمَّع كل الصور في ملف PDF واحد بمقاس A4، جاهز للتنزيل.',
        },
      ],
      note: 'لا يعرف التحسين المعروض هنا سوى نمط تدرجات الرمادي، دون خيار ملوّن/أبيض وأسود الموجود في أداة «جعل المستند مقروءًا» المخصصة، ولا يوجد أي اقتصاص يدوي: فأحسن التأطير قبل التصوير.',
    },
    th: {
      titre: 'วิธีสแกนเอกสารด้วยโทรศัพท์หรือคอมพิวเตอร์ทีละขั้นตอน',
      intro:
        'ไม่ต้องติดตั้งแอปพลิเคชัน กล้องของเบราว์เซอร์ก็เปลี่ยนกองกระดาษให้เป็น PDF เดียวได้',
      steps: [
        {
          titre: 'เปิดกล้อง',
          texte:
            'คลิก “เปิดกล้อง” แล้วอนุญาตการเข้าถึง VellumPDF ขอใช้กล้องหลังบนมือถือ',
        },
        {
          titre: 'ให้ตัวสำรองอัตโนมัติทำงานหากจำเป็น',
          texte:
            'หากไม่มีการเชื่อมต่อที่ปลอดภัย ไม่มีกล้องที่เข้าถึงได้ หรือถูกปฏิเสธ เครื่องมือจะสลับไปใช้กล้องของโทรศัพท์โดยตรงเอง',
        },
        {
          titre: 'ถ่ายภาพแต่ละหน้า',
          texte:
            'ปุ่ม “ถ่ายรูป” เพิ่มทีละหนึ่งหน้าลงในรายการของคุณ',
        },
        {
          titre: 'จัดลำดับใหม่หรือลบหน้า',
          texte: 'ภาพขนาดย่อแต่ละภาพในรายการย้ายหรือลบเป็นรายภาพได้',
        },
        {
          titre: 'ปล่อยไว้หรือยกเลิก “ปรับปรุงภาพสแกน”',
          texte:
            'เลือกไว้ตามค่าเริ่มต้น ตัวเลือกนี้ทำความสะอาดพื้นหลังและคอนทราสต์เป็นระดับสีเทา',
        },
        {
          titre: 'คลิก “สร้าง PDF”',
          texte: 'รูปถ่ายทั้งหมดถูกประกอบเป็น PDF เดียวขนาด A4 พร้อมดาวน์โหลด',
        },
      ],
      note: 'การปรับปรุงที่นี่มีเฉพาะการแสดงผลเป็นระดับสีเทา ไม่มีตัวเลือกสี/ขาวดำเหมือนเครื่องมือ “ทำให้เอกสารอ่านออก” โดยเฉพาะ และไม่มีการครอบตัดด้วยมือ โปรดจัดเฟรมให้ดีก่อนถ่าย',
    },
    ja: {
      titre: 'スマートフォンやパソコンで書類をスキャンする手順',
      intro:
        'アプリのインストールは不要です。ブラウザーのカメラだけで、紙の束が、1つのPDFになります。',
      steps: [
        {
          titre: 'カメラを起動する',
          texte:
            '「カメラを起動」をクリックして、アクセスを許可します。スマートフォンでは、VellumPDFは背面カメラを求めます。',
        },
        {
          titre: '必要なら、自動の代替手段に任せる',
          texte:
            '安全な接続がない、カメラにアクセスできない、拒否された、といった場合、ツールは、自動で、スマートフォンのネイティブなカメラアプリに切り替わります。',
        },
        {
          titre: '各ページを撮影する',
          texte: '「このページを撮影」ボタンで、一覧に、1ページずつ追加されます。',
        },
        {
          titre: 'ページを並べ替える、または削除する',
          texte: '一覧の各サムネイルは、個別に移動したり、消したりできます。',
        },
        {
          titre: '「スキャンを補正」は、オンのままにするか、オフにする',
          texte: '既定ではオンで、背景とコントラストを、グレースケールで整えます。',
        },
        {
          titre: '「PDFを作成」をクリックする',
          texte: 'すべての写真が、A4形式の1つのPDFにまとめられ、そのままダウンロードできます。',
        },
      ],
      note: 'ここで提供される補正は、グレースケールの仕上がりだけで、専用の「書類を読みやすくする」ツールにある、カラー／白黒のオプションはありません。手動でのトリミングもないので、撮影する前に、きちんとフレームに収めてください。',
    },
    uk: {
      titre: 'Як відсканувати документ телефоном чи компʼютером, крок за кроком',
      intro:
        'Жодного застосунку встановлювати не треба: камери браузера достатньо, щоб перетворити стос аркушів на один PDF.',
      steps: [
        {
          titre: 'Увімкніть камеру',
          texte:
            'Натисніть «Увімкнути камеру» й дозвольте доступ: VellumPDF просить задню камеру на мобільному.',
        },
        {
          titre: 'За потреби дозвольте автоматичному резервному варіанту зробити свою справу',
          texte:
            'Без безпечного зʼєднання, без доступної камери чи у разі відмови інструмент сам перемикається на рідний фотоапарат Вашого телефона.',
        },
        {
          titre: 'Сфотографуйте кожну сторінку',
          texte:
            'Кнопка «Зробити фото» додає до Вашого списку по одній сторінці.',
        },
        {
          titre: 'Змініть порядок або видаліть сторінку',
          texte: 'Кожну мініатюру списку можна перемістити чи стерти окремо.',
        },
        {
          titre: 'Залиште чи зніміть «Покращити скан»',
          texte:
            'Позначена за замовчуванням, опція очищає тло й контраст у відтінках сірого.',
        },
        {
          titre: 'Натисніть «Створити PDF»',
          texte: 'Усі фото збираються в один PDF формату A4, готовий до завантаження.',
        },
      ],
      note: 'Пропоноване тут покращення знає лише вигляд у відтінках сірого, без вибору колір/чорно-біле, як в окремому інструменті «Зробити документ читабельним», і ручного кадрування немає: добре кадруйте перед фотографуванням.',
    },
    ko: {
      titre: '휴대폰이나 컴퓨터로 문서를 스캔하는 방법, 단계별 안내',
      intro:
        '설치할 앱은 없습니다. 브라우저의 카메라만으로 여러 장의 종이를 PDF 하나로 만들 수 있습니다.',
      steps: [
        {
          titre: '카메라를 켜세요',
          texte:
            '「카메라 켜기」를 클릭하고 접근을 허용하세요. 휴대폰에서는 VellumPDF가 후면 카메라를 요청합니다.',
        },
        {
          titre: '필요하면 자동 대체 방법이 작동하게 하세요',
          texte:
            '보안 연결이 없거나, 접근할 수 있는 카메라가 없거나, 거부된 경우에는 도구가 스스로 휴대폰의 기본 카메라 앱으로 전환합니다.',
        },
        {
          titre: '각 페이지를 촬영하세요',
          texte: '「이 페이지 촬영」 버튼이 한 번에 한 페이지씩 목록에 추가합니다.',
        },
        {
          titre: '페이지의 순서를 바꾸거나 삭제하세요',
          texte: '목록의 각 축소판을 개별적으로 옮기거나 지울 수 있습니다.',
        },
        {
          titre: '「스캔 개선」을 선택한 상태로 두거나 해제하세요',
          texte: '기본으로 선택되어 있으며, 배경과 대비를 회색조로 정리합니다.',
        },
        {
          titre: '「PDF 만들기」를 클릭하세요',
          texte: '모든 사진이 A4 크기의 PDF 하나로 조립되어 바로 내려받을 수 있습니다.',
        },
      ],
      note: '여기서 제공하는 개선은 회색조 마무리만 지원하며, 전용 「문서를 읽기 쉽게 만들기」 도구의 컬러/흑백 옵션은 없고 수동 자르기도 없습니다. 촬영하기 전에 구도를 잘 잡으세요.',
    },
    ru: {
      titre: 'Как отсканировать документ телефоном или компьютером, шаг за шагом',
      intro:
        'Не нужно устанавливать приложение: камеры браузера достаточно, чтобы превратить стопку листов в один PDF.',
      steps: [
        {
          titre: 'Включите камеру',
          texte:
            'Нажмите «Включить камеру» и разрешите доступ — на мобильном устройстве VellumPDF запрашивает заднюю камеру.',
        },
        {
          titre: 'При необходимости позвольте автоматическому запасному варианту сделать своё дело',
          texte:
            'Без защищённого соединения, без доступной камеры или в случае отказа инструмент сам переключается на встроенную камеру вашего телефона.',
        },
        {
          titre: 'Сфотографируйте каждую страницу',
          texte:
            'Кнопка «Сделать фото» добавляет в список по одной странице.',
        },
        {
          titre: 'Измените порядок или удалите страницу',
          texte: 'Каждую миниатюру списка можно переместить или стереть отдельно.',
        },
        {
          titre: 'Оставьте или снимите отметку «Улучшить скан»',
          texte:
            'Отмеченный по умолчанию параметр очищает фон и контраст, в оттенках серого.',
        },
        {
          titre: 'Нажмите «Создать PDF»',
          texte: 'Все фотографии собираются в один PDF формата A4, готовый к скачиванию.',
        },
      ],
      note: 'Улучшение, предлагаемое здесь, знает только вид в оттенках серого, без выбора «цветной / чёрно-белый» из отдельного инструмента «Сделать документ читаемым», и ручной обрезки нет: хорошо выстраивайте кадр перед съёмкой.',
    },
    zh: {
      titre: '如何用手机或电脑扫描文档，一步一步来',
      intro:
        '无需安装应用：浏览器的相机，就足以把一叠纸变成一个 PDF。',
      steps: [
        {
          titre: '开启摄像头',
          texte:
            '点击“开启摄像头”并允许访问——在手机上，VellumPDF 会请求使用后置摄像头。',
        },
        {
          titre: '如有需要，让自动备用方案发挥作用',
          texte:
            '如果没有安全连接、无法访问摄像头，或者被拒绝，工具会自行切换到您手机的原生相机。',
        },
        {
          titre: '拍摄每一页',
          texte:
            '“拍一张照片”按钮每次会向您的列表添加一页。',
        },
        {
          titre: '重新排序或删除某一页',
          texte: '列表中的每张缩略图，都可以单独移动或清除。',
        },
        {
          titre: '保留或取消“优化扫描效果”',
          texte:
            '该选项默认已勾选，会以灰度清理背景和对比度。',
        },
        {
          titre: '点击“生成 PDF”',
          texte: '所有照片会合并为一个 A4 尺寸的 PDF，可以直接下载。',
        },
      ],
      note: '这里提供的优化只有灰度效果，没有专用的“让文档变得清晰可读”工具中彩色/黑白的选择，也没有任何手动裁剪：拍摄之前，请先把取景对好。',
    },
    pl: {
      titre: 'Jak zeskanować dokument telefonem albo komputerem, krok po kroku',
      intro:
        'Bez aplikacji do zainstalowania: kamera przeglądarki wystarczy, aby zamienić stos kartek w jeden plik PDF.',
      steps: [
        {
          titre: 'Włącz kamerę',
          texte:
            'Kliknij „Włącz kamerę” i zezwól na dostęp — na telefonie VellumPDF prosi o tylną kamerę.',
        },
        {
          titre: 'W razie potrzeby pozwól zadziałać automatycznej alternatywie',
          texte:
            'Bez bezpiecznego połączenia, bez dostępnej kamery albo w razie odmowy, narzędzie samo przechodzi do natywnej aplikacji aparatu Twojego telefonu.',
        },
        {
          titre: 'Sfotografuj każdą stronę',
          texte: 'Przycisk „Sfotografuj tę stronę” dodaje po jednej stronie naraz do Twojej listy.',
        },
        {
          titre: 'Zmień kolejność albo usuń stronę',
          texte: 'Każdą miniaturę z listy można przenieść lub usunąć indywidualnie.',
        },
        {
          titre: 'Pozostaw zaznaczone albo odznacz „Popraw jakość skanu”',
          texte: 'Domyślnie włączona, opcja czyści tło i kontrast, w odcieniach szarości.',
        },
        {
          titre: 'Kliknij „Utwórz plik PDF”',
          texte: 'Wszystkie zdjęcia są montowane w jeden plik PDF w formacie A4, gotowy do pobrania.',
        },
      ],
      note:
        'Poprawa oferowana tutaj zna tylko wykończenie w odcieniach szarości, bez opcji kolor/czarno-białe dedykowanego narzędzia „Popraw czytelność dokumentu”, i nie ma żadnego ręcznego przycięcia: dobrze skadruj przed zrobieniem zdjęcia.',
    },
    tr: {
      titre: 'Telefon veya bilgisayarla bir belge nasıl taranır, adım adım',
      intro:
        'Kurulacak bir uygulama yok: bir kağıt yığınını tek bir PDF’e dönüştürmek için tarayıcının kamerası yeterlidir.',
      steps: [
        {
          titre: 'Kamerayı etkinleştirin',
          texte:
            '«Kamerayı etkinleştir» üzerine tıklayın ve erişime izin verin — VellumPDF, mobil cihazlarda arka kamerayı ister.',
        },
        {
          titre: 'Gerekirse otomatik yedek çözümün işini yapmasına izin verin',
          texte:
            'Güvenli bağlantı olmadığında, erişilebilir bir kamera olmadığında veya erişim reddedildiğinde araç, kendiliğinden telefonunuzun yerleşik kamera uygulamasına geçer.',
        },
        {
          titre: 'Her sayfayı fotoğraflayın',
          texte: '«Fotoğraf çek» düğmesi, listenize her seferinde bir sayfa ekler.',
        },
        {
          titre: 'Bir sayfayı yeniden sıralayın veya silin',
          texte: 'Listedeki her küçük görsel tek tek taşınabilir veya silinebilir.',
        },
        {
          titre: '«Taramayı iyileştir» seçeneğini açık bırakın veya kapatın',
          texte: 'Varsayılan olarak işaretli olan bu seçenek, arka planı ve kontrastı gri tonlamada temizler.',
        },
        {
          titre: '«PDF oluştur» üzerine tıklayın',
          texte: 'Tüm fotoğraflar, indirmeye hazır tek bir A4 boyutundaki PDF’te bir araya getirilir.',
        },
      ],
      note: 'Burada sunulan iyileştirme yalnızca gri tonlama görünümünü bilir, özel «Belgeyi okunaklı hale getir» aracının renkli/siyah beyaz seçeneğine sahip değildir; ayrıca elle kırpma da yoktur: fotoğraflamadan önce kadrajı iyi ayarlayın.',
    },
    id: {
      titre: 'Cara memindai dokumen dengan ponsel atau komputer Anda, langkah demi langkah',
      intro:
        'Tidak perlu aplikasi untuk dipasang: kamera peramban sudah cukup untuk mengubah tumpukan kertas menjadi satu PDF.',
      steps: [
        {
          titre: 'Aktifkan kamera',
          texte:
            'Klik «Aktifkan kamera» dan izinkan aksesnya — VellumPDF meminta kamera belakang pada perangkat seluler.',
        },
        {
          titre: 'Biarkan penggantian otomatis bekerja jika perlu',
          texte:
            'Tanpa koneksi aman, tanpa kamera yang dapat diakses, atau jika ditolak, alat ini otomatis beralih ke aplikasi kamera bawaan ponsel Anda.',
        },
        {
          titre: 'Foto setiap halaman',
          texte:
            'Tombol «Ambil foto» menambahkan satu halaman sekaligus ke daftar Anda.',
        },
        {
          titre: 'Susun ulang atau hapus sebuah halaman',
          texte:
            'Setiap miniatur dalam daftar dapat dipindahkan atau dihapus secara individual.',
        },
        {
          titre: 'Biarkan atau batalkan «Tingkatkan hasil pindai»',
          texte:
            'Tercentang secara baku, opsi ini membersihkan latar dan kontras, dalam skala abu-abu.',
        },
        {
          titre: 'Klik «Buat PDF»',
          texte:
            'Semua foto digabungkan menjadi satu PDF berformat A4, siap diunduh.',
        },
      ],
      note:
        'Peningkatan yang ditawarkan di sini hanya mengenal rendering skala abu-abu, tanpa pilihan warna/hitam putih seperti alat «Jadikan dokumen mudah dibaca» khusus, dan tidak ada pemotongan manual: bingkai foto Anda dengan baik sebelum memotret.',
    },
    nl: {
      titre: 'Hoe u een document scant met de telefoon of de computer, stap voor stap',
      intro:
        'Geen app te installeren: de camera van de browser volstaat om een stapel bladen om te zetten in één PDF.',
      steps: [
        {
          titre: 'Activeer de camera',
          texte:
            'Klik op «Camera activeren» en geef toegang — op de telefoon vraagt VellumPDF om de achtercamera.',
        },
        {
          titre: 'Laat het automatische alternatief werken, indien nodig',
          texte:
            'Zonder beveiligde verbinding, zonder toegankelijke camera of bij weigering, schakelt de tool zelf over naar de native camera-app van uw telefoon.',
        },
        {
          titre: 'Fotografeer elke pagina',
          texte:
            'De knop «Deze pagina fotograferen» voegt telkens één pagina toe aan uw lijst.',
        },
        {
          titre: 'Herorden of verwijder een pagina',
          texte:
            'Elke miniatuur in de lijst kan afzonderlijk worden verplaatst of verwijderd.',
        },
        {
          titre: 'Laat «Scan verbeteren» aan staan of schakel het uit',
          texte:
            'Standaard actief, schoont deze optie de achtergrond en het contrast op, in grijswaarden.',
        },
        {
          titre: 'Klik op «PDF genereren»',
          texte:
            'Alle foto’s worden samengevoegd tot één PDF in A4-formaat, klaar om te downloaden.',
        },
      ],
      note:
        'De hier aangeboden verbetering kent alleen de afwerking in grijswaarden, zonder de optie kleur/zwart-wit van de aparte tool «Een document leesbaar maken», en er is geen enkele handmatige bijsnede: kader goed voordat u fotografeert.',
    },
    vi: {
      titre: 'Cách scan một tài liệu bằng điện thoại hoặc máy tính, từng bước',
      intro:
        'Không cần cài ứng dụng nào: camera của trình duyệt là đủ để biến một chồng giấy thành một PDF duy nhất.',
      steps: [
        {
          titre: 'Bật camera',
          texte:
            'Nhấp vào "Bật camera" và cho phép truy cập — trên điện thoại, VellumPDF sẽ yêu cầu camera sau.',
        },
        {
          titre: 'Để phương án dự phòng tự động hoạt động nếu cần',
          texte:
            'Nếu không có kết nối an toàn, không có camera khả dụng hoặc bị từ chối quyền, công cụ sẽ tự chuyển sang ứng dụng camera gốc của điện thoại bạn.',
        },
        {
          titre: 'Chụp từng trang',
          texte: 'Nút "Chụp ảnh" thêm từng trang một vào danh sách của bạn.',
        },
        {
          titre: 'Sắp xếp lại hoặc xóa một trang',
          texte: 'Mỗi hình thu nhỏ trong danh sách có thể được di chuyển hoặc xóa riêng lẻ.',
        },
        {
          titre: 'Giữ hoặc bỏ chọn "Cải thiện bản scan"',
          texte:
            'Được chọn sẵn theo mặc định, tùy chọn này làm sạch nền và độ tương phản, theo thang xám.',
        },
        {
          titre: 'Nhấp vào "Tạo PDF"',
          texte: 'Tất cả các ảnh được ghép thành một PDF duy nhất theo khổ A4, sẵn sàng để tải xuống.',
        },
      ],
      note: 'Tính năng cải thiện ở đây chỉ có kiểu hiển thị thang xám, không có lựa chọn màu/đen trắng như công cụ "Làm rõ tài liệu khó đọc" riêng, và không có cắt xén thủ công nào: hãy canh khung thật tốt trước khi chụp.',
    },
  },

  rechercher: {
    fr: {
      titre: 'Comment rechercher un mot dans plusieurs PDF, étape par étape',
      intro:
        'Une armoire de documents se constitue une seule fois : le texte de chaque page est indexé sur votre appareil, puis interrogé instantanément.',
      steps: [
        {
          titre: 'Choisissez un dossier ou des fichiers PDF',
          texte:
            'Glissez-déposez, ou utilisez « Choisir un dossier » / « Choisir des fichiers PDF ». VellumPDF indexe le texte de chaque page.',
        },
        {
          titre: 'Suivez l’indexation',
          texte:
            'Une barre de progression indique le fichier et la page en cours ; les fichiers protégés, illisibles ou sans texte sont comptés et signalés à part.',
        },
        {
          titre: 'Tapez votre recherche',
          texte:
            'À partir de deux caractères, les résultats apparaissent automatiquement, tous documents confondus.',
        },
        {
          titre: 'Parcourez les résultats',
          texte:
            'Chacun affiche le nom du fichier, le numéro de page, le nombre d’occurrences et un extrait avec le terme surligné.',
        },
        {
          titre: 'Cliquez sur un résultat pour voir la page',
          texte:
            'Un aperçu s’affiche si le fichier est encore en mémoire dans l’onglet ; sinon, un message invite à le redéposer.',
        },
      ],
      note: 'L’index — le texte, jamais les fichiers eux-mêmes — reste sur cet appareil tant que vous ne l’effacez pas. Si IndexedDB est bloqué (navigation privée, par exemple), l’armoire fonctionne quand même, mais rien n’est conservé après la fermeture de l’onglet.',
    },
    de: {
      titre: 'Ein Wort in mehreren PDF suchen: Schritt für Schritt',
      intro:
        'Ein Dokumentenarchiv wird einmalig aufgebaut: Der Text jeder Seite wird auf Ihrem Gerät indexiert und danach sofort durchsuchbar.',
      steps: [
        {
          titre: 'Wählen Sie einen Ordner oder PDF-Dateien',
          texte:
            'Ziehen Sie sie hinein, oder nutzen Sie «Ordner auswählen» / «PDF-Dateien auswählen». VellumPDF indexiert den Text jeder Seite.',
        },
        {
          titre: 'Verfolgen Sie die Indexierung',
          texte:
            'Eine Fortschrittsanzeige nennt die aktuelle Datei und Seite; passwortgeschützte, unlesbare oder textlose Dateien werden gezählt und gesondert angezeigt.',
        },
        {
          titre: 'Geben Sie Ihre Suche ein',
          texte:
            'Ab zwei Zeichen erscheinen die Ergebnisse automatisch, über alle Dokumente hinweg.',
        },
        {
          titre: 'Gehen Sie die Ergebnisse durch',
          texte:
            'Jedes zeigt Dateiname, Seitenzahl, Anzahl Treffer und einen Ausschnitt mit hervorgehobenem Suchbegriff.',
        },
        {
          titre: 'Klicken Sie auf ein Ergebnis, um die Seite zu sehen',
          texte:
            'Eine Vorschau erscheint, wenn die Datei noch im Tab-Speicher ist; sonst bittet eine Meldung, sie erneut abzulegen.',
        },
      ],
      note: 'Der Index — der Text, nie die Dateien selbst — bleibt auf diesem Gerät, bis Sie ihn löschen. Ist IndexedDB blockiert (etwa im privaten Modus), funktioniert das Archiv trotzdem, aber nach dem Schliessen des Tabs bleibt nichts erhalten.',
    },
    it: {
      titre: 'Come cercare una parola in più PDF, passo dopo passo',
      intro:
        'Un archivio di documenti si costruisce una sola volta: il testo di ogni pagina viene indicizzato sul suo dispositivo, poi interrogabile all’istante.',
      steps: [
        {
          titre: 'Scelga una cartella o dei file PDF',
          texte:
            'Trascini, oppure usi «Scelga una cartella» / «Scelga i file PDF». VellumPDF indicizza il testo di ogni pagina.',
        },
        {
          titre: 'Segua l’indicizzazione',
          texte:
            'Una barra di avanzamento indica il file e la pagina in corso; i file protetti, illeggibili o senza testo vengono contati e segnalati a parte.',
        },
        {
          titre: 'Digiti la sua ricerca',
          texte:
            'A partire da due caratteri, i risultati appaiono automaticamente, in tutti i documenti insieme.',
        },
        {
          titre: 'Scorra i risultati',
          texte:
            'Ognuno mostra il nome del file, il numero di pagina, il numero di occorrenze e un estratto con il termine evidenziato.',
        },
        {
          titre: 'Clicchi su un risultato per vedere la pagina',
          texte:
            'Un’anteprima appare se il file è ancora in memoria nella scheda; altrimenti un messaggio invita a ridepositarlo.',
        },
      ],
      note: 'L’indice — il testo, mai i file stessi — resta su questo dispositivo finché non lo cancella. Se IndexedDB è bloccato (ad esempio in navigazione privata), l’archivio funziona comunque, ma nulla viene conservato dopo la chiusura della scheda.',
    },
    en: {
      titre: 'How to search for a word across several PDFs, step by step',
      intro:
        'A document cabinet is built once: the text of every page is indexed on your device, then searched instantly from then on.',
      steps: [
        {
          titre: 'Choose a folder or PDF files',
          texte:
            'Drag them in, or use “Choose a folder” / “Choose PDF files”. VellumPDF indexes the text of every page.',
        },
        {
          titre: 'Follow the indexing',
          texte:
            'A progress bar names the current file and page; password-protected, unreadable or textless files are counted and listed separately.',
        },
        {
          titre: 'Type your search',
          texte:
            'From two characters onward, results appear automatically, across all documents at once.',
        },
        {
          titre: 'Browse the results',
          texte:
            'Each one shows the file name, page number, number of matches, and an excerpt with the term highlighted.',
        },
        {
          titre: 'Click a result to see the page',
          texte:
            'A preview shows up if the file is still held in the tab’s memory; otherwise a message asks you to drop it in again.',
        },
      ],
      note: 'The index — the text, never the files themselves — stays on this device until you clear it. If IndexedDB is blocked (private browsing, for instance), the cabinet still works, but nothing survives after the tab closes.',
    },
    es: {
      titre: 'Cómo buscar una palabra en varios PDF, paso a paso',
      intro:
        'Un archivador de documentos se construye una sola vez: el texto de cada página se indexa en su dispositivo y luego se consulta al instante.',
      steps: [
        {
          titre: 'Elija una carpeta o archivos PDF',
          texte:
            'Arrastre y suelte, o use «Elegir una carpeta» / «Elegir archivos PDF». VellumPDF indexa el texto de cada página.',
        },
        {
          titre: 'Siga la indexación',
          texte:
            'Una barra de progreso indica el archivo y la página en curso; los archivos protegidos, ilegibles o sin texto se cuentan y se señalan aparte.',
        },
        {
          titre: 'Escriba su búsqueda',
          texte: 'A partir de dos caracteres, los resultados aparecen automáticamente, en todos los documentos a la vez.',
        },
        {
          titre: 'Recorra los resultados',
          texte:
            'Cada uno muestra el nombre del archivo, el número de página, el número de coincidencias y un extracto con el término resaltado.',
        },
        {
          titre: 'Haga clic en un resultado para ver la página',
          texte:
            'Aparece una vista previa si el archivo sigue en la memoria de la pestaña; si no, un mensaje invita a volver a subirlo.',
        },
      ],
      note: 'El índice — el texto, nunca los archivos en sí — permanece en este dispositivo mientras usted no lo borre. Si IndexedDB está bloqueado (navegación privada, por ejemplo), el archivador funciona igualmente, pero no se conserva nada tras cerrar la pestaña.',
    },
    pt: {
      titre: 'Como procurar uma palavra em vários PDF, passo a passo',
      intro:
        'Um arquivo de documentos é construído uma única vez: o texto de cada página é indexado no seu dispositivo e depois consultado na hora.',
      steps: [
        {
          titre: 'Escolha uma pasta ou arquivos PDF',
          texte:
            'Arraste e solte, ou use «Escolher uma pasta» / «Escolher arquivos PDF». O VellumPDF indexa o texto de cada página.',
        },
        {
          titre: 'Acompanhe a indexação',
          texte:
            'Uma barra de progresso indica o arquivo e a página em curso; os arquivos protegidos, ilegíveis ou sem texto são contados e sinalizados à parte.',
        },
        {
          titre: 'Digite a sua busca',
          texte: 'A partir de dois caracteres, os resultados aparecem automaticamente, em todos os documentos ao mesmo tempo.',
        },
        {
          titre: 'Percorra os resultados',
          texte:
            'Cada um mostra o nome do arquivo, o número da página, o número de ocorrências e um trecho com o termo destacado.',
        },
        {
          titre: 'Clique em um resultado para ver a página',
          texte:
            'Uma pré-visualização aparece se o arquivo continuar na memória da aba; caso contrário, uma mensagem convida a enviá-lo de novo.',
        },
      ],
      note: 'O índice — o texto, nunca os arquivos em si — fica neste dispositivo enquanto você não o apagar. Se o IndexedDB estiver bloqueado (navegação privada, por exemplo), o arquivo de documentos funciona mesmo assim, mas nada é guardado depois de fechar a aba.',
    },
    hi: {
      titre: 'कई PDF में कोई शब्द कैसे खोजें, चरण-दर-चरण',
      intro:
        'दस्तावेज़ों की अलमारी एक ही बार बनती है: हर पृष्ठ का टेक्स्ट आपके डिवाइस पर इंडेक्स होता है, फिर तुरंत खोजा जाता है।',
      steps: [
        {
          titre: 'कोई फ़ोल्डर या PDF फ़ाइलें चुनें',
          texte:
            'खींचकर छोड़ें, या “फ़ोल्डर चुनें” / “PDF फ़ाइलें चुनें” इस्तेमाल करें। VellumPDF हर पृष्ठ का टेक्स्ट इंडेक्स करता है।',
        },
        {
          titre: 'इंडेक्सिंग देखें',
          texte:
            'एक प्रगति पट्टी चालू फ़ाइल और पृष्ठ बताती है; सुरक्षित, अपठनीय या बिना टेक्स्ट वाली फ़ाइलें गिनी जाती हैं और अलग से बताई जाती हैं।',
        },
        {
          titre: 'अपनी खोज लिखें',
          texte:
            'दो अक्षरों से, नतीजे अपने आप दिखने लगते हैं, सभी दस्तावेज़ों को मिलाकर।',
        },
        {
          titre: 'नतीजे देखें',
          texte:
            'हर एक फ़ाइल का नाम, पृष्ठ संख्या, कितनी बार मिला, और शब्द हाइलाइट किए हुए एक अंश दिखाता है।',
        },
        {
          titre: 'पृष्ठ देखने के लिए किसी नतीजे पर क्लिक करें',
          texte:
            'अगर फ़ाइल अब भी टैब की मेमोरी में है तो प्रीव्यू दिखता है; वरना एक संदेश उसे दोबारा छोड़ने को कहता है।',
        },
      ],
      note: 'इंडेक्स — टेक्स्ट, कभी फ़ाइलें नहीं — इस डिवाइस पर तब तक रहता है जब तक आप उसे मिटा न दें। अगर IndexedDB बंद है (जैसे प्राइवेट ब्राउज़िंग में), अलमारी फिर भी काम करती है, पर टैब बंद होने के बाद कुछ भी नहीं बचता।',
    },
    ar: {
      titre: 'كيف تبحث عن كلمة في عدة ملفات PDF، خطوة بخطوة',
      intro:
        'تُكوَّن خزانة المستندات مرة واحدة: يُفهرَس نص كل صفحة على جهازك، ثم يُستعلم عنه فورًا.',
      steps: [
        {
          titre: 'اختر مجلدًا أو ملفات PDF',
          texte:
            'اسحب وأفلت، أو استخدم «اختيار مجلد» / «اختيار ملفات PDF». يفهرس VellumPDF نص كل صفحة.',
        },
        {
          titre: 'تابع الفهرسة',
          texte:
            'يبيّن شريط تقدّم الملف والصفحة الجاريين؛ وتُحصى الملفات المحمية أو غير المقروءة أو الخالية من النص وتُبلَّغ على حدة.',
        },
        {
          titre: 'اكتب بحثك',
          texte:
            'ابتداءً من حرفين، تظهر النتائج تلقائيًا، في كل المستندات معًا.',
        },
        {
          titre: 'تصفّح النتائج',
          texte:
            'تعرض كل نتيجة اسم الملف ورقم الصفحة وعدد مرات الورود ومقتطفًا مع تظليل المصطلح.',
        },
        {
          titre: 'انقر على نتيجة لرؤية الصفحة',
          texte:
            'تظهر معاينة إذا كان الملف ما زال في الذاكرة داخل علامة التبويب؛ وإلا دعت رسالة إلى إعادة إفلاته.',
        },
      ],
      note: 'يبقى الفهرس — النص، لا الملفات نفسها أبدًا — على هذا الجهاز ما دمت لم تمسحه. وإذا كان IndexedDB محجوبًا (التصفح الخاص مثلًا)، تعمل الخزانة مع ذلك، لكن لا يُحفظ شيء بعد إغلاق علامة التبويب.',
    },
    th: {
      titre: 'วิธีค้นหาคำในหลาย PDF ทีละขั้นตอน',
      intro:
        'ตู้เอกสารสร้างครั้งเดียว ข้อความของแต่ละหน้าถูกทำดัชนีบนอุปกรณ์ของคุณ จากนั้นสอบถามได้ทันที',
      steps: [
        {
          titre: 'เลือกโฟลเดอร์หรือไฟล์ PDF',
          texte:
            'ลากมาวาง หรือใช้ “เลือกโฟลเดอร์” / “เลือกไฟล์ PDF” VellumPDF ทำดัชนีข้อความของแต่ละหน้า',
        },
        {
          titre: 'ติดตามการสร้างดัชนี',
          texte:
            'แถบความคืบหน้าแสดงไฟล์และหน้าที่กำลังประมวลผล ไฟล์ที่ป้องกันไว้ อ่านไม่ได้ หรือไม่มีข้อความจะถูกนับและแจ้งแยกต่างหาก',
        },
        {
          titre: 'พิมพ์คำค้นหา',
          texte:
            'เมื่อพิมพ์ตั้งแต่สองตัวอักษร ผลลัพธ์จะปรากฏโดยอัตโนมัติ รวมทุกเอกสาร',
        },
        {
          titre: 'ดูผลลัพธ์',
          texte:
            'แต่ละรายการแสดงชื่อไฟล์ เลขหน้า จำนวนตำแหน่ง และข้อความตัวอย่างที่ไฮไลต์คำค้นหา',
        },
        {
          titre: 'คลิกผลลัพธ์เพื่อดูหน้า',
          texte:
            'ตัวอย่างจะแสดงหากไฟล์ยังอยู่ในหน่วยความจำของแท็บ หากไม่ จะมีข้อความเชิญให้วางไฟล์ใหม่',
        },
      ],
      note: 'ดัชนี ซึ่งเป็นข้อความ ไม่ใช่ตัวไฟล์ จะอยู่บนอุปกรณ์นี้จนกว่าคุณจะล้าง หาก IndexedDB ถูกบล็อก (เช่น โหมดส่วนตัว) ตู้เอกสารยังทำงานได้ แต่จะไม่มีสิ่งใดถูกเก็บไว้หลังปิดแท็บ',
    },
    ja: {
      titre: '複数のPDFから言葉を検索する手順',
      intro:
        'ドキュメントのアーカイブは、一度だけ作られます。各ページのテキストが、お使いのデバイス上でインデックス化され、そのあと、すぐに検索できます。',
      steps: [
        {
          titre: 'フォルダー、またはPDFファイルを選ぶ',
          texte:
            'ドラッグ＆ドロップするか、「フォルダーを選択」／「PDFファイルを選択」を使います。VellumPDFが、各ページのテキストをインデックス化します。',
        },
        {
          titre: 'インデックス化の進み具合を見る',
          texte:
            '進行状況のバーが、処理中のファイルとページを示します。保護されたファイル、読み取れないファイル、テキストのないファイルは、数えられ、別に表示されます。',
        },
        {
          titre: '検索語を入力する',
          texte: '2文字以上になると、結果が、すべてのドキュメントを対象に、同時に、自動で表示されます。',
        },
        {
          titre: '結果をたどる',
          texte:
            '各結果には、ファイル名、ページ番号、一致の件数、検索語を強調した抜粋が表示されます。',
        },
        {
          titre: '結果をクリックして、ページを見る',
          texte:
            'ファイルがタブのメモリに残っていれば、プレビューが表示されます。そうでなければ、メッセージが、もう一度ファイルを送るよう促します。',
        },
      ],
      note: 'インデックス（テキストであり、ファイルそのものではありません）は、削除しない限り、このデバイスに残ります。IndexedDBがブロックされている場合（たとえばプライベートブラウズ）でも、ドキュメントのアーカイブは動作しますが、タブを閉じると、何も保持されません。',
    },
    uk: {
      titre: 'Як шукати слово в кількох PDF, крок за кроком',
      intro:
        'Шафа документів створюється лише один раз: текст кожної сторінки індексується на Вашому пристрої, а потім запитується миттєво.',
      steps: [
        {
          titre: 'Оберіть папку чи PDF-файли',
          texte:
            'Перетягніть або скористайтеся «Вибрати папку» / «Вибрати PDF-файли». VellumPDF індексує текст кожної сторінки.',
        },
        {
          titre: 'Стежте за індексацією',
          texte:
            'Індикатор прогресу вказує поточний файл і сторінку; захищені, нечитабельні чи безтекстові файли враховуються й позначаються окремо.',
        },
        {
          titre: 'Введіть Ваш запит',
          texte:
            'Починаючи з двох символів, результати зʼявляються автоматично, з усіх документів разом.',
        },
        {
          titre: 'Перегляньте результати',
          texte:
            'Кожен показує імʼя файлу, номер сторінки, кількість збігів і уривок із виділеним терміном.',
        },
        {
          titre: 'Натисніть на результат, щоб побачити сторінку',
          texte:
            'Попередній перегляд зʼявляється, якщо файл ще є в памʼяті вкладки; інакше повідомлення закликає перетягнути його знову.',
        },
      ],
      note: 'Індекс (текст, а ніколи самі файли) залишається на цьому пристрої, доки Ви його не сотрете. Якщо IndexedDB заблоковано (наприклад, приватний режим), шафа все одно працює, але після закриття вкладки нічого не зберігається.',
    },
    ko: {
      titre: '여러 PDF에서 단어를 검색하는 방법, 단계별 안내',
      intro:
        '문서 보관함은 한 번만 만들어집니다. 각 페이지의 텍스트가 사용자의 기기에서 색인되고, 이후 즉시 검색할 수 있습니다.',
      steps: [
        {
          titre: '폴더 또는 PDF 파일을 선택하세요',
          texte:
            '끌어다 놓거나 「폴더 선택」/「PDF 파일 선택」을 사용하세요. VellumPDF가 각 페이지의 텍스트를 색인합니다.',
        },
        {
          titre: '색인 진행 상황을 확인하세요',
          texte:
            '진행 표시줄이 처리 중인 파일과 페이지를 알려 줍니다. 보호되었거나, 읽을 수 없거나, 텍스트가 없는 파일은 따로 집계되어 표시됩니다.',
        },
        {
          titre: '검색어를 입력하세요',
          texte: '두 글자 이상부터 모든 문서에서 한꺼번에 결과가 자동으로 나타납니다.',
        },
        {
          titre: '결과를 살펴보세요',
          texte:
            '각 결과에는 파일 이름, 페이지 번호, 등장 횟수, 검색어가 강조된 발췌문이 표시됩니다.',
        },
        {
          titre: '결과를 클릭하여 페이지를 확인하세요',
          texte:
            '파일이 탭의 메모리에 남아 있으면 미리보기가 나타나고, 그렇지 않으면 다시 올리라는 메시지가 나옵니다.',
        },
      ],
      note: '색인, 즉 텍스트(파일 자체는 절대 아님)는 사용자가 삭제하기 전까지 이 기기에 남습니다. IndexedDB가 차단되어 있으면(예: 비공개 탐색) 문서 보관함은 그래도 작동하지만 탭을 닫으면 아무것도 보관되지 않습니다.',
    },
    ru: {
      titre: 'Как найти слово в нескольких PDF, шаг за шагом',
      intro:
        'Архив документов создаётся один раз: текст каждой страницы индексируется на вашем устройстве, а затем по нему мгновенно выполняется поиск.',
      steps: [
        {
          titre: 'Выберите папку или файлы PDF',
          texte:
            'Перетащите их или воспользуйтесь «Выбрать папку» / «Выбрать файлы PDF». VellumPDF индексирует текст каждой страницы.',
        },
        {
          titre: 'Следите за индексированием',
          texte:
            'Индикатор хода выполнения показывает текущий файл и страницу; защищённые, нечитаемые файлы и файлы без текста подсчитываются и отмечаются отдельно.',
        },
        {
          titre: 'Введите запрос',
          texte:
            'Начиная с двух символов, результаты появляются автоматически, по всем документам сразу.',
        },
        {
          titre: 'Просмотрите результаты',
          texte:
            'Каждый показывает имя файла, номер страницы, число вхождений и фрагмент с выделенным словом.',
        },
        {
          titre: 'Нажмите на результат, чтобы увидеть страницу',
          texte:
            'Просмотр показывается, если файл ещё находится в памяти на этой вкладке; иначе сообщение предлагает загрузить его заново.',
        },
      ],
      note: 'Индекс — это текст, но никогда не сами файлы — остаётся на этом устройстве, пока вы его не очистите. Если IndexedDB заблокирован (например, в приватном режиме), архив всё равно работает, но после закрытия вкладки ничего не сохраняется.',
    },
    zh: {
      titre: '如何在多个 PDF 中搜索词语，一步一步来',
      intro:
        '一个文件柜只需建立一次：每一页的文字在您的设备上建立索引，之后即可立刻查询。',
      steps: [
        {
          titre: '选择一个文件夹或若干 PDF 文件',
          texte:
            '拖放，或使用“选择文件夹”/“选择 PDF 文件”。VellumPDF 会为每一页的文字建立索引。',
        },
        {
          titre: '查看建立索引的进度',
          texte:
            '进度条会显示当前的文件和页面；受保护、无法读取或没有文字的文件，会被计数并单独标出。',
        },
        {
          titre: '输入您的搜索内容',
          texte:
            '输入两个字符之后，结果会自动出现，涵盖所有文档。',
        },
        {
          titre: '浏览结果',
          texte:
            '每条结果都会显示文件名、页码、出现的次数，以及一段把搜索词高亮的摘录。',
        },
        {
          titre: '点击一条结果，查看该页',
          texte:
            '如果文件仍在该标签页的内存中，就会显示预览；否则，会有消息请您重新放入。',
        },
      ],
      note: '索引——是文字，绝不是文件本身——会一直留在这台设备上，直到您将其清除。如果 IndexedDB 被阻止（例如在隐私浏览模式下），文件柜仍可使用，但关闭标签页之后，任何内容都不会保留。',
    },
    pl: {
      titre: 'Jak szukać słowa w kilku plikach PDF, krok po kroku',
      intro:
        'Archiwum dokumentów buduje się tylko raz: tekst każdej strony jest indeksowany na Twoim urządzeniu, a potem przeszukiwany na bieżąco.',
      steps: [
        {
          titre: 'Wybierz folder albo pliki PDF',
          texte:
            'Przeciągnij i upuść, albo użyj „Wybierz folder” / „Wybierz pliki PDF”. VellumPDF indeksuje tekst każdej strony.',
        },
        {
          titre: 'Śledź indeksowanie',
          texte:
            'Pasek postępu wskazuje bieżący plik i stronę; pliki zabezpieczone, nieczytelne lub bez tekstu są liczone i sygnalizowane osobno.',
        },
        {
          titre: 'Wpisz swoje wyszukiwanie',
          texte: 'Od dwóch znaków wyniki pojawiają się automatycznie, we wszystkich dokumentach jednocześnie.',
        },
        {
          titre: 'Przejrzyj wyniki',
          texte:
            'Każdy pokazuje nazwę pliku, numer strony, liczbę wystąpień i fragment z wyróżnionym terminem.',
        },
        {
          titre: 'Kliknij wynik, aby zobaczyć stronę',
          texte:
            'Podgląd pojawia się, jeśli plik nadal jest w pamięci karty; w przeciwnym razie komunikat zachęca do ponownego jego przesłania.',
        },
      ],
      note: 'Indeks — tekst, nigdy same pliki — pozostaje na tym urządzeniu, dopóki go nie usuniesz. Jeśli IndexedDB jest zablokowany (na przykład tryb prywatny), archiwum dokumentów mimo to działa, ale nic nie zostaje zachowane po zamknięciu karty.',
    },
    tr: {
      titre: 'Birden çok PDF’te bir kelime nasıl aranır, adım adım',
      intro:
        'Bir belge dolabı yalnızca bir kez oluşturulur: her sayfanın metni cihazınızda dizinlenir, ardından anında sorgulanabilir.',
      steps: [
        {
          titre: 'Bir klasör veya PDF dosyaları seçin',
          texte:
            'Sürükleyip bırakın, veya «Bir klasör seçin» / «PDF dosyaları seçin» seçeneklerini kullanın. VellumPDF, her sayfanın metnini dizinler.',
        },
        {
          titre: 'Dizinlemeyi izleyin',
          texte:
            'Bir ilerleme çubuğu, işlenmekte olan dosyayı ve sayfayı gösterir; korumalı, okunamayan veya metinsiz dosyalar sayılır ve ayrıca bildirilir.',
        },
        {
          titre: 'Aramanızı yazın',
          texte: 'İki karakterden itibaren, sonuçlar tüm belgeler genelinde otomatik olarak görünür.',
        },
        {
          titre: 'Sonuçları gözden geçirin',
          texte:
            'Her biri dosya adını, sayfa numarasını, tekrar sayısını ve terimin vurgulandığı bir alıntıyı gösterir.',
        },
        {
          titre: 'Sayfayı görmek için bir sonuca tıklayın',
          texte:
            'Dosya hâlâ sekmenin belleğinde tutuluyorsa bir önizleme görünür; aksi hâlde bir mesaj onu yeniden yüklemeye davet eder.',
        },
      ],
      note: 'Dizin — dosyaların kendisi değil, yalnızca metinleri — siz silmediğiniz sürece bu cihazda kalır. IndexedDB engelliyse (örneğin gizli tarama modunda), dolap yine de çalışır, ama sekme kapandıktan sonra hiçbir şey saklanmaz.',
    },
    id: {
      titre: 'Cara mencari kata dalam beberapa PDF, langkah demi langkah',
      intro:
        'Sebuah lemari dokumen dibangun satu kali saja: teks setiap halaman diindeks di perangkat Anda, lalu dapat dicari secara instan.',
      steps: [
        {
          titre: 'Pilih sebuah folder atau berkas PDF',
          texte:
            'Seret dan lepas, atau gunakan «Pilih folder» / «Pilih berkas PDF». VellumPDF mengindeks teks setiap halaman.',
        },
        {
          titre: 'Ikuti proses pengindeksan',
          texte:
            'Sebuah bilah kemajuan menunjukkan berkas dan halaman yang sedang diproses; berkas yang dilindungi, tidak dapat dibaca, atau tanpa teks dihitung dan ditandai secara terpisah.',
        },
        {
          titre: 'Ketik pencarian Anda',
          texte:
            'Mulai dari dua karakter, hasilnya langsung muncul, mencakup semua dokumen.',
        },
        {
          titre: 'Telusuri hasilnya',
          texte:
            'Setiap hasil menampilkan nama berkas, nomor halaman, jumlah kemunculan, dan cuplikan dengan istilah yang disorot.',
        },
        {
          titre: 'Klik hasil untuk melihat halamannya',
          texte:
            'Sebuah pratinjau muncul jika berkas masih berada dalam memori tab; jika tidak, sebuah pesan mengajak Anda mengunggahnya kembali.',
        },
      ],
      note:
        'Indeks — hanya teksnya, tidak pernah berkasnya sendiri — tetap berada di perangkat ini selama Anda tidak menghapusnya. Jika IndexedDB diblokir (mode penjelajahan pribadi, misalnya), lemari ini tetap berfungsi, tetapi tidak ada yang disimpan setelah tab ditutup.',
    },
    nl: {
      titre: 'Hoe u een woord in meerdere PDF’s zoekt, stap voor stap',
      intro:
        'Er wordt eenmalig een documentenbestand opgebouwd: de tekst van elke pagina wordt op uw apparaat geïndexeerd en daarna meteen doorzocht.',
      steps: [
        {
          titre: 'Kies een map of PDF-bestanden',
          texte:
            'Sleep en zet neer, of gebruik «Een map kiezen» / «PDF-bestanden kiezen». VellumPDF indexeert de tekst van elke pagina.',
        },
        {
          titre: 'Volg de indexering',
          texte:
            'Een voortgangsbalk toont het bestand en de pagina die worden verwerkt; beveiligde, onleesbare of tekstloze bestanden worden geteld en apart gemeld.',
        },
        {
          titre: 'Typ uw zoekopdracht',
          texte:
            'Vanaf twee tekens verschijnen de resultaten automatisch, in alle documenten tegelijk.',
        },
        {
          titre: 'Doorloop de resultaten',
          texte:
            'Elk resultaat toont de bestandsnaam, het paginanummer, het aantal treffers en een fragment met de term gemarkeerd.',
        },
        {
          titre: 'Klik op een resultaat om de pagina te bekijken',
          texte:
            'Een voorvertoning verschijnt als het bestand nog in het geheugen van het tabblad staat; anders vraagt een melding u het opnieuw te versturen.',
        },
      ],
      note:
        'De index — de tekst, nooit de bestanden zelf — blijft op dit apparaat zolang u hem niet wist. Is IndexedDB geblokkeerd (bijvoorbeeld in privénavigatie), dan werkt het documentenbestand toch, maar wordt niets bewaard na het sluiten van het tabblad.',
    },
    vi: {
      titre: 'Cách tìm một từ trong nhiều PDF, từng bước',
      intro:
        'Một tủ tài liệu được xây dựng chỉ một lần: văn bản của mỗi trang được lập chỉ mục trên thiết bị của bạn, sau đó có thể tra cứu ngay lập tức.',
      steps: [
        {
          titre: 'Chọn một thư mục hoặc các tệp PDF',
          texte:
            'Kéo thả vào, hoặc dùng "Chọn một thư mục" / "Chọn các tệp PDF". VellumPDF lập chỉ mục văn bản của từng trang.',
        },
        {
          titre: 'Theo dõi quá trình lập chỉ mục',
          texte:
            'Một thanh tiến trình cho biết tệp và trang đang xử lý; các tệp được bảo vệ, không đọc được hoặc không có văn bản được đếm và báo riêng.',
        },
        {
          titre: 'Gõ nội dung cần tìm',
          texte:
            'Từ hai ký tự trở lên, kết quả tự động xuất hiện, trên tất cả các tài liệu cùng lúc.',
        },
        {
          titre: 'Duyệt qua các kết quả',
          texte:
            'Mỗi kết quả hiển thị tên tệp, số trang, số lần xuất hiện và một đoạn trích với từ khóa được tô sáng.',
        },
        {
          titre: 'Nhấp vào một kết quả để xem trang',
          texte:
            'Một bản xem trước hiện ra nếu tệp vẫn còn lưu trong bộ nhớ của thẻ trình duyệt; nếu không, một thông báo sẽ mời bạn tải lại tệp đó.',
        },
      ],
      note: 'Chỉ mục — là văn bản, không bao giờ là chính các tệp — vẫn ở lại trên thiết bị này cho đến khi bạn xóa nó. Nếu IndexedDB bị chặn (ví dụ như trong chế độ ẩn danh), tủ tài liệu vẫn hoạt động, nhưng không có gì được giữ lại sau khi đóng thẻ trình duyệt.',
    },
  },

  'pdf-vers-word': {
    fr: {
      titre: 'Comment convertir un PDF en Word, étape par étape',
      intro:
        'VellumPDF déduit une structure de document Word à partir du texte du PDF — ce n’est pas une copie de la mise en page, et le composant le dit clairement avant de convertir.',
      steps: [
        {
          titre: 'Déposez le PDF',
          texte:
            'Le nombre de pages s’affiche aussitôt ; un fichier protégé par mot de passe est refusé.',
        },
        {
          titre: 'Choisissez la plage de pages, si besoin',
          texte:
            'Un champ accepte une plage libre (par exemple 1-3, 5, 8-10) ; laissé vide, tout le document est converti.',
        },
        {
          titre: 'Lisez l’avertissement affiché',
          texte:
            'VellumPDF reconstruit titres, paragraphes, gras et italique à partir des tailles de police repérées : colonnes, tableaux, images et positionnement précis ne sont pas reproduits.',
        },
        {
          titre: 'Cliquez sur « Convertir en Word »',
          texte:
            'Si aucun texte n’a pu être extrait — cas d’un PDF scanné — la conversion s’arrête et un lien mène directement à l’outil OCR.',
        },
        {
          titre: 'Téléchargez le fichier .docx',
          texte: 'Il s’ouvre dans Word, LibreOffice ou Pages, avec un saut de page entre chaque page d’origine.',
        },
      ],
      note: 'Sur un document scanné, faites d’abord l’OCR puis relancez la conversion : sans texte à extraire, VellumPDF n’a rien à reconstruire.',
    },
    de: {
      titre: 'PDF in Word umwandeln: Schritt für Schritt',
      intro:
        'VellumPDF leitet aus dem Text des PDF eine Word-Dokumentstruktur ab — das ist keine Kopie des Layouts, und die Anwendung sagt dies klar, bevor sie umwandelt.',
      steps: [
        {
          titre: 'Legen Sie das PDF ab',
          texte:
            'Die Seitenzahl wird sofort angezeigt; eine passwortgeschützte Datei wird abgelehnt.',
        },
        {
          titre: 'Wählen Sie bei Bedarf den Seitenbereich',
          texte:
            'Ein Feld akzeptiert einen freien Bereich (etwa 1-3, 5, 8-10); leer gelassen wird das ganze Dokument umgewandelt.',
        },
        {
          titre: 'Lesen Sie den angezeigten Hinweis',
          texte:
            'VellumPDF baut Überschriften, Absätze, Fett und Kursiv anhand der erkannten Schriftgrössen nach: Spalten, Tabellen, Bilder und die genaue Positionierung werden nicht übernommen.',
        },
        {
          titre: 'Klicken Sie auf «In Word umwandeln»',
          texte:
            'Konnte kein Text extrahiert werden — etwa bei einem gescannten PDF —, bricht die Umwandlung ab und ein Link führt direkt zum OCR-Werkzeug.',
        },
        {
          titre: 'Laden Sie die .docx-Datei herunter',
          texte:
            'Sie lässt sich in Word, LibreOffice oder Pages öffnen, mit einem Seitenumbruch zwischen jeder ursprünglichen Seite.',
        },
      ],
      note: 'Bei einem gescannten Dokument führen Sie zuerst die Texterkennung durch und starten dann die Umwandlung erneut: Ohne extrahierbaren Text hat VellumPDF nichts zum Nachbauen.',
    },
    it: {
      titre: 'Come convertire un PDF in Word, passo dopo passo',
      intro:
        'VellumPDF deduce una struttura di documento Word a partire dal testo del PDF — non è una copia dell’impaginazione, e l’applicazione lo dice chiaramente prima di convertire.',
      steps: [
        {
          titre: 'Depositi il PDF',
          texte:
            'Il numero di pagine appare subito; un file protetto da password viene rifiutato.',
        },
        {
          titre: 'Scelga l’intervallo di pagine, se necessario',
          texte:
            'Un campo accetta un intervallo libero (ad esempio 1-3, 5, 8-10); lasciato vuoto, viene convertito l’intero documento.',
        },
        {
          titre: 'Legga l’avviso mostrato',
          texte:
            'VellumPDF ricostruisce titoli, paragrafi, grassetto e corsivo a partire dalle dimensioni dei caratteri rilevate: colonne, tabelle, immagini e posizionamento preciso non vengono riprodotti.',
        },
        {
          titre: 'Clicchi su «Converti in Word»',
          texte:
            'Se non è stato possibile estrarre alcun testo — caso di un PDF scansionato — la conversione si interrompe e un link porta direttamente allo strumento OCR.',
        },
        {
          titre: 'Scarichi il file .docx',
          texte:
            'Si apre in Word, LibreOffice o Pages, con un’interruzione di pagina tra ogni pagina originale.',
        },
      ],
      note: 'Su un documento scansionato, esegua prima l’OCR e poi rilanci la conversione: senza testo da estrarre, VellumPDF non ha nulla da ricostruire.',
    },
    en: {
      titre: 'How to convert a PDF to Word, step by step',
      intro:
        'VellumPDF infers a Word document structure from the PDF’s text — it is not a copy of the layout, and the tool says so plainly before converting.',
      steps: [
        {
          titre: 'Drop in the PDF',
          texte: 'The page count appears right away; a password-protected file is refused.',
        },
        {
          titre: 'Choose a page range, if needed',
          texte:
            'A field accepts a free range (for example 1-3, 5, 8-10); left empty, the whole document is converted.',
        },
        {
          titre: 'Read the warning shown',
          texte:
            'VellumPDF rebuilds headings, paragraphs, bold and italic from the font sizes it detects: columns, tables, images and exact positioning are not reproduced.',
        },
        {
          titre: 'Click “Convert to Word”',
          texte:
            'If no text could be extracted — a scanned PDF — conversion stops and a link leads straight to the OCR tool.',
        },
        {
          titre: 'Download the .docx file',
          texte:
            'It opens in Word, LibreOffice or Pages, with a page break between each original page.',
        },
      ],
      note: 'On a scanned document, run OCR first and then start the conversion again: with no text to extract, VellumPDF has nothing to rebuild.',
    },
    es: {
      titre: 'Cómo convertir un PDF en Word, paso a paso',
      intro:
        'VellumPDF deduce una estructura de documento Word a partir del texto del PDF — no es una copia de la maquetación, y la herramienta lo indica claramente antes de convertir.',
      steps: [
        {
          titre: 'Suba el PDF',
          texte: 'El número de páginas se muestra de inmediato; un archivo protegido con contraseña se rechaza.',
        },
        {
          titre: 'Elija el intervalo de páginas, si es necesario',
          texte:
            'Un campo acepta un intervalo libre (por ejemplo 1-3, 5, 8-10); dejado vacío, se convierte todo el documento.',
        },
        {
          titre: 'Lea la advertencia mostrada',
          texte:
            'VellumPDF reconstruye títulos, párrafos, negrita y cursiva a partir de los tamaños de fuente detectados: columnas, tablas, imágenes y la posición exacta no se reproducen.',
        },
        {
          titre: 'Haga clic en «Convertir a Word»',
          texte:
            'Si no se pudo extraer ningún texto — caso de un PDF escaneado —, la conversión se detiene y un enlace lleva directamente a la herramienta OCR.',
        },
        {
          titre: 'Descargue el archivo .docx',
          texte: 'Se abre en Word, LibreOffice o Pages, con un salto de página entre cada página original.',
        },
      ],
      note: 'En un documento escaneado, haga primero el OCR y luego vuelva a lanzar la conversión: sin texto que extraer, VellumPDF no tiene nada que reconstruir.',
    },
    pt: {
      titre: 'Como converter um PDF em Word, passo a passo',
      intro:
        'O VellumPDF deduz uma estrutura de documento Word a partir do texto do PDF — não é uma cópia da diagramação, e a ferramenta diz isso claramente antes de converter.',
      steps: [
        {
          titre: 'Envie o PDF',
          texte: 'O número de páginas aparece na hora; um arquivo protegido por senha é recusado.',
        },
        {
          titre: 'Escolha o intervalo de páginas, se necessário',
          texte:
            'Um campo aceita um intervalo livre (por exemplo 1-3, 5, 8-10); em branco, o documento inteiro é convertido.',
        },
        {
          titre: 'Leia o aviso exibido',
          texte:
            'O VellumPDF reconstrói títulos, parágrafos, negrito e itálico a partir dos tamanhos de fonte detectados: colunas, tabelas, imagens e a posição exata não são reproduzidas.',
        },
        {
          titre: 'Clique em «Converter para Word»',
          texte:
            'Se nenhum texto puder ser extraído — caso de um PDF digitalizado —, a conversão para e um link leva diretamente à ferramenta de OCR.',
        },
        {
          titre: 'Baixe o arquivo .docx',
          texte: 'Ele abre no Word, no LibreOffice ou no Pages, com uma quebra de página entre cada página original.',
        },
      ],
      note: 'Em um documento digitalizado, faça primeiro o OCR e depois execute de novo a conversão: sem texto a extrair, o VellumPDF não tem nada a reconstruir.',
    },
    hi: {
      titre: 'PDF को Word में कैसे बदलें, चरण-दर-चरण',
      intro:
        'VellumPDF PDF के टेक्स्ट से एक Word दस्तावेज़ की संरचना अनुमानित करता है — यह लेआउट की नकल नहीं है, और कंपोनेंट बदलने से पहले यह साफ़ बता देता है।',
      steps: [
        {
          titre: 'PDF छोड़ें',
          texte:
            'पृष्ठों की संख्या तुरंत दिखती है; पासवर्ड से सुरक्षित फ़ाइल अस्वीकार कर दी जाती है।',
        },
        {
          titre: 'ज़रूरत हो तो पृष्ठ-सीमा चुनें',
          texte:
            'एक फ़ील्ड मनचाही सीमा स्वीकार करता है (जैसे 1-3, 5, 8-10); खाली छोड़ने पर पूरा दस्तावेज़ बदला जाता है।',
        },
        {
          titre: 'दिखाई गई चेतावनी पढ़ें',
          texte:
            'VellumPDF पहचाने गए फ़ॉन्ट के आकार से शीर्षक, अनुच्छेद, बोल्ड और इटैलिक दोबारा बनाता है: कॉलम, तालिकाएँ, इमेज और सटीक स्थिति दोबारा नहीं बनाई जातीं।',
        },
        {
          titre: '“Word में बदलें” पर क्लिक करें',
          texte:
            'अगर कोई टेक्स्ट नहीं निकाला जा सका — स्कैन की हुई PDF का मामला — तो रूपांतरण रुक जाता है और एक लिंक सीधे OCR टूल तक ले जाता है।',
        },
        {
          titre: '.docx फ़ाइल डाउनलोड करें',
          texte: 'वह Word, LibreOffice या Pages में खुलती है, हर मूल पृष्ठ के बीच पृष्ठ-विराम के साथ।',
        },
      ],
      note: 'स्कैन किए दस्तावेज़ पर पहले OCR करें फिर रूपांतरण दोबारा चलाएँ: निकालने को टेक्स्ट न हो तो VellumPDF के पास दोबारा बनाने को कुछ नहीं होता।',
    },
    ar: {
      titre: 'كيف تحوّل ملف PDF إلى Word، خطوة بخطوة',
      intro:
        'يستنتج VellumPDF بنية مستند Word من نص ملف PDF — وليست هذه نسخة من التنسيق، ويقول المكوّن ذلك بوضوح قبل التحويل.',
      steps: [
        {
          titre: 'أفلت ملف PDF',
          texte:
            'يظهر عدد الصفحات فورًا؛ ويُرفض الملف المحمي بكلمة مرور.',
        },
        {
          titre: 'اختر نطاق الصفحات، عند الحاجة',
          texte:
            'يقبل حقل نطاقًا حرًا (مثل 1-3, 5, 8-10)؛ وإذا تُرك فارغًا حُوِّل المستند كله.',
        },
        {
          titre: 'اقرأ التنبيه المعروض',
          texte:
            'يعيد VellumPDF بناء العناوين والفقرات والخط الغامق والمائل انطلاقًا من أحجام الخطوط التي رصدها: ولا تُستنسخ الأعمدة والجداول والصور والمواضع الدقيقة.',
        },
        {
          titre: 'انقر على «التحويل إلى Word»',
          texte:
            'إذا تعذّر استخراج أي نص — كما في ملف PDF ممسوح ضوئيًا — توقف التحويل وقاد رابط مباشرة إلى أداة OCR.',
        },
        {
          titre: 'نزّل ملف .docx',
          texte: 'يُفتح في Word أو LibreOffice أو Pages، مع فاصل صفحة بين كل صفحة أصلية.',
        },
      ],
      note: 'في مستند ممسوح ضوئيًا، أجرِ OCR أولًا ثم أعد تشغيل التحويل: فمن دون نص يُستخرج، لا يجد VellumPDF ما يعيد بناءه.',
    },
    th: {
      titre: 'วิธีแปลง PDF เป็น Word ทีละขั้นตอน',
      intro:
        'VellumPDF อนุมานโครงสร้างเอกสาร Word จากข้อความของ PDF ซึ่งไม่ใช่การคัดลอกเลย์เอาต์ และคอมโพเนนต์แจ้งเรื่องนี้อย่างชัดเจนก่อนแปลง',
      steps: [
        {
          titre: 'วาง PDF',
          texte:
            'จำนวนหน้าจะแสดงทันที ไฟล์ที่ป้องกันด้วยรหัสผ่านจะถูกปฏิเสธ',
        },
        {
          titre: 'เลือกช่วงหน้า หากต้องการ',
          texte:
            'ช่องรับช่วงอิสระ (เช่น 1-3, 5, 8-10) หากเว้นว่าง จะแปลงทั้งเอกสาร',
        },
        {
          titre: 'อ่านคำเตือนที่แสดง',
          texte:
            'VellumPDF สร้างหัวเรื่อง ย่อหน้า ตัวหนา และตัวเอียงขึ้นใหม่จากขนาดแบบอักษรที่ตรวจพบ คอลัมน์ ตาราง รูปภาพ และตำแหน่งที่แน่นอนจะไม่ถูกทำซ้ำ',
        },
        {
          titre: 'คลิก “แปลงเป็น Word”',
          texte:
            'หากดึงข้อความไม่ได้ ซึ่งเป็นกรณีของ PDF ที่สแกน การแปลงจะหยุด และมีลิงก์ไปยังเครื่องมือ OCR โดยตรง',
        },
        {
          titre: 'ดาวน์โหลดไฟล์ .docx',
          texte: 'เปิดได้ใน Word, LibreOffice หรือ Pages โดยมีการขึ้นหน้าใหม่ระหว่างแต่ละหน้าเดิม',
        },
      ],
      note: 'กับเอกสารที่สแกน ให้ทำ OCR ก่อนแล้วเริ่มการแปลงใหม่ หากไม่มีข้อความให้ดึง VellumPDF ก็ไม่มีสิ่งใดให้สร้างขึ้นใหม่',
    },
    ja: {
      titre: 'PDFをWordに変換する手順',
      intro:
        'VellumPDFは、PDFのテキストから、Wordドキュメントの構造を推定します。レイアウトのコピーではなく、ツールは、変換の前に、そのことをはっきりと伝えます。',
      steps: [
        {
          titre: 'PDFを送る',
          texte: 'ページ数がすぐに表示されます。パスワードで保護されたファイルは、拒否されます。',
        },
        {
          titre: '必要なら、ページ範囲を選ぶ',
          texte:
            '欄には、自由な範囲（たとえば1-3, 5, 8-10）を入力できます。空欄なら、ドキュメント全体が変換されます。',
        },
        {
          titre: '表示される注意書きを読む',
          texte:
            'VellumPDFは、検出したフォントサイズから、見出し、段落、太字、斜体を再構成します。段組み、表、画像、正確な位置は、再現されません。',
        },
        {
          titre: '「Wordに変換」をクリックする',
          texte:
            'テキストを取り出せない場合（スキャンしたPDFの場合）、変換は止まり、リンクが、OCRツールへ直接つないでくれます。',
        },
        {
          titre: '.docxファイルをダウンロードする',
          texte: 'WordやLibreOffice、Pagesで開けます。元の各ページの間には、改ページが入ります。',
        },
      ],
      note: 'スキャンしたドキュメントでは、先にOCRを行い、そのあと、もう一度変換を実行してください。取り出すテキストがなければ、VellumPDFには、再構成するものがありません。',
    },
    uk: {
      titre: 'Як конвертувати PDF у Word, крок за кроком',
      intro:
        'VellumPDF виводить структуру документа Word із тексту PDF: це не копія верстки, і компонент чітко про це говорить перед конвертацією.',
      steps: [
        {
          titre: 'Перетягніть PDF',
          texte:
            'Кількість сторінок зʼявляється одразу; файл, захищений паролем, відхиляється.',
        },
        {
          titre: 'За потреби оберіть діапазон сторінок',
          texte:
            'Поле приймає вільний діапазон (наприклад, 1-3, 5, 8-10); якщо залишити порожнім, конвертується весь документ.',
        },
        {
          titre: 'Прочитайте показане попередження',
          texte:
            'VellumPDF відтворює заголовки, абзаци, напівжирний і курсив за виявленими розмірами шрифтів: колонки, таблиці, зображення та точне розташування не відтворюються.',
        },
        {
          titre: 'Натисніть «Конвертувати у Word»',
          texte:
            'Якщо жодного тексту не вдалося витягти (випадок відсканованого PDF), конвертація зупиняється, а посилання веде безпосередньо до інструмента OCR.',
        },
        {
          titre: 'Завантажте файл .docx',
          texte: 'Він відкривається у Word, LibreOffice чи Pages, із розривом сторінки між кожною початковою сторінкою.',
        },
      ],
      note: 'Для відсканованого документа спершу виконайте OCR, а потім запустіть конвертацію знову: без тексту для витягнення VellumPDF нема чого відтворювати.',
    },
    ko: {
      titre: 'PDF를 Word로 변환하는 방법, 단계별 안내',
      intro:
        'VellumPDF는 PDF의 텍스트에서 Word 문서의 구조를 추정합니다. 레이아웃을 복사하는 것이 아니며, 도구는 변환하기 전에 이를 분명히 알려 줍니다.',
      steps: [
        {
          titre: 'PDF를 올리세요',
          texte: '페이지 수가 바로 나타나며, 비밀번호로 보호된 파일은 거부됩니다.',
        },
        {
          titre: '필요하면 페이지 범위를 선택하세요',
          texte:
            '입력란은 자유로운 범위(예: 1-3, 5, 8-10)를 받으며, 비워 두면 문서 전체가 변환됩니다.',
        },
        {
          titre: '표시되는 안내를 읽으세요',
          texte:
            'VellumPDF는 감지된 글꼴 크기에서 제목, 문단, 굵게, 기울임을 다시 구성합니다. 열, 표, 이미지, 정확한 위치는 재현되지 않습니다.',
        },
        {
          titre: '「Word로 변환」을 클릭하세요',
          texte:
            '추출할 수 있는 텍스트가 없으면(스캔한 PDF의 경우) 변환이 중단되고, 링크가 OCR 도구로 바로 안내합니다.',
        },
        {
          titre: '.docx 파일을 내려받으세요',
          texte: 'Word, LibreOffice, Pages에서 열리며, 원래 각 페이지 사이에 페이지 나누기가 들어갑니다.',
        },
      ],
      note: '스캔한 문서에서는 먼저 OCR을 한 다음 변환을 다시 실행하세요. 추출할 텍스트가 없으면 VellumPDF가 다시 구성할 것도 없습니다.',
    },
    ru: {
      titre: 'Как преобразовать PDF в Word, шаг за шагом',
      intro:
        'VellumPDF определяет структуру документа Word по тексту PDF — это не копия вёрстки, и компонент прямо об этом говорит до преобразования.',
      steps: [
        {
          titre: 'Перетащите PDF',
          texte:
            'Число страниц сразу отображается; файл, защищённый паролем, отклоняется.',
        },
        {
          titre: 'При необходимости выберите диапазон страниц',
          texte:
            'Поле принимает произвольный диапазон (например, 1-3, 5, 8-10); если оставить его пустым, преобразуется весь документ.',
        },
        {
          titre: 'Прочтите показанное предупреждение',
          texte:
            'VellumPDF восстанавливает заголовки, абзацы, полужирное начертание и курсив по найденным размерам шрифтов: колонки, таблицы, изображения и точное расположение не воспроизводятся.',
        },
        {
          titre: 'Нажмите «Преобразовать в Word»',
          texte:
            'Если текст извлечь не удалось — случай отсканированного PDF, — преобразование останавливается, а ссылка ведёт прямо к инструменту OCR.',
        },
        {
          titre: 'Скачайте файл .docx',
          texte: 'Он открывается в Word, LibreOffice или Pages, с разрывом страницы между исходными страницами.',
        },
      ],
      note: 'На отсканированном документе сначала выполните OCR, а затем снова запустите преобразование: без текста для извлечения VellumPDF нечего восстанавливать.',
    },
    zh: {
      titre: '如何把 PDF 转换为 Word，一步一步来',
      intro:
        'VellumPDF 会根据 PDF 中的文字，推断出 Word 文档的结构——这并不是版式的复制品，组件在转换之前就已明确说明这一点。',
      steps: [
        {
          titre: '放入 PDF',
          texte:
            '页数会立刻显示出来；受密码保护的文件会被拒绝。',
        },
        {
          titre: '如有需要，选择页码范围',
          texte:
            '一个输入框接受自由的范围（例如 1-3, 5, 8-10）；留空则转换整个文档。',
        },
        {
          titre: '阅读所显示的警告',
          texte:
            'VellumPDF 会根据所识别的字号，重建标题、段落、粗体和斜体：分栏、表格、图片和精确的定位都不会被还原。',
        },
        {
          titre: '点击“转换为 Word”',
          texte:
            '如果无法提取任何文字——扫描 PDF 的情形——转换就会停止，并有一个链接，直接指向 OCR 工具。',
        },
        {
          titre: '下载 .docx 文件',
          texte: '它可以在 Word、LibreOffice 或 Pages 中打开，原来的每一页之间，都带有分页符。',
        },
      ],
      note: '对于扫描的文档，请先做 OCR，然后再重新开始转换：没有可提取的文字，VellumPDF 就没有什么可重建的。',
    },
    pl: {
      titre: 'Jak przekonwertować plik PDF na Word, krok po kroku',
      intro:
        'VellumPDF wnioskuje strukturę dokumentu Word z tekstu pliku PDF — to nie jest kopia układu, a narzędzie mówi to wyraźnie przed konwersją.',
      steps: [
        {
          titre: 'Wyślij plik PDF',
          texte: 'Liczba stron pojawia się od razu; plik zabezpieczony hasłem jest odrzucany.',
        },
        {
          titre: 'W razie potrzeby wybierz zakres stron',
          texte:
            'Pole akceptuje dowolny zakres (na przykład 1-3, 5, 8-10); puste konwertuje cały dokument.',
        },
        {
          titre: 'Przeczytaj wyświetlone ostrzeżenie',
          texte:
            'VellumPDF odtwarza nagłówki, akapity, pogrubienie i kursywę na podstawie wykrytych rozmiarów czcionek: kolumny, tabele, obrazy i dokładna pozycja nie są odtwarzane.',
        },
        {
          titre: 'Kliknij „Przekonwertuj na Word”',
          texte:
            'Jeśli nie da się wyodrębnić żadnego tekstu — przypadek zeskanowanego pliku PDF — konwersja się nie udaje, a link prowadzi bezpośrednio do narzędzia OCR.',
        },
        {
          titre: 'Pobierz plik .docx',
          texte: 'Otwiera się w Word, LibreOffice lub Pages, z podziałem strony między każdą oryginalną stroną.',
        },
      ],
      note: 'W zeskanowanym dokumencie wykonaj najpierw OCR, a potem uruchom konwersję ponownie: bez tekstu do wyodrębnienia VellumPDF nie ma nic do odtworzenia.',
    },
    tr: {
      titre: 'Bir PDF nasıl Word’e dönüştürülür, adım adım',
      intro:
        'VellumPDF, PDF’in metninden bir Word belge yapısı çıkarır — bu, sayfa düzeninin bir kopyası değildir ve araç bunu dönüştürmeden önce açıkça belirtir.',
      steps: [
        {
          titre: 'PDF’i yükleyin',
          texte: 'Sayfa sayısı hemen görüntülenir; şifreyle korunan bir dosya reddedilir.',
        },
        {
          titre: 'Gerekirse sayfa aralığını seçin',
          texte:
            'Bir alan, serbest bir aralığı (örneğin 1-3, 5, 8-10) kabul eder; boş bırakılırsa belgenin tamamı dönüştürülür.',
        },
        {
          titre: 'Görüntülenen uyarıyı okuyun',
          texte:
            'VellumPDF, algılanan yazı tipi boyutlarından yola çıkarak başlıkları, paragrafları, kalın ve italik yazıyı yeniden oluşturur: sütunlar, tablolar, görüntüler ve tam konumlandırma yeniden üretilmez.',
        },
        {
          titre: '«Word’e dönüştür» üzerine tıklayın',
          texte:
            'Hiçbir metin çıkarılamazsa — taranmış bir PDF durumunda — dönüştürme durur ve bir bağlantı doğrudan OCR aracına götürür.',
        },
        {
          titre: '.docx dosyasını indirin',
          texte: 'Dosya, her özgün sayfa arasında bir sayfa sonu ile Word, LibreOffice veya Pages’te açılır.',
        },
      ],
      note: 'Taranmış bir belgede önce OCR yapın, ardından dönüştürmeyi yeniden başlatın: çıkarılacak metin olmadan VellumPDF’in yeniden oluşturacağı hiçbir şey yoktur.',
    },
    id: {
      titre: 'Cara mengonversi PDF menjadi Word, langkah demi langkah',
      intro:
        'VellumPDF menyimpulkan struktur dokumen Word dari teks PDF — ini bukan salinan tata letak, dan komponennya menyatakannya dengan jelas sebelum konversi.',
      steps: [
        {
          titre: 'Unggah PDF',
          texte:
            'Jumlah halaman langsung ditampilkan; berkas yang dilindungi kata sandi ditolak.',
        },
        {
          titre: 'Pilih rentang halaman, jika perlu',
          texte:
            'Sebuah kolom menerima rentang bebas (misalnya 1-3, 5, 8-10); jika dibiarkan kosong, seluruh dokumen dikonversi.',
        },
        {
          titre: 'Baca peringatan yang ditampilkan',
          texte:
            'VellumPDF membangun ulang judul, paragraf, tebal, dan miring berdasarkan ukuran font yang terdeteksi: kolom, tabel, gambar, dan posisi presisi tidak direproduksi.',
        },
        {
          titre: 'Klik «Konversi ke Word»',
          texte:
            'Jika tidak ada teks yang dapat diekstrak — kasus PDF hasil pindai — konversi berhenti dan sebuah tautan mengarah langsung ke alat OCR.',
        },
        {
          titre: 'Unduh berkas .docx',
          texte:
            'Berkas ini terbuka di Word, LibreOffice, atau Pages, dengan pemisah halaman di antara setiap halaman asli.',
        },
      ],
      note:
        'Pada dokumen hasil pindai, lakukan OCR terlebih dahulu lalu ulangi konversinya: tanpa teks untuk diekstrak, VellumPDF tidak memiliki apa pun untuk dibangun ulang.',
    },
    nl: {
      titre: 'Hoe u een PDF omzet in Word, stap voor stap',
      intro:
        'VellumPDF leidt een Word-documentstructuur af uit de tekst van de PDF — het is geen kopie van de opmaak, en de tool zegt dit duidelijk voordat u converteert.',
      steps: [
        {
          titre: 'Stuur de PDF',
          texte:
            'Het aantal pagina’s verschijnt meteen; een met wachtwoord beveiligd bestand wordt geweigerd.',
        },
        {
          titre: 'Kies het paginabereik, indien nodig',
          texte:
            'Een veld accepteert een vrij bereik (bijvoorbeeld 1-3, 5, 8-10); leeg gelaten, wordt het hele document omgezet.',
        },
        {
          titre: 'Lees de weergegeven waarschuwing',
          texte:
            'VellumPDF bouwt titels, alinea’s, vet en cursief opnieuw op aan de hand van de gedetecteerde lettergroottes: kolommen, tabellen, afbeeldingen en de exacte positie worden niet gereproduceerd.',
        },
        {
          titre: 'Klik op «Omzetten naar Word»',
          texte:
            'Kan geen enkele tekst worden geëxtraheerd — het geval bij een gescande PDF — dan mislukt de omzetting en leidt een link rechtstreeks naar de OCR-tool.',
        },
        {
          titre: 'Download het .docx-bestand',
          texte:
            'Dit opent in Word, LibreOffice of Pages, met een pagina-einde tussen elke oorspronkelijke pagina.',
        },
      ],
      note:
        'Doe bij een gescand document eerst de OCR en voer daarna de omzetting opnieuw uit: zonder tekst om te extraheren heeft VellumPDF niets om opnieuw op te bouwen.',
    },
    vi: {
      titre: 'Cách chuyển PDF sang Word, từng bước',
      intro:
        'VellumPDF suy ra một cấu trúc tài liệu Word từ văn bản của PDF — đây không phải là bản sao chép bố cục, và công cụ nói rõ điều này trước khi chuyển đổi.',
      steps: [
        {
          titre: 'Tải lên PDF',
          texte: 'Số trang hiển thị ngay lập tức; một tệp được bảo vệ bằng mật khẩu sẽ bị từ chối.',
        },
        {
          titre: 'Chọn phạm vi trang, nếu cần',
          texte:
            'Một ô nhận một phạm vi tự do (ví dụ 1-3, 5, 8-10); để trống, toàn bộ tài liệu sẽ được chuyển đổi.',
        },
        {
          titre: 'Đọc cảnh báo hiển thị',
          texte:
            'VellumPDF dựng lại tiêu đề, đoạn văn, chữ đậm và chữ nghiêng dựa trên các cỡ chữ phát hiện được: cột, bảng, hình ảnh và vị trí chính xác không được tái tạo.',
        },
        {
          titre: 'Nhấp vào "Chuyển sang Word"',
          texte:
            'Nếu không thể trích xuất được văn bản nào — trường hợp một PDF đã scan — quá trình chuyển đổi dừng lại và một liên kết dẫn thẳng đến công cụ OCR.',
        },
        {
          titre: 'Tải xuống tệp .docx',
          texte:
            'Tệp mở được trong Word, LibreOffice hoặc Pages, với một dấu ngắt trang giữa mỗi trang gốc.',
        },
      ],
      note: 'Với một tài liệu đã scan, hãy chạy OCR trước rồi mới thực hiện lại việc chuyển đổi: không có văn bản để trích xuất, VellumPDF không có gì để dựng lại.',
    },
  },

  'pdf-vers-excel': {
    fr: {
      titre: 'Comment convertir un PDF en Excel, étape par étape',
      intro:
        'VellumPDF repère les tableaux à la position du texte sur la page : une grille régulière se convertit bien, un document sans alignement se récupère ligne par ligne.',
      steps: [
        {
          titre: 'Déposez le PDF',
          texte:
            'Indiquez au besoin une plage de pages à analyser ; un fichier protégé par mot de passe est refusé.',
        },
        {
          titre: 'Lisez l’avertissement affiché',
          texte:
            'Les tableaux sont reconstruits d’après les espaces qui se répètent d’une ligne à l’autre : cellules fusionnées, rangées sur deux lignes ou tableaux sans espacement régulier peuvent être mal découpés.',
        },
        {
          titre: 'Cliquez sur « Détecter les tableaux »',
          texte:
            'Si aucun texte n’a pu être extrait — cas d’un PDF scanné —, l’outil s’arrête avec un message d’erreur.',
        },
        {
          titre: 'Vérifiez l’aperçu page par page',
          texte:
            'Chaque page affiche le nombre de rangées et de colonnes détectées, ou « aucun tableau détecté » si les blancs ne sont pas assez réguliers.',
        },
        {
          titre: 'Cochez « Inclure les pages sans tableau », si utile',
          texte:
            'Cette option n’apparaît que si certaines pages seulement contiennent un tableau ; elle ajoute le texte des autres, ligne par ligne.',
        },
        {
          titre: 'Choisissez le format et téléchargez',
          texte:
            'Excel (.xlsx) ou CSV, avec le séparateur point-virgule ou virgule pour le CSV.',
        },
      ],
      note: 'Aucune formule n’est recréée dans le fichier produit, seulement les valeurs. Sur un PDF scanné, faites d’abord l’OCR : contrairement à l’outil PDF vers Word, le message d’erreur ici ne propose pas de lien direct, mais la même solution s’applique.',
    },
    de: {
      titre: 'PDF in Excel umwandeln: Schritt für Schritt',
      intro:
        'VellumPDF erkennt Tabellen anhand der Textposition auf der Seite: Ein regelmässiges Raster lässt sich gut umwandeln, ein Dokument ohne Ausrichtung wird zeilenweise übernommen.',
      steps: [
        {
          titre: 'Legen Sie das PDF ab',
          texte:
            'Geben Sie bei Bedarf einen zu analysierenden Seitenbereich an; eine passwortgeschützte Datei wird abgelehnt.',
        },
        {
          titre: 'Lesen Sie den angezeigten Hinweis',
          texte:
            'Die Tabellen werden anhand der sich wiederholenden Abstände zwischen den Zeilen rekonstruiert: Verbundene Zellen, zweizeilige Datensätze oder Tabellen ohne gleichmässige Abstände können falsch aufgeteilt werden.',
        },
        {
          titre: 'Klicken Sie auf «Tabellen erkennen»',
          texte:
            'Konnte kein Text extrahiert werden — etwa bei einem gescannten PDF —, bricht das Werkzeug mit einer Fehlermeldung ab.',
        },
        {
          titre: 'Prüfen Sie die Vorschau Seite für Seite',
          texte:
            'Jede Seite zeigt die Anzahl erkannter Zeilen und Spalten, oder «keine Tabelle erkannt», wenn die Leerräume nicht regelmässig genug sind.',
        },
        {
          titre: 'Aktivieren Sie bei Bedarf «Seiten ohne Tabelle einbeziehen»',
          texte:
            'Diese Option erscheint nur, wenn manche Seiten eine Tabelle enthalten und andere nicht; sie fügt den Text der übrigen Seiten zeilenweise hinzu.',
        },
        {
          titre: 'Wählen Sie das Format und laden Sie herunter',
          texte:
            'Excel (.xlsx) oder CSV, bei CSV mit Semikolon oder Komma als Trennzeichen.',
        },
      ],
      note: 'In der erzeugten Datei wird keine Formel neu erstellt, nur die Werte. Führen Sie bei einem gescannten PDF zuerst die Texterkennung durch: Anders als beim Werkzeug PDF zu Word bietet die Fehlermeldung hier keinen direkten Link, aber dieselbe Lösung gilt.',
    },
    it: {
      titre: 'Come convertire un PDF in Excel, passo dopo passo',
      intro:
        'VellumPDF individua le tabelle dalla posizione del testo sulla pagina: una griglia regolare si converte bene, un documento senza allineamento viene ripreso riga per riga.',
      steps: [
        {
          titre: 'Depositi il PDF',
          texte:
            'Indichi se necessario un intervallo di pagine da analizzare; un file protetto da password viene rifiutato.',
        },
        {
          titre: 'Legga l’avviso mostrato',
          texte:
            'Le tabelle vengono ricostruite in base agli spazi che si ripetono da una riga all’altra: celle unite, righe su due livelli o tabelle senza spaziatura regolare possono essere suddivise male.',
        },
        {
          titre: 'Clicchi su «Rileva le tabelle»',
          texte:
            'Se non è stato possibile estrarre alcun testo — caso di un PDF scansionato —, lo strumento si interrompe con un messaggio di errore.',
        },
        {
          titre: 'Verifichi l’anteprima pagina per pagina',
          texte:
            'Ogni pagina mostra il numero di righe e colonne rilevate, oppure «nessuna tabella rilevata» se gli spazi bianchi non sono abbastanza regolari.',
        },
        {
          titre: 'Selezioni «Includa le pagine senza tabella», se utile',
          texte:
            'Questa opzione appare solo se alcune pagine soltanto contengono una tabella; aggiunge il testo delle altre, riga per riga.',
        },
        {
          titre: 'Scelga il formato e scarichi',
          texte:
            'Excel (.xlsx) oppure CSV, con separatore punto e virgola o virgola per il CSV.',
        },
      ],
      note: 'Nel file prodotto non viene ricreata alcuna formula, solo i valori. Su un PDF scansionato, esegua prima l’OCR: a differenza dello strumento PDF in Word, qui il messaggio di errore non propone un link diretto, ma la stessa soluzione si applica.',
    },
    en: {
      titre: 'How to convert a PDF to Excel, step by step',
      intro:
        'VellumPDF spots tables from where the text sits on the page: a regular grid converts well, a document with no alignment falls back to line by line.',
      steps: [
        {
          titre: 'Drop in the PDF',
          texte:
            'State a page range to analyze if needed; a password-protected file is refused.',
        },
        {
          titre: 'Read the warning shown',
          texte:
            'Tables are rebuilt from the gaps that repeat from one line to the next: merged cells, records spanning two lines, or tables without regular spacing may be split incorrectly.',
        },
        {
          titre: 'Click “Detect tables”',
          texte:
            'If no text could be extracted — a scanned PDF — the tool stops with an error message.',
        },
        {
          titre: 'Check the preview page by page',
          texte:
            'Each page shows the number of rows and columns detected, or “no table detected” if the blanks are not regular enough.',
        },
        {
          titre: 'Tick “Include pages with no table”, if useful',
          texte:
            'This option only appears when some pages have a table and others do not; it adds the other pages’ text, line by line.',
        },
        {
          titre: 'Choose the format and download',
          texte: 'Excel (.xlsx) or CSV, with a semicolon or comma separator for CSV.',
        },
      ],
      note: 'No formula is recreated in the resulting file, only values. On a scanned PDF, run OCR first: unlike the PDF-to-Word tool, the error message here offers no direct link, but the same fix applies.',
    },
    es: {
      titre: 'Cómo convertir un PDF en Excel, paso a paso',
      intro:
        'VellumPDF localiza las tablas según la posición del texto en la página: una cuadrícula regular se convierte bien, un documento sin alineación se recupera línea por línea.',
      steps: [
        {
          titre: 'Suba el PDF',
          texte:
            'Indique si es necesario un intervalo de páginas a analizar; un archivo protegido con contraseña se rechaza.',
        },
        {
          titre: 'Lea la advertencia mostrada',
          texte:
            'Las tablas se reconstruyen a partir de los espacios que se repiten de una línea a otra: celdas combinadas, registros en dos líneas o tablas sin espaciado regular pueden dividirse mal.',
        },
        {
          titre: 'Haga clic en «Detectar las tablas»',
          texte:
            'Si no se pudo extraer ningún texto — caso de un PDF escaneado —, la herramienta se detiene con un mensaje de error.',
        },
        {
          titre: 'Verifique la vista previa página por página',
          texte:
            'Cada página muestra el número de filas y columnas detectadas, o «No se ha detectado ninguna tabla» si los espacios en blanco no son suficientemente regulares.',
        },
        {
          titre: 'Marque «Incluir las páginas sin tabla», si es útil',
          texte:
            'Esta opción solo aparece si algunas páginas contienen una tabla y otras no; añade el texto de las demás, línea por línea.',
        },
        {
          titre: 'Elija el formato y descargue',
          texte: 'Excel (.xlsx) o CSV, con separador punto y coma o coma para el CSV.',
        },
      ],
      note: 'No se recrea ninguna fórmula en el archivo producido, solo los valores. En un PDF escaneado, haga primero el OCR: a diferencia de la herramienta PDF a Word, aquí el mensaje de error no ofrece un enlace directo, pero se aplica la misma solución.',
    },
    pt: {
      titre: 'Como converter um PDF em Excel, passo a passo',
      intro:
        'O VellumPDF localiza as tabelas pela posição do texto na página: uma grade regular se converte bem, um documento sem alinhamento é recuperado linha por linha.',
      steps: [
        {
          titre: 'Envie o PDF',
          texte:
            'Indique, se necessário, um intervalo de páginas a analisar; um arquivo protegido por senha é recusado.',
        },
        {
          titre: 'Leia o aviso exibido',
          texte:
            'As tabelas são reconstruídas a partir dos espaços que se repetem de uma linha para outra: células mescladas, registros em duas linhas ou tabelas sem espaçamento regular podem ser mal divididos.',
        },
        {
          titre: 'Clique em «Detectar as tabelas»',
          texte:
            'Se nenhum texto puder ser extraído — caso de um PDF digitalizado —, a ferramenta para com uma mensagem de erro.',
        },
        {
          titre: 'Confira a pré-visualização página por página',
          texte:
            'Cada página mostra o número de linhas e colunas detectadas, ou «Nenhuma tabela detectada» se os espaços em branco não forem regulares o suficiente.',
        },
        {
          titre: 'Marque «Incluir as páginas sem tabela», se for útil',
          texte:
            'Essa opção só aparece se algumas páginas tiverem uma tabela e outras não; ela acrescenta o texto das demais, linha por linha.',
        },
        {
          titre: 'Escolha o formato e baixe',
          texte: 'Excel (.xlsx) ou CSV, com separador ponto e vírgula ou vírgula para o CSV.',
        },
      ],
      note: 'Nenhuma fórmula é recriada no arquivo produzido, só os valores. Em um PDF digitalizado, faça primeiro o OCR: ao contrário da ferramenta PDF para Word, aqui a mensagem de erro não oferece um link direto, mas a mesma solução se aplica.',
    },
    hi: {
      titre: 'PDF को Excel में कैसे बदलें, चरण-दर-चरण',
      intro:
        'VellumPDF पृष्ठ पर टेक्स्ट की स्थिति से तालिकाएँ पहचानता है: नियमित ग्रिड अच्छी तरह बदल जाता है, जिस दस्तावेज़ में कोई संरेखण नहीं है वह पंक्ति-दर-पंक्ति बचा लिया जाता है।',
      steps: [
        {
          titre: 'PDF छोड़ें',
          texte:
            'चाहें तो विश्लेषण के लिए पृष्ठों की कोई सीमा बताएँ; पासवर्ड से सुरक्षित फ़ाइल अस्वीकार कर दी जाती है।',
        },
        {
          titre: 'दिखाई गई चेतावनी पढ़ें',
          texte:
            'तालिकाएँ उन खाली जगहों से दोबारा बनाई जाती हैं जो एक पंक्ति से दूसरी में दोहराई जाती हैं: मर्ज किए सेल, दो पंक्तियों में फैली पंक्तियाँ या अनियमित अंतर वाली तालिकाएँ गलत बँट सकती हैं।',
        },
        {
          titre: '“तालिकाएँ पहचानें” पर क्लिक करें',
          texte:
            'अगर कोई टेक्स्ट नहीं निकाला जा सका — स्कैन की हुई PDF का मामला —, तो टूल एक त्रुटि-संदेश के साथ रुक जाता है।',
        },
        {
          titre: 'प्रीव्यू पृष्ठ-दर-पृष्ठ जाँचें',
          texte:
            'हर पृष्ठ पहचानी गई पंक्तियों और स्तंभों की संख्या दिखाता है, या “कोई तालिका नहीं मिली” अगर खाली जगहें काफ़ी नियमित न हों।',
        },
        {
          titre: 'काम की हो तो “बिना तालिका वाले पृष्ठ भी शामिल करें” चुनें',
          texte:
            'यह विकल्प तभी दिखता है जब सिर्फ़ कुछ पृष्ठों में तालिका हो; वह बाकी पृष्ठों का टेक्स्ट पंक्ति-दर-पंक्ति जोड़ देता है।',
        },
        {
          titre: 'फ़ॉर्मेट चुनें और डाउनलोड करें',
          texte:
            'Excel (.xlsx) या CSV, CSV के लिए अर्धविराम या अल्पविराम विभाजक के साथ।',
        },
      ],
      note: 'बनने वाली फ़ाइल में कोई फ़ॉर्मूला दोबारा नहीं बनता, सिर्फ़ मान। स्कैन की हुई PDF पर पहले OCR करें: “PDF से Word” टूल के उलट, यहाँ का त्रुटि-संदेश सीधा लिंक नहीं देता, पर वही हल लागू होता है।',
    },
    ar: {
      titre: 'كيف تحوّل ملف PDF إلى Excel، خطوة بخطوة',
      intro:
        'يرصد VellumPDF الجداول من موضع النص في الصفحة: فالشبكة المنتظمة تُحوَّل جيدًا، أما المستند الذي لا محاذاة فيه فيُسترجع سطرًا بسطر.',
      steps: [
        {
          titre: 'أفلت ملف PDF',
          texte:
            'حدّد عند الحاجة نطاق صفحات للتحليل؛ ويُرفض الملف المحمي بكلمة مرور.',
        },
        {
          titre: 'اقرأ التنبيه المعروض',
          texte:
            'تُعاد بناء الجداول بحسب الفراغات التي تتكرر من سطر إلى آخر: وقد تُقسَّم الخلايا المدمجة أو الصفوف الممتدة على سطرين أو الجداول غير المنتظمة التباعد تقسيمًا خاطئًا.',
        },
        {
          titre: 'انقر على «اكتشاف الجداول»',
          texte:
            'إذا تعذّر استخراج أي نص — كما في ملف PDF ممسوح ضوئيًا —، توقفت الأداة برسالة خطأ.',
        },
        {
          titre: 'تحقق من المعاينة صفحة بصفحة',
          texte:
            'تعرض كل صفحة عدد الصفوف والأعمدة المكتشفة، أو «لم يُكتشف أي جدول» إذا لم تكن الفراغات منتظمة بما يكفي.',
        },
        {
          titre: 'حدّد «تضمين الصفحات التي لا جداول فيها»، إن لزم',
          texte:
            'لا يظهر هذا الخيار إلا إذا كانت بعض الصفحات فقط تحتوي على جدول؛ وهو يضيف نص الصفحات الأخرى، سطرًا بسطر.',
        },
        {
          titre: 'اختر الصيغة ونزّل',
          texte:
            'Excel (.xlsx) أو CSV، مع الفاصلة المنقوطة أو الفاصلة فاصلًا لملف CSV.',
        },
      ],
      note: 'لا تُنشأ أي صيغة حسابية في الملف الناتج، بل القيم فقط. وفي ملف PDF ممسوح ضوئيًا، أجرِ OCR أولًا: وبخلاف أداة PDF إلى Word، لا تقترح رسالة الخطأ هنا رابطًا مباشرًا، لكن الحل نفسه ينطبق.',
    },
    th: {
      titre: 'วิธีแปลง PDF เป็น Excel ทีละขั้นตอน',
      intro:
        'VellumPDF ตรวจหาตารางจากตำแหน่งของข้อความบนหน้า ตารางที่มีเส้นตารางสม่ำเสมอแปลงได้ดี เอกสารที่ไม่มีการจัดแนวจะเก็บทีละบรรทัด',
      steps: [
        {
          titre: 'วาง PDF',
          texte:
            'ระบุช่วงหน้าที่ต้องการวิเคราะห์หากต้องการ ไฟล์ที่ป้องกันด้วยรหัสผ่านจะถูกปฏิเสธ',
        },
        {
          titre: 'อ่านคำเตือนที่แสดง',
          texte:
            'ตารางถูกสร้างขึ้นใหม่จากช่องว่างที่ซ้ำกันจากบรรทัดหนึ่งไปอีกบรรทัดหนึ่ง เซลล์ที่ผสาน แถวที่กินสองบรรทัด หรือตารางที่ไม่มีระยะห่างสม่ำเสมออาจถูกแบ่งผิด',
        },
        {
          titre: 'คลิก “ตรวจจับตาราง”',
          texte:
            'หากดึงข้อความไม่ได้ ซึ่งเป็นกรณีของ PDF ที่สแกน เครื่องมือจะหยุดพร้อมข้อความผิดพลาด',
        },
        {
          titre: 'ตรวจสอบตัวอย่างทีละหน้า',
          texte:
            'แต่ละหน้าแสดงจำนวนแถวและคอลัมน์ที่ตรวจพบ หรือ “ไม่พบตาราง” หากช่องว่างไม่สม่ำเสมอพอ',
        },
        {
          titre: 'เลือก “รวมหน้าที่ไม่มีตาราง” หากเป็นประโยชน์',
          texte:
            'ตัวเลือกนี้ปรากฏเฉพาะเมื่อมีบางหน้าเท่านั้นที่มีตาราง ตัวเลือกจะเพิ่มข้อความของหน้าอื่นทีละบรรทัด',
        },
        {
          titre: 'เลือกรูปแบบและดาวน์โหลด',
          texte:
            'Excel (.xlsx) หรือ CSV โดยใช้อัฒภาคหรือจุลภาคเป็นตัวคั่นสำหรับ CSV',
        },
      ],
      note: 'ไม่มีสูตรใดถูกสร้างขึ้นใหม่ในไฟล์ที่สร้าง มีเพียงค่า กับ PDF ที่สแกน ให้ทำ OCR ก่อน ต่างจากเครื่องมือ PDF เป็น Word ข้อความผิดพลาดที่นี่ไม่มีลิงก์โดยตรง แต่วิธีแก้เหมือนกัน',
    },
    ja: {
      titre: 'PDFをExcelに変換する手順',
      intro:
        'VellumPDFは、ページ上のテキストの位置から表を見つけます。規則的な格子はうまく変換されますが、そろっていないドキュメントは、1行ずつ取り出されます。',
      steps: [
        {
          titre: 'PDFを送る',
          texte:
            '必要なら、解析するページ範囲を指定します。パスワードで保護されたファイルは、拒否されます。',
        },
        {
          titre: '表示される注意書きを読む',
          texte:
            '表は、行から行へ繰り返される空白から再構成されます。結合セル、2行にまたがる行、間隔が規則的でない表は、正しく分割されないことがあります。',
        },
        {
          titre: '「表を検出」をクリックする',
          texte:
            'テキストを取り出せない場合（スキャンしたPDFの場合）、ツールは、エラーメッセージとともに止まります。',
        },
        {
          titre: 'ページごとに、プレビューを確認する',
          texte:
            '各ページに、検出された行数と列数が表示されます。空白が十分に規則的でない場合は、「表は検出されませんでした」と表示されます。',
        },
        {
          titre: '役に立つなら、「表のないページも含める」にチェックを入れる',
          texte:
            'このオプションは、表のあるページとないページが混在するときにだけ表示されます。それ以外のページのテキストを、1行ずつ追加します。',
        },
        {
          titre: '形式を選んで、ダウンロードする',
          texte: 'Excel（.xlsx）またはCSVです。CSVでは、区切り文字にセミコロンかカンマを選べます。',
        },
      ],
      note: '作成されるファイルでは、数式は再現されず、値だけになります。スキャンしたPDFでは、先にOCRを行ってください。「PDFをWordに変換」ツールと違って、ここでは、エラーメッセージに直接のリンクはありませんが、同じ解決策が当てはまります。',
    },
    uk: {
      titre: 'Як конвертувати PDF в Excel, крок за кроком',
      intro:
        'VellumPDF знаходить таблиці за положенням тексту на сторінці: регулярна сітка конвертується добре, документ без вирівнювання відновлюється рядок за рядком.',
      steps: [
        {
          titre: 'Перетягніть PDF',
          texte:
            'За потреби вкажіть діапазон сторінок для аналізу; файл, захищений паролем, відхиляється.',
        },
        {
          titre: 'Прочитайте показане попередження',
          texte:
            'Таблиці відтворюються за проміжками, що повторюються від рядка до рядка: обʼєднані комірки, рядки у два рядки чи таблиці без регулярних проміжків можуть бути розділені неправильно.',
        },
        {
          titre: 'Натисніть «Виявити таблиці»',
          texte:
            'Якщо жодного тексту не вдалося витягти (випадок відсканованого PDF), інструмент зупиняється з повідомленням про помилку.',
        },
        {
          titre: 'Перевірте попередній перегляд сторінка за сторінкою',
          texte:
            'Кожна сторінка показує кількість виявлених рядків і стовпців або «таблицю не виявлено», якщо проміжки недостатньо регулярні.',
        },
        {
          titre: 'За потреби позначте «Включити сторінки без таблиці»',
          texte:
            'Ця опція зʼявляється лише тоді, коли таблицю містять тільки деякі сторінки; вона додає текст решти, рядок за рядком.',
        },
        {
          titre: 'Оберіть формат і завантажте',
          texte:
            'Excel (.xlsx) чи CSV, із роздільником «крапка з комою» або «кома» для CSV.',
        },
      ],
      note: 'У створеному файлі жодна формула не відтворюється, лише значення. Для відсканованого PDF спершу виконайте OCR: на відміну від інструмента «PDF у Word», повідомлення про помилку тут не пропонує прямого посилання, але діє те саме рішення.',
    },
    ko: {
      titre: 'PDF를 Excel로 변환하는 방법, 단계별 안내',
      intro:
        'VellumPDF는 페이지에서 텍스트가 놓인 위치로 표를 찾습니다. 규칙적인 격자는 잘 변환되고, 정렬이 없는 문서는 줄 단위로 가져옵니다.',
      steps: [
        {
          titre: 'PDF를 올리세요',
          texte:
            '필요하면 분석할 페이지 범위를 지정하세요. 비밀번호로 보호된 파일은 거부됩니다.',
        },
        {
          titre: '표시되는 안내를 읽으세요',
          texte:
            '표는 줄마다 반복되는 공백에서 다시 구성됩니다. 병합된 셀, 두 줄에 걸친 항목, 간격이 일정하지 않은 표는 잘못 나뉠 수 있습니다.',
        },
        {
          titre: '「표 감지」를 클릭하세요',
          texte:
            '추출할 수 있는 텍스트가 없으면(스캔한 PDF의 경우) 도구가 오류 메시지와 함께 중단됩니다.',
        },
        {
          titre: '페이지별 미리보기를 확인하세요',
          texte:
            '각 페이지에는 감지된 행과 열의 수가 표시되며, 공백이 충분히 규칙적이지 않으면 「감지된 표가 없습니다」가 표시됩니다.',
        },
        {
          titre: '필요하면 「표가 없는 페이지 포함」을 선택하세요',
          texte:
            '이 옵션은 일부 페이지에는 표가 있고 다른 페이지에는 없을 때만 나타납니다. 나머지 페이지의 텍스트를 줄 단위로 추가합니다.',
        },
        {
          titre: '형식을 선택하고 내려받으세요',
          texte: 'Excel(.xlsx) 또는 CSV이며, CSV는 세미콜론이나 쉼표 구분 기호를 고를 수 있습니다.',
        },
      ],
      note: '만들어진 파일에서는 어떤 수식도 다시 만들어지지 않고 값만 들어갑니다. 스캔한 PDF에서는 먼저 OCR을 하세요. PDF를 Word로 도구와 달리 여기서는 오류 메시지가 바로 연결되는 링크를 제공하지 않지만 같은 해결책이 적용됩니다.',
    },
    ru: {
      titre: 'Как преобразовать PDF в Excel, шаг за шагом',
      intro:
        'VellumPDF находит таблицы по положению текста на странице: регулярная сетка преобразуется хорошо, а документ без выравнивания извлекается построчно.',
      steps: [
        {
          titre: 'Перетащите PDF',
          texte:
            'При необходимости укажите диапазон страниц для анализа; файл, защищённый паролем, отклоняется.',
        },
        {
          titre: 'Прочтите показанное предупреждение',
          texte:
            'Таблицы восстанавливаются по пробелам, повторяющимся от строки к строке: объединённые ячейки, строки, занимающие две линии, или таблицы с нерегулярными интервалами могут быть разбиты неверно.',
        },
        {
          titre: 'Нажмите «Найти таблицы»',
          texte:
            'Если текст извлечь не удалось — случай отсканированного PDF, — инструмент останавливается с сообщением об ошибке.',
        },
        {
          titre: 'Проверьте предварительный просмотр постранично',
          texte:
            'Каждая страница показывает число обнаруженных строк и столбцов или «Таблица не обнаружена», если пробелы недостаточно регулярны.',
        },
        {
          titre: 'Отметьте «Включить страницы без таблицы», если нужно',
          texte:
            'Этот параметр появляется, только если таблица есть лишь на некоторых страницах; он добавляет текст остальных построчно.',
        },
        {
          titre: 'Выберите формат и скачайте',
          texte:
            'Excel (.xlsx) или CSV, с разделителем «точка с запятой» или «запятая» для CSV.',
        },
      ],
      note: 'В созданном файле не воссоздаётся ни одной формулы, только значения. На отсканированном PDF сначала выполните OCR: в отличие от инструмента «PDF в Word», сообщение об ошибке здесь не предлагает прямой ссылки, но то же решение применимо.',
    },
    zh: {
      titre: '如何把 PDF 转换为 Excel，一步一步来',
      intro:
        'VellumPDF 根据文字在页面上的位置来识别表格：规则的网格转换得很好，没有对齐的文档，则逐行取回。',
      steps: [
        {
          titre: '放入 PDF',
          texte:
            '如有需要，可以指定要分析的页码范围；受密码保护的文件会被拒绝。',
        },
        {
          titre: '阅读所显示的警告',
          texte:
            '表格是根据逐行重复出现的空白重建的：合并单元格、跨两行的行，或者间距不规则的表格，可能会被错误地切分。',
        },
        {
          titre: '点击“检测表格”',
          texte:
            '如果无法提取任何文字——扫描 PDF 的情形——工具会停止，并给出错误消息。',
        },
        {
          titre: '逐页核对预览',
          texte:
            '每一页都会显示检测到的行数和列数；如果空白不够规则，则显示“没有检测到表格”。',
        },
        {
          titre: '如有需要，勾选“包含没有表格的页面”',
          texte:
            '只有当部分页面含有表格时，这个选项才会出现；它会把其他页面的文字，逐行添加进来。',
        },
        {
          titre: '选择格式并下载',
          texte:
            'Excel（.xlsx）或 CSV；对于 CSV，分隔符可选分号或逗号。',
        },
      ],
      note: '生成的文件中不会重建任何公式，只有数值。对于扫描的 PDF，请先做 OCR：与“PDF 转 Word”工具不同，这里的错误消息不会给出直接的链接，但同样的办法同样适用。',
    },
    pl: {
      titre: 'Jak przekonwertować plik PDF na Excel, krok po kroku',
      intro:
        'VellumPDF lokalizuje tabele według pozycji tekstu na stronie: regularna siatka konwertuje się dobrze, dokument bez wyrównania jest odzyskiwany wiersz po wierszu.',
      steps: [
        {
          titre: 'Wyślij plik PDF',
          texte: 'W razie potrzeby wskaż zakres stron do przeanalizowania; plik zabezpieczony hasłem jest odrzucany.',
        },
        {
          titre: 'Przeczytaj wyświetlone ostrzeżenie',
          texte:
            'Tabele są odtwarzane na podstawie odstępów powtarzających się z wiersza na wiersz: scalone komórki, rekordy zawijane w dwie linie albo tabele bez regularnych odstępów mogą zostać źle podzielone.',
        },
        {
          titre: 'Kliknij „Wykryj tabele”',
          texte:
            'Jeśli nie da się wyodrębnić żadnego tekstu — przypadek zeskanowanego pliku PDF — narzędzie zatrzymuje się z komunikatem błędu.',
        },
        {
          titre: 'Sprawdź podgląd strona po stronie',
          texte:
            'Każda strona pokazuje liczbę wykrytych wierszy i kolumn, albo „Nie wykryto tabeli”, jeśli puste odstępy nie są wystarczająco regularne.',
        },
        {
          titre: 'Zaznacz „Uwzględnij strony bez tabeli”, jeśli to przydatne',
          texte:
            'Ta opcja pojawia się tylko wtedy, gdy niektóre strony mają tabelę, a inne nie; dodaje tekst pozostałych, wiersz po wierszu.',
        },
        {
          titre: 'Wybierz format i pobierz',
          texte: 'Excel (.xlsx) albo CSV, z separatorem średnik albo przecinek dla CSV.',
        },
      ],
      note:
        'W wygenerowanym pliku nie odtwarza się żadna formuła, tylko wartości. W zeskanowanym pliku PDF wykonaj najpierw OCR: w przeciwieństwie do narzędzia PDF na Word, tutaj komunikat błędu nie oferuje bezpośredniego linku, ale to samo rozwiązanie ma zastosowanie.',
    },
    tr: {
      titre: 'Bir PDF nasıl Excel’e dönüştürülür, adım adım',
      intro:
        'VellumPDF, tabloları sayfadaki metnin konumundan tespit eder: düzenli bir ızgara iyi dönüştürülür, hizalaması olmayan bir belge ise satır satır kurtarılır.',
      steps: [
        {
          titre: 'PDF’i yükleyin',
          texte:
            'Gerekirse analiz edilecek bir sayfa aralığı belirtin; şifreyle korunan bir dosya reddedilir.',
        },
        {
          titre: 'Görüntülenen uyarıyı okuyun',
          texte:
            'Tablolar, bir satırdan diğerine tekrarlanan boşluklardan yola çıkarak yeniden oluşturulur: birleştirilmiş hücreler, iki satıra yayılan kayıtlar veya düzenli boşluğu olmayan tablolar yanlış bölünebilir.',
        },
        {
          titre: '«Tabloları algıla» üzerine tıklayın',
          texte:
            'Hiçbir metin çıkarılamazsa — taranmış bir PDF durumunda — araç bir hata mesajıyla durur.',
        },
        {
          titre: 'Önizlemeyi sayfa sayfa kontrol edin',
          texte:
            'Her sayfa, algılanan satır ve sütun sayısını gösterir, ya da boşluklar yeterince düzenli değilse «hiçbir tablo algılanmadı» ibaresini gösterir.',
        },
        {
          titre: 'Yararlıysa «Tablosuz sayfaları dahil et» kutusunu işaretleyin',
          texte:
            'Bu seçenek yalnızca bazı sayfalarda tablo bulunup diğerlerinde bulunmadığında görünür; diğer sayfaların metnini satır satır ekler.',
        },
        {
          titre: 'Biçimi seçin ve indirin',
          texte: 'Excel (.xlsx) veya CSV için noktalı virgül ya da virgül ayırıcısıyla CSV.',
        },
      ],
      note: 'Üretilen dosyada hiçbir formül yeniden oluşturulmaz, yalnızca değerler aktarılır. Taranmış bir PDF’te önce OCR yapın: PDF’den Word’e aracının aksine, buradaki hata mesajı doğrudan bir bağlantı sunmaz, ama aynı çözüm geçerlidir.',
    },
    id: {
      titre: 'Cara mengonversi PDF menjadi Excel, langkah demi langkah',
      intro:
        'VellumPDF mengenali tabel dari posisi teks pada halaman: kisi yang teratur dikonversi dengan baik, dokumen tanpa perataan diambil baris demi baris.',
      steps: [
        {
          titre: 'Unggah PDF',
          texte:
            'Tentukan, jika perlu, rentang halaman yang akan dianalisis; berkas yang dilindungi kata sandi ditolak.',
        },
        {
          titre: 'Baca peringatan yang ditampilkan',
          texte:
            'Tabel dibangun ulang berdasarkan celah yang berulang dari satu baris ke baris lain: sel yang digabung, baris dalam dua baris teks, atau tabel tanpa jarak teratur bisa terpotong dengan tidak tepat.',
        },
        {
          titre: 'Klik «Deteksi tabel»',
          texte:
            'Jika tidak ada teks yang dapat diekstrak — kasus PDF hasil pindai —, alat ini berhenti dengan pesan kesalahan.',
        },
        {
          titre: 'Periksa pratinjau per halaman',
          texte:
            'Setiap halaman menampilkan jumlah baris dan kolom yang terdeteksi, atau «tidak ada tabel terdeteksi» jika ruang kosongnya tidak cukup teratur.',
        },
        {
          titre: 'Centang «Sertakan halaman tanpa tabel», jika berguna',
          texte:
            'Opsi ini hanya muncul jika sebagian halaman saja mengandung tabel; opsi ini menambahkan teks halaman lain, baris demi baris.',
        },
        {
          titre: 'Pilih format dan unduh',
          texte:
            'Excel (.xlsx) atau CSV, dengan pemisah titik koma atau koma untuk CSV.',
        },
      ],
      note:
        'Tidak ada rumus yang dibuat ulang dalam berkas yang dihasilkan, hanya nilainya saja. Pada PDF hasil pindai, lakukan OCR terlebih dahulu: berbeda dengan alat PDF ke Word, pesan kesalahan di sini tidak menawarkan tautan langsung, tetapi solusinya sama.',
    },
    nl: {
      titre: 'Hoe u een PDF omzet in Excel, stap voor stap',
      intro:
        'VellumPDF vindt tabellen op basis van de positie van de tekst op de pagina: een regelmatig rooster wordt goed omgezet, een document zonder uitlijning wordt regel voor regel teruggehaald.',
      steps: [
        {
          titre: 'Stuur de PDF',
          texte:
            'Geef indien nodig een te analyseren paginabereik op; een met wachtwoord beveiligd bestand wordt geweigerd.',
        },
        {
          titre: 'Lees de weergegeven waarschuwing',
          texte:
            'De tabellen worden opnieuw opgebouwd aan de hand van de spaties die zich van regel tot regel herhalen: samengevoegde cellen, records over twee regels of tabellen zonder regelmatige afstand kunnen verkeerd worden opgesplitst.',
        },
        {
          titre: 'Klik op «Tabellen detecteren»',
          texte:
            'Kan geen enkele tekst worden geëxtraheerd — het geval bij een gescande PDF — dan stopt de tool met een foutmelding.',
        },
        {
          titre: 'Controleer de voorvertoning pagina voor pagina',
          texte:
            'Elke pagina toont het aantal gedetecteerde rijen en kolommen, of «Geen tabel gedetecteerd» als de witruimtes niet regelmatig genoeg zijn.',
        },
        {
          titre: 'Vink «Pagina’s zonder tabel opnemen» aan, indien nuttig',
          texte:
            'Deze optie verschijnt alleen als sommige pagina’s wel een tabel hebben en andere niet; ze voegt de tekst van de overige pagina’s toe, regel voor regel.',
        },
        {
          titre: 'Kies het formaat en download',
          texte:
            'Excel (.xlsx) of CSV, met puntkomma of komma als scheidingsteken voor de CSV.',
        },
      ],
      note:
        'Er wordt geen enkele formule opnieuw gemaakt in het geproduceerde bestand, alleen de waarden. Doe bij een gescande PDF eerst de OCR: in tegenstelling tot de tool PDF naar Word biedt de foutmelding hier geen directe link, maar dezelfde oplossing is van toepassing.',
    },
    vi: {
      titre: 'Cách chuyển PDF sang Excel, từng bước',
      intro:
        'VellumPDF phát hiện các bảng dựa trên vị trí văn bản trên trang: một lưới đều chuyển đổi tốt, một tài liệu không có căn chỉnh sẽ được khôi phục theo từng dòng.',
      steps: [
        {
          titre: 'Tải lên PDF',
          texte:
            'Nếu cần, hãy chỉ định một phạm vi trang để phân tích; một tệp được bảo vệ bằng mật khẩu sẽ bị từ chối.',
        },
        {
          titre: 'Đọc cảnh báo hiển thị',
          texte:
            'Các bảng được dựng lại dựa trên các khoảng trống lặp lại từ dòng này sang dòng khác: ô gộp, hàng trải trên hai dòng hoặc bảng không có khoảng cách đều có thể bị tách sai.',
        },
        {
          titre: 'Nhấp vào "Phát hiện bảng"',
          texte:
            'Nếu không thể trích xuất được văn bản nào — trường hợp một PDF đã scan — công cụ sẽ dừng lại với một thông báo lỗi.',
        },
        {
          titre: 'Kiểm tra bản xem trước từng trang',
          texte:
            'Mỗi trang hiển thị số hàng và cột được phát hiện, hoặc "không phát hiện bảng nào" nếu các khoảng trắng không đủ đều.',
        },
        {
          titre: 'Chọn "Bao gồm các trang không có bảng", nếu hữu ích',
          texte:
            'Tùy chọn này chỉ xuất hiện khi chỉ một số trang có bảng; nó thêm văn bản của các trang còn lại, theo từng dòng.',
        },
        {
          titre: 'Chọn định dạng và tải xuống',
          texte: 'Excel (.xlsx) hoặc CSV, với dấu phân cách chấm phẩy hoặc dấu phẩy cho CSV.',
        },
      ],
      note: 'Không công thức nào được tạo lại trong tệp kết quả, chỉ có các giá trị. Với một PDF đã scan, hãy chạy OCR trước: khác với công cụ PDF sang Word, thông báo lỗi ở đây không đưa ra liên kết trực tiếp, nhưng cách khắc phục vẫn giống nhau.',
    },
  },
}
