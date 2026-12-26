import type { StepsParOutil } from './toolsteps-types'

/**
 * Modes d'emploi, fichier 4 sur 4 (découpage par groupes d'outils, pour que
 * quatre rédactions se mènent en parallèle sans se marcher dessus).
 * Voir `toolsteps-types.ts` pour la règle de rédaction.
 *
 * Groupe de ce fichier : office-vers-pdf, numerotation-bates,
 * diviser-par-taille, signets, table-des-matieres, pieces-jointes, inspecter,
 * accessibilite, inventaire, retirer-filigrane, niveaux-de-gris, pdf-a,
 * signer-certificat, verifier-signature, monter-un-dossier.
 */
export const toolSteps4: StepsParOutil = {
  'office-vers-pdf': {
    fr: {
      titre: 'Comment convertir un document Office en PDF, étape par étape',
      intro:
        'Cet outil rejoue la mise en page de vos fichiers Word, Excel et PowerPoint dans un PDF avec du texte réel, sans passer par une image de vos pages.',
      steps: [
        {
          titre: 'Déposez vos fichiers Word, Excel ou PowerPoint',
          texte:
            'Glissez un ou plusieurs fichiers .docx, .xlsx ou .pptx dans la zone de dépôt, ou cliquez pour les choisir. Vous pouvez convertir plusieurs documents à la fois.',
        },
        {
          titre: 'Retirez ce qui ne doit pas être converti',
          texte:
            'Chaque fichier ajouté apparaît dans une liste avec sa taille ; un clic sur la corbeille le retire avant de lancer la conversion, ou « Tout retirer » vide la liste.',
        },
        {
          titre: 'Lancez la conversion',
          texte:
            'Cliquez sur « Convertir en PDF ». VellumPDF reconstruit la mise en page à partir du contenu réel du document : titres, gras, listes, tableaux et images sont repris, avec du texte sélectionnable et cherchable dans le résultat.',
        },
        {
          titre: 'Téléchargez le ou les PDF produits',
          texte:
            'Un seul fichier se télécharge directement ; plusieurs fichiers convertis en même temps sont livrés dans une archive ZIP, avec un bouton pour récupérer chacun séparément.',
        },
        {
          titre: 'Relisez la liste de ce qui n’a pas été repris',
          texte:
            'Si des éléments de mise en page n’ont pas pu être reconstruits — une colonne, un graphique, une zone de texte flottante — ils sont listés sous le résultat, pour que vous sachiez exactement quoi vérifier.',
        },
      ],
      note: 'Les anciens formats .doc, .xls et .ppt ne sont pas pris en charge : ouvrez le fichier dans Word, Excel ou PowerPoint, enregistrez-le en .docx, .xlsx ou .pptx, puis reconvertissez. Les polices d’origine ne sont pas embarquées, ce qui peut légèrement décaler l’espacement du texte.',
    },
    de: {
      titre: 'Office-Dokument in PDF umwandeln: Schritt für Schritt',
      intro:
        'Dieses Werkzeug baut das Layout Ihrer Word-, Excel- und PowerPoint-Dateien in einem PDF mit echtem Text nach, statt Ihre Seiten als Bild abzulichten.',
      steps: [
        {
          titre: 'Legen Sie Ihre Word-, Excel- oder PowerPoint-Dateien ab',
          texte:
            'Ziehen Sie eine oder mehrere .docx-, .xlsx- oder .pptx-Dateien in das Ablagefeld, oder klicken Sie, um sie auszuwählen. Sie können mehrere Dokumente gleichzeitig umwandeln.',
        },
        {
          titre: 'Entfernen Sie, was nicht umgewandelt werden soll',
          texte:
            'Jede hinzugefügte Datei erscheint in einer Liste mit ihrer Grösse; ein Klick auf den Papierkorb entfernt sie vor der Umwandlung, oder «Alle entfernen» leert die Liste.',
        },
        {
          titre: 'Starten Sie die Umwandlung',
          texte:
            'Klicken Sie auf «In PDF umwandeln». VellumPDF baut das Layout aus dem tatsächlichen Inhalt des Dokuments neu auf: Überschriften, Fettschrift, Listen, Tabellen und Bilder werden übernommen, mit markierbarem und durchsuchbarem Text im Ergebnis.',
        },
        {
          titre: 'Laden Sie das oder die erzeugten PDF herunter',
          texte:
            'Eine einzelne Datei wird direkt heruntergeladen; mehrere gleichzeitig umgewandelte Dateien werden in einem ZIP-Archiv geliefert, mit einer Schaltfläche, um jede einzeln herunterzuladen.',
        },
        {
          titre: 'Lesen Sie die Liste dessen, was nicht übernommen wurde',
          texte:
            'Konnten Layoutelemente nicht nachgebaut werden — eine Spalte, ein Diagramm, ein frei platziertes Textfeld —, werden sie unter dem Ergebnis aufgelistet, damit Sie genau wissen, was Sie prüfen sollten.',
        },
      ],
      note: 'Die alten Formate .doc, .xls und .ppt werden nicht unterstützt: Öffnen Sie die Datei in Word, Excel oder PowerPoint, speichern Sie sie als .docx, .xlsx oder .pptx, und wandeln Sie sie erneut um. Die Originalschriften werden nicht eingebettet, wodurch sich der Textabstand leicht verschieben kann.',
    },
    it: {
      titre: 'Come convertire un documento Office in PDF, passo dopo passo',
      intro:
        'Questo strumento ricostruisce l’impaginazione dei Suoi file Word, Excel e PowerPoint in un PDF con testo vero, senza fotografare le pagine.',
      steps: [
        {
          titre: 'Depositi i Suoi file Word, Excel o PowerPoint',
          texte:
            'Trascini uno o più file .docx, .xlsx o .pptx nell’area di deposito, oppure clicchi per selezionarli. Può convertire più documenti alla volta.',
        },
        {
          titre: 'Rimuova ciò che non deve essere convertito',
          texte:
            'Ogni file aggiunto compare in un elenco con la sua dimensione; un clic sul cestino lo rimuove prima della conversione, oppure «Rimuovi tutto» svuota l’elenco.',
        },
        {
          titre: 'Avvii la conversione',
          texte:
            'Clicchi su «Converti in PDF». VellumPDF ricostruisce l’impaginazione a partire dal contenuto reale del documento: titoli, grassetto, elenchi, tabelle e immagini vengono ripresi, con testo selezionabile e ricercabile nel risultato.',
        },
        {
          titre: 'Scarichi il o i PDF prodotti',
          texte:
            'Un solo file si scarica direttamente; più file convertiti insieme vengono consegnati in un archivio ZIP, con un pulsante per recuperare ciascuno separatamente.',
        },
        {
          titre: 'Rilegga l’elenco di ciò che non è stato ripreso',
          texte:
            'Se alcuni elementi di impaginazione non hanno potuto essere ricostruiti — una colonna, un grafico, una casella di testo flottante — vengono elencati sotto il risultato, così sa esattamente cosa verificare.',
        },
      ],
      note: 'I vecchi formati .doc, .xls e .ppt non sono supportati: apra il file in Word, Excel o PowerPoint, lo salvi in .docx, .xlsx o .pptx, quindi riconverta. I caratteri originali non vengono incorporati, il che può spostare leggermente la spaziatura del testo.',
    },
    en: {
      titre: 'How to convert an Office document to PDF, step by step',
      intro:
        'This tool rebuilds the layout of your Word, Excel and PowerPoint files inside a PDF with real text, instead of photographing your pages.',
      steps: [
        {
          titre: 'Drop your Word, Excel or PowerPoint files',
          texte:
            'Drag one or several .docx, .xlsx or .pptx files onto the drop area, or click to browse for them. You can convert several documents at once.',
        },
        {
          titre: 'Remove anything you don’t want converted',
          texte:
            'Each added file appears in a list with its size; clicking the trash icon removes it before conversion, or “Remove all” clears the list.',
        },
        {
          titre: 'Start the conversion',
          texte:
            'Click “Convert to PDF”. VellumPDF rebuilds the layout from the document’s actual content: headings, bold text, lists, tables and images are carried over, with selectable and searchable text in the result.',
        },
        {
          titre: 'Download the resulting PDF or PDFs',
          texte:
            'A single file downloads directly; several files converted together are delivered in a ZIP archive, with a button to fetch each one separately.',
        },
        {
          titre: 'Check the list of what wasn’t carried over',
          texte:
            'If some layout elements couldn’t be rebuilt — a column, a chart, a floating text box — they’re listed under the result, so you know exactly what to check.',
        },
      ],
      note: 'The old .doc, .xls and .ppt formats aren’t supported: open the file in Word, Excel or PowerPoint, save it as .docx, .xlsx or .pptx, then convert again. The original fonts aren’t embedded, which can slightly shift text spacing.',
    },
    es: {
      titre: 'Cómo convertir un documento de Office a PDF, paso a paso',
      intro:
        'Esta herramienta reproduce la maquetación de sus archivos Word, Excel y PowerPoint en un PDF con texto real, sin convertir sus páginas en una imagen.',
      steps: [
        {
          titre: 'Suelte sus archivos Word, Excel o PowerPoint',
          texte:
            'Arrastre uno o varios archivos .docx, .xlsx o .pptx a la zona de depósito, o haga clic para elegirlos. Puede convertir varios documentos a la vez.',
        },
        {
          titre: 'Quite lo que no deba convertirse',
          texte:
            'Cada archivo añadido aparece en una lista con su tamaño; un clic en la papelera lo retira antes de iniciar la conversión, o «Quitar todo» vacía la lista.',
        },
        {
          titre: 'Inicie la conversión',
          texte:
            'Haga clic en «Convertir a PDF». VellumPDF reconstruye la maquetación a partir del contenido real del documento: títulos, negrita, listas, tablas e imágenes se conservan, con texto seleccionable y buscable en el resultado.',
        },
        {
          titre: 'Descargue el o los PDF obtenidos',
          texte:
            'Un solo archivo se descarga directamente; varios archivos convertidos a la vez se entregan en un archivo ZIP, con un botón para recuperar cada uno por separado.',
        },
        {
          titre: 'Revise la lista de lo que no se conservó',
          texte:
            'Si algunos elementos de maquetación no han podido reconstruirse — una columna, un gráfico, un cuadro de texto flotante — se enumeran debajo del resultado, para que usted sepa exactamente qué revisar.',
        },
      ],
      note: 'Los formatos antiguos .doc, .xls y .ppt no son compatibles: abra el archivo en Word, Excel o PowerPoint, guárdelo como .docx, .xlsx o .pptx, y vuelva a convertirlo. Las fuentes originales no se incrustan, lo que puede desplazar ligeramente el espaciado del texto.',
    },
    pt: {
      titre: 'Como converter um documento do Office em PDF, passo a passo',
      intro:
        'Esta ferramenta reproduz a diagramação dos seus arquivos Word, Excel e PowerPoint em um PDF com texto de verdade, sem transformar as páginas em imagem.',
      steps: [
        {
          titre: 'Solte os seus arquivos Word, Excel ou PowerPoint',
          texte:
            'Arraste um ou vários arquivos .docx, .xlsx ou .pptx para a zona de depósito, ou clique para escolhê-los. Você pode converter vários documentos de uma vez.',
        },
        {
          titre: 'Retire o que não deve ser convertido',
          texte:
            'Cada arquivo acrescentado aparece em uma lista com o tamanho; um clique na lixeira o retira antes de iniciar a conversão, ou «Remover tudo» esvazia a lista.',
        },
        {
          titre: 'Inicie a conversão',
          texte:
            'Clique em «Converter para PDF». O VellumPDF reconstrói a diagramação a partir do conteúdo real do documento: títulos, negrito, listas, tabelas e imagens são mantidos, com texto selecionável e pesquisável no resultado.',
        },
        {
          titre: 'Baixe o PDF ou os PDF obtidos',
          texte:
            'Um único arquivo é baixado diretamente; vários arquivos convertidos de uma vez são entregues em um arquivo ZIP, com um botão para recuperar cada um separadamente.',
        },
        {
          titre: 'Revise a lista do que não foi mantido',
          texte:
            'Se alguns elementos de diagramação não puderam ser reconstruídos — uma coluna, um gráfico, uma caixa de texto flutuante — eles são listados abaixo do resultado, para que você saiba exatamente o que revisar.',
        },
      ],
      note: 'Os formatos antigos .doc, .xls e .ppt não são compatíveis: abra o arquivo no Word, no Excel ou no PowerPoint, salve-o como .docx, .xlsx ou .pptx e converta de novo. As fontes originais não são incorporadas, o que pode deslocar um pouco o espaçamento do texto.',
    },
    hi: {
      titre: 'Office दस्तावेज़ को PDF में कैसे बदलें, चरण-दर-चरण',
      intro:
        'यह टूल आपकी Word, Excel और PowerPoint फ़ाइलों का लेआउट असली टेक्स्ट वाली PDF में दोहराता है, आपके पृष्ठों की इमेज बनाए बिना।',
      steps: [
        {
          titre: 'अपनी Word, Excel या PowerPoint फ़ाइलें छोड़ें',
          texte:
            'एक या कई .docx, .xlsx या .pptx फ़ाइलें छोड़ने वाले क्षेत्र में खींचें, या उन्हें चुनने के लिए क्लिक करें। आप एक साथ कई दस्तावेज़ बदल सकते हैं।',
        },
        {
          titre: 'जिसे बदलना नहीं है उसे हटाएँ',
          texte:
            'जोड़ी गई हर फ़ाइल अपने आकार के साथ सूची में दिखती है; कचरे पर क्लिक रूपांतरण शुरू करने से पहले उसे हटाता है, या “सब हटाएँ” सूची खाली कर देता है।',
        },
        {
          titre: 'रूपांतरण शुरू करें',
          texte:
            '“PDF में बदलें” पर क्लिक करें। VellumPDF दस्तावेज़ की असली सामग्री से लेआउट दोबारा बनाता है: शीर्षक, बोल्ड, सूचियाँ, तालिकाएँ और इमेज ली जाती हैं, और नतीजे में टेक्स्ट चुनने और खोजने योग्य रहता है।',
        },
        {
          titre: 'बनी हुई PDF डाउनलोड करें',
          texte:
            'एक अकेली फ़ाइल सीधे डाउनलोड होती है; एक साथ बदली गई कई फ़ाइलें एक ZIP आर्काइव में दी जाती हैं, हर एक को अलग से पाने के बटन के साथ।',
        },
        {
          titre: 'जो नहीं लिया गया उसकी सूची दोबारा पढ़ें',
          texte:
            'अगर लेआउट के कुछ तत्व दोबारा नहीं बन सके — कोई कॉलम, कोई चार्ट, कोई तैरता टेक्स्ट बॉक्स — तो वे नतीजे के नीचे सूचीबद्ध होते हैं, ताकि आप ठीक जान सकें कि क्या जाँचना है।',
        },
      ],
      note: 'पुराने फ़ॉर्मेट .doc, .xls और .ppt समर्थित नहीं हैं: फ़ाइल को Word, Excel या PowerPoint में खोलें, उसे .docx, .xlsx या .pptx के रूप में सहेजें, फिर दोबारा बदलें। मूल फ़ॉन्ट एम्बेड नहीं किए जाते, जिससे टेक्स्ट की स्पेसिंग थोड़ी खिसक सकती है।',
    },
    ar: {
      titre: 'كيف تحوّل مستند Office إلى PDF، خطوة بخطوة',
      intro:
        'تعيد هذه الأداة بناء تنسيق ملفات Word وExcel وPowerPoint الخاصة بك في ملف PDF بنص حقيقي، دون المرور بصورة لصفحاتك.',
      steps: [
        {
          titre: 'أفلت ملفات Word أو Excel أو PowerPoint',
          texte:
            'اسحب ملفًا أو عدة ملفات .docx أو .xlsx أو .pptx إلى منطقة الإفلات، أو انقر لاختيارها. ويمكنك تحويل عدة مستندات في آن واحد.',
        },
        {
          titre: 'أزل ما لا ينبغي تحويله',
          texte:
            'يظهر كل ملف مضاف في قائمة مع حجمه؛ وتزيله نقرة على سلة المهملات قبل بدء التحويل، أو يفرّغ «إزالة الكل» القائمة.',
        },
        {
          titre: 'ابدأ التحويل',
          texte:
            'انقر على «التحويل إلى PDF». يعيد VellumPDF بناء التنسيق انطلاقًا من المحتوى الفعلي للمستند: فتُنقل العناوين والخط الغامق والقوائم والجداول والصور، مع نص قابل للتحديد والبحث في النتيجة.',
        },
        {
          titre: 'نزّل ملف أو ملفات PDF الناتجة',
          texte:
            'ينزَّل الملف الواحد مباشرة؛ أما عدة ملفات حُوّلت معًا فتُسلَّم في أرشيف ZIP، مع زر لاسترجاع كل منها على حدة.',
        },
        {
          titre: 'أعد قراءة قائمة ما لم يُنقل',
          texte:
            'إذا تعذّر إعادة بناء بعض عناصر التنسيق — عمود أو رسم بياني أو مربع نص عائم — فهي مدرجة تحت النتيجة، لتعرف بالضبط ما يجب أن تتحقق منه.',
        },
      ],
      note: 'لا تُدعم الصيغ القديمة .doc و.xls و.ppt: افتح الملف في Word أو Excel أو PowerPoint، واحفظه بصيغة .docx أو .xlsx أو .pptx، ثم أعد التحويل. ولا تُضمَّن الخطوط الأصلية، مما قد يزيح المسافات في النص قليلًا.',
    },
    th: {
      titre: 'วิธีแปลงเอกสาร Office เป็น PDF ทีละขั้นตอน',
      intro:
        'เครื่องมือนี้จัดวางไฟล์ Word, Excel และ PowerPoint ของคุณใหม่ใน PDF ที่มีข้อความจริง โดยไม่ผ่านภาพของหน้าของคุณ',
      steps: [
        {
          titre: 'วางไฟล์ Word, Excel หรือ PowerPoint ของคุณ',
          texte:
            'ลากไฟล์ .docx, .xlsx หรือ .pptx หนึ่งไฟล์หรือมากกว่ามาวางในพื้นที่วางไฟล์ หรือคลิกเพื่อเลือก คุณแปลงหลายเอกสารพร้อมกันได้',
        },
        {
          titre: 'นำสิ่งที่ไม่ต้องการแปลงออก',
          texte:
            'แต่ละไฟล์ที่เพิ่มจะปรากฏในรายการพร้อมขนาด การคลิกถังขยะนำไฟล์ออกก่อนเริ่มการแปลง หรือ “นำออกทั้งหมด” ล้างรายการ',
        },
        {
          titre: 'เริ่มการแปลง',
          texte:
            'คลิก “แปลงเป็น PDF” VellumPDF สร้างเลย์เอาต์ขึ้นใหม่จากเนื้อหาจริงของเอกสาร หัวเรื่อง ตัวหนา รายการ ตาราง และรูปภาพถูกนำมา โดยในผลลัพธ์ข้อความเลือกและค้นหาได้',
        },
        {
          titre: 'ดาวน์โหลด PDF ที่สร้างขึ้น',
          texte:
            'ไฟล์เดียวจะดาวน์โหลดโดยตรง หากแปลงหลายไฟล์พร้อมกัน จะส่งมอบเป็นไฟล์ ZIP พร้อมปุ่มสำหรับรับแต่ละไฟล์แยกกัน',
        },
        {
          titre: 'ตรวจรายการสิ่งที่ไม่ถูกนำมา',
          texte:
            'หากองค์ประกอบของเลย์เอาต์ใดสร้างขึ้นใหม่ไม่ได้ เช่น คอลัมน์ กราฟ หรือกล่องข้อความลอย จะแสดงเป็นรายการใต้ผลลัพธ์ เพื่อให้คุณรู้ว่าต้องตรวจอะไรบ้าง',
        },
      ],
      note: 'ไม่รองรับรูปแบบเก่า .doc, .xls และ .ppt โปรดเปิดไฟล์ใน Word, Excel หรือ PowerPoint บันทึกเป็น .docx, .xlsx หรือ .pptx แล้วแปลงใหม่ แบบอักษรต้นฉบับไม่ได้ถูกฝัง ซึ่งอาจทำให้ระยะห่างของข้อความเลื่อนเล็กน้อย',
    },
    ja: {
      titre: 'OfficeドキュメントをPDFに変換する手順',
      intro:
        'このツールは、Word、Excel、PowerPointのファイルのレイアウトを、本物のテキスト付きのPDFとして再現します。ページを画像に変えることはありません。',
      steps: [
        {
          titre: 'Word、Excel、PowerPointのファイルをドロップする',
          texte:
            '.docx、.xlsx、.pptxのファイルを、1つまたは複数、ドロップ領域にドラッグするか、クリックして選びます。複数のドキュメントを、一度に変換できます。',
        },
        {
          titre: '変換しないものを外す',
          texte:
            '追加した各ファイルは、サイズとともに一覧に表示されます。ごみ箱をクリックすると、変換を始める前に、そのファイルを外せます。「すべて削除」は、一覧を空にします。',
        },
        {
          titre: '変換を始める',
          texte:
            '「PDFに変換」をクリックします。VellumPDFは、ドキュメントの実際の内容から、レイアウトを再構成します。見出し、太字、リスト、表、画像は保たれ、結果のテキストは、選択でき、検索できます。',
        },
        {
          titre: 'できあがったPDFをダウンロードする',
          texte:
            'ファイルが1つなら、そのままダウンロードされます。複数のファイルを一度に変換した場合は、ZIPファイルで届き、それぞれを個別に取り出すボタンもあります。',
        },
        {
          titre: '保持されなかったものの一覧を確認する',
          texte:
            'レイアウトの要素の一部（段組み、グラフ、浮動のテキストボックス）を再構成できなかった場合は、結果の下に一覧が表示されます。何を確認すべきかが、正確にわかります。',
        },
      ],
      note: '古い形式の.doc、.xls、.pptには対応していません。ファイルをWord、Excel、PowerPointで開き、.docx、.xlsx、.pptxとして保存してから、もう一度変換してください。元のフォントは埋め込まれないため、テキストの間隔が、少しずれることがあります。',
    },
    uk: {
      titre: 'Як конвертувати документ Office у PDF, крок за кроком',
      intro:
        'Цей інструмент відтворює верстку Ваших файлів Word, Excel і PowerPoint у PDF зі справжнім текстом, не проходячи через зображення Ваших сторінок.',
      steps: [
        {
          titre: 'Перетягніть Ваші файли Word, Excel чи PowerPoint',
          texte:
            'Перетягніть один чи кілька файлів .docx, .xlsx або .pptx у зону перетягування або натисніть, щоб їх вибрати. Можна конвертувати кілька документів одразу.',
        },
        {
          titre: 'Приберіть те, що не слід конвертувати',
          texte:
            'Кожен доданий файл зʼявляється в списку зі своїм розміром; натискання на кошик прибирає його перед запуском конвертації, а «Видалити все» очищає список.',
        },
        {
          titre: 'Запустіть конвертацію',
          texte:
            'Натисніть «Конвертувати в PDF». VellumPDF відтворює верстку зі справжнього вмісту документа: заголовки, напівжирний, списки, таблиці й зображення переносяться, а в результаті текст придатний для виділення й пошуку.',
        },
        {
          titre: 'Завантажте створені PDF',
          texte:
            'Один файл завантажується безпосередньо; кілька файлів, конвертованих одночасно, надаються в архіві ZIP, із кнопкою, щоб забрати кожен окремо.',
        },
        {
          titre: 'Перечитайте список того, що не перенесено',
          texte:
            'Якщо елементи верстки не вдалося відтворити (колонку, діаграму, плаваюче текстове поле), їх перелічено під результатом, щоб Ви точно знали, що перевірити.',
        },
      ],
      note: 'Старі формати .doc, .xls і .ppt не підтримуються: відкрийте файл у Word, Excel чи PowerPoint, збережіть його як .docx, .xlsx або .pptx, а потім конвертуйте знову. Оригінальні шрифти не вбудовуються, що може трохи зсунути інтервали в тексті.',
    },
    ko: {
      titre: 'Office 문서를 PDF로 변환하는 방법, 단계별 안내',
      intro:
        '이 도구는 Word, Excel, PowerPoint 파일의 레이아웃을 페이지를 이미지로 바꾸지 않고 실제 텍스트가 살아 있는 PDF로 재현합니다.',
      steps: [
        {
          titre: 'Word, Excel 또는 PowerPoint 파일을 놓으세요',
          texte:
            '.docx, .xlsx, .pptx 파일을 하나 또는 여러 개 놓는 영역으로 끌어다 놓거나 클릭하여 선택하세요. 여러 문서를 한 번에 변환할 수 있습니다.',
        },
        {
          titre: '변환하지 않을 것은 빼세요',
          texte:
            '추가한 각 파일이 용량과 함께 목록에 나타납니다. 휴지통을 클릭하면 변환을 시작하기 전에 해당 파일을 빼고, 「모두 제거」는 목록을 비웁니다.',
        },
        {
          titre: '변환을 시작하세요',
          texte:
            '「PDF로 변환」을 클릭하세요. VellumPDF가 문서의 실제 내용에서 레이아웃을 다시 구성합니다. 제목, 굵게, 목록, 표, 이미지가 유지되며 결과에서 텍스트를 선택하고 검색할 수 있습니다.',
        },
        {
          titre: '만들어진 PDF를 내려받으세요',
          texte:
            '파일이 하나면 바로 내려받아지고, 한 번에 여러 파일을 변환하면 ZIP 파일로 제공되며 각각을 따로 받을 수 있는 버튼이 있습니다.',
        },
        {
          titre: '유지되지 않은 항목의 목록을 확인하세요',
          texte:
            '일부 레이아웃 요소(열, 차트, 떠 있는 텍스트 상자)를 다시 구성하지 못했다면 결과 아래에 나열되므로 무엇을 확인해야 하는지 정확히 알 수 있습니다.',
        },
      ],
      note: '구형 .doc, .xls, .ppt 형식은 지원되지 않습니다. Word, Excel 또는 PowerPoint에서 파일을 열어 .docx, .xlsx 또는 .pptx로 저장한 다음 다시 변환하세요. 원본 글꼴은 포함되지 않으므로 텍스트 간격이 약간 달라질 수 있습니다.',
    },
    ru: {
      titre: 'Как преобразовать документ Office в PDF, шаг за шагом',
      intro:
        'Этот инструмент заново воспроизводит вёрстку ваших файлов Word, Excel и PowerPoint в PDF с настоящим текстом, не превращая ваши страницы в изображение.',
      steps: [
        {
          titre: 'Перетащите ваши файлы Word, Excel или PowerPoint',
          texte:
            'Перетащите один или несколько файлов .docx, .xlsx или .pptx в область загрузки или нажмите, чтобы выбрать их. Можно преобразовывать несколько документов сразу.',
        },
        {
          titre: 'Уберите то, что не нужно преобразовывать',
          texte:
            'Каждый добавленный файл появляется в списке с размером; нажатие на корзину убирает его до запуска преобразования, а «Убрать все» очищает список.',
        },
        {
          titre: 'Запустите преобразование',
          texte:
            'Нажмите «Преобразовать в PDF». VellumPDF воссоздаёт вёрстку по реальному содержимому документа: заголовки, полужирное начертание, списки, таблицы и изображения переносятся, а текст в результате можно выделять и искать.',
        },
        {
          titre: 'Скачайте созданные PDF',
          texte:
            'Один файл скачивается сразу; несколько одновременно преобразованных файлов поставляются в ZIP-архиве, с кнопкой для получения каждого по отдельности.',
        },
        {
          titre: 'Просмотрите список того, что не было перенесено',
          texte:
            'Если какие-то элементы вёрстки не удалось воссоздать — колонку, диаграмму, плавающее текстовое поле, — они перечислены под результатом, чтобы вы точно знали, что проверить.',
        },
      ],
      note: 'Старые форматы .doc, .xls и .ppt не поддерживаются: откройте файл в Word, Excel или PowerPoint, сохраните его как .docx, .xlsx или .pptx и преобразуйте снова. Исходные шрифты не встраиваются, из-за чего интервалы в тексте могут немного сместиться.',
    },
    zh: {
      titre: '如何把 Office 文档转换为 PDF，一步一步来',
      intro:
        '这个工具会把您的 Word、Excel 和 PowerPoint 文件的版式，在带真实文字的 PDF 中重现出来，而不是借助页面的图像。',
      steps: [
        {
          titre: '放入您的 Word、Excel 或 PowerPoint 文件',
          texte:
            '把一个或多个 .docx、.xlsx 或 .pptx 文件拖入放置区，或点击选择它们。您可以一次转换多个文档。',
        },
        {
          titre: '去掉不需要转换的内容',
          texte:
            '每个添加的文件都会连同其大小出现在一个列表中；点击垃圾桶，可以在开始转换之前把它移除，“全部移除”则会清空列表。',
        },
        {
          titre: '开始转换',
          texte:
            '点击“转换为 PDF”。VellumPDF 会根据文档的真实内容重建版式：标题、粗体、列表、表格和图片都会保留，结果中的文字可选中，也可搜索。',
        },
        {
          titre: '下载生成的 PDF',
          texte:
            '只有一个文件时，会直接下载；同时转换的多个文件，会放在一个 ZIP 压缩包中交付，并有一个按钮，可以分别取回每一个。',
        },
        {
          titre: '查看没有保留的内容清单',
          texte:
            '如果有些版式元素无法重建——一栏、一个图表、一个浮动文本框——它们会列在结果下方，让您确切地知道该核对什么。',
        },
      ],
      note: '旧格式 .doc、.xls 和 .ppt 不受支持：请先在 Word、Excel 或 PowerPoint 中打开文件，另存为 .docx、.xlsx 或 .pptx，然后再重新转换。原有的字体不会被嵌入，这可能会使文字的间距略有偏移。',
    },
    pl: {
      titre: 'Jak przekonwertować dokument Office na PDF, krok po kroku',
      intro:
        'To narzędzie odtwarza układ Twoich plików Word, Excel i PowerPoint w pliku PDF z prawdziwym tekstem, nie zamieniając stron w obraz.',
      steps: [
        {
          titre: 'Upuść swoje pliki Word, Excel lub PowerPoint',
          texte:
            'Przeciągnij jeden lub kilka plików .docx, .xlsx lub .pptx do strefy upuszczania albo kliknij, aby je wybrać. Możesz przekonwertować kilka dokumentów naraz.',
        },
        {
          titre: 'Usuń to, co nie ma być konwertowane',
          texte:
            'Każdy dodany plik pojawia się na liście z rozmiarem; kliknięcie kosza usuwa go przed rozpoczęciem konwersji, albo „Usuń wszystko” opróżnia listę.',
        },
        {
          titre: 'Rozpocznij konwersję',
          texte:
            'Kliknij „Przekonwertuj na PDF”. VellumPDF odtwarza układ na podstawie rzeczywistej treści dokumentu: nagłówki, pogrubienie, listy, tabele i obrazy są zachowane, z zaznaczalnym i przeszukiwalnym tekstem w wyniku.',
        },
        {
          titre: 'Pobierz plik PDF albo uzyskane pliki PDF',
          texte:
            'Jeden plik jest pobierany bezpośrednio; kilka przekonwertowanych naraz plików jest dostarczanych w pliku ZIP, z przyciskiem do pobrania każdego osobno.',
        },
        {
          titre: 'Przejrzyj listę tego, co nie zostało zachowane',
          texte:
            'Jeśli niektóre elementy układu nie mogły zostać odtworzone — kolumna, wykres, pływające pole tekstowe — są wymienione pod wynikiem, abyś dokładnie wiedział, co sprawdzić.',
        },
      ],
      note: 'Stare formaty .doc, .xls i .ppt nie są kompatybilne: otwórz plik w Word, Excel lub PowerPoint, zapisz go jako .docx, .xlsx lub .pptx i przekonwertuj ponownie. Oryginalne czcionki nie są osadzane, co może nieznacznie przesunąć odstępy tekstu.',
    },
    tr: {
      titre: 'Bir Office belgesi PDF’e nasıl dönüştürülür, adım adım',
      intro:
        'Bu araç, Word, Excel ve PowerPoint dosyalarınızın sayfa düzenini, sayfalarınızın görüntüsünü almak yerine, gerçek metin içeren bir PDF içinde yeniden oluşturur.',
      steps: [
        {
          titre: 'Word, Excel veya PowerPoint dosyalarınızı bırakın',
          texte:
            'Bir veya birden çok .docx, .xlsx ya da .pptx dosyasını bırakma alanına sürükleyin, ya da seçmek için tıklayın. Birden çok belgeyi aynı anda dönüştürebilirsiniz.',
        },
        {
          titre: 'Dönüştürülmesini istemediğiniz dosyaları kaldırın',
          texte:
            'Eklenen her dosya, boyutuyla birlikte bir listede görünür; çöp kutusu simgesine tıklamak dönüştürmeden önce dosyayı kaldırır, «Tümünü kaldır» ise listeyi boşaltır.',
        },
        {
          titre: 'Dönüştürmeyi başlatın',
          texte:
            '«PDF’e dönüştür» seçeneğine tıklayın. VellumPDF, sayfa düzenini belgenin gerçek içeriğinden yeniden oluşturur: başlıklar, kalın yazı, listeler, tablolar ve görseller korunur; sonuçta metin seçilebilir ve aranabilir olur.',
        },
        {
          titre: 'Elde edilen PDF veya PDF’leri indirin',
          texte:
            'Tek bir dosya doğrudan indirilir; aynı anda dönüştürülen birden çok dosya ise, her birini ayrı ayrı almak için bir düğmeyle birlikte bir ZIP arşivinde teslim edilir.',
        },
        {
          titre: 'Korunmayan öğelerin listesini gözden geçirin',
          texte:
            'Bazı sayfa düzeni öğeleri yeniden oluşturulamadıysa — bir sütun, bir grafik, yüzen bir metin kutusu — bunlar sonucun altında listelenir, böylece tam olarak neyi kontrol etmeniz gerektiğini bilirsiniz.',
        },
      ],
      note: 'Eski .doc, .xls ve .ppt biçimleri desteklenmez: dosyayı Word, Excel veya PowerPoint’te açın, .docx, .xlsx ya da .pptx olarak kaydedin, sonra yeniden dönüştürün. Özgün yazı tipleri gömülmez, bu da metin aralığını hafifçe kaydırabilir.',
    },
    id: {
      titre: 'Cara mengonversi dokumen Office menjadi PDF, langkah demi langkah',
      intro:
        'Alat ini menyusun ulang tata letak berkas Word, Excel, dan PowerPoint Anda menjadi PDF dengan teks sungguhan, tanpa mengubahnya menjadi gambar halaman.',
      steps: [
        {
          titre: 'Unggah berkas Word, Excel, atau PowerPoint Anda',
          texte:
            'Seret satu atau beberapa berkas .docx, .xlsx, atau .pptx ke area unggah, atau klik untuk memilihnya. Anda dapat mengonversi beberapa dokumen sekaligus.',
        },
        {
          titre: 'Hapus yang tidak perlu dikonversi',
          texte:
            'Setiap berkas yang ditambahkan muncul dalam daftar beserta ukurannya; klik pada tempat sampah menghapusnya sebelum konversi dimulai, atau «Hapus semua» mengosongkan daftar.',
        },
        {
          titre: 'Mulai konversi',
          texte:
            'Klik «Konversi ke PDF». VellumPDF membangun ulang tata letak dari isi dokumen yang sebenarnya: judul, tebal, daftar, tabel, dan gambar dipertahankan, dengan teks yang dapat dipilih dan dicari dalam hasilnya.',
        },
        {
          titre: 'Unduh PDF yang dihasilkan',
          texte:
            'Satu berkas langsung diunduh; beberapa berkas yang dikonversi sekaligus dikirim dalam satu arsip ZIP, dengan tombol untuk mengambil masing-masing secara terpisah.',
        },
        {
          titre: 'Tinjau ulang daftar hal yang tidak dipertahankan',
          texte:
            'Jika ada elemen tata letak yang tidak dapat dibangun ulang — sebuah kolom, grafik, kotak teks mengambang — elemen itu didaftar di bawah hasilnya, agar Anda tahu persis apa yang perlu diperiksa.',
        },
      ],
      note:
        'Format lama .doc, .xls, dan .ppt tidak didukung: buka berkas di Word, Excel, atau PowerPoint, simpan sebagai .docx, .xlsx, atau .pptx, lalu konversi ulang. Font aslinya tidak disematkan, yang bisa sedikit menggeser spasi teks.',
    },
    nl: {
      titre: 'Hoe u een Office-document omzet in PDF, stap voor stap',
      intro:
        'Deze tool reproduceert de opmaak van uw Word-, Excel- en PowerPoint-bestanden in een PDF met echte tekst, zonder de pagina’s om te zetten in een afbeelding.',
      steps: [
        {
          titre: 'Sleep uw Word-, Excel- of PowerPoint-bestanden hierheen',
          texte:
            'Sleep een of meerdere .docx-, .xlsx- of .pptx-bestanden naar het invoervak, of klik om ze te kiezen. U kunt meerdere documenten tegelijk omzetten.',
        },
        {
          titre: 'Verwijder wat niet omgezet hoeft te worden',
          texte:
            'Elk toegevoegd bestand verschijnt in een lijst met de grootte; een klik op de prullenbak verwijdert het voordat de omzetting start, of «Alles verwijderen» maakt de lijst leeg.',
        },
        {
          titre: 'Start de omzetting',
          texte:
            'Klik op «Omzetten naar PDF». VellumPDF bouwt de opmaak opnieuw op aan de hand van de werkelijke inhoud van het document: titels, vet, lijsten, tabellen en afbeeldingen blijven behouden, met selecteerbare en doorzoekbare tekst in het resultaat.',
        },
        {
          titre: 'Download de PDF of de verkregen PDF’s',
          texte:
            'Eén enkel bestand wordt rechtstreeks gedownload; meerdere in één keer omgezette bestanden worden geleverd in een ZIP-bestand, met een knop om elk apart terug te halen.',
        },
        {
          titre: 'Bekijk de lijst van wat niet behouden bleef',
          texte:
            'Konden sommige opmaakelementen niet worden herbouwd — een kolom, een grafiek, een zwevend tekstvak — dan worden ze onder het resultaat vermeld, zodat u precies weet wat u moet nakijken.',
        },
      ],
      note:
        'De oude formaten .doc, .xls en .ppt worden niet ondersteund: open het bestand in Word, Excel of PowerPoint, sla het op als .docx, .xlsx of .pptx en zet het opnieuw om. De oorspronkelijke lettertypen worden niet ingesloten, wat de tekstafstand licht kan verschuiven.',
    },
    vi: {
      titre: 'Cách chuyển tài liệu Office sang PDF, từng bước',
      intro:
        'Công cụ này dựng lại bố cục của các tệp Word, Excel và PowerPoint của bạn thành một tệp PDF với văn bản thật, thay vì chụp ảnh lại các trang của bạn.',
      steps: [
        {
          titre: 'Thả tệp Word, Excel hoặc PowerPoint của bạn vào',
          texte:
            'Kéo một hoặc nhiều tệp .docx, .xlsx hay .pptx vào khu vực thả, hoặc nhấp để chọn. Bạn có thể chuyển đổi nhiều tài liệu cùng một lúc.',
        },
        {
          titre: 'Loại bỏ những gì không cần chuyển đổi',
          texte:
            'Mỗi tệp được thêm vào xuất hiện trong một danh sách kèm dung lượng của nó; nhấp vào biểu tượng thùng rác để loại bỏ tệp trước khi chuyển đổi, hoặc «Xóa tất cả» để làm trống danh sách.',
        },
        {
          titre: 'Bắt đầu chuyển đổi',
          texte:
            'Nhấp vào «Chuyển sang PDF». VellumPDF dựng lại bố cục từ nội dung thực sự của tài liệu: tiêu đề, chữ đậm, danh sách, bảng và hình ảnh đều được giữ lại, với văn bản có thể chọn và tìm kiếm được trong kết quả.',
        },
        {
          titre: 'Tải xuống tệp hoặc các tệp PDF thu được',
          texte:
            'Một tệp duy nhất sẽ được tải xuống trực tiếp; nhiều tệp được chuyển đổi cùng lúc sẽ được đóng gói trong một tệp nén ZIP, kèm một nút để lấy riêng từng tệp.',
        },
        {
          titre: 'Đọc lại danh sách những gì không được giữ lại',
          texte:
            'Nếu một số thành phần bố cục không thể dựng lại được — một cột, một biểu đồ, một hộp văn bản nổi tự do — chúng sẽ được liệt kê bên dưới kết quả, để bạn biết chính xác cần kiểm tra điều gì.',
        },
      ],
      note: 'Các định dạng cũ .doc, .xls và .ppt không được hỗ trợ: hãy mở tệp trong Word, Excel hoặc PowerPoint, lưu lại thành .docx, .xlsx hoặc .pptx, rồi chuyển đổi lại. Phông chữ gốc không được nhúng sẵn, điều này có thể làm lệch nhẹ khoảng cách chữ.',
    },
  },

  'numerotation-bates': {
    fr: {
      titre: 'Comment numéroter des pièces au format Bates, étape par étape',
      intro:
        'La numérotation Bates tamponne chaque page d’un lot de pièces avec un numéro continu, sans interruption d’un fichier au suivant — la pratique standard d’une production de documents.',
      steps: [
        {
          titre: 'Déposez vos pièces (PDF)',
          texte:
            'Glissez un ou plusieurs PDF dans la zone de dépôt, ou ajoutez-en d’autres ensuite avec « Ajouter d’autres PDF ».',
        },
        {
          titre: 'Classez-les dans l’ordre du dépôt',
          texte:
            'Les flèches montent ou descendent chaque pièce dans la liste : c’est cet ordre, pas le nom des fichiers, qui détermine la suite des numéros.',
        },
        {
          titre: 'Réglez le préfixe, le numéro de départ et le nombre de chiffres',
          texte:
            'Un exemple sous les champs — comme « ABC-000001 » — se met à jour à chaque changement, pour voir exactement ce qui sera tamponné.',
        },
        {
          titre: 'Choisissez la position et la taille du tampon',
          texte:
            'Bas droite, bas centré, bas gauche ou haut centré ; la taille du texte se règle séparément.',
        },
        {
          titre: 'Vérifiez l’aperçu de la numérotation',
          texte:
            'Pour chaque fichier, le premier et le dernier numéro qui lui seront appliqués s’affichent avant validation.',
        },
        {
          titre: 'Cliquez sur « Appliquer la numérotation Bates »',
          texte:
            'Un seul fichier se télécharge directement ; plusieurs pièces numérotées ensemble sont livrées dans une archive ZIP, chacune sous son nom d’origine.',
        },
      ],
      note: 'Un PDF protégé par mot de passe est refusé : déverrouillez-le d’abord. Les fichiers d’origine ne sont jamais modifiés — seule une copie numérotée est produite.',
    },
    de: {
      titre: 'PDF Bates-nummerieren: Schritt für Schritt',
      intro:
        'Die Bates-Nummerierung stempelt jede Seite eines Aktenkonvoluts mit einer fortlaufenden Nummer, ohne Unterbruch von einer Datei zur nächsten — die übliche Praxis bei einer Aktenvorlage.',
      steps: [
        {
          titre: 'Legen Sie Ihre Unterlagen (PDF) ab',
          texte:
            'Ziehen Sie eine oder mehrere PDF-Dateien in das Ablagefeld, oder fügen Sie später weitere mit «Weitere PDF hinzufügen» hinzu.',
        },
        {
          titre: 'Ordnen Sie sie in der Reihenfolge der Einreichung',
          texte:
            'Die Pfeile verschieben jedes Aktenstück in der Liste nach oben oder unten: Diese Reihenfolge, nicht der Dateiname, bestimmt die Nummernfolge.',
        },
        {
          titre: 'Stellen Sie Präfix, Startnummer und Stellenzahl ein',
          texte:
            'Ein Beispiel unter den Feldern — etwa «ABC-000001» — aktualisiert sich bei jeder Änderung, damit Sie genau sehen, was gestempelt wird.',
        },
        {
          titre: 'Wählen Sie Position und Grösse des Stempels',
          texte: 'Unten rechts, unten mittig, unten links oder oben mittig; die Textgrösse wird getrennt eingestellt.',
        },
        {
          titre: 'Prüfen Sie die Vorschau der Nummerierung',
          texte:
            'Für jede Datei werden die erste und die letzte Nummer angezeigt, die ihr zugeteilt werden, bevor Sie bestätigen.',
        },
        {
          titre: 'Klicken Sie auf «Bates-Nummerierung anwenden»',
          texte:
            'Eine einzelne Datei wird direkt heruntergeladen; mehrere gemeinsam nummerierte Unterlagen werden in einem ZIP-Archiv geliefert, jede unter ihrem ursprünglichen Namen.',
        },
      ],
      note: 'Ein passwortgeschütztes PDF wird abgelehnt: Entsperren Sie es zuerst. Die Originaldateien werden nie verändert — es entsteht nur eine nummerierte Kopie.',
    },
    it: {
      titre: 'Come numerare atti con il sistema Bates, passo dopo passo',
      intro:
        'La numerazione Bates timbra ogni pagina di un lotto di atti con un numero continuo, senza interruzioni da un file all’altro — la prassi abituale nella produzione di documenti.',
      steps: [
        {
          titre: 'Depositi i Suoi atti (PDF)',
          texte:
            'Trascini uno o più PDF nell’area di deposito, oppure ne aggiunga altri in seguito con «Aggiungi altri PDF».',
        },
        {
          titre: 'Li ordini secondo la sequenza del deposito',
          texte:
            'Le frecce spostano ogni atto in alto o in basso nell’elenco: è quest’ordine, non il nome dei file, a determinare la sequenza dei numeri.',
        },
        {
          titre: 'Imposti prefisso, numero di partenza e numero di cifre',
          texte:
            'Un esempio sotto i campi — come «ABC-000001» — si aggiorna a ogni modifica, così vede esattamente cosa sarà timbrato.',
        },
        {
          titre: 'Scelga posizione e dimensione del timbro',
          texte: 'In basso a destra, in basso al centro, in basso a sinistra o in alto al centro; la dimensione del testo si regola separatamente.',
        },
        {
          titre: 'Verifichi l’anteprima della numerazione',
          texte: 'Per ogni file vengono mostrati il primo e l’ultimo numero che gli saranno assegnati, prima di confermare.',
        },
        {
          titre: 'Clicchi su «Applica la numerazione Bates»',
          texte:
            'Un solo file si scarica direttamente; più atti numerati insieme vengono consegnati in un archivio ZIP, ciascuno con il proprio nome d’origine.',
        },
      ],
      note: 'Un PDF protetto da password viene rifiutato: lo sblocchi prima. I file originali non vengono mai modificati — si ottiene solo una copia numerata.',
    },
    en: {
      titre: 'How to apply Bates numbering to a PDF, step by step',
      intro:
        'Bates numbering stamps every page of a batch of exhibits with a continuous number, running unbroken from one file to the next — the standard practice for document production.',
      steps: [
        {
          titre: 'Drop your exhibits (PDF)',
          texte:
            'Drag one or several PDF files onto the drop area, or add more afterwards with “Add more PDFs”.',
        },
        {
          titre: 'Arrange them in filing order',
          texte:
            'The arrows move each exhibit up or down the list: this order, not the file names, sets the sequence of numbers.',
        },
        {
          titre: 'Set the prefix, starting number and digit count',
          texte:
            'An example under the fields — such as “ABC-000001” — updates with every change, so you see exactly what will be stamped.',
        },
        {
          titre: 'Choose the stamp’s position and size',
          texte: 'Bottom right, bottom center, bottom left or top center; the text size is set separately.',
        },
        {
          titre: 'Check the numbering preview',
          texte: 'For each file, the first and last number it will receive are shown before you confirm.',
        },
        {
          titre: 'Click “Apply Bates numbering”',
          texte:
            'A single file downloads directly; several exhibits numbered together are delivered in a ZIP archive, each under its original name.',
        },
      ],
      note: 'A password-protected PDF is refused: unlock it first. The original files are never changed — only a numbered copy is produced.',
    },
    es: {
      titre: 'Cómo numerar documentos con el formato Bates, paso a paso',
      intro:
        'La numeración Bates estampa cada página de un lote de documentos con un número continuo, sin interrupción de un archivo al siguiente — la práctica habitual en la producción de documentos.',
      steps: [
        {
          titre: 'Suelte sus documentos (PDF)',
          texte:
            'Arrastre uno o varios PDF a la zona de depósito, o añada más después con «Añadir más PDF».',
        },
        {
          titre: 'Ordénelos según la secuencia de presentación',
          texte:
            'Las flechas suben o bajan cada documento en la lista: es este orden, no el nombre de los archivos, el que determina la secuencia de los números.',
        },
        {
          titre: 'Ajuste el prefijo, el número inicial y la cantidad de cifras',
          texte:
            'Un ejemplo debajo de los campos — como «ABC-000001» — se actualiza con cada cambio, para ver exactamente qué se estampará.',
        },
        {
          titre: 'Elija la posición y el tamaño del sello',
          texte:
            'Abajo a la derecha, abajo centrado, abajo a la izquierda o arriba centrado; el tamaño del texto se ajusta por separado.',
        },
        {
          titre: 'Compruebe la vista previa de la numeración',
          texte:
            'Para cada archivo, se muestran el primer y el último número que se le aplicarán, antes de confirmar.',
        },
        {
          titre: 'Haga clic en «Aplicar la numeración Bates»',
          texte:
            'Un solo archivo se descarga directamente; varios documentos numerados juntos se entregan en un archivo ZIP, cada uno con su nombre original.',
        },
      ],
      note: 'Un PDF protegido con contraseña se rechaza: desbloquéelo primero. Los archivos originales nunca se modifican — solo se produce una copia numerada.',
    },
    pt: {
      titre: 'Como numerar documentos no formato Bates, passo a passo',
      intro:
        'A numeração Bates carimba cada página de um lote de documentos com um número contínuo, sem interrupção de um arquivo para o seguinte — a prática habitual na produção de documentos.',
      steps: [
        {
          titre: 'Solte os seus documentos (PDF)',
          texte:
            'Arraste um ou vários PDF para a zona de depósito, ou acrescente mais depois com «Adicionar mais PDF».',
        },
        {
          titre: 'Ordene-os segundo a sequência de apresentação',
          texte:
            'As setas sobem ou descem cada documento na lista: é essa ordem, e não o nome dos arquivos, que determina a sequência dos números.',
        },
        {
          titre: 'Ajuste o prefixo, o número inicial e a quantidade de dígitos',
          texte:
            'Um exemplo embaixo dos campos — como «ABC-000001» — é atualizado a cada mudança, para você ver exatamente o que será carimbado.',
        },
        {
          titre: 'Escolha a posição e o tamanho do carimbo',
          texte:
            'Embaixo à direita, embaixo no centro, embaixo à esquerda ou em cima no centro; o tamanho do texto é ajustado separadamente.',
        },
        {
          titre: 'Confira a pré-visualização da numeração',
          texte:
            'Para cada arquivo, são exibidos o primeiro e o último número que serão aplicados a ele, antes de confirmar.',
        },
        {
          titre: 'Clique em «Aplicar a numeração Bates»',
          texte:
            'Um único arquivo é baixado diretamente; vários documentos numerados juntos são entregues em um arquivo ZIP, cada um com o nome original.',
        },
      ],
      note: 'Um PDF protegido por senha é recusado: desbloqueie-o primeiro. Os arquivos originais nunca são alterados — só uma cópia numerada é produzida.',
    },
    hi: {
      titre: 'सहायक कागज़ात पर Bates फ़ॉर्मेट में नंबर कैसे डालें, चरण-दर-चरण',
      intro:
        'Bates नंबरिंग कागज़ात के बैच के हर पृष्ठ पर एक लगातार नंबर की मुहर लगाती है, एक फ़ाइल से अगली तक बिना टूटे — दस्तावेज़ों के प्रस्तुतीकरण का मानक चलन।',
      steps: [
        {
          titre: 'अपने कागज़ात (PDF) छोड़ें',
          texte:
            'एक या कई PDF छोड़ने वाले क्षेत्र में खींचें, या बाद में “और PDF जोड़ें” से और जोड़ें।',
        },
        {
          titre: 'उन्हें जमा करने के क्रम में रखें',
          texte:
            'तीर सूची में हर कागज़ को ऊपर या नीचे करते हैं: नंबरों का क्रम यही क्रम तय करता है, फ़ाइलों के नाम नहीं।',
        },
        {
          titre: 'उपसर्ग, शुरुआती नंबर और अंकों की संख्या तय करें',
          texte:
            'फ़ील्ड के नीचे एक उदाहरण — जैसे “ABC-000001” — हर बदलाव पर अपडेट होता है, ताकि ठीक वही दिखे जो मुहर में लगेगा।',
        },
        {
          titre: 'मुहर की स्थिति और आकार चुनें',
          texte:
            'नीचे दाएँ, नीचे बीच में, नीचे बाएँ या ऊपर बीच में; टेक्स्ट का आकार अलग से तय होता है।',
        },
        {
          titre: 'नंबरिंग का प्रीव्यू जाँचें',
          texte:
            'हर फ़ाइल के लिए, पुष्टि से पहले वह पहला और आख़िरी नंबर दिखता है जो उस पर लगेगा।',
        },
        {
          titre: '“Bates नंबरिंग लागू करें” पर क्लिक करें',
          texte:
            'एक अकेली फ़ाइल सीधे डाउनलोड होती है; साथ में नंबर डाले गए कई कागज़ात एक ZIP आर्काइव में दिए जाते हैं, हर एक अपने मूल नाम से।',
        },
      ],
      note: 'पासवर्ड से सुरक्षित PDF अस्वीकार होती है: पहले उसे अनलॉक करें। मूल फ़ाइलें कभी नहीं बदली जातीं — सिर्फ़ नंबर वाली एक प्रति बनती है।',
    },
    ar: {
      titre: 'كيف ترقّم المستندات بصيغة Bates، خطوة بخطوة',
      intro:
        'يختم ترقيم Bates كل صفحة من دفعة مستندات برقم متصل، دون انقطاع من ملف إلى التالي — وهي الممارسة المعتادة في تقديم المستندات.',
      steps: [
        {
          titre: 'أفلت مستنداتك (PDF)',
          texte:
            'اسحب ملف PDF أو عدة ملفات إلى منطقة الإفلات، أو أضف غيرها بعد ذلك بـ«إضافة ملفات PDF أخرى».',
        },
        {
          titre: 'رتّبها بترتيب الإيداع',
          texte:
            'ترفع الأسهم كل مستند في القائمة أو تخفضه: وهذا الترتيب، لا أسماء الملفات، هو الذي يحدد تسلسل الأرقام.',
        },
        {
          titre: 'اضبط البادئة ورقم البداية وعدد الأرقام',
          texte:
            'يتحدث مثال تحت الحقول — مثل «ABC-000001» — عند كل تغيير، لترى بالضبط ما الذي سيُختم.',
        },
        {
          titre: 'اختر موضع الختم وحجمه',
          texte:
            'أسفل اليمين، أو أسفل الوسط، أو أسفل اليسار، أو أعلى الوسط؛ ويُضبط حجم النص على حدة.',
        },
        {
          titre: 'تحقق من معاينة الترقيم',
          texte:
            'يظهر لكل ملف أول رقم وآخر رقم سيُطبَّقان عليه قبل الاعتماد.',
        },
        {
          titre: 'انقر على «تطبيق ترقيم Bates»',
          texte:
            'ينزَّل الملف الواحد مباشرة؛ أما عدة مستندات رُقّمت معًا فتُسلَّم في أرشيف ZIP، كل منها باسمه الأصلي.',
        },
      ],
      note: 'يُرفض ملف PDF المحمي بكلمة مرور: أزل الحماية عنه أولًا. ولا تُعدَّل الملفات الأصلية أبدًا — بل تُنتج نسخة مرقَّمة فقط.',
    },
    th: {
      titre: 'วิธีใส่เลขเอกสารหลักฐานแบบ Bates ทีละขั้นตอน',
      intro:
        'การใส่เลข Bates ประทับทุกหน้าของชุดเอกสารหลักฐานด้วยเลขต่อเนื่อง โดยไม่ขาดตอนจากไฟล์หนึ่งไปอีกไฟล์หนึ่ง ซึ่งเป็นแนวปฏิบัติมาตรฐานของการส่งมอบเอกสาร',
      steps: [
        {
          titre: 'วางเอกสารหลักฐานของคุณ (PDF)',
          texte:
            'ลาก PDF หนึ่งไฟล์หรือมากกว่ามาวางในพื้นที่วางไฟล์ หรือเพิ่มภายหลังด้วย “เพิ่ม PDF อีก”',
        },
        {
          titre: 'จัดลำดับตามลำดับการยื่น',
          texte:
            'ลูกศรเลื่อนเอกสารหลักฐานขึ้นหรือลงในรายการ ลำดับนี้ ไม่ใช่ชื่อไฟล์ ที่กำหนดลำดับของเลข',
        },
        {
          titre: 'ตั้งค่าคำนำหน้า เลขเริ่มต้น และจำนวนหลัก',
          texte:
            'ตัวอย่างใต้ช่อง เช่น “ABC-000001” อัปเดตทุกครั้งที่เปลี่ยน เพื่อให้เห็นว่าจะประทับอะไรบ้างอย่างแน่ชัด',
        },
        {
          titre: 'เลือกตำแหน่งและขนาดของตราประทับ',
          texte:
            'ขวาล่าง กึ่งกลางล่าง ซ้ายล่าง หรือกึ่งกลางบน ขนาดข้อความตั้งแยกต่างหาก',
        },
        {
          titre: 'ตรวจสอบตัวอย่างการใส่เลข',
          texte:
            'สำหรับแต่ละไฟล์ เลขแรกและเลขสุดท้ายที่จะใช้กับไฟล์นั้นจะแสดงก่อนยืนยัน',
        },
        {
          titre: 'คลิก “ใส่เลข Bates”',
          texte:
            'ไฟล์เดียวจะดาวน์โหลดโดยตรง หากใส่เลขหลายเอกสารหลักฐานพร้อมกัน จะส่งมอบเป็นไฟล์ ZIP โดยแต่ละไฟล์ใช้ชื่อเดิม',
        },
      ],
      note: 'PDF ที่ป้องกันด้วยรหัสผ่านจะถูกปฏิเสธ โปรดปลดล็อกก่อน ไฟล์ต้นฉบับไม่เคยถูกแก้ไข สร้างเฉพาะสำเนาที่ใส่เลขแล้ว',
    },
    ja: {
      titre: 'ベイツ形式でドキュメントに番号を付ける手順',
      intro:
        'ベイツ番号付けは、ドキュメントの束の各ページに、ファイルの区切りを越えて途切れない通し番号のスタンプを押します。書類の提出における、一般的な実務です。',
      steps: [
        {
          titre: 'ドキュメント（PDF）をドロップする',
          texte:
            'PDFを1つまたは複数、ドロップ領域にドラッグします。あとから、「PDFを追加」で、さらに加えることもできます。',
        },
        {
          titre: '提示する順序に並べる',
          texte:
            '矢印で、一覧の中のドキュメントを上下に動かします。番号の順序を決めるのは、ファイル名ではなく、この並びです。',
        },
        {
          titre: '接頭辞、開始番号、桁数を調整する',
          texte:
            '欄の下の例（たとえば「ABC-000001」）が、変更のたびに更新され、実際に押されるものが、そのまま確認できます。',
        },
        {
          titre: 'スタンプの位置とサイズを選ぶ',
          texte:
            '右下、下中央、左下、または上中央です。文字サイズは、別に調整します。',
        },
        {
          titre: '番号付けのプレビューを確認する',
          texte:
            '確定する前に、ファイルごとに、そのファイルに付けられる最初と最後の番号が表示されます。',
        },
        {
          titre: '「ベイツ番号を適用」をクリックする',
          texte:
            'ファイルが1つなら、そのままダウンロードされます。複数のドキュメントをまとめて番号付けした場合は、ZIPファイルで届き、それぞれ元の名前が付きます。',
        },
      ],
      note: 'パスワードで保護されたPDFは拒否されます。先にロックを解除してください。元のファイルが変更されることは決してなく、番号付きのコピーだけが作られます。',
    },
    uk: {
      titre: 'Як пронумерувати документи за Бейтсом, крок за кроком',
      intro:
        'Нумерація Бейтса ставить на кожну сторінку пакета документів наскрізний номер без перерви з одного файлу на наступний: стандартна практика подання документів.',
      steps: [
        {
          titre: 'Перетягніть Ваші документи (PDF)',
          texte:
            'Перетягніть один чи кілька PDF у зону перетягування або додайте інші згодом через «Додати ще PDF».',
        },
        {
          titre: 'Розташуйте їх у порядку подання',
          texte:
            'Стрілки піднімають чи опускають кожен документ у списку: саме цей порядок, а не назви файлів, визначає послідовність номерів.',
        },
        {
          titre: 'Налаштуйте префікс, початковий номер і кількість цифр',
          texte:
            'Приклад під полями, як-от «ABC-000001», оновлюється після кожної зміни, щоб точно бачити, що буде поставлено.',
        },
        {
          titre: 'Оберіть положення й розмір штампа',
          texte:
            '«Внизу праворуч», «Внизу по центру», «Внизу ліворуч» чи «Вгорі по центру»; розмір тексту налаштовується окремо.',
        },
        {
          titre: 'Перевірте попередній перегляд нумерації',
          texte:
            'Для кожного файлу показуються перший і останній номер, які буде до нього застосовано, до підтвердження.',
        },
        {
          titre: 'Натисніть «Застосувати нумерацію Бейтса»',
          texte:
            'Один файл завантажується безпосередньо; кілька документів, пронумерованих разом, надаються в архіві ZIP, кожен під своєю початковою назвою.',
        },
      ],
      note: 'PDF, захищений паролем, відхиляється: спершу розблокуйте його. Початкові файли ніколи не змінюються: створюється лише пронумерована копія.',
    },
    ko: {
      titre: '베이츠 형식으로 문서에 번호를 매기는 방법, 단계별 안내',
      intro:
        '베이츠 번호는 문서 묶음의 모든 페이지에 한 파일에서 다음 파일로 끊김 없이 이어지는 연속 번호를 찍습니다. 문서 제출에서 흔히 쓰는 방식입니다.',
      steps: [
        {
          titre: '문서(PDF)를 놓으세요',
          texte:
            'PDF를 하나 또는 여러 개 놓는 영역으로 끌어다 놓거나, 나중에 「PDF 더 추가」로 더 추가하세요.',
        },
        {
          titre: '제출할 순서대로 정렬하세요',
          texte:
            '화살표로 목록에서 각 문서를 위나 아래로 옮깁니다. 번호의 순서를 결정하는 것은 파일 이름이 아니라 이 순서입니다.',
        },
        {
          titre: '접두어, 시작 번호, 자릿수를 조정하세요',
          texte:
            '입력란 아래의 예시(예: 「ABC-000001」)가 바뀔 때마다 갱신되어 어떤 스탬프가 찍힐지 정확히 볼 수 있습니다.',
        },
        {
          titre: '스탬프의 위치와 크기를 선택하세요',
          texte:
            '오른쪽 아래, 가운데 아래, 왼쪽 아래, 가운데 위 중에서 고릅니다. 텍스트 크기는 따로 조정합니다.',
        },
        {
          titre: '번호 매기기 미리보기를 확인하세요',
          texte:
            '확정하기 전에 각 파일에 적용될 첫 번호와 마지막 번호가 표시됩니다.',
        },
        {
          titre: '「베이츠 번호 적용」을 클릭하세요',
          texte:
            '파일이 하나면 바로 내려받아지고, 함께 번호가 매겨진 여러 문서는 원래 이름 그대로 ZIP 파일로 제공됩니다.',
        },
      ],
      note: '비밀번호로 보호된 PDF는 거부되므로 먼저 잠금을 해제하세요. 원본 파일은 절대 변경되지 않으며, 번호가 매겨진 사본만 만들어집니다.',
    },
    ru: {
      titre: 'Как пронумеровать документы по системе Бейтса, шаг за шагом',
      intro:
        'Нумерация Бейтса проставляет на каждой странице партии документов сквозной номер без перерыва от одного файла к следующему — стандартная практика при передаче документов.',
      steps: [
        {
          titre: 'Перетащите ваши документы (PDF)',
          texte:
            'Перетащите один или несколько PDF в область загрузки или добавьте другие позже с помощью «Добавить ещё PDF».',
        },
        {
          titre: 'Расставьте их в порядке подачи',
          texte:
            'Стрелки поднимают или опускают каждый документ в списке: именно этот порядок, а не имена файлов, определяет последовательность номеров.',
        },
        {
          titre: 'Настройте префикс, начальный номер и число цифр',
          texte:
            'Пример под полями — например «ABC-000001» — обновляется при каждом изменении, чтобы вы видели, что именно будет проставлено.',
        },
        {
          titre: 'Выберите положение и размер штампа',
          texte:
            'Внизу справа, внизу по центру, внизу слева или вверху по центру; размер текста настраивается отдельно.',
        },
        {
          titre: 'Проверьте предварительный просмотр нумерации',
          texte:
            'Для каждого файла перед подтверждением показываются первый и последний номера, которые будут ему присвоены.',
        },
        {
          titre: 'Нажмите «Применить нумерацию Бейтса»',
          texte:
            'Один файл скачивается сразу; несколько документов, пронумерованных вместе, поставляются в ZIP-архиве, каждый под своим исходным именем.',
        },
      ],
      note: 'PDF, защищённый паролем, отклоняется: сначала снимите защиту. Исходные файлы никогда не изменяются — создаётся только пронумерованная копия.',
    },
    zh: {
      titre: '如何按 Bates 格式为证据编号，一步一步来',
      intro:
        'Bates 编号会用连续的号码，为一批证据中的每一页盖章，在文件与文件之间不间断——这是提交文件时的标准做法。',
      steps: [
        {
          titre: '放入您的证据材料（PDF）',
          texte:
            '把一个或多个 PDF 拖入放置区，之后还可以用“添加更多 PDF”继续添加。',
        },
        {
          titre: '按提交的顺序排列它们',
          texte:
            '用箭头在列表中上移或下移每一份材料：决定号码顺序的，是这个顺序，而不是文件名。',
        },
        {
          titre: '设置前缀、起始编号和位数',
          texte:
            '输入框下方的一个示例——例如“ABC-000001”——会随每次更改而更新，让您确切地看到将要盖上的内容。',
        },
        {
          titre: '选择编号章的位置和大小',
          texte:
            '右下、底部居中、左下或顶部居中；文字大小另行设置。',
        },
        {
          titre: '查看编号预览',
          texte:
            '在确认之前，会显示每个文件将要使用的第一个和最后一个编号。',
        },
        {
          titre: '点击“应用 Bates 编号”',
          texte:
            '只有一个文件时，会直接下载；一起编号的多份材料，会放在一个 ZIP 压缩包中交付，每份仍使用其原有的名称。',
        },
      ],
      note: '受密码保护的 PDF 会被拒绝：请先解除密码。原始文件绝不会被修改——只会生成一份编号后的副本。',
    },
    pl: {
      titre: 'Jak ponumerować dokumenty w formacie Bates, krok po kroku',
      intro:
        'Numeracja Bates stempluje każdą stronę partii dokumentów ciągłym numerem, bez przerwy między jednym plikiem a następnym — standardowa praktyka przy produkcji dokumentów.',
      steps: [
        {
          titre: 'Upuść swoje dokumenty (PDF)',
          texte:
            'Przeciągnij jeden lub kilka plików PDF do strefy upuszczania, albo dodaj więcej później przyciskiem „Dodaj więcej plików PDF”.',
        },
        {
          titre: 'Uporządkuj je według kolejności prezentacji',
          texte:
            'Strzałki przesuwają każdy dokument w górę lub w dół listy: to ta kolejność, a nie nazwa plików, decyduje o sekwencji numerów.',
        },
        {
          titre: 'Dostosuj prefiks, numer początkowy i liczbę cyfr',
          texte:
            'Przykład pod polami — jak „ABC-000001” — aktualizuje się przy każdej zmianie, abyś dokładnie widział, co zostanie ostemplowane.',
        },
        {
          titre: 'Wybierz pozycję i rozmiar pieczątki',
          texte:
            'Na dole po prawej, na dole na środku, na dole po lewej albo u góry na środku; rozmiar tekstu dostosowuje się osobno.',
        },
        {
          titre: 'Sprawdź podgląd numeracji',
          texte:
            'Dla każdego pliku wyświetlany jest pierwszy i ostatni numer, który zostanie do niego zastosowany, przed zatwierdzeniem.',
        },
        {
          titre: 'Kliknij „Zastosuj numerację Bates”',
          texte:
            'Jeden plik jest pobierany bezpośrednio; kilka ponumerowanych razem dokumentów jest dostarczanych w pliku ZIP, każdy pod oryginalną nazwą.',
        },
      ],
      note: 'Plik PDF zabezpieczony hasłem jest odrzucany: najpierw go odblokuj. Oryginalne pliki nigdy nie są zmieniane — tworzona jest tylko ponumerowana kopia.',
    },
    tr: {
      titre: 'Bates biçiminde belgeler adım adım nasıl numaralandırılır',
      intro:
        'Bates numaralandırma, bir belge grubunun her sayfasını, bir dosyadan diğerine kesintisiz devam eden sürekli bir numarayla damgalar — belge üretiminde standart uygulamadır.',
      steps: [
        {
          titre: 'Belgelerinizi (PDF) bırakın',
          texte:
            'Bir veya birden çok PDF’i bırakma alanına sürükleyin, ya da sonradan «Daha fazla PDF ekle» ile başka dosyalar ekleyin.',
        },
        {
          titre: 'Bunları sunum sırasına göre düzenleyin',
          texte:
            'Oklar listede her belgeyi yukarı veya aşağı taşır: numaraların sırasını belirleyen dosya adları değil, bu sıralamadır.',
        },
        {
          titre: 'Öneki, başlangıç numarasını ve basamak sayısını ayarlayın',
          texte:
            'Alanların altındaki bir örnek — «ABC-000001» gibi — her değişiklikte güncellenir, böylece tam olarak neyin damgalanacağını görürsünüz.',
        },
        {
          titre: 'Damganın konumunu ve boyutunu seçin',
          texte:
            'Sağ altta, ortada altta, sol altta ya da ortada üstte; metnin boyutu ayrı olarak ayarlanır.',
        },
        {
          titre: 'Numaralandırmanın ön izlemesini kontrol edin',
          texte:
            'Her dosya için, onaylamadan önce, o dosyaya uygulanacak ilk ve son numara gösterilir.',
        },
        {
          titre: '«Bates numaralandırmasını uygula»ya tıklayın',
          texte:
            'Tek bir dosya doğrudan indirilir; birlikte numaralandırılan birden çok belge ise, her biri özgün adıyla, bir ZIP arşivinde teslim edilir.',
        },
      ],
      note: 'Şifreyle korunan bir PDF reddedilir: önce kilidini açın. Özgün dosyalar asla değiştirilmez — yalnızca numaralandırılmış bir kopya üretilir.',
    },
    id: {
      titre: 'Cara menomori dokumen dengan format Bates, langkah demi langkah',
      intro:
        'Penomoran Bates membubuhkan cap pada setiap halaman dari sekumpulan dokumen dengan nomor berkelanjutan, tanpa jeda dari satu berkas ke berkas berikutnya — praktik standar dalam produksi dokumen.',
      steps: [
        {
          titre: 'Unggah dokumen Anda (PDF)',
          texte:
            'Seret satu atau beberapa PDF ke area unggah, atau tambahkan lebih banyak setelahnya dengan «Tambahkan PDF lain».',
        },
        {
          titre: 'Susun sesuai urutan unggahan',
          texte:
            'Panah menaikkan atau menurunkan setiap dokumen dalam daftar: urutan inilah, bukan nama berkas, yang menentukan urutan nomor.',
        },
        {
          titre: 'Atur awalan, nomor awal, dan jumlah digit',
          texte:
            'Sebuah contoh di bawah kolom — seperti «ABC-000001» — diperbarui setiap kali ada perubahan, agar Anda melihat persis apa yang akan distempel.',
        },
        {
          titre: 'Pilih posisi dan ukuran cap',
          texte:
            'Kanan bawah, tengah bawah, kiri bawah, atau tengah atas; ukuran teks diatur secara terpisah.',
        },
        {
          titre: 'Periksa pratinjau penomoran',
          texte:
            'Untuk setiap berkas, nomor pertama dan terakhir yang akan diterapkan ditampilkan sebelum konfirmasi.',
        },
        {
          titre: 'Klik «Terapkan penomoran Bates»',
          texte:
            'Satu berkas langsung diunduh; beberapa dokumen yang dinomori bersama dikirim dalam satu arsip ZIP, masing-masing dengan nama aslinya.',
        },
      ],
      note:
        'PDF yang dilindungi kata sandi ditolak: buka kuncinya terlebih dahulu. Berkas asli tidak pernah diubah — hanya salinan bernomor yang dihasilkan.',
    },
    nl: {
      titre: 'Hoe u documenten in Bates-formaat nummert, stap voor stap',
      intro:
        'De Bates-nummering stempelt elke pagina van een reeks documenten met een doorlopend nummer, zonder onderbreking van het ene bestand naar het volgende — de gangbare praktijk bij het produceren van dossiers.',
      steps: [
        {
          titre: 'Sleep uw documenten (PDF) hierheen',
          texte:
            'Sleep een of meerdere PDF’s naar het invoervak, of voeg er later meer toe met «Meer PDF’s toevoegen».',
        },
        {
          titre: 'Orden ze volgens de presentatievolgorde',
          texte:
            'De pijlen zetten elk document omhoog of omlaag in de lijst: het is deze volgorde, en niet de bestandsnaam, die de volgorde van de nummers bepaalt.',
        },
        {
          titre: 'Pas het voorvoegsel, het beginnummer en het aantal cijfers aan',
          texte:
            'Een voorbeeld onder de velden — zoals «ABC-000001» — wordt bij elke wijziging bijgewerkt, zodat u precies ziet wat er gestempeld gaat worden.',
        },
        {
          titre: 'Kies de positie en de grootte van de stempel',
          texte:
            'Onderaan rechts, onderaan in het midden, onderaan links of bovenaan in het midden; de tekstgrootte wordt apart ingesteld.',
        },
        {
          titre: 'Controleer de voorvertoning van de nummering',
          texte:
            'Voor elk bestand worden het eerste en het laatste nummer getoond die erop worden toegepast, voordat u bevestigt.',
        },
        {
          titre: 'Klik op «Bates-nummering toepassen»',
          texte:
            'Eén enkel bestand wordt rechtstreeks gedownload; meerdere samen genummerde documenten worden geleverd in een ZIP-bestand, elk met de oorspronkelijke naam.',
        },
      ],
      note:
        'Een met wachtwoord beveiligde PDF wordt geweigerd: ontgrendel deze eerst. De oorspronkelijke bestanden worden nooit gewijzigd — er wordt alleen een genummerde kopie geproduceerd.',
    },
    vi: {
      titre: 'Cách đánh số tài liệu theo định dạng Bates, từng bước',
      intro:
        'Đánh số Bates đóng dấu mỗi trang của một lô tài liệu bằng một số liên tục, không bị ngắt quãng khi chuyển từ tệp này sang tệp khác — đây là quy chuẩn phổ biến khi trình bày hồ sơ tài liệu.',
      steps: [
        {
          titre: 'Thả các tài liệu (PDF) của bạn vào',
          texte:
            'Kéo một hoặc nhiều tệp PDF vào khu vực thả, hoặc thêm nữa sau đó bằng «Thêm tệp PDF khác».',
        },
        {
          titre: 'Sắp xếp chúng theo đúng thứ tự trình bày',
          texte:
            'Các mũi tên di chuyển từng tài liệu lên hoặc xuống trong danh sách: chính thứ tự này, chứ không phải tên tệp, quyết định trình tự các số.',
        },
        {
          titre: 'Chỉnh tiền tố, số bắt đầu và số chữ số',
          texte:
            'Một ví dụ bên dưới các ô — như «ABC-000001» — sẽ cập nhật mỗi khi có thay đổi, để bạn thấy chính xác những gì sẽ được đóng dấu.',
        },
        {
          titre: 'Chọn vị trí và cỡ chữ của con dấu',
          texte:
            'Dưới bên phải, dưới giữa, dưới bên trái hoặc trên giữa; cỡ chữ được chỉnh riêng.',
        },
        {
          titre: 'Kiểm tra bản xem trước của việc đánh số',
          texte:
            'Với mỗi tệp, số đầu tiên và số cuối cùng sẽ được áp dụng cho tệp đó sẽ hiển thị trước khi bạn xác nhận.',
        },
        {
          titre: 'Nhấp vào «Áp dụng đánh số Bates»',
          texte:
            'Một tệp duy nhất sẽ được tải xuống trực tiếp; nhiều tài liệu được đánh số cùng nhau sẽ được đóng gói trong một tệp nén ZIP, mỗi tệp giữ nguyên tên gốc của nó.',
        },
      ],
      note: 'Một tệp PDF được bảo vệ bằng mật khẩu sẽ bị từ chối: hãy mở khóa nó trước. Các tệp gốc không bao giờ bị thay đổi — chỉ có một bản sao đã đánh số được tạo ra.',
    },
  },

  'diviser-par-taille': {
    fr: {
      titre: 'Comment diviser un PDF par taille, étape par étape',
      intro:
        'Cet outil découpe un document en plusieurs morceaux qui tiennent chacun sous une limite de poids que vous choisissez — utile pour une pièce jointe email ou un portail de dépôt.',
      steps: [
        {
          titre: 'Déposez votre PDF',
          texte: 'Glissez le fichier dans la zone de dépôt, ou cliquez pour le choisir.',
        },
        {
          titre: 'Choisissez la taille maximale par morceau',
          texte: 'Un préréglage à 5, 10, 20 ou 25 Mo, ou une valeur libre dans le champ numérique.',
        },
        {
          titre: 'Cliquez sur « Diviser par taille »',
          texte:
            'VellumPDF cherche, pour chaque morceau, le plus grand nombre de pages consécutives dont le fichier réellement exporté reste sous la limite — la taille est mesurée, pas estimée.',
        },
        {
          titre: 'Téléchargez l’archive',
          texte: 'Les morceaux sont livrés dans un fichier ZIP, avec un récapitulatif des pages et du poids de chacun.',
        },
      ],
      note: 'Une page isolée qui dépasse déjà seule la limite forme son propre morceau, hors gabarit, et reste signalée dans le récapitulatif : il faut alors l’alléger à part, par exemple avec la compression.',
    },
    de: {
      titre: 'PDF nach Grösse teilen: Schritt für Schritt',
      intro:
        'Dieses Werkzeug teilt ein Dokument in mehrere Teile, die jeweils unter einer von Ihnen gewählten Grössengrenze bleiben — nützlich für einen E-Mail-Anhang oder ein Einreichungsportal.',
      steps: [
        {
          titre: 'Legen Sie Ihr PDF ab',
          texte: 'Ziehen Sie die Datei in das Ablagefeld, oder klicken Sie, um sie auszuwählen.',
        },
        {
          titre: 'Wählen Sie die maximale Grösse pro Teil',
          texte: 'Eine Voreinstellung mit 5, 10, 20 oder 25 MB, oder ein frei wählbarer Wert im Zahlenfeld.',
        },
        {
          titre: 'Klicken Sie auf «Nach Grösse teilen»',
          texte:
            'VellumPDF sucht für jeden Teil die grösste Zahl aufeinanderfolgender Seiten, deren tatsächlich exportierte Datei unter der Grenze bleibt — die Grösse wird gemessen, nicht geschätzt.',
        },
        {
          titre: 'Laden Sie das Archiv herunter',
          texte: 'Die Teile werden in einer ZIP-Datei geliefert, mit einer Übersicht der Seiten und der Grösse jedes Teils.',
        },
      ],
      note: 'Eine einzelne Seite, die für sich allein bereits über der Grenze liegt, bildet einen eigenen, übergrossen Teil und wird in der Übersicht entsprechend vermerkt: Sie muss dann separat verkleinert werden, etwa durch Komprimieren.',
    },
    it: {
      titre: 'Come dividere un PDF per dimensione, passo dopo passo',
      intro:
        'Questo strumento suddivide un documento in più parti, ciascuna sotto un limite di peso scelto da Lei — utile per un allegato email o un portale di deposito.',
      steps: [
        {
          titre: 'Depositi il Suo PDF',
          texte: 'Trascini il file nell’area di deposito, oppure clicchi per selezionarlo.',
        },
        {
          titre: 'Scelga la dimensione massima per parte',
          texte: 'Un valore preimpostato di 5, 10, 20 o 25 MB, oppure un valore libero nel campo numerico.',
        },
        {
          titre: 'Clicchi su «Dividi per dimensione»',
          texte:
            'VellumPDF cerca, per ogni parte, il maggior numero di pagine consecutive il cui file effettivamente esportato resta sotto il limite — la dimensione è misurata, non stimata.',
        },
        {
          titre: 'Scarichi l’archivio',
          texte: 'Le parti vengono consegnate in un file ZIP, con un riepilogo delle pagine e del peso di ciascuna.',
        },
      ],
      note: 'Una singola pagina che supera già da sola il limite forma una parte a sé, fuori misura, e resta segnalata nel riepilogo: occorre allora alleggerirla a parte, per esempio con la compressione.',
    },
    en: {
      titre: 'How to split a PDF by size, step by step',
      intro:
        'This tool cuts a document into several chunks that each stay under a size limit you choose — useful for an email attachment or an upload portal.',
      steps: [
        {
          titre: 'Drop your PDF',
          texte: 'Drag the file onto the drop area, or click to browse for it.',
        },
        {
          titre: 'Choose the maximum size per chunk',
          texte: 'A preset of 5, 10, 20 or 25 MB, or a free value in the number field.',
        },
        {
          titre: 'Click “Split by size”',
          texte:
            'VellumPDF looks, for each chunk, for the largest number of consecutive pages whose actually exported file stays under the limit — the size is measured, not estimated.',
        },
        {
          titre: 'Download the archive',
          texte: 'The chunks are delivered in a ZIP file, with a summary of the pages and weight of each one.',
        },
      ],
      note: 'A single page that already exceeds the limit on its own forms its own, oversized chunk and stays flagged in the summary: it then needs to be slimmed down separately, for example with compression.',
    },
    es: {
      titre: 'Cómo dividir un PDF por tamaño, paso a paso',
      intro:
        'Esta herramienta corta un documento en varias partes que se mantienen cada una por debajo de un límite de peso elegido por usted — útil para un adjunto de correo electrónico o un portal de presentación.',
      steps: [
        {
          titre: 'Suelte su PDF',
          texte: 'Arrastre el archivo a la zona de depósito, o haga clic para elegirlo.',
        },
        {
          titre: 'Elija el tamaño máximo por parte',
          texte: 'Un valor preestablecido de 5, 10, 20 o 25 MB, o un valor libre en el campo numérico.',
        },
        {
          titre: 'Haga clic en «Dividir por tamaño»',
          texte:
            'VellumPDF busca, para cada parte, el mayor número de páginas consecutivas cuyo archivo realmente exportado permanezca por debajo del límite — el tamaño se mide, no se estima.',
        },
        {
          titre: 'Descargue el archivo',
          texte: 'Las partes se entregan en un archivo ZIP, con un resumen de las páginas y el peso de cada una.',
        },
      ],
      note: 'Una página aislada que ya supera el límite por sí sola forma su propia parte, fuera de norma, y queda señalada en el resumen: entonces hay que aligerarla aparte, por ejemplo con la compresión.',
    },
    pt: {
      titre: 'Como dividir um PDF por tamanho, passo a passo',
      intro:
        'Esta ferramenta corta um documento em várias partes que ficam, cada uma, abaixo de um limite de peso escolhido por você — útil para um anexo de e-mail ou um portal de envio.',
      steps: [
        {
          titre: 'Solte o seu PDF',
          texte: 'Arraste o arquivo para a zona de depósito, ou clique para escolhê-lo.',
        },
        {
          titre: 'Escolha o tamanho máximo por parte',
          texte: 'Um valor predefinido de 5, 10, 20 ou 25 MB, ou um valor livre no campo numérico.',
        },
        {
          titre: 'Clique em «Dividir por tamanho»',
          texte:
            'O VellumPDF procura, para cada parte, o maior número de páginas consecutivas cujo arquivo realmente exportado fique abaixo do limite — o tamanho é medido, não estimado.',
        },
        {
          titre: 'Baixe o arquivo',
          texte: 'As partes são entregues em um arquivo ZIP, com um resumo das páginas e do peso de cada uma.',
        },
      ],
      note: 'Uma página isolada que já ultrapassa o limite sozinha forma a sua própria parte, fora da norma, e é sinalizada no resumo: é preciso então aliviá-la à parte, por exemplo com a compressão.',
    },
    hi: {
      titre: 'PDF को आकार के अनुसार कैसे विभाजित करें, चरण-दर-चरण',
      intro:
        'यह टूल दस्तावेज़ को कई टुकड़ों में काटता है जो हर एक आपकी चुनी आकार-सीमा के नीचे रहें — ईमेल अटैचमेंट या जमा करने वाले पोर्टल के लिए उपयोगी।',
      steps: [
        {
          titre: 'अपनी PDF छोड़ें',
          texte: 'फ़ाइल को छोड़ने वाले क्षेत्र में खींचें, या उसे चुनने के लिए क्लिक करें।',
        },
        {
          titre: 'हर टुकड़े का अधिकतम आकार चुनें',
          texte: '5, 10, 20 या 25 MB का एक प्रीसेट, या संख्या वाले फ़ील्ड में कोई मनचाहा मान।',
        },
        {
          titre: '“आकार के अनुसार विभाजित करें” पर क्लिक करें',
          texte:
            'हर टुकड़े के लिए VellumPDF लगातार पृष्ठों की सबसे बड़ी संख्या खोजता है जिसके लिए असल में एक्सपोर्ट की गई फ़ाइल सीमा के नीचे रहे — आकार नापा जाता है, अनुमान नहीं लगाया जाता।',
        },
        {
          titre: 'आर्काइव डाउनलोड करें',
          texte: 'टुकड़े एक ZIP फ़ाइल में दिए जाते हैं, हर एक के पृष्ठों और आकार के सारांश के साथ।',
        },
      ],
      note: 'कोई अकेला पृष्ठ जो पहले से ही अकेला सीमा से बड़ा हो, अपना अलग टुकड़ा बनाता है, मानक से बाहर, और सारांश में चिह्नित रहता है: तब उसे अलग से हल्का करना होगा, जैसे कंप्रेशन से।',
    },
    ar: {
      titre: 'كيف تقسّم ملف PDF حسب الحجم، خطوة بخطوة',
      intro:
        'تقطّع هذه الأداة مستندًا إلى عدة أجزاء يقع كل منها دون حد وزن تختاره — وهي مفيدة لمرفق بريد إلكتروني أو لبوابة إيداع.',
      steps: [
        {
          titre: 'أفلت ملف PDF',
          texte: 'اسحب الملف إلى منطقة الإفلات، أو انقر لاختياره.',
        },
        {
          titre: 'اختر الحجم الأقصى لكل جزء',
          texte: 'ضبط مسبق عند 5 أو 10 أو 20 أو 25 م.ب، أو قيمة حرة في الحقل الرقمي.',
        },
        {
          titre: 'انقر على «التقسيم حسب الحجم»',
          texte:
            'يبحث VellumPDF، لكل جزء، عن أكبر عدد من الصفحات المتتالية يبقى معه الملف المصدَّر فعليًا دون الحد — فالحجم يُقاس، لا يُقدَّر.',
        },
        {
          titre: 'نزّل الأرشيف',
          texte: 'تُسلَّم الأجزاء في ملف ZIP، مع ملخص بالصفحات ووزن كل جزء.',
        },
      ],
      note: 'الصفحة المنفردة التي تتجاوز الحد وحدها تشكّل جزءها الخاص، خارج المقاس، وتبقى مُشارًا إليها في الملخص: فيجب حينئذ تخفيفها على حدة، بالضغط مثلًا.',
    },
    th: {
      titre: 'วิธีแยก PDF ตามขนาดทีละขั้นตอน',
      intro:
        'เครื่องมือนี้แบ่งเอกสารเป็นหลายส่วนที่แต่ละส่วนอยู่ใต้ขีดจำกัดน้ำหนักที่คุณเลือก มีประโยชน์สำหรับไฟล์แนบอีเมลหรือพอร์ทัลสำหรับยื่น',
      steps: [
        {
          titre: 'วาง PDF ของคุณ',
          texte: 'ลากไฟล์มาวางในพื้นที่วางไฟล์ หรือคลิกเพื่อเลือก',
        },
        {
          titre: 'เลือกขนาดสูงสุดต่อส่วน',
          texte: 'ค่าที่ตั้งไว้ล่วงหน้า 5, 10, 20 หรือ 25 MB หรือค่าอิสระในช่องตัวเลข',
        },
        {
          titre: 'คลิก “แยกตามขนาด”',
          texte:
            'VellumPDF หาสำหรับแต่ละส่วน จำนวนหน้าต่อเนื่องที่มากที่สุดที่ไฟล์ซึ่งส่งออกจริงยังอยู่ใต้ขีดจำกัด ขนาดวัดจริง ไม่ใช่ประมาณ',
        },
        {
          titre: 'ดาวน์โหลดไฟล์เก็บถาวร',
          texte: 'ส่วนต่าง ๆ ส่งมอบเป็นไฟล์ ZIP พร้อมสรุปหน้าและน้ำหนักของแต่ละส่วน',
        },
      ],
      note: 'หน้าเดี่ยวที่เกินขีดจำกัดด้วยตัวเองอยู่แล้วจะเป็นส่วนของตัวเอง เกินเกณฑ์ และถูกระบุในสรุป ต้องลดน้ำหนักแยกต่างหาก เช่น ด้วยการบีบอัด',
    },
    ja: {
      titre: 'PDFをサイズで分割する手順',
      intro:
        'このツールは、ドキュメントを、それぞれが、指定した重さの上限を下回る、複数のパートに切り分けます。メールの添付や、提出用のポータルに便利です。',
      steps: [
        {
          titre: 'PDFをドロップする',
          texte: 'ファイルをドロップ領域にドラッグするか、クリックして選びます。',
        },
        {
          titre: '1パートあたりの最大サイズを選ぶ',
          texte: '5、10、20、25 MBのあらかじめ決められた値か、数値の欄に自由な値を入力します。',
        },
        {
          titre: '「サイズで分割」をクリックする',
          texte:
            'VellumPDFは、各パートについて、実際に書き出したファイルが上限を下回る、連続したページの最大数を探します。サイズは、見積もりではなく、測定されます。',
        },
        {
          titre: 'ファイルをダウンロードする',
          texte: 'パートは、ZIPファイルで届き、各パートのページと重さの概要が付きます。',
        },
      ],
      note: '1ページだけで、すでに上限を超えているページは、それだけで1つのパートとなり、規格の外として、概要に示されます。そのページは、たとえば圧縮で、別に軽くする必要があります。',
    },
    uk: {
      titre: 'Як розділити PDF за розміром, крок за кроком',
      intro:
        'Цей інструмент розрізає документ на кілька частин, кожна з яких вміщується під обраним Вами лімітом ваги: корисно для вкладення в електронний лист чи для порталу подання.',
      steps: [
        {
          titre: 'Перетягніть Ваш PDF',
          texte: 'Перетягніть файл у зону перетягування або натисніть, щоб його вибрати.',
        },
        {
          titre: 'Оберіть максимальний розмір частини',
          texte: 'Попередньо задані 5, 10, 20 чи 25 МБ або вільне значення в числовому полі.',
        },
        {
          titre: 'Натисніть «Розділити за розміром»',
          texte:
            'Для кожної частини VellumPDF шукає найбільшу кількість послідовних сторінок, при якій фактично експортований файл залишається під лімітом: розмір вимірюється, а не оцінюється.',
        },
        {
          titre: 'Завантажте архів',
          texte: 'Частини надаються в файлі ZIP, із підсумком сторінок і ваги кожної.',
        },
      ],
      note: 'Окрема сторінка, що сама вже перевищує ліміт, утворює власну частину, поза мірою, і залишається позначеною в підсумку: тоді її треба полегшити окремо, наприклад стисненням.',
    },
    ko: {
      titre: 'PDF를 용량별로 분할하는 방법, 단계별 안내',
      intro:
        '이 도구는 문서를 각각 사용자가 정한 용량 제한 이하인 여러 부분으로 자릅니다. 이메일 첨부 파일이나 제출 포털에 유용합니다.',
      steps: [
        {
          titre: 'PDF를 놓으세요',
          texte: '파일을 놓는 영역으로 끌어다 놓거나 클릭하여 선택하세요.',
        },
        {
          titre: '부분당 최대 용량을 선택하세요',
          texte: '5, 10, 20 또는 25 MB의 미리 정해진 값이나, 숫자 입력란에 자유로운 값을 지정하세요.',
        },
        {
          titre: '「용량별로 나누기」를 클릭하세요',
          texte:
            'VellumPDF는 각 부분마다 실제로 내보낸 파일이 제한 이하가 되는 가장 긴 연속 페이지 수를 찾습니다. 용량은 추정하지 않고 측정합니다.',
        },
        {
          titre: '파일을 내려받으세요',
          texte: '각 부분이 페이지 수와 용량 요약과 함께 ZIP 파일로 제공됩니다.',
        },
      ],
      note: '한 페이지만으로도 제한을 넘는 페이지는 기준에서 벗어난 자기만의 부분이 되며 요약에 표시됩니다. 그런 경우에는 압축 등으로 그 페이지를 따로 가볍게 만들어야 합니다.',
    },
    ru: {
      titre: 'Как разделить PDF по размеру, шаг за шагом',
      intro:
        'Этот инструмент разрезает документ на несколько частей, каждая из которых укладывается в выбранный вами лимит веса, — полезно для вложения в электронное письмо или портала подачи.',
      steps: [
        {
          titre: 'Перетащите ваш PDF',
          texte: 'Перетащите файл в область загрузки или нажмите, чтобы выбрать его.',
        },
        {
          titre: 'Выберите максимальный размер одной части',
          texte: 'Готовое значение 5, 10, 20 или 25 МБ либо произвольное значение в числовом поле.',
        },
        {
          titre: 'Нажмите «Разделить по размеру»',
          texte:
            'Для каждой части VellumPDF ищет наибольшее число последовательных страниц, при котором реально экспортированный файл остаётся под лимитом, — размер измеряется, а не оценивается.',
        },
        {
          titre: 'Скачайте архив',
          texte: 'Части поставляются в ZIP-файле со сводкой страниц и веса каждой.',
        },
      ],
      note: 'Отдельная страница, которая сама по себе уже превышает лимит, образует собственную часть сверх нормы и остаётся отмеченной в сводке: её нужно облегчить отдельно, например сжатием.',
    },
    zh: {
      titre: '如何按大小拆分 PDF，一步一步来',
      intro:
        '这个工具会把文档切分成若干部分，每一部分都在您选择的大小限制之内——适用于电子邮件附件或提交门户。',
      steps: [
        {
          titre: '放入您的 PDF',
          texte: '把文件拖入放置区，或点击选择它。',
        },
        {
          titre: '选择每个部分的最大大小',
          texte: '可选 5、10、20 或 25 MB 的预设，也可以在数字输入框中填写任意值。',
        },
        {
          titre: '点击“按大小拆分”',
          texte:
            'VellumPDF 会为每个部分，找出实际导出的文件仍在限制之内的最大连续页数——大小是测量出来的，而不是估算的。',
        },
        {
          titre: '下载压缩包',
          texte: '各个部分会放在一个 ZIP 文件中交付，并附有每个部分的页数和大小汇总。',
        },
      ],
      note: '如果有一页单独就已超出限制，它会自成一个部分，超出规格，并在汇总中被标出：这时需要另行为它瘦身，例如使用压缩。',
    },
    pl: {
      titre: 'Jak podzielić plik PDF według rozmiaru, krok po kroku',
      intro:
        'To narzędzie tnie dokument na kilka części, z których każda pozostaje poniżej limitu wagi wybranego przez Ciebie — przydatne dla załącznika e-mail albo portalu wysyłki.',
      steps: [
        {
          titre: 'Upuść swój plik PDF',
          texte: 'Przeciągnij plik do strefy upuszczania albo kliknij, aby go wybrać.',
        },
        {
          titre: 'Wybierz maksymalny rozmiar części',
          texte: 'Predefiniowana wartość 5, 10, 20 lub 25 MB, albo dowolna wartość w polu liczbowym.',
        },
        {
          titre: 'Kliknij „Podziel według rozmiaru”',
          texte:
            'VellumPDF szuka, dla każdej części, największej liczby kolejnych stron, których faktycznie wyeksportowany plik pozostaje poniżej limitu — rozmiar jest mierzony, a nie szacowany.',
        },
        {
          titre: 'Pobierz plik',
          texte: 'Części są dostarczane w pliku ZIP, z podsumowaniem stron i wagi każdej z nich.',
        },
      ],
      note: 'Pojedyncza strona, która już sama przekracza limit, tworzy swoją własną, nietypową część i jest sygnalizowana w podsumowaniu: trzeba wtedy zmniejszyć jej wagę osobno, na przykład kompresją.',
    },
    tr: {
      titre: 'Bir PDF boyuta göre adım adım nasıl bölünür',
      intro:
        'Bu araç, bir belgeyi, sizin seçtiğiniz bir ağırlık sınırının her biri altında kalan birkaç parçaya böler — bir e-posta eki veya bir yükleme portalı için kullanışlıdır.',
      steps: [
        {
          titre: 'PDF’inizi bırakın',
          texte: 'Dosyayı bırakma alanına sürükleyin, ya da seçmek için tıklayın.',
        },
        {
          titre: 'Parça başına azami boyutu seçin',
          texte: '5, 10, 20 ya da 25 MB’lık önceden tanımlı bir değer, ya da sayı alanında serbest bir değer.',
        },
        {
          titre: '«Boyuta göre böl»e tıklayın',
          texte:
            'VellumPDF, her parça için, gerçekte dışa aktarılan dosyası sınırın altında kalan en fazla sayıda ardışık sayfayı arar — boyut tahmin edilmez, ölçülür.',
        },
        {
          titre: 'Arşivi indirin',
          texte: 'Parçalar, her birinin sayfa sayısı ve ağırlığının bir özetiyle birlikte bir ZIP dosyasında teslim edilir.',
        },
      ],
      note: 'Tek başına zaten sınırı aşan izole bir sayfa, norm dışı kendi parçasını oluşturur ve özette bu şekilde işaretlenir: bu durumda onu ayrıca, örneğin sıkıştırma ile hafifletmek gerekir.',
    },
    id: {
      titre: 'Cara membagi PDF berdasarkan ukuran, langkah demi langkah',
      intro:
        'Alat ini memotong dokumen menjadi beberapa bagian yang masing-masing tetap di bawah batas ukuran pilihan Anda — berguna untuk lampiran e-mail atau portal unggahan.',
      steps: [
        {
          titre: 'Unggah PDF Anda',
          texte:
            'Seret berkas ke area unggah, atau klik untuk memilihnya.',
        },
        {
          titre: 'Pilih ukuran maksimum per bagian',
          texte:
            'Preset 5, 10, 20, atau 25 MB, atau nilai bebas pada kolom angka.',
        },
        {
          titre: 'Klik «Bagi berdasarkan ukuran»',
          texte:
            'VellumPDF mencari, untuk setiap bagian, jumlah halaman berurutan terbanyak yang berkasnya, setelah benar-benar diekspor, tetap di bawah batas — ukurannya diukur, bukan diperkirakan.',
        },
        {
          titre: 'Unduh arsipnya',
          texte:
            'Bagian-bagian tersebut dikirim dalam satu berkas ZIP, dengan ringkasan halaman dan ukuran masing-masing.',
        },
      ],
      note:
        'Halaman tunggal yang sudah melebihi batas dengan sendirinya membentuk bagiannya sendiri, di luar aturan, dan tetap ditandai dalam ringkasan: halaman itu perlu diperkecil secara terpisah, misalnya dengan kompresi.',
    },
    nl: {
      titre: 'Hoe u een PDF splitst op bestandsgrootte, stap voor stap',
      intro:
        'Deze tool knipt een document in meerdere delen die elk onder een door u gekozen gewichtslimiet blijven — handig voor een e-mailbijlage of een uploadportaal.',
      steps: [
        {
          titre: 'Sleep uw PDF hierheen',
          texte:
            'Sleep het bestand naar het invoervak, of klik om het te kiezen.',
        },
        {
          titre: 'Kies de maximale grootte per deel',
          texte:
            'Een vooraf ingestelde waarde van 5, 10, 20 of 25 MB, of een vrije waarde in het numerieke veld.',
        },
        {
          titre: 'Klik op «Splitsen op grootte»',
          texte:
            'VellumPDF zoekt voor elk deel het grootste aantal opeenvolgende pagina’s waarvan het werkelijk geëxporteerde bestand onder de limiet blijft — de grootte wordt gemeten, niet geschat.',
        },
        {
          titre: 'Download het bestand',
          texte:
            'De delen worden geleverd in een ZIP-bestand, met een overzicht van de pagina’s en het gewicht van elk deel.',
        },
      ],
      note:
        'Een afzonderlijke pagina die de limiet alleen al overschrijdt, vormt haar eigen deel, buiten de norm, en wordt in het overzicht gemeld: verlicht deze dan apart, bijvoorbeeld met compressie.',
    },
    vi: {
      titre: 'Cách chia một tệp PDF theo dung lượng, từng bước',
      intro:
        'Công cụ này cắt một tài liệu thành nhiều phần, mỗi phần đều nằm dưới giới hạn dung lượng mà bạn chọn — hữu ích cho một tệp đính kèm email hoặc một cổng nộp hồ sơ.',
      steps: [
        {
          titre: 'Thả tệp PDF của bạn vào',
          texte: 'Kéo tệp vào khu vực thả, hoặc nhấp để chọn.',
        },
        {
          titre: 'Chọn dung lượng tối đa cho mỗi phần',
          texte: 'Một mức đặt sẵn 5, 10, 20 hoặc 25 MB, hoặc một giá trị tự do trong ô số.',
        },
        {
          titre: 'Nhấp vào «Chia theo dung lượng»',
          texte:
            'Với mỗi phần, VellumPDF tìm số trang liên tiếp lớn nhất sao cho tệp xuất ra thực sự vẫn nằm dưới giới hạn — dung lượng được đo trực tiếp, không phải ước tính.',
        },
        {
          titre: 'Tải xuống tệp nén',
          texte: 'Các phần được đóng gói trong một tệp ZIP, kèm bản tổng kết số trang và dung lượng của mỗi phần.',
        },
      ],
      note: 'Một trang đơn lẻ mà tự nó đã vượt quá giới hạn sẽ tạo thành phần riêng của nó, vượt khuôn khổ, và vẫn được đánh dấu trong bản tổng kết: khi đó cần giảm dung lượng riêng cho trang đó, chẳng hạn bằng cách nén.',
    },
  },

  signets: {
    fr: {
      titre: 'Comment ajouter ou modifier les signets d’un PDF, étape par étape',
      intro:
        'Cet outil lit les signets déjà présents dans un PDF et les affiche sous forme de liste modifiable, pour construire ou corriger le plan de navigation du document.',
      steps: [
        {
          titre: 'Déposez votre PDF',
          texte: 'Glissez le fichier ou cliquez pour le choisir. Les signets existants, s’il y en a, apparaissent aussitôt dans la liste.',
        },
        {
          titre: 'Ajoutez un signet',
          texte: 'Cliquez sur « Ajouter un signet » : une nouvelle entrée se place à la fin de la liste, avec un titre et une page cible à renseigner.',
        },
        {
          titre: 'Réglez le titre, la page et le niveau de chaque entrée',
          texte:
            'Le champ de texte porte le titre, le champ numérique la page cible ; les flèches gauche et droite abaissent ou remontent une entrée d’un niveau, pour imbriquer un sous-titre sous un titre.',
        },
        {
          titre: 'Réordonnez la liste si nécessaire',
          texte: 'Les flèches haut et bas déplacent une entrée dans la liste ; la croix la supprime.',
        },
        {
          titre: 'Cliquez sur « Enregistrer les signets »',
          texte: 'VellumPDF réécrit l’arborescence des signets du document et le propose au téléchargement.',
        },
      ],
      note: 'Un titre laissé vide au moment d’enregistrer reprend automatiquement le nom générique « Nouveau signet », pour qu’aucune ligne invisible n’apparaisse dans le volet de navigation.',
    },
    de: {
      titre: 'PDF-Lesezeichen hinzufügen oder bearbeiten: Schritt für Schritt',
      intro:
        'Dieses Werkzeug liest die bereits in einem PDF vorhandenen Lesezeichen aus und zeigt sie als bearbeitbare Liste an, um die Navigationsstruktur des Dokuments aufzubauen oder zu korrigieren.',
      steps: [
        {
          titre: 'Legen Sie Ihr PDF ab',
          texte: 'Ziehen Sie die Datei ab, oder klicken Sie, um sie auszuwählen. Vorhandene Lesezeichen erscheinen sofort in der Liste.',
        },
        {
          titre: 'Fügen Sie ein Lesezeichen hinzu',
          texte: 'Klicken Sie auf «Lesezeichen hinzufügen»: Ein neuer Eintrag wird ans Ende der Liste gesetzt, mit Titel und Zielseite zum Ausfüllen.',
        },
        {
          titre: 'Stellen Sie Titel, Seite und Ebene jedes Eintrags ein',
          texte:
            'Das Textfeld trägt den Titel, das Zahlenfeld die Zielseite; die Pfeile nach links und rechts senken oder heben einen Eintrag um eine Ebene, um einen Untertitel einem Titel unterzuordnen.',
        },
        {
          titre: 'Ordnen Sie die Liste bei Bedarf neu',
          texte: 'Die Pfeile nach oben und unten verschieben einen Eintrag in der Liste; das Kreuz löscht ihn.',
        },
        {
          titre: 'Klicken Sie auf «Lesezeichen speichern»',
          texte: 'VellumPDF schreibt den Lesezeichenbaum des Dokuments neu und stellt ihn zum Download bereit.',
        },
      ],
      note: 'Ein beim Speichern leer gelassener Titel erhält automatisch den generischen Namen «Neues Lesezeichen», damit im Navigationsbereich keine unsichtbare Zeile erscheint.',
    },
    it: {
      titre: 'Come aggiungere o modificare i segnalibri di un PDF, passo dopo passo',
      intro:
        'Questo strumento legge i segnalibri già presenti in un PDF e li mostra come elenco modificabile, per costruire o correggere il piano di navigazione del documento.',
      steps: [
        {
          titre: 'Depositi il Suo PDF',
          texte: 'Trascini il file oppure clicchi per selezionarlo. I segnalibri esistenti, se presenti, compaiono subito nell’elenco.',
        },
        {
          titre: 'Aggiunga un segnalibro',
          texte: 'Clicchi su «Aggiungi un segnalibro»: una nuova voce si colloca in fondo all’elenco, con un titolo e una pagina di destinazione da compilare.',
        },
        {
          titre: 'Regoli titolo, pagina e livello di ogni voce',
          texte:
            'Il campo di testo porta il titolo, il campo numerico la pagina di destinazione; le frecce sinistra e destra abbassano o alzano una voce di un livello, per annidare un sottotitolo sotto un titolo.',
        },
        {
          titre: 'Riordini l’elenco se necessario',
          texte: 'Le frecce su e giù spostano una voce nell’elenco; la crocetta la elimina.',
        },
        {
          titre: 'Clicchi su «Salva i segnalibri»',
          texte: 'VellumPDF riscrive la struttura dei segnalibri del documento e lo propone per lo scaricamento.',
        },
      ],
      note: 'Un titolo lasciato vuoto al momento di salvare riprende automaticamente il nome generico «Nuovo segnalibro», così nel pannello di navigazione non compare alcuna riga invisibile.',
    },
    en: {
      titre: 'How to add or edit a PDF’s bookmarks, step by step',
      intro:
        'This tool reads the bookmarks already present in a PDF and shows them as an editable list, to build or fix the document’s navigation outline.',
      steps: [
        {
          titre: 'Drop your PDF',
          texte: 'Drag the file in, or click to browse for it. Any existing bookmarks appear straight away in the list.',
        },
        {
          titre: 'Add a bookmark',
          texte: 'Click “Add a bookmark”: a new entry is placed at the end of the list, with a title and a target page to fill in.',
        },
        {
          titre: 'Set the title, page and level of each entry',
          texte:
            'The text field holds the title, the number field the target page; the left and right arrows lower or raise an entry by one level, to nest a subheading under a heading.',
        },
        {
          titre: 'Reorder the list if needed',
          texte: 'The up and down arrows move an entry within the list; the cross deletes it.',
        },
        {
          titre: 'Click “Save bookmarks”',
          texte: 'VellumPDF rewrites the document’s bookmark tree and offers it for download.',
        },
      ],
      note: 'A title left empty when you save is automatically replaced with the generic name “New bookmark”, so no invisible line appears in the navigation panel.',
    },
    es: {
      titre: 'Cómo añadir o modificar los marcadores de un PDF, paso a paso',
      intro:
        'Esta herramienta lee los marcadores ya presentes en un PDF y los muestra como una lista editable, para construir o corregir el esquema de navegación del documento.',
      steps: [
        {
          titre: 'Suelte su PDF',
          texte: 'Arrastre el archivo o haga clic para elegirlo. Los marcadores existentes, si los hay, aparecen de inmediato en la lista.',
        },
        {
          titre: 'Añada un marcador',
          texte: 'Haga clic en «Añadir un marcador»: una nueva entrada se coloca al final de la lista, con un título y una página de destino por completar.',
        },
        {
          titre: 'Ajuste el título, la página y el nivel de cada entrada',
          texte:
            'El campo de texto contiene el título, el campo numérico la página de destino; las flechas izquierda y derecha bajan o suben una entrada un nivel, para anidar un subtítulo bajo un título.',
        },
        {
          titre: 'Reordene la lista si es necesario',
          texte: 'Las flechas arriba y abajo desplazan una entrada en la lista; la cruz la elimina.',
        },
        {
          titre: 'Haga clic en «Guardar los marcadores»',
          texte: 'VellumPDF reescribe el árbol de marcadores del documento y lo ofrece para su descarga.',
        },
      ],
      note: 'Un título dejado en blanco al guardar recupera automáticamente el nombre genérico «Nuevo marcador», para que no aparezca ninguna línea invisible en el panel de navegación.',
    },
    pt: {
      titre: 'Como acrescentar ou alterar os marcadores de um PDF, passo a passo',
      intro:
        'Esta ferramenta lê os marcadores já presentes em um PDF e os mostra como uma lista editável, para construir ou corrigir o esquema de navegação do documento.',
      steps: [
        {
          titre: 'Solte o seu PDF',
          texte: 'Arraste o arquivo ou clique para escolhê-lo. Os marcadores existentes, se houver, aparecem na hora na lista.',
        },
        {
          titre: 'Acrescente um marcador',
          texte: 'Clique em «Adicionar um marcador»: uma nova entrada é colocada no fim da lista, com um título e uma página de destino a preencher.',
        },
        {
          titre: 'Ajuste o título, a página e o nível de cada entrada',
          texte:
            'O campo de texto contém o título, o campo numérico a página de destino; as setas para a esquerda e para a direita descem ou sobem uma entrada um nível, para aninhar um subtítulo sob um título.',
        },
        {
          titre: 'Reordene a lista, se necessário',
          texte: 'As setas para cima e para baixo movem uma entrada na lista; o X a exclui.',
        },
        {
          titre: 'Clique em «Salvar os marcadores»',
          texte: 'O VellumPDF reescreve a árvore de marcadores do documento e o oferece para download.',
        },
      ],
      note: 'Um título deixado em branco na hora de salvar recebe automaticamente o nome genérico «Novo marcador», para que nenhuma linha invisível apareça no painel de navegação.',
    },
    hi: {
      titre: 'PDF के बुकमार्क कैसे जोड़ें या बदलें, चरण-दर-चरण',
      intro:
        'यह टूल PDF में पहले से मौजूद बुकमार्क पढ़ता है और उन्हें संपादित करने योग्य सूची के रूप में दिखाता है, दस्तावेज़ का नेविगेशन-ढाँचा बनाने या सुधारने के लिए।',
      steps: [
        {
          titre: 'अपनी PDF छोड़ें',
          texte: 'फ़ाइल खींचें या उसे चुनने के लिए क्लिक करें। मौजूदा बुकमार्क, अगर हों, तुरंत सूची में दिखते हैं।',
        },
        {
          titre: 'एक बुकमार्क जोड़ें',
          texte: '“बुकमार्क जोड़ें” पर क्लिक करें: एक नई प्रविष्टि सूची के अंत में आती है, जिसमें शीर्षक और लक्ष्य पृष्ठ भरना होता है।',
        },
        {
          titre: 'हर प्रविष्टि का शीर्षक, पृष्ठ और स्तर तय करें',
          texte:
            'टेक्स्ट फ़ील्ड में शीर्षक होता है, संख्या वाले फ़ील्ड में लक्ष्य पृष्ठ; बाएँ और दाएँ तीर किसी प्रविष्टि को एक स्तर नीचे या ऊपर ले जाते हैं, किसी शीर्षक के नीचे उप-शीर्षक रखने के लिए।',
        },
        {
          titre: 'ज़रूरत हो तो सूची का क्रम बदलें',
          texte: 'ऊपर और नीचे के तीर किसी प्रविष्टि को सूची में हिलाते हैं; क्रॉस उसे हटा देता है।',
        },
        {
          titre: '“बुकमार्क सहेजें” पर क्लिक करें',
          texte: 'VellumPDF दस्तावेज़ के बुकमार्क का वृक्ष दोबारा लिखता है और उसे डाउनलोड के लिए देता है।',
        },
      ],
      note: 'सहेजते समय खाली छोड़ा गया शीर्षक अपने आप सामान्य नाम “नया बुकमार्क” ले लेता है, ताकि नेविगेशन पैनल में कोई अदृश्य पंक्ति न दिखे।',
    },
    ar: {
      titre: 'كيف تضيف الإشارات المرجعية لملف PDF أو تعدّلها، خطوة بخطوة',
      intro:
        'تقرأ هذه الأداة الإشارات المرجعية الموجودة أصلًا في ملف PDF وتعرضها في قائمة قابلة للتعديل، لبناء خطة التنقل في المستند أو تصحيحها.',
      steps: [
        {
          titre: 'أفلت ملف PDF',
          texte: 'اسحب الملف أو انقر لاختياره. تظهر الإشارات المرجعية الموجودة، إن وُجدت، فورًا في القائمة.',
        },
        {
          titre: 'أضف إشارة مرجعية',
          texte: 'انقر على «إضافة إشارة مرجعية»: يُوضع مدخل جديد في نهاية القائمة، بعنوان وصفحة مستهدفة يجب ملؤهما.',
        },
        {
          titre: 'اضبط عنوان كل مدخل وصفحته ومستواه',
          texte:
            'يحمل حقل النص العنوان، ويحمل الحقل الرقمي الصفحة المستهدفة؛ ويخفض السهمان الأيسر والأيمن مدخلًا بمستوى واحد أو يرفعانه، لتضمين عنوان فرعي تحت عنوان.',
        },
        {
          titre: 'أعد ترتيب القائمة إذا لزم',
          texte: 'ينقل السهمان لأعلى ولأسفل مدخلًا في القائمة؛ وتحذفه العلامة ×.',
        },
        {
          titre: 'انقر على «حفظ الإشارات المرجعية»',
          texte: 'يعيد VellumPDF كتابة شجرة الإشارات المرجعية للمستند ويعرضها للتنزيل.',
        },
      ],
      note: 'يأخذ العنوان المتروك فارغًا لحظة الحفظ تلقائيًا الاسم العام «إشارة مرجعية جديدة»، حتى لا يظهر أي سطر غير مرئي في لوحة التنقل.',
    },
    th: {
      titre: 'วิธีเพิ่มหรือแก้ไขบุ๊กมาร์กของ PDF ทีละขั้นตอน',
      intro:
        'เครื่องมือนี้อ่านบุ๊กมาร์กที่มีอยู่ใน PDF และแสดงเป็นรายการที่แก้ไขได้ เพื่อสร้างหรือแก้โครงร่างการนำทางของเอกสาร',
      steps: [
        {
          titre: 'วาง PDF ของคุณ',
          texte: 'ลากไฟล์มาวาง หรือคลิกเพื่อเลือก บุ๊กมาร์กที่มีอยู่ หากมี จะปรากฏในรายการทันที',
        },
        {
          titre: 'เพิ่มบุ๊กมาร์ก',
          texte: 'คลิก “เพิ่มบุ๊กมาร์ก” รายการใหม่จะอยู่ท้ายรายการ โดยมีชื่อและหน้าปลายทางที่ต้องกรอก',
        },
        {
          titre: 'ตั้งค่าชื่อ หน้า และระดับของแต่ละรายการ',
          texte:
            'ช่องข้อความใส่ชื่อ ช่องตัวเลขใส่หน้าปลายทาง ลูกศรซ้ายและขวาลดหรือเลื่อนรายการขึ้นหนึ่งระดับ เพื่อซ้อนหัวเรื่องรองไว้ใต้หัวเรื่อง',
        },
        {
          titre: 'จัดลำดับรายการใหม่หากจำเป็น',
          texte: 'ลูกศรขึ้นและลงย้ายรายการในรายการ กากบาทลบรายการ',
        },
        {
          titre: 'คลิก “บันทึกบุ๊กมาร์ก”',
          texte: 'VellumPDF เขียนโครงสร้างต้นไม้ของบุ๊กมาร์กของเอกสารใหม่ และให้ดาวน์โหลด',
        },
      ],
      note: 'ชื่อที่เว้นว่างไว้ตอนบันทึกจะใช้ชื่อทั่วไป “บุ๊กมาร์กใหม่” โดยอัตโนมัติ เพื่อไม่ให้มีบรรทัดที่มองไม่เห็นปรากฏในแผงนำทาง',
    },
    ja: {
      titre: 'PDFのしおりを追加または変更する手順',
      intro:
        'このツールは、PDFにすでにあるしおりを読み取り、編集できる一覧として示します。ドキュメントの移動用の構成を、作ったり、直したりするためです。',
      steps: [
        {
          titre: 'PDFをドロップする',
          texte: 'ファイルをドラッグするか、クリックして選びます。既存のしおりがあれば、すぐに一覧に表示されます。',
        },
        {
          titre: 'しおりを追加する',
          texte: '「しおりを追加」をクリックします。新しい項目が、一覧の末尾に置かれ、タイトルと移動先のページを入力します。',
        },
        {
          titre: '各項目のタイトル、ページ、階層を調整する',
          texte:
            'テキストの欄にはタイトル、数値の欄には移動先のページを入力します。左右の矢印で、項目を1階層、下げたり上げたりして、見出しの下に小見出しを入れ子にできます。',
        },
        {
          titre: '必要なら、一覧を並べ替える',
          texte: '上下の矢印で、一覧の中の項目を動かします。×印で削除します。',
        },
        {
          titre: '「しおりを保存」をクリックする',
          texte: 'VellumPDFが、ドキュメントのしおりのツリーを書き直し、ダウンロードできるようにします。',
        },
      ],
      note: '保存するときにタイトルが空のままの項目には、「新しいしおり」という一般的な名前が自動で付き、移動用のパネルに、見えない行が現れないようにします。',
    },
    uk: {
      titre: 'Як додати чи змінити закладки PDF, крок за кроком',
      intro:
        'Цей інструмент читає закладки, що вже є в PDF, і показує їх як список, придатний для редагування, щоб побудувати чи виправити план навігації документа.',
      steps: [
        {
          titre: 'Перетягніть Ваш PDF',
          texte: 'Перетягніть файл або натисніть, щоб його вибрати. Наявні закладки, якщо вони є, зʼявляються одразу в списку.',
        },
        {
          titre: 'Додайте закладку',
          texte: 'Натисніть «Додати закладку»: новий запис розміщується в кінці списку, із заголовком і цільовою сторінкою, які треба вказати.',
        },
        {
          titre: 'Налаштуйте заголовок, сторінку та рівень кожного запису',
          texte:
            'Текстове поле містить заголовок, числове поле цільову сторінку; стрілки ліворуч і праворуч опускають чи піднімають запис на рівень, щоб вкласти підзаголовок під заголовок.',
        },
        {
          titre: 'За потреби змініть порядок списку',
          texte: 'Стрілки вгору й вниз переміщують запис у списку; хрестик його видаляє.',
        },
        {
          titre: 'Натисніть «Зберегти закладки»',
          texte: 'VellumPDF перезаписує дерево закладок документа й пропонує його до завантаження.',
        },
      ],
      note: 'Заголовок, залишений порожнім під час збереження, автоматично отримує загальну назву «Нова закладка», щоб у панелі навігації не зʼявлялося жодного невидимого рядка.',
    },
    ko: {
      titre: 'PDF의 책갈피를 추가하거나 수정하는 방법, 단계별 안내',
      intro:
        '이 도구는 PDF에 이미 있는 책갈피를 읽어 편집할 수 있는 목록으로 보여 주므로, 문서의 탐색 구조를 만들거나 고칠 수 있습니다.',
      steps: [
        {
          titre: 'PDF를 놓으세요',
          texte: '파일을 끌어다 놓거나 클릭하여 선택하세요. 기존 책갈피가 있다면 목록에 바로 나타납니다.',
        },
        {
          titre: '책갈피를 추가하세요',
          texte: '「책갈피 추가」를 클릭하세요. 제목과 이동할 페이지를 채울 새 항목이 목록 끝에 놓입니다.',
        },
        {
          titre: '각 항목의 제목, 페이지, 단계를 조정하세요',
          texte:
            '텍스트 입력란에는 제목이, 숫자 입력란에는 이동할 페이지가 들어갑니다. 왼쪽과 오른쪽 화살표는 항목을 한 단계 내리거나 올려, 제목 아래에 소제목을 넣을 수 있게 합니다.',
        },
        {
          titre: '필요하면 목록의 순서를 바꾸세요',
          texte: '위/아래 화살표는 목록에서 항목을 옮기고, X는 삭제합니다.',
        },
        {
          titre: '「책갈피 저장」을 클릭하세요',
          texte: 'VellumPDF가 문서의 책갈피 트리를 다시 써서 내려받을 수 있게 합니다.',
        },
      ],
      note: '저장할 때 비어 있는 제목에는 자동으로 「새 책갈피」라는 일반 이름이 붙어, 탐색 패널에 보이지 않는 줄이 나타나지 않습니다.',
    },
    ru: {
      titre: 'Как добавить или изменить закладки PDF, шаг за шагом',
      intro:
        'Этот инструмент читает закладки, уже имеющиеся в PDF, и показывает их в виде редактируемого списка, чтобы составить или исправить план навигации по документу.',
      steps: [
        {
          titre: 'Перетащите ваш PDF',
          texte: 'Перетащите файл или нажмите, чтобы выбрать его. Имеющиеся закладки, если они есть, сразу появляются в списке.',
        },
        {
          titre: 'Добавьте закладку',
          texte: 'Нажмите «Добавить закладку»: новый пункт встаёт в конец списка, и для него нужно указать название и целевую страницу.',
        },
        {
          titre: 'Настройте название, страницу и уровень каждого пункта',
          texte:
            'Текстовое поле содержит название, числовое поле — целевую страницу; стрелки влево и вправо понижают или повышают пункт на один уровень, чтобы вложить подзаголовок под заголовок.',
        },
        {
          titre: 'При необходимости измените порядок списка',
          texte: 'Стрелки вверх и вниз перемещают пункт по списку; крестик удаляет его.',
        },
        {
          titre: 'Нажмите «Сохранить закладки»',
          texte: 'VellumPDF переписывает дерево закладок документа и предлагает его для скачивания.',
        },
      ],
      note: 'Название, оставленное пустым при сохранении, автоматически получает общее имя «Новая закладка», чтобы на панели навигации не появлялось невидимых строк.',
    },
    zh: {
      titre: '如何添加或修改 PDF 的书签，一步一步来',
      intro:
        '这个工具会读取 PDF 中已有的书签，并以可编辑列表的形式显示出来，用来建立或更正文档的导航大纲。',
      steps: [
        {
          titre: '放入您的 PDF',
          texte: '拖入文件，或点击选择它。已有的书签（如果有的话）会立刻出现在列表中。',
        },
        {
          titre: '添加一个书签',
          texte: '点击“添加书签”：一个新条目会放在列表的末尾，需要填写标题和目标页。',
        },
        {
          titre: '设置每个条目的标题、页码和层级',
          texte:
            '文本框填写标题，数字框填写目标页；左右箭头可以把一个条目降低或提升一级，从而把子标题嵌套在标题之下。',
        },
        {
          titre: '如有需要，重新排列列表',
          texte: '上下箭头会在列表中移动一个条目；叉号会把它删除。',
        },
        {
          titre: '点击“保存书签”',
          texte: 'VellumPDF 会重写文档的书签树状结构，并提供下载。',
        },
      ],
      note: '保存时标题如果留空，会自动采用通用名称“新书签”，这样导航窗格中就不会出现看不见的空行。',
    },
    pl: {
      titre: 'Jak dodać lub zmienić zakładki pliku PDF, krok po kroku',
      intro:
        'To narzędzie odczytuje zakładki już obecne w pliku PDF i pokazuje je jako edytowalną listę, aby zbudować lub poprawić schemat nawigacji dokumentu.',
      steps: [
        {
          titre: 'Upuść swój plik PDF',
          texte: 'Przeciągnij plik albo kliknij, aby go wybrać. Istniejące zakładki, jeśli są, od razu pojawiają się na liście.',
        },
        {
          titre: 'Dodaj zakładkę',
          texte: 'Kliknij „Dodaj zakładkę”: nowa pozycja zostaje umieszczona na końcu listy, z tytułem i stroną docelową do uzupełnienia.',
        },
        {
          titre: 'Dostosuj tytuł, stronę i poziom każdej pozycji',
          texte:
            'Pole tekstowe zawiera tytuł, pole liczbowe stronę docelową; strzałki w lewo i w prawo obniżają lub podnoszą pozycję o poziom, aby zagnieździć podtytuł pod tytułem.',
        },
        {
          titre: 'W razie potrzeby zmień kolejność listy',
          texte: 'Strzałki w górę i w dół przenoszą pozycję na liście; X ją usuwa.',
        },
        {
          titre: 'Kliknij „Zapisz zakładki”',
          texte: 'VellumPDF przepisuje drzewo zakładek dokumentu i udostępnia je do pobrania.',
        },
      ],
      note: 'Tytuł pozostawiony pusty w momencie zapisu automatycznie otrzymuje ogólną nazwę „Nowa zakładka”, aby żaden niewidoczny wiersz nie pojawił się w panelu nawigacji.',
    },
    tr: {
      titre: 'Bir PDF’in yer imleri adım adım nasıl eklenir veya değiştirilir',
      intro:
        'Bu araç, bir PDF’te zaten bulunan yer imlerini okur ve bunları, belgenin gezinme şemasını oluşturmak ya da düzeltmek için düzenlenebilir bir liste olarak gösterir.',
      steps: [
        {
          titre: 'PDF’inizi bırakın',
          texte: 'Dosyayı sürükleyin ya da seçmek için tıklayın. Varsa mevcut yer imleri hemen listede görünür.',
        },
        {
          titre: 'Bir yer imi ekleyin',
          texte: '«Yer imi ekle»ye tıklayın: listenin sonuna, doldurulacak bir başlık ve hedef sayfayla yeni bir girdi yerleştirilir.',
        },
        {
          titre: 'Her girdinin başlığını, sayfasını ve düzeyini ayarlayın',
          texte:
            'Metin alanı başlığı, sayı alanı hedef sayfayı içerir; sola ve sağa oklar, bir alt başlığı bir başlığın altına yerleştirmek için, girdiyi bir düzey aşağı ya da yukarı taşır.',
        },
        {
          titre: 'Gerekirse listeyi yeniden sıralayın',
          texte: 'Yukarı ve aşağı oklar bir girdiyi listede taşır; X ise onu siler.',
        },
        {
          titre: '«Yer imlerini kaydet»e tıklayın',
          texte: 'VellumPDF, belgenin yer imi ağacını yeniden yazar ve indirmeye sunar.',
        },
      ],
      note: 'Kaydetme sırasında boş bırakılan bir başlık, otomatik olarak «Yeni yer imi» genel adını alır, böylece gezinme panelinde görünmez hiçbir satır kalmaz.',
    },
    id: {
      titre: 'Cara menambah atau mengubah markah PDF, langkah demi langkah',
      intro:
        'Alat ini membaca markah yang sudah ada dalam PDF dan menampilkannya sebagai daftar yang dapat diedit, untuk membangun atau memperbaiki peta navigasi dokumen.',
      steps: [
        {
          titre: 'Unggah PDF Anda',
          texte:
            'Seret berkas atau klik untuk memilihnya. Markah yang sudah ada, jika ada, langsung muncul dalam daftar.',
        },
        {
          titre: 'Tambahkan sebuah markah',
          texte:
            'Klik «Tambahkan markah»: entri baru ditempatkan di akhir daftar, dengan judul dan halaman tujuan yang perlu diisi.',
        },
        {
          titre: 'Atur judul, halaman, dan tingkat setiap entri',
          texte:
            'Kolom teks memuat judulnya, kolom angka halaman tujuannya; panah kiri dan kanan menurunkan atau menaikkan tingkat sebuah entri, untuk menyarangkan subjudul di bawah judul.',
        },
        {
          titre: 'Susun ulang daftar jika perlu',
          texte:
            'Panah atas dan bawah memindahkan sebuah entri dalam daftar; tanda silang menghapusnya.',
        },
        {
          titre: 'Klik «Simpan markah»',
          texte:
            'VellumPDF menulis ulang struktur markah dokumen dan menawarkannya untuk diunduh.',
        },
      ],
      note:
        'Judul yang dibiarkan kosong saat disimpan secara otomatis diisi dengan nama generik «Markah baru», agar tidak ada baris tak terlihat yang muncul pada panel navigasi.',
    },
    nl: {
      titre: 'Hoe u de bladwijzers van een PDF toevoegt of wijzigt, stap voor stap',
      intro:
        'Deze tool leest de bladwijzers die al in een PDF aanwezig zijn en toont ze als een bewerkbare lijst, om de navigatiestructuur van het document op te bouwen of te corrigeren.',
      steps: [
        {
          titre: 'Sleep uw PDF hierheen',
          texte:
            'Sleep het bestand of klik om het te kiezen. De bestaande bladwijzers, indien aanwezig, verschijnen meteen in de lijst.',
        },
        {
          titre: 'Voeg een bladwijzer toe',
          texte:
            'Klik op «Een bladwijzer toevoegen»: er wordt een nieuwe regel onderaan de lijst geplaatst, met een titel en een doelpagina om in te vullen.',
        },
        {
          titre: 'Pas de titel, de pagina en het niveau van elke regel aan',
          texte:
            'Het tekstveld bevat de titel, het numerieke veld de doelpagina; de pijlen naar links en rechts verlagen of verhogen een regel één niveau, om een subtitel onder een titel te nestelen.',
        },
        {
          titre: 'Herorden de lijst, indien nodig',
          texte:
            'De pijlen omhoog en omlaag verplaatsen een regel in de lijst; het kruisje verwijdert ze.',
        },
        {
          titre: 'Klik op «Bladwijzers opslaan»',
          texte:
            'VellumPDF herschrijft de bladwijzerstructuur van het document en biedt deze aan om te downloaden.',
        },
      ],
      note:
        'Een titel die bij het opslaan leeg is gelaten, krijgt automatisch de algemene naam «Nieuwe bladwijzer», zodat er geen onzichtbare regel in het navigatiepaneel verschijnt.',
    },
    vi: {
      titre: 'Cách thêm hoặc chỉnh sửa dấu trang của một tệp PDF, từng bước',
      intro:
        'Công cụ này đọc các dấu trang đã có sẵn trong một tệp PDF và hiển thị chúng dưới dạng danh sách có thể chỉnh sửa, để xây dựng hoặc sửa lại sơ đồ điều hướng của tài liệu.',
      steps: [
        {
          titre: 'Thả tệp PDF của bạn vào',
          texte: 'Kéo tệp vào hoặc nhấp để chọn. Các dấu trang đã có, nếu có, sẽ hiện ngay trong danh sách.',
        },
        {
          titre: 'Thêm một dấu trang',
          texte: 'Nhấp vào «Thêm dấu trang»: một mục mới được đặt ở cuối danh sách, kèm một tiêu đề và một trang đích để điền vào.',
        },
        {
          titre: 'Chỉnh tiêu đề, trang và cấp độ của từng mục',
          texte:
            'Ô văn bản chứa tiêu đề, ô số chứa trang đích; các mũi tên trái và phải hạ xuống hoặc nâng lên một cấp cho mục đó, để lồng một tiêu đề phụ vào bên dưới một tiêu đề chính.',
        },
        {
          titre: 'Sắp xếp lại danh sách nếu cần',
          texte: 'Các mũi tên lên và xuống di chuyển một mục trong danh sách; dấu X sẽ xóa mục đó.',
        },
        {
          titre: 'Nhấp vào «Lưu dấu trang»',
          texte: 'VellumPDF viết lại cây dấu trang của tài liệu và cung cấp tệp đó để tải xuống.',
        },
      ],
      note: 'Một tiêu đề bị để trống khi lưu sẽ tự động nhận tên chung chung «Dấu trang mới», để không có dòng nào vô hình xuất hiện trong bảng điều hướng.',
    },
  },

  'table-des-matieres': {
    fr: {
      titre: 'Comment créer une table des matières dans un PDF, étape par étape',
      intro:
        'Cet outil détecte automatiquement les titres d’un document à partir de sa mise en page, puis les transforme en signets — avec, en option, une page de sommaire imprimée.',
      steps: [
        {
          titre: 'Déposez votre PDF',
          texte: 'Glissez le fichier ou cliquez pour le choisir. L’analyse des titres démarre aussitôt.',
        },
        {
          titre: 'Relisez la hiérarchie proposée',
          texte:
            'Chaque titre détecté apparaît avec son niveau, à corriger avant d’enregistrer : la détection se fie à la taille des polices et à la numérotation, pas à une lecture du sens du document.',
        },
        {
          titre: 'Corrigez, ajoutez ou supprimez des entrées',
          texte:
            'Le titre et la page cible se modifient dans les champs, les flèches gauche et droite changent le niveau d’imbrication, et « Ajouter une entrée » complète la liste à la main.',
        },
        {
          titre: 'Choisissez d’insérer une page de sommaire imprimée',
          texte:
            'En plus des signets cliquables, cette option ajoute au début du document une page listant chaque titre avec son numéro de page réel.',
        },
        {
          titre: 'Cliquez sur « Créer la table des matières »',
          texte: 'VellumPDF écrit l’arborescence des signets, insère la page de sommaire si elle a été choisie, et propose le résultat au téléchargement.',
        },
      ],
      note: 'Un document sans signal net — un scan non reconnu, une mise en page atypique — part d’une liste vide : ajoutez alors les entrées à la main, comme dans l’outil « Signets ».',
    },
    de: {
      titre: 'PDF-Inhaltsverzeichnis erstellen: Schritt für Schritt',
      intro:
        'Dieses Werkzeug erkennt die Titel eines Dokuments automatisch anhand seines Layouts und wandelt sie in Lesezeichen um — mit der Option, zusätzlich eine gedruckte Inhaltsverzeichnisseite einzufügen.',
      steps: [
        {
          titre: 'Legen Sie Ihr PDF ab',
          texte: 'Ziehen Sie die Datei ab, oder klicken Sie, um sie auszuwählen. Die Titelanalyse beginnt sofort.',
        },
        {
          titre: 'Prüfen Sie die vorgeschlagene Hierarchie',
          texte:
            'Jeder erkannte Titel erscheint mit seiner Ebene, vor dem Speichern zu korrigieren: Die Erkennung stützt sich auf Schriftgrösse und Nummerierung, nicht auf ein Verständnis des Dokumentinhalts.',
        },
        {
          titre: 'Korrigieren, ergänzen oder löschen Sie Einträge',
          texte:
            'Titel und Zielseite ändern Sie in den Feldern, die Pfeile nach links und rechts ändern die Verschachtelungsebene, und «Eintrag hinzufügen» ergänzt die Liste von Hand.',
        },
        {
          titre: 'Wählen Sie, ob eine gedruckte Inhaltsverzeichnisseite eingefügt wird',
          texte:
            'Zusätzlich zu den klickbaren Lesezeichen fügt diese Option am Dokumentanfang eine Seite ein, die jeden Titel mit seiner tatsächlichen Seitenzahl auflistet.',
        },
        {
          titre: 'Klicken Sie auf «Inhaltsverzeichnis erstellen»',
          texte: 'VellumPDF schreibt den Lesezeichenbaum, fügt bei Bedarf die Inhaltsverzeichnisseite ein und stellt das Ergebnis zum Download bereit.',
        },
      ],
      note: 'Ein Dokument ohne klares Signal — ein nicht erkannter Scan, ein ungewöhnliches Layout — startet mit einer leeren Liste: Fügen Sie die Einträge dann von Hand hinzu, wie im Werkzeug «Lesezeichen».',
    },
    it: {
      titre: 'Come creare un sommario in un PDF, passo dopo passo',
      intro:
        'Questo strumento rileva automaticamente i titoli di un documento a partire dalla sua impaginazione, poi li trasforma in segnalibri — con, in opzione, una pagina di sommario stampata.',
      steps: [
        {
          titre: 'Depositi il Suo PDF',
          texte: 'Trascini il file oppure clicchi per selezionarlo. L’analisi dei titoli inizia subito.',
        },
        {
          titre: 'Rilegga la gerarchia proposta',
          texte:
            'Ogni titolo rilevato appare con il suo livello, da correggere prima di salvare: il rilevamento si basa sulla dimensione dei caratteri e sulla numerazione, non sulla comprensione del contenuto del documento.',
        },
        {
          titre: 'Corregga, aggiunga o elimini voci',
          texte:
            'Titolo e pagina di destinazione si modificano nei campi, le frecce sinistra e destra cambiano il livello di annidamento, e «Aggiungi una voce» completa l’elenco a mano.',
        },
        {
          titre: 'Scelga se inserire una pagina di sommario stampata',
          texte:
            'Oltre ai segnalibri cliccabili, questa opzione aggiunge all’inizio del documento una pagina che elenca ogni titolo con il suo numero di pagina reale.',
        },
        {
          titre: 'Clicchi su «Crea il sommario»',
          texte: 'VellumPDF scrive la struttura dei segnalibri, inserisce la pagina di sommario se scelta, e propone il risultato per lo scaricamento.',
        },
      ],
      note: 'Un documento senza segnali netti — una scansione non riconosciuta, un’impaginazione atipica — parte da un elenco vuoto: aggiunga allora le voci a mano, come nello strumento «Segnalibri».',
    },
    en: {
      titre: 'How to create a table of contents in a PDF, step by step',
      intro:
        'This tool automatically detects a document’s headings from its layout, then turns them into bookmarks — with the option of adding a printed contents page.',
      steps: [
        {
          titre: 'Drop your PDF',
          texte: 'Drag the file in, or click to browse for it. Heading analysis starts right away.',
        },
        {
          titre: 'Review the suggested hierarchy',
          texte:
            'Each detected heading appears with its level, to correct before saving: detection relies on font size and numbering, not on understanding what the document means.',
        },
        {
          titre: 'Fix, add or delete entries',
          texte:
            'Title and target page are edited in the fields, the left and right arrows change the nesting level, and “Add an entry” fills the list in by hand.',
        },
        {
          titre: 'Choose whether to insert a printed contents page',
          texte:
            'On top of the clickable bookmarks, this option adds a page at the start of the document listing each heading with its actual page number.',
        },
        {
          titre: 'Click “Create the table of contents”',
          texte: 'VellumPDF writes the bookmark tree, inserts the contents page if chosen, and offers the result for download.',
        },
      ],
      note: 'A document with no clear signal — an unrecognized scan, an unusual layout — starts from an empty list: add the entries by hand then, as in the “Bookmarks” tool.',
    },
    es: {
      titre: 'Cómo crear una tabla de contenido en un PDF, paso a paso',
      intro:
        'Esta herramienta detecta automáticamente los títulos de un documento a partir de su maquetación, y los convierte en marcadores — con, opcionalmente, una página de sumario impresa.',
      steps: [
        {
          titre: 'Suelte su PDF',
          texte: 'Arrastre el archivo o haga clic para elegirlo. El análisis de los títulos comienza de inmediato.',
        },
        {
          titre: 'Revise la jerarquía propuesta',
          texte:
            'Cada título detectado aparece con su nivel, que puede corregir antes de guardar: la detección se basa en el tamaño de las fuentes y en la numeración, no en la comprensión del sentido del documento.',
        },
        {
          titre: 'Corrija, añada o elimine entradas',
          texte:
            'El título y la página de destino se modifican en los campos, las flechas izquierda y derecha cambian el nivel de anidamiento, y «Añadir una entrada» completa la lista a mano.',
        },
        {
          titre: 'Elija si insertar una página de sumario impresa',
          texte:
            'Además de los marcadores en los que se puede hacer clic, esta opción añade al inicio del documento una página que enumera cada título con su número de página real.',
        },
        {
          titre: 'Haga clic en «Crear la tabla de contenido»',
          texte: 'VellumPDF escribe el árbol de marcadores, inserta la página de sumario si se ha elegido, y ofrece el resultado para su descarga.',
        },
      ],
      note: 'Un documento sin señales claras — un escaneo no reconocido, una maquetación atípica — parte de una lista vacía: en ese caso, añada las entradas a mano, como en la herramienta «Marcadores».',
    },
    pt: {
      titre: 'Como criar um sumário em um PDF, passo a passo',
      intro:
        'Esta ferramenta detecta automaticamente os títulos de um documento a partir da diagramação e os transforma em marcadores — com, opcionalmente, uma página de sumário impressa.',
      steps: [
        {
          titre: 'Solte o seu PDF',
          texte: 'Arraste o arquivo ou clique para escolhê-lo. A análise dos títulos começa na hora.',
        },
        {
          titre: 'Revise a hierarquia proposta',
          texte:
            'Cada título detectado aparece com o nível, que você pode corrigir antes de salvar: a detecção se baseia no tamanho das fontes e na numeração, não na compreensão do sentido do documento.',
        },
        {
          titre: 'Corrija, acrescente ou exclua entradas',
          texte:
            'O título e a página de destino são alterados nos campos, as setas para a esquerda e para a direita mudam o nível de aninhamento, e «Adicionar uma entrada» completa a lista à mão.',
        },
        {
          titre: 'Escolha se insere uma página de sumário impressa',
          texte:
            'Além dos marcadores clicáveis, esta opção acrescenta no início do documento uma página que lista cada título com o número de página real.',
        },
        {
          titre: 'Clique em «Criar o sumário»',
          texte: 'O VellumPDF escreve a árvore de marcadores, insere a página de sumário se ela tiver sido escolhida e oferece o resultado para download.',
        },
      ],
      note: 'Um documento sem sinais claros — uma digitalização não reconhecida, uma diagramação atípica — parte de uma lista vazia: nesse caso, acrescente as entradas à mão, como na ferramenta «Marcadores e sumário».',
    },
    hi: {
      titre: 'PDF में विषय-सूची कैसे बनाएँ, चरण-दर-चरण',
      intro:
        'यह टूल दस्तावेज़ के शीर्षक उसके लेआउट से अपने आप पहचानता है, फिर उन्हें बुकमार्क में बदलता है — वैकल्पिक रूप से एक छपे हुए विषय-सूची पृष्ठ के साथ।',
      steps: [
        {
          titre: 'अपनी PDF छोड़ें',
          texte: 'फ़ाइल खींचें या उसे चुनने के लिए क्लिक करें। शीर्षकों का विश्लेषण तुरंत शुरू हो जाता है।',
        },
        {
          titre: 'सुझाया गया पदानुक्रम दोबारा पढ़ें',
          texte:
            'हर पहचाना गया शीर्षक अपने स्तर के साथ दिखता है, जिसे सहेजने से पहले सुधारना होता है: पहचान फ़ॉन्ट के आकार और क्रमांक पर टिकी है, दस्तावेज़ के अर्थ को पढ़ने पर नहीं।',
        },
        {
          titre: 'प्रविष्टियाँ सुधारें, जोड़ें या हटाएँ',
          texte:
            'शीर्षक और लक्ष्य पृष्ठ फ़ील्ड में बदले जाते हैं, बाएँ और दाएँ तीर नेस्टिंग का स्तर बदलते हैं, और “प्रविष्टि जोड़ें” सूची को हाथ से पूरा करता है।',
        },
        {
          titre: 'छपा हुआ विषय-सूची पृष्ठ जोड़ना चुनें',
          texte:
            'क्लिक करने योग्य बुकमार्क के अलावा, यह विकल्प दस्तावेज़ की शुरुआत में एक ऐसा पृष्ठ जोड़ता है जिसमें हर शीर्षक अपने असली पृष्ठ नंबर के साथ सूचीबद्ध होता है।',
        },
        {
          titre: '“विषय-सूची बनाएँ” पर क्लिक करें',
          texte: 'VellumPDF बुकमार्क का वृक्ष लिखता है, अगर चुना गया हो तो विषय-सूची पृष्ठ जोड़ता है, और नतीजा डाउनलोड के लिए देता है।',
        },
      ],
      note: 'जिस दस्तावेज़ में कोई साफ़ संकेत न हो — बिना पहचाना स्कैन, अनोखा लेआउट — वह खाली सूची से शुरू होता है: तब “बुकमार्क और विषय-सूची” टूल की तरह प्रविष्टियाँ हाथ से जोड़ें।',
    },
    ar: {
      titre: 'كيف تنشئ جدول محتويات في ملف PDF، خطوة بخطوة',
      intro:
        'تكتشف هذه الأداة تلقائيًا عناوين مستند انطلاقًا من تنسيقه، ثم تحوّلها إلى إشارات مرجعية — مع صفحة فهرس مطبوعة اختيارية.',
      steps: [
        {
          titre: 'أفلت ملف PDF',
          texte: 'اسحب الملف أو انقر لاختياره. يبدأ تحليل العناوين فورًا.',
        },
        {
          titre: 'أعد قراءة التسلسل الهرمي المقترح',
          texte:
            'يظهر كل عنوان مكتشف بمستواه، لتصحيحه قبل الحفظ: فالاكتشاف يعتمد على حجم الخطوط والترقيم، لا على قراءة لمعنى المستند.',
        },
        {
          titre: 'صحّح مداخل أو أضفها أو احذفها',
          texte:
            'يُعدَّل العنوان والصفحة المستهدفة في الحقول، ويغيّر السهمان الأيسر والأيمن مستوى التداخل، وتكمل «إضافة مدخل» القائمة يدويًا.',
        },
        {
          titre: 'اختر إدراج صفحة فهرس مطبوعة',
          texte:
            'إضافة إلى الإشارات المرجعية القابلة للنقر، يضيف هذا الخيار في بداية المستند صفحة تسرد كل عنوان مع رقم صفحته الفعلي.',
        },
        {
          titre: 'انقر على «إنشاء جدول المحتويات»',
          texte: 'يكتب VellumPDF شجرة الإشارات المرجعية، ويُدرج صفحة الفهرس إذا اخترتها، ويعرض النتيجة للتنزيل.',
        },
      ],
      note: 'المستند الذي لا إشارة واضحة فيه — مسح ضوئي غير متعرَّف عليه، أو تنسيق غير معتاد — ينطلق من قائمة فارغة: فأضف المداخل يدويًا، كما في أداة «الإشارات المرجعية والفهرس».',
    },
    th: {
      titre: 'วิธีสร้างสารบัญใน PDF ทีละขั้นตอน',
      intro:
        'เครื่องมือนี้ตรวจจับหัวเรื่องของเอกสารโดยอัตโนมัติจากการจัดหน้า แล้วเปลี่ยนเป็นบุ๊กมาร์ก พร้อมตัวเลือกให้มีหน้าสารบัญที่พิมพ์ได้',
      steps: [
        {
          titre: 'วาง PDF ของคุณ',
          texte: 'ลากไฟล์มาวาง หรือคลิกเพื่อเลือก การวิเคราะห์หัวเรื่องเริ่มทันที',
        },
        {
          titre: 'ตรวจทานลำดับชั้นที่เสนอ',
          texte:
            'หัวเรื่องที่ตรวจพบแต่ละรายการปรากฏพร้อมระดับ ควรแก้ไขก่อนบันทึก การตรวจจับอาศัยขนาดแบบอักษรและเลขลำดับ ไม่ใช่การอ่านความหมายของเอกสาร',
        },
        {
          titre: 'แก้ไข เพิ่ม หรือลบรายการ',
          texte:
            'ชื่อและหน้าปลายทางแก้ไขได้ในช่อง ลูกศรซ้ายและขวาเปลี่ยนระดับการซ้อน และ “เพิ่มรายการ” เติมรายการด้วยมือ',
        },
        {
          titre: 'เลือกว่าจะแทรกหน้าสารบัญที่พิมพ์ได้หรือไม่',
          texte:
            'นอกเหนือจากบุ๊กมาร์กที่คลิกได้ ตัวเลือกนี้เพิ่มหน้าที่ต้นเอกสารซึ่งแสดงทุกหัวเรื่องพร้อมเลขหน้าจริง',
        },
        {
          titre: 'คลิก “สร้างสารบัญ”',
          texte: 'VellumPDF เขียนโครงสร้างต้นไม้ของบุ๊กมาร์ก แทรกหน้าสารบัญหากเลือกไว้ และให้ดาวน์โหลดผลลัพธ์',
        },
      ],
      note: 'เอกสารที่ไม่มีสัญญาณชัดเจน เช่น ภาพสแกนที่ยังไม่รู้จำข้อความหรือเลย์เอาต์ที่ผิดปกติ จะเริ่มจากรายการว่าง โปรดเพิ่มรายการด้วยมือ เหมือนในเครื่องมือ “บุ๊กมาร์กและสารบัญ”',
    },
    ja: {
      titre: 'PDFに目次を作成する手順',
      intro:
        'このツールは、レイアウトからドキュメントの見出しを自動で検出し、しおりにします。オプションで、印刷用の目次ページも付けられます。',
      steps: [
        {
          titre: 'PDFをドロップする',
          texte: 'ファイルをドラッグするか、クリックして選びます。見出しの解析が、すぐに始まります。',
        },
        {
          titre: '提案された階層を見直す',
          texte:
            '検出された各見出しが、その階層とともに表示され、保存する前に直せます。検出は、フォントの大きさと番号づけにもとづくもので、ドキュメントの意味を理解しているわけではありません。',
        },
        {
          titre: '項目を直す、追加する、削除する',
          texte:
            'タイトルと移動先のページは、欄で変更します。左右の矢印で、入れ子の階層を変え、「項目を追加」で、一覧を手で補います。',
        },
        {
          titre: '印刷用の目次ページを挿入するかどうかを選ぶ',
          texte:
            'クリックできるしおりに加えて、このオプションは、ドキュメントの先頭に、各見出しと実際のページ番号を一覧にしたページを追加します。',
        },
        {
          titre: '「目次を作成」をクリックする',
          texte: 'VellumPDFが、しおりのツリーを書き込み、選んだ場合は目次ページを挿入し、結果をダウンロードできるようにします。',
        },
      ],
      note: 'はっきりした手がかりのないドキュメント（認識されていないスキャン、特殊なレイアウト）では、空の一覧から始まります。その場合は、「しおりと目次」ツールと同じように、項目を手で追加してください。',
    },
    uk: {
      titre: 'Як створити зміст у PDF, крок за кроком',
      intro:
        'Цей інструмент автоматично виявляє заголовки документа за його версткою, а потім перетворює їх на закладки, із необовʼязковою друкованою сторінкою змісту.',
      steps: [
        {
          titre: 'Перетягніть Ваш PDF',
          texte: 'Перетягніть файл або натисніть, щоб його вибрати. Аналіз заголовків починається одразу.',
        },
        {
          titre: 'Перечитайте запропоновану ієрархію',
          texte:
            'Кожен виявлений заголовок зʼявляється зі своїм рівнем, який слід виправити перед збереженням: виявлення спирається на розмір шрифтів і нумерацію, а не на розуміння змісту документа.',
        },
        {
          titre: 'Виправте, додайте чи видаліть записи',
          texte:
            'Заголовок і цільова сторінка змінюються в полях, стрілки ліворуч і праворуч змінюють рівень вкладення, а «Додати запис» доповнює список вручну.',
        },
        {
          titre: 'Оберіть, чи вставляти друковану сторінку змісту',
          texte:
            'На додачу до клікабельних закладок ця опція додає на початку документа сторінку, що перелічує кожен заголовок зі справжнім номером сторінки.',
        },
        {
          titre: 'Натисніть «Створити зміст»',
          texte: 'VellumPDF записує дерево закладок, вставляє сторінку змісту, якщо її обрано, і пропонує результат до завантаження.',
        },
      ],
      note: 'Документ без чіткого сигналу (нерозпізнаний скан, нетипова верстка) починається з порожнього списку: тоді додайте записи вручну, як в інструменті «Закладки».',
    },
    ko: {
      titre: 'PDF에 목차를 만드는 방법, 단계별 안내',
      intro:
        '이 도구는 레이아웃을 바탕으로 문서의 제목을 자동으로 감지하여 책갈피로 만들며, 선택하면 인쇄용 목차 페이지도 만듭니다.',
      steps: [
        {
          titre: 'PDF를 놓으세요',
          texte: '파일을 끌어다 놓거나 클릭하여 선택하세요. 제목 분석이 바로 시작됩니다.',
        },
        {
          titre: '제안된 계층 구조를 검토하세요',
          texte:
            '감지된 각 제목이 단계와 함께 나타나며 저장하기 전에 고칠 수 있습니다. 감지는 글꼴 크기와 번호를 바탕으로 하며, 문서의 의미를 이해해서 하는 것이 아닙니다.',
        },
        {
          titre: '항목을 수정하거나 추가하거나 삭제하세요',
          texte:
            '제목과 이동할 페이지는 입력란에서 바꾸고, 왼쪽과 오른쪽 화살표는 중첩 단계를 바꾸며, 「항목 추가」로 목록을 직접 보충할 수 있습니다.',
        },
        {
          titre: '인쇄용 목차 페이지를 삽입할지 선택하세요',
          texte:
            '클릭할 수 있는 책갈피 외에, 이 옵션은 문서 앞부분에 각 제목과 실제 페이지 번호를 나열한 페이지를 추가합니다.',
        },
        {
          titre: '「목차 만들기」를 클릭하세요',
          texte: 'VellumPDF가 책갈피 트리를 쓰고, 선택했다면 목차 페이지를 삽입한 다음 결과를 내려받게 합니다.',
        },
      ],
      note: '분명한 신호가 없는 문서(인식되지 않은 스캔본, 특이한 레이아웃)는 빈 목록에서 시작합니다. 그런 경우 「책갈피와 목차」 도구에서처럼 항목을 직접 추가하세요.',
    },
    ru: {
      titre: 'Как создать оглавление в PDF, шаг за шагом',
      intro:
        'Этот инструмент автоматически находит заголовки документа по его вёрстке, а затем превращает их в закладки — при желании с печатной страницей оглавления.',
      steps: [
        {
          titre: 'Перетащите ваш PDF',
          texte: 'Перетащите файл или нажмите, чтобы выбрать его. Анализ заголовков начинается сразу.',
        },
        {
          titre: 'Перечитайте предложенную иерархию',
          texte:
            'Каждый найденный заголовок появляется со своим уровнем, который нужно исправить перед сохранением: поиск опирается на размер шрифтов и нумерацию, а не на понимание смысла документа.',
        },
        {
          titre: 'Исправьте, добавьте или удалите пункты',
          texte:
            'Название и целевая страница изменяются в полях, стрелки влево и вправо меняют уровень вложенности, а «Добавить пункт» дополняет список вручную.',
        },
        {
          titre: 'Решите, вставлять ли печатную страницу оглавления',
          texte:
            'Помимо кликабельных закладок этот параметр добавляет в начало документа страницу со списком каждого заголовка и номера его реальной страницы.',
        },
        {
          titre: 'Нажмите «Создать оглавление»',
          texte: 'VellumPDF записывает дерево закладок, вставляет страницу оглавления, если она была выбрана, и предлагает результат для скачивания.',
        },
      ],
      note: 'Документ без чёткого признака — нераспознанный скан, нетипичная вёрстка — начинает с пустого списка: тогда добавьте пункты вручную, как в инструменте «Закладки и оглавление».',
    },
    zh: {
      titre: '如何在 PDF 中创建目录，一步一步来',
      intro:
        '这个工具会根据文档的版式，自动检测其中的标题，然后把它们变成书签——还可以选择添加一页印出的目录页。',
      steps: [
        {
          titre: '放入您的 PDF',
          texte: '拖入文件，或点击选择它。标题的分析会立刻开始。',
        },
        {
          titre: '查看建议的层级',
          texte:
            '每个检测到的标题都会连同其级别一起出现，保存之前请先更正：检测依据的是字号和编号，而不是对文档含义的理解。',
        },
        {
          titre: '更正、添加或删除条目',
          texte:
            '标题和目标页可以在输入框中修改，左右箭头改变嵌套的层级，“添加条目”则用来手动补全列表。',
        },
        {
          titre: '选择是否插入印出的目录页',
          texte:
            '除了可点击的书签之外，这个选项还会在文档开头添加一页，列出每个标题及其实际页码。',
        },
        {
          titre: '点击“创建目录”',
          texte: 'VellumPDF 会写入书签的树状结构，如果选择了目录页，就把它插入，然后提供结果的下载。',
        },
      ],
      note: '没有明确信号的文档——未经识别的扫描件、版式不寻常——会从一个空列表开始：这时请手动添加条目，就像在“书签与目录”工具中一样。',
    },
    pl: {
      titre: 'Jak utworzyć spis treści w pliku PDF, krok po kroku',
      intro:
        'To narzędzie automatycznie wykrywa nagłówki dokumentu na podstawie układu i zamienia je w zakładki — opcjonalnie z drukowaną stroną spisu treści.',
      steps: [
        {
          titre: 'Upuść swój plik PDF',
          texte: 'Przeciągnij plik albo kliknij, aby go wybrać. Analiza nagłówków zaczyna się od razu.',
        },
        {
          titre: 'Sprawdź zaproponowaną hierarchię',
          texte:
            'Każdy wykryty nagłówek pojawia się z poziomem, który możesz poprawić przed zapisaniem: wykrywanie opiera się na rozmiarze czcionek i numeracji, a nie na zrozumieniu sensu dokumentu.',
        },
        {
          titre: 'Popraw, dodaj lub usuń pozycje',
          texte:
            'Tytuł i strona docelowa są zmieniane w polach, strzałki w lewo i w prawo zmieniają poziom zagnieżdżenia, a „Dodaj pozycję” uzupełnia listę ręcznie.',
        },
        {
          titre: 'Zdecyduj, czy wstawić drukowaną stronę spisu treści',
          texte:
            'Oprócz klikalnych zakładek ta opcja dodaje na początku dokumentu stronę wymieniającą każdy nagłówek z prawdziwym numerem strony.',
        },
        {
          titre: 'Kliknij „Utwórz spis treści”',
          texte: 'VellumPDF zapisuje drzewo zakładek, wstawia stronę spisu treści, jeśli została wybrana, i udostępnia wynik do pobrania.',
        },
      ],
      note: 'Dokument bez wyraźnych sygnałów — nierozpoznany skan, nietypowy układ — zaczyna od pustej listy: w takim przypadku dodaj pozycje ręcznie, tak jak w narzędziu „Zakładki i spis treści”.',
    },
    tr: {
      titre: 'Bir PDF’te içindekiler adım adım nasıl oluşturulur',
      intro:
        'Bu araç, bir belgenin başlıklarını sayfa düzeninden otomatik olarak algılar ve bunları yer imlerine dönüştürür — isteğe bağlı olarak, basılı bir içindekiler sayfasıyla birlikte.',
      steps: [
        {
          titre: 'PDF’inizi bırakın',
          texte: 'Dosyayı sürükleyin ya da seçmek için tıklayın. Başlık analizi hemen başlar.',
        },
        {
          titre: 'Önerilen hiyerarşiyi gözden geçirin',
          texte:
            'Algılanan her başlık, kaydetmeden önce düzeltebileceğiniz düzeyiyle birlikte görünür: algılama, belgenin anlamının kavranmasına değil, yazı tipi boyutuna ve numaralandırmaya dayanır.',
        },
        {
          titre: 'Girdileri düzeltin, ekleyin ya da silin',
          texte:
            'Başlık ve hedef sayfa, alanlarda değiştirilir; sola ve sağa oklar iç içe geçme düzeyini değiştirir, «Bir girdi ekle» ise listeyi elle tamamlar.',
        },
        {
          titre: 'Basılı bir içindekiler sayfası eklenip eklenmeyeceğini seçin',
          texte:
            'Tıklanabilir yer imlerine ek olarak, bu seçenek belgenin başına, her başlığı gerçek sayfa numarasıyla listeleyen bir sayfa ekler.',
        },
        {
          titre: '«İçindekileri oluştur»a tıklayın',
          texte: 'VellumPDF, yer imi ağacını yazar, seçilmişse içindekiler sayfasını ekler ve sonucu indirmeye sunar.',
        },
      ],
      note: 'Açık işaretler taşımayan bir belge — tanınmamış bir tarama, alışılmadık bir sayfa düzeni — boş bir listeyle başlar: bu durumda girdileri, «Yer imleri ve içindekiler» aracında olduğu gibi elle ekleyin.',
    },
    id: {
      titre: 'Cara membuat daftar isi dalam PDF, langkah demi langkah',
      intro:
        'Alat ini secara otomatis mendeteksi judul dokumen dari tata letaknya, lalu mengubahnya menjadi markah — dengan opsi tambahan berupa halaman ringkasan tercetak.',
      steps: [
        {
          titre: 'Unggah PDF Anda',
          texte:
            'Seret berkas atau klik untuk memilihnya. Analisis judul langsung dimulai.',
        },
        {
          titre: 'Tinjau ulang hierarki yang diusulkan',
          texte:
            'Setiap judul yang terdeteksi muncul dengan tingkatnya, yang perlu diperbaiki sebelum disimpan: deteksi mengandalkan ukuran font dan penomoran, bukan pembacaan makna dokumen.',
        },
        {
          titre: 'Perbaiki, tambahkan, atau hapus entri',
          texte:
            'Judul dan halaman tujuan diubah pada kolomnya, panah kiri dan kanan mengubah tingkat penyarangan, dan «Tambahkan entri» melengkapi daftar secara manual.',
        },
        {
          titre: 'Pilih untuk menyisipkan halaman ringkasan tercetak',
          texte:
            'Selain markah yang dapat diklik, opsi ini menambahkan halaman di awal dokumen yang mencantumkan setiap judul beserta nomor halaman sebenarnya.',
        },
        {
          titre: 'Klik «Buat daftar isi»',
          texte:
            'VellumPDF menulis struktur markah, menyisipkan halaman ringkasan jika dipilih, dan menawarkan hasilnya untuk diunduh.',
        },
      ],
      note:
        'Dokumen tanpa sinyal yang jelas — pindaian yang belum dikenali, tata letak tidak lazim — dimulai dari daftar kosong: tambahkan entri secara manual, seperti pada alat «Markah».',
    },
    nl: {
      titre: 'Hoe u een inhoudsopgave in een PDF maakt, stap voor stap',
      intro:
        'Deze tool detecteert automatisch de titels van een document op basis van de opmaak en zet ze om in bladwijzers — met optioneel een afgedrukte inhoudsopgavepagina.',
      steps: [
        {
          titre: 'Sleep uw PDF hierheen',
          texte:
            'Sleep het bestand of klik om het te kiezen. De analyse van de titels begint meteen.',
        },
        {
          titre: 'Controleer de voorgestelde hiërarchie',
          texte:
            'Elke gedetecteerde titel verschijnt met een niveau, dat u kunt corrigeren voordat u opslaat: de detectie is gebaseerd op de lettergrootte en de nummering, niet op het begrijpen van de betekenis van het document.',
        },
        {
          titre: 'Corrigeer, voeg toe of verwijder regels',
          texte:
            'De titel en de doelpagina worden in de velden gewijzigd, de pijlen naar links en rechts wijzigen het nestingsniveau, en «Een regel toevoegen» vult de lijst met de hand aan.',
        },
        {
          titre: 'Kies of u een afgedrukte inhoudsopgavepagina invoegt',
          texte:
            'Naast de klikbare bladwijzers voegt deze optie aan het begin van het document een pagina toe die elke titel met het echte paginanummer vermeldt.',
        },
        {
          titre: 'Klik op «Inhoudsopgave maken»',
          texte:
            'VellumPDF schrijft de bladwijzerstructuur, voegt de inhoudsopgavepagina in als deze is gekozen, en biedt het resultaat aan om te downloaden.',
        },
      ],
      note:
        'Een document zonder duidelijke signalen — een niet-herkende scan, een atypische opmaak — vertrekt vanuit een lege lijst: voeg in dat geval de regels met de hand toe, zoals bij de tool «Bladwijzers en inhoudsopgave».',
    },
    vi: {
      titre: 'Cách tạo mục lục cho một tệp PDF, từng bước',
      intro:
        'Công cụ này tự động phát hiện các tiêu đề của một tài liệu dựa trên bố cục của nó, rồi biến chúng thành dấu trang — kèm tùy chọn thêm một trang mục lục in ra.',
      steps: [
        {
          titre: 'Thả tệp PDF của bạn vào',
          texte: 'Kéo tệp vào hoặc nhấp để chọn. Việc phân tích tiêu đề sẽ bắt đầu ngay lập tức.',
        },
        {
          titre: 'Xem lại cấu trúc phân cấp được đề xuất',
          texte:
            'Mỗi tiêu đề được phát hiện xuất hiện cùng cấp độ của nó, cần chỉnh lại trước khi lưu: việc phát hiện dựa trên cỡ chữ và cách đánh số, chứ không phải trên việc hiểu ý nghĩa của tài liệu.',
        },
        {
          titre: 'Sửa, thêm hoặc xóa các mục',
          texte:
            'Tiêu đề và trang đích được chỉnh trong các ô nhập liệu, các mũi tên trái và phải thay đổi cấp độ lồng, và «Thêm một mục» bổ sung vào danh sách thủ công.',
        },
        {
          titre: 'Chọn có chèn một trang mục lục in ra hay không',
          texte:
            'Bên cạnh các dấu trang có thể nhấp, tùy chọn này thêm vào đầu tài liệu một trang liệt kê mỗi tiêu đề cùng số trang thực tế của nó.',
        },
        {
          titre: 'Nhấp vào «Tạo mục lục»',
          texte: 'VellumPDF viết cây dấu trang, chèn trang mục lục nếu được chọn, và cung cấp kết quả để tải xuống.',
        },
      ],
      note: 'Một tài liệu không có tín hiệu rõ ràng — một bản scan chưa nhận dạng, một bố cục khác thường — sẽ bắt đầu từ một danh sách trống: khi đó hãy thêm các mục thủ công, như trong công cụ «Dấu trang».',
    },
  },

  'pieces-jointes': {
    fr: {
      titre: 'Comment gérer les pièces jointes d’un PDF, étape par étape',
      intro:
        'Cet outil liste, extrait, ajoute et retire les fichiers embarqués dans un PDF — un mécanisme distinct des images ou du texte visible sur les pages.',
      steps: [
        {
          titre: 'Déposez votre PDF',
          texte: 'Glissez le fichier ou cliquez pour le choisir. La liste des pièces jointes déjà présentes s’affiche aussitôt.',
        },
        {
          titre: 'Extrayez une pièce jointe, ou toutes à la fois',
          texte: 'Chaque pièce listée porte son propre bouton de téléchargement ; « Extraire les N fichiers (ZIP) » les récupère toutes en une archive.',
        },
        {
          titre: 'Marquez celles à retirer',
          texte: 'Le bouton de suppression marque une pièce en rouge ; elle reste annulable jusqu’à l’enregistrement grâce au bouton d’annulation.',
        },
        {
          titre: 'Ajoutez de nouveaux fichiers',
          texte: 'Déposez-les dans la zone dédiée : tout type de fichier est accepté, et le type MIME est déduit automatiquement.',
        },
        {
          titre: 'Cliquez sur « Enregistrer les modifications »',
          texte: 'VellumPDF applique les ajouts et les retraits, puis propose le PDF modifié au téléchargement.',
        },
      ],
      note: 'La suppression n’est définitive qu’une fois le fichier modifié téléchargé : tant que vous n’avez pas enregistré, un retrait marqué se rattrape d’un clic.',
    },
    de: {
      titre: 'PDF-Anhänge verwalten: Schritt für Schritt',
      intro:
        'Dieses Werkzeug listet, extrahiert, fügt hinzu und entfernt die in einem PDF eingebetteten Dateien — ein Mechanismus, der von Bildern oder sichtbarem Text auf den Seiten unabhängig ist.',
      steps: [
        {
          titre: 'Legen Sie Ihr PDF ab',
          texte: 'Ziehen Sie die Datei ab, oder klicken Sie, um sie auszuwählen. Die Liste der bereits vorhandenen Anhänge erscheint sofort.',
        },
        {
          titre: 'Extrahieren Sie einen Anhang oder alle auf einmal',
          texte: 'Jeder aufgelistete Anhang trägt seine eigene Download-Schaltfläche; «N Dateien extrahieren (ZIP)» holt sie alle in einem Archiv.',
        },
        {
          titre: 'Markieren Sie, was entfernt werden soll',
          texte: 'Die Löschschaltfläche markiert einen Anhang rot; er bleibt bis zum Speichern über die Rückgängig-Schaltfläche wiederherstellbar.',
        },
        {
          titre: 'Fügen Sie neue Dateien hinzu',
          texte: 'Legen Sie sie im dafür vorgesehenen Bereich ab: Jeder Dateityp wird akzeptiert, und der MIME-Typ wird automatisch ermittelt.',
        },
        {
          titre: 'Klicken Sie auf «Änderungen speichern»',
          texte: 'VellumPDF wendet die Ergänzungen und Entfernungen an und stellt das geänderte PDF zum Download bereit.',
        },
      ],
      note: 'Die Löschung wird erst mit dem Herunterladen der geänderten Datei endgültig: Solange Sie nicht gespeichert haben, lässt sich eine markierte Entfernung mit einem Klick rückgängig machen.',
    },
    it: {
      titre: 'Come gestire gli allegati di un PDF, passo dopo passo',
      intro:
        'Questo strumento elenca, estrae, aggiunge e rimuove i file incorporati in un PDF — un meccanismo distinto dalle immagini o dal testo visibile sulle pagine.',
      steps: [
        {
          titre: 'Depositi il Suo PDF',
          texte: 'Trascini il file oppure clicchi per selezionarlo. L’elenco degli allegati già presenti compare subito.',
        },
        {
          titre: 'Estragga un allegato, o tutti insieme',
          texte: 'Ogni allegato elencato porta il proprio pulsante di scaricamento; «Estrai i N file (ZIP)» li recupera tutti in un archivio.',
        },
        {
          titre: 'Contrassegni quelli da rimuovere',
          texte: 'Il pulsante di eliminazione contrassegna un allegato in rosso; resta annullabile fino al salvataggio grazie al pulsante di annullamento.',
        },
        {
          titre: 'Aggiunga nuovi file',
          texte: 'Li depositi nell’area dedicata: qualsiasi tipo di file è accettato, e il tipo MIME viene dedotto automaticamente.',
        },
        {
          titre: 'Clicchi su «Salva le modifiche»',
          texte: 'VellumPDF applica le aggiunte e le rimozioni, poi propone il PDF modificato per lo scaricamento.',
        },
      ],
      note: 'La rimozione diventa definitiva solo una volta scaricato il file modificato: finché non ha salvato, una rimozione contrassegnata si recupera con un clic.',
    },
    en: {
      titre: 'How to manage a PDF’s attachments, step by step',
      intro:
        'This tool lists, extracts, adds and removes the files embedded in a PDF — a mechanism separate from images or visible text on the pages.',
      steps: [
        {
          titre: 'Drop your PDF',
          texte: 'Drag the file in, or click to browse for it. The list of attachments already present appears right away.',
        },
        {
          titre: 'Extract one attachment, or all of them at once',
          texte: 'Each listed attachment carries its own download button; “Extract all N files (ZIP)” grabs them all as one archive.',
        },
        {
          titre: 'Mark the ones to remove',
          texte: 'The remove button marks an attachment in red; it stays reversible until you save, via the undo button.',
        },
        {
          titre: 'Add new files',
          texte: 'Drop them into the dedicated area: any file type is accepted, and the MIME type is inferred automatically.',
        },
        {
          titre: 'Click “Save changes”',
          texte: 'VellumPDF applies the additions and removals, then offers the modified PDF for download.',
        },
      ],
      note: 'The removal only becomes final once the modified file is downloaded: as long as you haven’t saved, a marked removal can be undone with one click.',
    },
    es: {
      titre: 'Cómo gestionar los adjuntos de un PDF, paso a paso',
      intro:
        'Esta herramienta enumera, extrae, añade y retira los archivos incorporados en un PDF — un mecanismo distinto de las imágenes o el texto visible en las páginas.',
      steps: [
        {
          titre: 'Suelte su PDF',
          texte: 'Arrastre el archivo o haga clic para elegirlo. La lista de los adjuntos ya presentes se muestra de inmediato.',
        },
        {
          titre: 'Extraiga un adjunto, o todos a la vez',
          texte: 'Cada adjunto de la lista tiene su propio botón de descarga; «Extraer los N archivos (ZIP)» los recupera todos en un archivo.',
        },
        {
          titre: 'Marque los que desea retirar',
          texte: 'El botón de eliminación marca un adjunto en rojo; sigue siendo reversible hasta el momento de guardar, gracias al botón de deshacer.',
        },
        {
          titre: 'Añada nuevos archivos',
          texte: 'Suéltelos en la zona dedicada: se acepta cualquier tipo de archivo, y el tipo MIME se deduce automáticamente.',
        },
        {
          titre: 'Haga clic en «Guardar los cambios»',
          texte: 'VellumPDF aplica las incorporaciones y las eliminaciones, y luego ofrece el PDF modificado para su descarga.',
        },
      ],
      note: 'La eliminación solo es definitiva una vez descargado el archivo modificado: mientras no haya guardado, una eliminación marcada se puede revertir con un clic.',
    },
    pt: {
      titre: 'Como gerenciar os anexos de um PDF, passo a passo',
      intro:
        'Esta ferramenta lista, extrai, acrescenta e retira os arquivos incorporados a um PDF — um mecanismo distinto das imagens ou do texto visível nas páginas.',
      steps: [
        {
          titre: 'Solte o seu PDF',
          texte: 'Arraste o arquivo ou clique para escolhê-lo. A lista dos anexos já presentes aparece na hora.',
        },
        {
          titre: 'Extraia um anexo, ou todos de uma vez',
          texte: 'Cada anexo da lista tem o seu próprio botão de download; «Extrair os N arquivos (ZIP)» recupera todos em um arquivo.',
        },
        {
          titre: 'Marque os que deseja retirar',
          texte: 'O botão de exclusão marca um anexo em vermelho; isso continua reversível até o momento de salvar, graças ao botão de desfazer.',
        },
        {
          titre: 'Acrescente novos arquivos',
          texte: 'Solte-os na zona dedicada: qualquer tipo de arquivo é aceito, e o tipo MIME é deduzido automaticamente.',
        },
        {
          titre: 'Clique em «Salvar as alterações»',
          texte: 'O VellumPDF aplica os acréscimos e as exclusões e depois oferece o PDF alterado para download.',
        },
      ],
      note: 'A exclusão só é definitiva depois que o arquivo alterado é baixado: enquanto você não salvar, uma exclusão marcada pode ser revertida com um clique.',
    },
    hi: {
      titre: 'PDF की संलग्न फ़ाइलें कैसे सँभालें, चरण-दर-चरण',
      intro:
        'यह टूल PDF में जड़ी फ़ाइलों की सूची देता है, उन्हें निकालता, जोड़ता और हटाता है — पृष्ठों पर दिखने वाली इमेज या टेक्स्ट से अलग एक तंत्र।',
      steps: [
        {
          titre: 'अपनी PDF छोड़ें',
          texte: 'फ़ाइल खींचें या उसे चुनने के लिए क्लिक करें। पहले से मौजूद संलग्न फ़ाइलों की सूची तुरंत दिखती है।',
        },
        {
          titre: 'कोई एक संलग्न फ़ाइल निकालें, या सब एक साथ',
          texte: 'सूची की हर फ़ाइल का अपना डाउनलोड बटन होता है; “सभी N फ़ाइलें निकालें (ZIP)” उन सबको एक आर्काइव में ले आता है।',
        },
        {
          titre: 'हटाने वाली फ़ाइलें चिह्नित करें',
          texte: 'हटाने का बटन किसी फ़ाइल को लाल चिह्नित करता है; वह सहेजने तक रद्द करने वाले बटन से पलटी जा सकती है।',
        },
        {
          titre: 'नई फ़ाइलें जोड़ें',
          texte: 'उन्हें तय क्षेत्र में छोड़ें: हर प्रकार की फ़ाइल स्वीकार है, और MIME प्रकार अपने आप निकाला जाता है।',
        },
        {
          titre: '“बदलाव सहेजें” पर क्लिक करें',
          texte: 'VellumPDF जोड़ और हटाव लागू करता है, फिर बदली हुई PDF डाउनलोड के लिए देता है।',
        },
      ],
      note: 'हटाना तभी स्थायी होता है जब बदली हुई फ़ाइल डाउनलोड हो जाए: जब तक आपने सहेजा नहीं है, चिह्नित हटाई एक क्लिक से पलटी जा सकती है।',
    },
    ar: {
      titre: 'كيف تدير مرفقات ملف PDF، خطوة بخطوة',
      intro:
        'تعرض هذه الأداة الملفات المضمّنة في ملف PDF وتستخرجها وتضيفها وتزيلها — وهي آلية مستقلة عن الصور أو النص المرئي في الصفحات.',
      steps: [
        {
          titre: 'أفلت ملف PDF',
          texte: 'اسحب الملف أو انقر لاختياره. تظهر فورًا قائمة المرفقات الموجودة أصلًا.',
        },
        {
          titre: 'استخرج مرفقًا، أو كلها دفعة واحدة',
          texte: 'يحمل كل مرفق مدرج زر تنزيل خاصًا به؛ ويسترجعها «استخراج كل الملفات (N) في ملف ZIP» جميعًا في أرشيف.',
        },
        {
          titre: 'علّم ما يجب إزالته',
          texte: 'يعلّم زر الحذف مرفقًا باللون الأحمر؛ ويبقى قابلًا للتراجع حتى الحفظ بفضل زر التراجع.',
        },
        {
          titre: 'أضف ملفات جديدة',
          texte: 'أفلتها في المنطقة المخصصة: يُقبل أي نوع من الملفات، ويُستنتج نوع MIME تلقائيًا.',
        },
        {
          titre: 'انقر على «حفظ التعديلات»',
          texte: 'يطبّق VellumPDF الإضافات والإزالات، ثم يعرض ملف PDF المعدَّل للتنزيل.',
        },
      ],
      note: 'لا يصبح الحذف نهائيًا إلا بعد تنزيل الملف المعدَّل: وما دمت لم تحفظ، تُستدرك الإزالة المعلَّمة بنقرة.',
    },
    th: {
      titre: 'วิธีจัดการไฟล์แนบของ PDF ทีละขั้นตอน',
      intro:
        'เครื่องมือนี้แสดงรายการ ดึงออก เพิ่ม และลบไฟล์ที่ฝังอยู่ใน PDF ซึ่งเป็นกลไกที่ต่างจากรูปภาพหรือข้อความที่มองเห็นบนหน้า',
      steps: [
        {
          titre: 'วาง PDF ของคุณ',
          texte: 'ลากไฟล์มาวาง หรือคลิกเพื่อเลือก รายการไฟล์แนบที่มีอยู่จะแสดงทันที',
        },
        {
          titre: 'ดึงไฟล์แนบหนึ่งรายการ หรือทั้งหมดพร้อมกัน',
          texte: 'ไฟล์แนบแต่ละรายการมีปุ่มดาวน์โหลดของตัวเอง “ดึงทั้ง N ไฟล์ (ZIP)” เก็บทั้งหมดในไฟล์เดียว',
        },
        {
          titre: 'ทำเครื่องหมายรายการที่ต้องการนำออก',
          texte: 'ปุ่มลบทำเครื่องหมายไฟล์แนบเป็นสีแดง ยังยกเลิกได้จนกว่าจะบันทึก ด้วยปุ่มยกเลิก',
        },
        {
          titre: 'เพิ่มไฟล์ใหม่',
          texte: 'วางลงในพื้นที่เฉพาะ รับไฟล์ทุกประเภท และประเภท MIME จะถูกอนุมานโดยอัตโนมัติ',
        },
        {
          titre: 'คลิก “บันทึกการเปลี่ยนแปลง”',
          texte: 'VellumPDF ใช้การเพิ่มและการนำออก แล้วให้ดาวน์โหลด PDF ที่แก้ไขแล้ว',
        },
      ],
      note: 'การลบจะถาวรก็ต่อเมื่อดาวน์โหลดไฟล์ที่แก้ไขแล้ว ตราบที่ยังไม่ได้บันทึก การนำออกที่ทำเครื่องหมายไว้ยกเลิกได้ในคลิกเดียว',
    },
    ja: {
      titre: 'PDFの添付ファイルを管理する手順',
      intro:
        'このツールは、PDFに埋め込まれたファイルを、一覧表示、抽出、追加、削除します。ページ上に見える画像やテキストとは、別の仕組みです。',
      steps: [
        {
          titre: 'PDFをドロップする',
          texte: 'ファイルをドラッグするか、クリックして選びます。すでにある添付ファイルの一覧が、すぐに表示されます。',
        },
        {
          titre: '添付ファイルを1つ、またはすべてまとめて抽出する',
          texte: '一覧の各添付ファイルには、個別のダウンロードボタンがあります。「N個のファイルをすべて抽出（ZIP）」は、すべてを1つのファイルにまとめて取り出します。',
        },
        {
          titre: '取り除きたいものに印を付ける',
          texte: '削除ボタンは、添付ファイルを赤で示します。取り消しのボタンのおかげで、保存するまでは、元に戻せます。',
        },
        {
          titre: '新しいファイルを追加する',
          texte: '専用の領域にドロップします。どの種類のファイルでも受け付けられ、MIMEタイプは自動で判別されます。',
        },
        {
          titre: '「変更を保存」をクリックする',
          texte: 'VellumPDFが、追加と削除を適用し、変更後のPDFをダウンロードできるようにします。',
        },
      ],
      note: '削除が確定するのは、変更後のファイルをダウンロードしてからです。保存するまでは、印を付けた削除を、クリック1回で取り消せます。',
    },
    uk: {
      titre: 'Як керувати вкладеннями PDF, крок за кроком',
      intro:
        'Цей інструмент перелічує, витягає, додає й прибирає файли, вбудовані в PDF: механізм, відмінний від зображень чи видимого тексту на сторінках.',
      steps: [
        {
          titre: 'Перетягніть Ваш PDF',
          texte: 'Перетягніть файл або натисніть, щоб його вибрати. Список вкладень, що вже є, зʼявляється одразу.',
        },
        {
          titre: 'Витягніть одне вкладення або всі одразу',
          texte: 'Кожне вкладення в списку має власну кнопку завантаження; «Витягти всі файли (ZIP)» забирає їх усі в одному архіві.',
        },
        {
          titre: 'Позначте ті, які треба прибрати',
          texte: 'Кнопка видалення позначає вкладення червоним; його ще можна скасувати до збереження за допомогою кнопки скасування.',
        },
        {
          titre: 'Додайте нові файли',
          texte: 'Перетягніть їх у спеціальну зону: приймається будь-який тип файлу, а тип MIME визначається автоматично.',
        },
        {
          titre: 'Натисніть «Зберегти зміни»',
          texte: 'VellumPDF застосовує додавання й видалення, а потім пропонує змінений PDF до завантаження.',
        },
      ],
      note: 'Видалення остаточне лише після завантаження зміненого файлу: доки Ви не зберегли, позначене видалення можна скасувати одним натисканням.',
    },
    ko: {
      titre: 'PDF의 첨부 파일을 관리하는 방법, 단계별 안내',
      intro:
        '이 도구는 PDF에 포함된 파일을 목록으로 보고, 추출하고, 추가하고, 제거합니다. 페이지에 보이는 이미지나 텍스트와는 별개의 메커니즘입니다.',
      steps: [
        {
          titre: 'PDF를 놓으세요',
          texte: '파일을 끌어다 놓거나 클릭하여 선택하세요. 이미 있는 첨부 파일 목록이 바로 나타납니다.',
        },
        {
          titre: '첨부 파일을 하나 또는 모두 한 번에 추출하세요',
          texte: '목록의 각 첨부 파일에는 자신의 내려받기 버튼이 있으며, 「파일 N개 모두 추출(ZIP)」은 모두를 하나의 파일로 가져옵니다.',
        },
        {
          titre: '제거할 것을 표시하세요',
          texte: '삭제 버튼은 첨부 파일을 빨간색으로 표시합니다. 저장하기 전까지는 되돌리기 버튼으로 얼마든지 되돌릴 수 있습니다.',
        },
        {
          titre: '새 파일을 추가하세요',
          texte: '전용 영역에 놓으세요. 어떤 형식의 파일이든 받을 수 있으며 MIME 형식은 자동으로 판단됩니다.',
        },
        {
          titre: '「변경 사항 저장」을 클릭하세요',
          texte: 'VellumPDF가 추가와 삭제를 적용한 다음 수정된 PDF를 내려받게 합니다.',
        },
      ],
      note: '삭제는 수정된 파일을 내려받은 뒤에야 확정됩니다. 저장하기 전까지는 삭제 표시를 클릭 한 번으로 되돌릴 수 있습니다.',
    },
    ru: {
      titre: 'Как управлять вложениями PDF, шаг за шагом',
      intro:
        'Этот инструмент показывает список, извлекает, добавляет и удаляет файлы, встроенные в PDF, — механизм, отличный от изображений или видимого текста на страницах.',
      steps: [
        {
          titre: 'Перетащите ваш PDF',
          texte: 'Перетащите файл или нажмите, чтобы выбрать его. Список уже имеющихся вложений сразу отображается.',
        },
        {
          titre: 'Извлеките одно вложение или все сразу',
          texte: 'У каждого перечисленного вложения есть своя кнопка скачивания; «Извлечь все файлы (ZIP)» достаёт их все одним архивом.',
        },
        {
          titre: 'Отметьте те, которые нужно удалить',
          texte: 'Кнопка удаления помечает вложение красным; до сохранения его можно вернуть кнопкой отмены.',
        },
        {
          titre: 'Добавьте новые файлы',
          texte: 'Перетащите их в предназначенную область: принимаются файлы любого типа, а MIME-тип определяется автоматически.',
        },
        {
          titre: 'Нажмите «Сохранить изменения»',
          texte: 'VellumPDF применяет добавления и удаления, а затем предлагает изменённый PDF для скачивания.',
        },
      ],
      note: 'Удаление становится окончательным только после скачивания изменённого файла: пока вы не сохранили, отмеченное удаление можно отменить одним щелчком.',
    },
    zh: {
      titre: '如何管理 PDF 的附件，一步一步来',
      intro:
        '这个工具会列出、提取、添加和移除嵌入在 PDF 中的文件——这是一种有别于图片或页面上可见文字的机制。',
      steps: [
        {
          titre: '放入您的 PDF',
          texte: '拖入文件，或点击选择它。已有的附件清单会立刻显示出来。',
        },
        {
          titre: '提取一个附件，或一次提取全部',
          texte: '列出的每个附件都有自己的下载按钮；“提取全部 N 个文件（ZIP）”会把它们全部放入一个压缩包中取回。',
        },
        {
          titre: '标记要移除的附件',
          texte: '删除按钮会把一个附件标成红色；在保存之前，借助撤销按钮，仍然可以恢复。',
        },
        {
          titre: '添加新文件',
          texte: '把它们放入专用的区域：任何类型的文件都接受，MIME 类型会自动推断。',
        },
        {
          titre: '点击“保存修改”',
          texte: 'VellumPDF 会应用添加和移除的操作，然后提供修改后的 PDF 下载。',
        },
      ],
      note: '只有在下载了修改后的文件之后，删除才是最终的：在您保存之前，标记的移除，一次点击就能挽回。',
    },
    pl: {
      titre: 'Jak zarządzać załącznikami pliku PDF, krok po kroku',
      intro:
        'To narzędzie wyświetla listę, wyodrębnia, dodaje i usuwa pliki osadzone w pliku PDF — mechanizm odrębny od obrazów czy widocznego tekstu na stronach.',
      steps: [
        {
          titre: 'Upuść swój plik PDF',
          texte: 'Przeciągnij plik albo kliknij, aby go wybrać. Lista już obecnych załączników pojawia się od razu.',
        },
        {
          titre: 'Wyodrębnij jeden załącznik albo wszystkie naraz',
          texte: 'Każdy załącznik na liście ma swój własny przycisk pobierania; „Wyodrębnij N plików (ZIP)” odzyskuje wszystkie w jednym pliku.',
        },
        {
          titre: 'Zaznacz te, które chcesz usunąć',
          texte: 'Przycisk usuwania oznacza załącznik na czerwono; pozostaje to odwracalne aż do momentu zapisania, dzięki przyciskowi cofania.',
        },
        {
          titre: 'Dodaj nowe pliki',
          texte: 'Upuść je w dedykowanej strefie: akceptowany jest dowolny typ pliku, a typ MIME jest wykrywany automatycznie.',
        },
        {
          titre: 'Kliknij „Zapisz zmiany”',
          texte: 'VellumPDF stosuje dodania i usunięcia, a następnie udostępnia zmieniony plik PDF do pobrania.',
        },
      ],
      note: 'Usunięcie staje się ostateczne dopiero po pobraniu zmienionego pliku: dopóki nie zapiszesz, oznaczone usunięcie można cofnąć jednym kliknięciem.',
    },
    tr: {
      titre: 'Bir PDF’in ekleri adım adım nasıl yönetilir',
      intro:
        'Bu araç, bir PDF’e gömülü dosyaları listeler, çıkarır, ekler ve kaldırır — sayfalardaki görünen metinden ya da görsellerden ayrı bir mekanizmadır.',
      steps: [
        {
          titre: 'PDF’inizi bırakın',
          texte: 'Dosyayı sürükleyin ya da seçmek için tıklayın. Zaten mevcut olan eklerin listesi hemen görünür.',
        },
        {
          titre: 'Bir eki, ya da hepsini birden çıkarın',
          texte: 'Listedeki her ekin kendi indirme düğmesi vardır; «N dosyayı çıkar (ZIP)» hepsini tek bir arşivde toplar.',
        },
        {
          titre: 'Kaldırmak istediklerinizi işaretleyin',
          texte: 'Silme düğmesi bir eki kırmızıyla işaretler; geri al düğmesi sayesinde bu, kaydetme anına kadar geri alınabilir kalır.',
        },
        {
          titre: 'Yeni dosyalar ekleyin',
          texte: 'Bunları ayrılmış alana bırakın: her türden dosya kabul edilir ve MIME türü otomatik olarak belirlenir.',
        },
        {
          titre: '«Değişiklikleri kaydet»e tıklayın',
          texte: 'VellumPDF eklemeleri ve silmeleri uygular, ardından değiştirilmiş PDF’i indirmeye sunar.',
        },
      ],
      note: 'Silme işlemi yalnızca değiştirilmiş dosya indirildikten sonra kesinleşir: siz kaydetmediğiniz sürece, işaretlenmiş bir silme tek bir tıklamayla geri alınabilir.',
    },
    id: {
      titre: 'Cara mengelola lampiran PDF, langkah demi langkah',
      intro:
        'Alat ini mendaftar, mengekstrak, menambah, dan menghapus berkas yang tertanam dalam PDF — mekanisme yang berbeda dari gambar atau teks yang terlihat pada halaman.',
      steps: [
        {
          titre: 'Unggah PDF Anda',
          texte:
            'Seret berkas atau klik untuk memilihnya. Daftar lampiran yang sudah ada langsung ditampilkan.',
        },
        {
          titre: 'Ekstrak satu lampiran, atau semuanya sekaligus',
          texte:
            'Setiap lampiran yang terdaftar memiliki tombol unduhnya sendiri; «Ekstrak N berkas (ZIP)» mengambil semuanya sekaligus dalam satu arsip.',
        },
        {
          titre: 'Tandai yang ingin dihapus',
          texte:
            'Tombol hapus menandai sebuah lampiran dengan warna merah; penandaan ini masih dapat dibatalkan hingga disimpan berkat tombol pembatalan.',
        },
        {
          titre: 'Tambahkan berkas baru',
          texte:
            'Unggah ke area khusus: jenis berkas apa pun diterima, dan tipe MIME-nya disimpulkan secara otomatis.',
        },
        {
          titre: 'Klik «Simpan perubahan»',
          texte:
            'VellumPDF menerapkan penambahan dan penghapusan, lalu menawarkan PDF yang telah diubah untuk diunduh.',
        },
      ],
      note:
        'Penghapusan baru bersifat final setelah berkas yang diubah diunduh: selama Anda belum menyimpan, penandaan penghapusan masih dapat dibatalkan dengan satu klik.',
    },
    nl: {
      titre: 'Hoe u de bijlagen van een PDF beheert, stap voor stap',
      intro:
        'Deze tool toont, extraheert, voegt toe en verwijdert de bestanden die in een PDF zijn ingesloten — een ander mechanisme dan de afbeeldingen of de zichtbare tekst op de pagina’s.',
      steps: [
        {
          titre: 'Sleep uw PDF hierheen',
          texte:
            'Sleep het bestand of klik om het te kiezen. De lijst met reeds aanwezige bijlagen verschijnt meteen.',
        },
        {
          titre: 'Extraheer een bijlage, of allemaal tegelijk',
          texte:
            'Elke bijlage in de lijst heeft een eigen downloadknop; «N bestanden extraheren (ZIP)» haalt ze allemaal in één bestand op.',
        },
        {
          titre: 'Markeer de bijlagen die u wilt verwijderen',
          texte:
            'De verwijderknop markeert een bijlage in het rood; dit blijft omkeerbaar tot het moment van opslaan, dankzij de knop ongedaan maken.',
        },
        {
          titre: 'Voeg nieuwe bestanden toe',
          texte:
            'Zet ze neer in het daarvoor bestemde vak: elk bestandstype wordt geaccepteerd, en het MIME-type wordt automatisch afgeleid.',
        },
        {
          titre: 'Klik op «Wijzigingen opslaan»',
          texte:
            'VellumPDF past de toevoegingen en verwijderingen toe en biedt daarna de gewijzigde PDF aan om te downloaden.',
        },
      ],
      note:
        'De verwijdering is pas definitief zodra het gewijzigde bestand is gedownload: zolang u niet opslaat, kan een gemarkeerde verwijdering met één klik worden teruggedraaid.',
    },
    vi: {
      titre: 'Cách quản lý các tệp đính kèm của một tệp PDF, từng bước',
      intro:
        'Công cụ này liệt kê, trích xuất, thêm và gỡ bỏ các tệp được nhúng trong một tệp PDF — một cơ chế khác với hình ảnh hay văn bản hiển thị trên các trang.',
      steps: [
        {
          titre: 'Thả tệp PDF của bạn vào',
          texte: 'Kéo tệp vào hoặc nhấp để chọn. Danh sách các tệp đính kèm đã có sẵn sẽ hiển thị ngay.',
        },
        {
          titre: 'Trích xuất một tệp đính kèm, hoặc tất cả cùng lúc',
          texte: 'Mỗi tệp đính kèm trong danh sách có nút tải xuống riêng của nó; «Trích xuất N tệp (ZIP)» lấy tất cả trong một tệp nén.',
        },
        {
          titre: 'Đánh dấu những tệp cần gỡ bỏ',
          texte: 'Nút xóa đánh dấu một tệp đính kèm bằng màu đỏ; việc này vẫn có thể hoàn tác cho đến khi lưu, nhờ nút hoàn tác.',
        },
        {
          titre: 'Thêm các tệp mới',
          texte: 'Thả chúng vào khu vực dành riêng: mọi loại tệp đều được chấp nhận, và loại MIME được suy ra tự động.',
        },
        {
          titre: 'Nhấp vào «Lưu các thay đổi»',
          texte: 'VellumPDF áp dụng các phần thêm vào và gỡ bỏ, sau đó cung cấp tệp PDF đã chỉnh sửa để tải xuống.',
        },
      ],
      note: 'Việc xóa chỉ trở nên dứt khoát khi tệp đã chỉnh sửa được tải xuống: chừng nào bạn chưa lưu, một lần xóa đã đánh dấu vẫn có thể hoàn tác chỉ bằng một cú nhấp.',
    },
  },

  inspecter: {
    fr: {
      titre: 'Comment contrôler un PDF avant de l’envoyer, étape par étape',
      intro: 'Le contrôle lit le PDF sans le modifier et dit, en un seul rapport, ce qu’il révèle au-delà du texte visible : caviardage raté, versions antérieures, métadonnées, liens avec traceurs, traces d’IA, scripts, pièces jointes.',
      steps: [
        {
          titre: 'Déposez le PDF à contrôler',
          texte: 'Glissez le fichier ou cliquez pour le choisir. Le contrôle démarre aussitôt, entièrement dans votre navigateur ; un long document demande quelques secondes.',
        },
        {
          titre: 'Lisez le résumé, puis les points à corriger',
          texte: 'En tête, le nombre de points à corriger avant l’envoi. Les points suivent, du plus grave au moins grave : chacun porte une gravité, d’« Élevée » à « OK ».',
        },
        {
          titre: 'Suivez les liens « Corriger avec »',
          texte: 'Chaque point qui a une solution renvoie vers l’outil VellumPDF adapté : caviarder pour de bon, effacer les métadonnées, réparer le fichier pour supprimer ses versions antérieures, nettoyer les scripts, aplatir un formulaire.',
        },
        {
          titre: 'Gardez une trace du contrôle',
          texte: 'Le bouton « Télécharger le rapport (PDF) » enregistre le rapport, avec l’empreinte SHA-256 du fichier contrôlé. Contrôlez de nouveau le document corrigé avant de l’envoyer.',
        },
      ],
      note: 'Sur un PDF chiffré, l’analyse s’arrête à ce simple constat : la structure, le texte et les scripts restent illisibles tant que le fichier n’est pas déverrouillé.',
    },
    de: {
      titre: 'PDF vor dem Versand prüfen: Schritt für Schritt',
      intro: 'Die Prüfung liest das PDF, ohne es zu verändern, und zeigt in einem einzigen Bericht, was es über den sichtbaren Text hinaus preisgibt: mangelhafte Schwärzung, frühere Versionen, Metadaten, Links mit Trackern, KI-Spuren, Skripte, Anhänge.',
      steps: [
        {
          titre: 'Legen Sie das zu prüfende PDF ab',
          texte: 'Ziehen Sie die Datei ab, oder klicken Sie, um sie auszuwählen. Die Prüfung beginnt sofort, vollständig in Ihrem Browser; ein langes Dokument braucht einige Sekunden.',
        },
        {
          titre: 'Lesen Sie die Zusammenfassung, dann die zu behebenden Punkte',
          texte: 'Oben steht die Zahl der Punkte, die vor dem Versand zu beheben sind. Die Punkte folgen, vom schwersten zum leichtesten: Jeder trägt einen Schweregrad, von „Hoch“ bis „OK“.',
        },
        {
          titre: 'Folgen Sie den Links „Beheben mit“',
          texte: 'Jeder Punkt mit einer Lösung verweist auf das passende VellumPDF-Werkzeug: richtig schwärzen, Metadaten löschen, die Datei reparieren, um frühere Versionen zu entfernen, Skripte bereinigen, ein Formular fixieren.',
        },
        {
          titre: 'Bewahren Sie einen Nachweis der Prüfung auf',
          texte: 'Die Schaltfläche „Bericht herunterladen (PDF)“ speichert den Bericht mit der SHA-256-Prüfsumme der geprüften Datei. Prüfen Sie das korrigierte Dokument vor dem Versand erneut.',
        },
      ],
      note: 'Bei einem verschlüsselten PDF endet die Analyse mit dieser Feststellung: Aufbau, Text und Skripte bleiben unlesbar, solange die Datei nicht entsperrt ist.',
    },
    it: {
      titre: 'Come controllare un PDF prima di inviarlo, passo dopo passo',
      intro: 'Il controllo legge il PDF senza modificarlo e indica, in un solo rapporto, ciò che rivela oltre il testo visibile: oscuramento mal fatto, versioni precedenti, metadati, link con tracciatori, tracce di IA, script, allegati.',
      steps: [
        {
          titre: 'Depositi il PDF da controllare',
          texte: 'Trascini il file o clicchi per sceglierlo. Il controllo parte subito, interamente nel suo browser; un documento lungo richiede qualche secondo.',
        },
        {
          titre: 'Legga il riepilogo, poi i punti da correggere',
          texte: 'In cima, il numero di punti da correggere prima dell’invio. Seguono i punti, dal più grave al meno grave: ognuno porta una gravità, da «Alta» a «OK».',
        },
        {
          titre: 'Segua i link «Corregga con»',
          texte: 'Ogni punto che ha una soluzione rimanda allo strumento VellumPDF adatto: oscurare davvero, cancellare i metadati, riparare il file per eliminarne le versioni precedenti, pulire gli script, appiattire un modulo.',
        },
        {
          titre: 'Conservi una traccia del controllo',
          texte: 'Il pulsante «Scaricare il rapporto (PDF)» salva il rapporto, con l’impronta SHA-256 del file controllato. Controlli di nuovo il documento corretto prima di inviarlo.',
        },
      ],
      note: 'Su un PDF cifrato, l’analisi si ferma a questa semplice constatazione: struttura, testo e script restano illeggibili finché il file non viene sbloccato.',
    },
    en: {
      titre: 'How to check a PDF before sending it, step by step',
      intro: 'The check reads the PDF without changing it and tells you, in one report, what it gives away beyond the visible text: faulty redaction, earlier versions, metadata, links with trackers, AI leftovers, scripts, attachments.',
      steps: [
        {
          titre: 'Drop the PDF to check',
          texte: 'Drag the file in or click to choose it. The check starts at once, entirely in your browser; a long document takes a few seconds.',
        },
        {
          titre: 'Read the summary, then the issues to fix',
          texte: 'At the top, the number of issues to fix before sending. The issues follow, from most to least serious: each carries a severity, from “High” to “OK”.',
        },
        {
          titre: 'Follow the “Fix with” links',
          texte: 'Each issue that has a solution points to the right VellumPDF tool: redact for real, erase the metadata, repair the file to remove its earlier versions, sanitize scripts, flatten a form.',
        },
        {
          titre: 'Keep a record of the check',
          texte: 'The “Download the report (PDF)” button saves the report, with the SHA-256 fingerprint of the checked file. Check the corrected document again before sending it.',
        },
      ],
      note: 'On an encrypted PDF, the analysis stops at that finding: structure, text and scripts stay unreadable until the file is unlocked.',
    },
    es: {
      titre: 'Cómo controlar un PDF antes de enviarlo, paso a paso',
      intro: 'El control lee el PDF sin modificarlo y le dice, en un solo informe, lo que revela más allá del texto visible: censura fallida, versiones anteriores, metadatos, enlaces con rastreadores, restos de IA, scripts, adjuntos.',
      steps: [
        {
          titre: 'Suelte el PDF que desea controlar',
          texte: 'Arrastre el archivo o haga clic para elegirlo. El control empieza de inmediato, íntegramente en su navegador; un documento largo tarda unos segundos.',
        },
        {
          titre: 'Lea el resumen y después los puntos que corregir',
          texte: 'Arriba, el número de puntos que corregir antes del envío. Los puntos siguen del más grave al menos grave: cada uno lleva una gravedad, de «Alta» a «OK».',
        },
        {
          titre: 'Siga los enlaces «Corregir con»',
          texte: 'Cada punto que tiene solución remite a la herramienta VellumPDF adecuada: censurar de verdad, borrar los metadatos, reparar el archivo para eliminar sus versiones anteriores, limpiar los scripts, aplanar un formulario.',
        },
        {
          titre: 'Conserve un registro del control',
          texte: 'El botón «Descargar el informe (PDF)» guarda el informe, con la huella SHA-256 del archivo controlado. Vuelva a controlar el documento corregido antes de enviarlo.',
        },
      ],
      note: 'En un PDF cifrado, el análisis se detiene en esa simple constatación: la estructura, el texto y los scripts siguen siendo ilegibles mientras el archivo no se desbloquee.',
    },
    pt: {
      titre: 'Como verificar um PDF antes de enviá-lo, passo a passo',
      intro: 'A verificação lê o PDF sem alterá-lo e diz, em um único relatório, o que ele revela além do texto visível: ocultação malfeita, versões anteriores, metadados, links com rastreadores, vestígios de IA, scripts, anexos.',
      steps: [
        {
          titre: 'Solte o PDF a verificar',
          texte: 'Arraste o arquivo ou clique para escolhê-lo. A verificação começa na hora, inteiramente no seu navegador; um documento longo leva alguns segundos.',
        },
        {
          titre: 'Leia o resumo e depois os pontos a corrigir',
          texte: 'No alto, o número de pontos a corrigir antes do envio. Os pontos vêm em seguida, do mais grave ao menos grave: cada um traz uma gravidade, de «Alta» a «OK».',
        },
        {
          titre: 'Siga os links «Corrigir com»',
          texte: 'Cada ponto que tem solução leva à ferramenta VellumPDF adequada: ocultar de verdade, apagar os metadados, reparar o arquivo para remover as versões anteriores, limpar os scripts, achatar um formulário.',
        },
        {
          titre: 'Guarde um registro da verificação',
          texte: 'O botão «Baixar o relatório (PDF)» salva o relatório, com a impressão digital SHA-256 do arquivo verificado. Verifique de novo o documento corrigido antes de enviá-lo.',
        },
      ],
      note: 'Em um PDF criptografado, a análise para nessa simples constatação: a estrutura, o texto e os scripts continuam ilegíveis enquanto o arquivo não for desbloqueado.',
    },
    hi: {
      titre: 'भेजने से पहले PDF की जाँच कैसे करें, चरण-दर-चरण',
      intro: 'जाँच PDF को बदले बिना पढ़ती है और एक ही रिपोर्ट में बताती है कि वह दिखने वाले टेक्स्ट से आगे क्या उजागर करती है: त्रुटिपूर्ण रिडैक्शन, पिछले संस्करण, मेटाडेटा, ट्रैकर वाले लिंक, AI के निशान, स्क्रिप्ट, संलग्न फ़ाइलें।',
      steps: [
        {
          titre: 'जाँचने वाली PDF छोड़ें',
          texte: 'फ़ाइल खींचें या उसे चुनने के लिए क्लिक करें। जाँच तुरंत शुरू हो जाती है, पूरी तरह आपके ब्राउज़र में; लंबे दस्तावेज़ में कुछ सेकंड लगते हैं।',
        },
        {
          titre: 'सारांश पढ़ें, फिर ठीक करने वाले बिंदु',
          texte: 'सबसे ऊपर भेजने से पहले ठीक करने वाले बिंदुओं की संख्या होती है। उसके बाद बिंदु सबसे गंभीर से कम गंभीर के क्रम में आते हैं: हर बिंदु की एक गंभीरता होती है, “उच्च” से “ठीक” तक।',
        },
        {
          titre: '“इससे ठीक करें” लिंक का अनुसरण करें',
          texte: 'जिस बिंदु का हल है, वह सही VellumPDF टूल की ओर भेजता है: सचमुच रिडैक्ट करना, मेटाडेटा मिटाना, पिछले संस्करण हटाने के लिए फ़ाइल रिपेयर करना, स्क्रिप्ट साफ़ करना, फ़ॉर्म फ़्लैटन करना।',
        },
        {
          titre: 'जाँच का रिकॉर्ड रखें',
          texte: '“रिपोर्ट डाउनलोड करें (PDF)” बटन रिपोर्ट सहेजता है, जिसमें जाँची गई फ़ाइल का SHA-256 फ़िंगरप्रिंट होता है। भेजने से पहले सुधारे हुए दस्तावेज़ की दोबारा जाँच करें।',
        },
      ],
      note: 'एन्क्रिप्टेड PDF पर, विश्लेषण इसी सरल निष्कर्ष पर रुक जाता है: जब तक फ़ाइल अनलॉक न हो, संरचना, टेक्स्ट और स्क्रिप्ट पढ़े नहीं जा सकते।',
    },
    ar: {
      titre: 'كيف تفحص ملف PDF قبل إرساله، خطوة بخطوة',
      intro: 'يقرأ الفحص ملف PDF دون تعديله ويبيّن لك في تقرير واحد ما يكشفه بما يتجاوز النص المرئي: تسويد فاشل، وإصدارات سابقة، وبيانات وصفية، وروابط بها متتبِّعات، وآثار الذكاء الاصطناعي، وبرامج نصية، ومرفقات.',
      steps: [
        {
          titre: 'أفلت ملف PDF المراد فحصه',
          texte: 'اسحب الملف أو انقر لاختياره. يبدأ الفحص فورًا، بالكامل داخل متصفحك؛ وقد يستغرق مستند طويل بضع ثوانٍ.',
        },
        {
          titre: 'اقرأ الملخص ثم النقاط التي تحتاج إلى تصحيح',
          texte: 'في الأعلى عدد النقاط التي ينبغي تصحيحها قبل الإرسال. ثم تأتي النقاط من الأشد خطورة إلى الأخف: تحمل كل نقطة درجة خطورة، من «عالية» إلى «سليم».',
        },
        {
          titre: 'اتبع روابط «صحّح باستخدام»',
          texte: 'تحيل كل نقطة لها حل إلى أداة VellumPDF المناسبة: التسويد الفعلي، ومحو البيانات الوصفية، وإصلاح الملف لإزالة إصداراته السابقة، وتنظيف البرامج النصية، وتسطيح نموذج.',
        },
        {
          titre: 'احتفظ بأثر للفحص',
          texte: 'يحفظ الزر «تنزيل التقرير (PDF)» التقرير مع بصمة SHA-256 للملف الذي جرى فحصه. افحص المستند بعد تصحيحه مرة أخرى قبل إرساله.',
        },
      ],
      note: 'في ملف PDF مشفّر، يتوقف التحليل عند هذه الملاحظة البسيطة: تبقى البنية والنص والبرامج النصية غير مقروءة ما دام الملف لم تُزَل حمايته.',
    },
    th: {
      titre: 'วิธีตรวจสอบ PDF ก่อนส่ง ทีละขั้นตอน',
      intro: 'การตรวจสอบอ่าน PDF โดยไม่แก้ไข และบอกในรายงานเดียวว่าไฟล์เปิดเผยอะไรเกินกว่าข้อความที่มองเห็น ได้แก่ การปกปิดข้อมูลที่ล้มเหลว เวอร์ชันก่อนหน้า เมทาดาทา ลิงก์ที่มีตัวติดตาม ร่องรอยของ AI สคริปต์ และไฟล์แนบ',
      steps: [
        {
          titre: 'วาง PDF ที่ต้องการตรวจสอบ',
          texte: 'ลากไฟล์มาวาง หรือคลิกเพื่อเลือก การตรวจสอบเริ่มทันที ทั้งหมดในเบราว์เซอร์ของคุณ เอกสารยาวใช้เวลาไม่กี่วินาที',
        },
        {
          titre: 'อ่านสรุป แล้วดูข้อที่ต้องแก้ไข',
          texte: 'ด้านบนแสดงจำนวนข้อที่ควรแก้ไขก่อนส่ง จากนั้นเรียงข้อที่พบจากรุนแรงมากไปน้อย แต่ละข้อมีระดับความรุนแรง ตั้งแต่ “สูง” ถึง “ปกติ”',
        },
        {
          titre: 'ตามลิงก์ “แก้ไขด้วย”',
          texte: 'ทุกข้อที่มีวิธีแก้จะลิงก์ไปยังเครื่องมือ VellumPDF ที่เหมาะสม ได้แก่ ปกปิดข้อมูลให้จริง ลบเมทาดาทา ซ่อมแซมไฟล์เพื่อลบเวอร์ชันก่อนหน้า ล้างสคริปต์ แฟลตเทนแบบฟอร์ม',
        },
        {
          titre: 'เก็บบันทึกการตรวจสอบไว้',
          texte: 'ปุ่ม “ดาวน์โหลดรายงาน (PDF)” บันทึกรายงานพร้อมค่าแฮช SHA-256 ของไฟล์ที่ตรวจสอบ ตรวจสอบเอกสารที่แก้ไขแล้วอีกครั้งก่อนส่ง',
        },
      ],
      note: 'กับ PDF ที่เข้ารหัส การวิเคราะห์จะหยุดที่ข้อสังเกตนี้ โครงสร้าง ข้อความ และสคริปต์ยังอ่านไม่ได้ตราบที่ไฟล์ยังไม่ถูกปลดล็อก',
    },
    ja: {
      titre: 'PDFを送る前に確認する手順',
      intro: '確認は、PDFを変更せずに読み取り、見えているテキスト以外に何が漏れているかを、1つのレポートで示します。不完全な墨消し、以前のバージョン、メタデータ、トラッカー付きリンク、AIの痕跡、スクリプト、添付ファイルです。',
      steps: [
        {
          titre: '確認するPDFをドロップする',
          texte: 'ファイルをドラッグするか、クリックして選びます。確認はすぐに始まり、すべてお使いのブラウザー内で行われます。長いドキュメントでは、数秒かかります。',
        },
        {
          titre: '要約を読み、修正する項目を確認する',
          texte: '先頭に、送信前に修正すべき項目の数が表示されます。項目は、重大なものから順に並び、それぞれに「高」から「OK」までの重大度が付きます。',
        },
        {
          titre: '「修正に使うツール：」のリンクをたどる',
          texte: '解決方法のある項目は、それぞれ適切なVellumPDFのツールにつながります。本当に墨消しする、メタデータを消す、ファイルを修復して以前のバージョンを取り除く、スクリプトを除去する、フォームをフラット化する、などです。',
        },
        {
          titre: '確認の記録を残す',
          texte: '「レポートをダウンロード（PDF）」ボタンで、確認したファイルのSHA-256ハッシュ値を添えたレポートを保存できます。修正したドキュメントは、送信する前にもう一度確認してください。',
        },
      ],
      note: '暗号化されたPDFでは、分析はこの確認で終わります。ファイルのロックを解除するまで、構造、テキスト、スクリプトは読み取れません。',
    },
    uk: {
      titre: 'Як перевірити PDF перед надсиланням: крок за кроком',
      intro: 'Перевірка читає PDF, не змінюючи його, і одним звітом повідомляє, що він видає, окрім видимого тексту: невдале приховування даних, попередні версії, метадані, посилання з трекерами, сліди ШІ, скрипти, вкладення.',
      steps: [
        {
          titre: 'Перетягніть PDF для перевірки',
          texte: 'Перетягніть файл або натисніть, щоб його вибрати. Перевірка починається одразу й цілком відбувається у Вашому браузері; довгому документу потрібно кілька секунд.',
        },
        {
          titre: 'Прочитайте підсумок, а потім пункти для виправлення',
          texte: 'Угорі — кількість пунктів, які потрібно виправити перед надсиланням. Далі йдуть самі пункти, від найсерйозніших до менш серйозних: кожен має серйозність, від «Висока» до «OK».',
        },
        {
          titre: 'Перейдіть за посиланнями «Виправити за допомогою»',
          texte: 'Кожен пункт, для якого є рішення, веде до відповідного інструмента VellumPDF: приховати дані по-справжньому, стерти метадані, відновити файл, щоб прибрати його попередні версії, очистити скрипти, звести форму до плаского документа.',
        },
        {
          titre: 'Збережіть слід перевірки',
          texte: 'Кнопка «Завантажити звіт (PDF)» зберігає звіт разом із відбитком SHA-256 перевіреного файлу. Перевірте виправлений документ ще раз, перш ніж його надсилати.',
        },
      ],
      note: 'У зашифрованому PDF аналіз зупиняється на цьому твердженні: структура, текст і скрипти лишаються нечитабельними, доки файл не розблоковано.',
    },
    ko: {
      titre: 'PDF를 보내기 전에 검사하는 방법',
      intro: '검사는 PDF를 수정하지 않고 읽으며, 눈에 보이는 텍스트 외에 무엇이 드러나는지 보고서 하나로 알려 줍니다: 잘못된 가리기, 이전 버전, 메타데이터, 추적기가 있는 링크, AI 흔적, 스크립트, 첨부 파일.',
      steps: [
        {
          titre: '검사할 PDF 놓기',
          texte: '파일을 끌어다 놓거나 클릭해서 선택합니다. 검사는 바로 시작되며 전적으로 브라우저에서 이루어집니다. 긴 문서는 몇 초가 걸립니다.',
        },
        {
          titre: '요약을 읽고 수정할 항목 확인하기',
          texte: '맨 위에 전송 전에 수정할 항목의 수가 표시됩니다. 항목은 심각한 것부터 순서대로 이어지며, 각 항목에는 「높음」부터 「양호」까지 심각도가 붙습니다.',
        },
        {
          titre: '「수정 도구:」 링크 따라가기',
          texte: '해결 방법이 있는 항목은 알맞은 VellumPDF 도구로 연결됩니다: 제대로 가리기, 메타데이터 지우기, 파일을 복구하여 이전 버전 제거하기, 스크립트 정리하기, 양식 평면화하기.',
        },
        {
          titre: '검사 기록 보관하기',
          texte: '「보고서 내려받기(PDF)」 버튼은 검사한 파일의 SHA-256 해시와 함께 보고서를 저장합니다. 수정한 문서는 보내기 전에 다시 검사하십시오.',
        },
      ],
      note: '암호화된 PDF에서는 분석이 이 확인으로 끝납니다. 파일의 잠금을 해제하기 전에는 구조, 텍스트, 스크립트를 읽을 수 없습니다.',
    },
    ru: {
      titre: 'Как проверить PDF перед отправкой: шаг за шагом',
      intro: 'Проверка читает PDF, не изменяя его, и в одном отчёте сообщает, что он выдаёт помимо видимого текста: неудачное скрытие данных, предыдущие версии, метаданные, ссылки с трекерами, следы ИИ, скрипты, вложения.',
      steps: [
        {
          titre: 'Перетащите PDF для проверки',
          texte: 'Перетащите файл или нажмите, чтобы выбрать его. Проверка начинается сразу и целиком выполняется в вашем браузере; длинному документу нужно несколько секунд.',
        },
        {
          titre: 'Прочтите сводку, затем пункты для исправления',
          texte: 'Вверху — число пунктов, которые нужно исправить до отправки. Ниже идут сами пункты, от самых серьёзных к менее серьёзным: у каждого указана серьёзность, от «Высокая» до «ОК».',
        },
        {
          titre: 'Перейдите по ссылкам «Исправить с помощью»',
          texte: 'Каждый пункт, для которого есть решение, ведёт к подходящему инструменту VellumPDF: скрыть данные по-настоящему, стереть метаданные, восстановить файл, чтобы убрать его предыдущие версии, очистить скрипты, свести форму в плоский документ.',
        },
        {
          titre: 'Сохраните след проверки',
          texte: 'Кнопка «Скачать отчёт (PDF)» сохраняет отчёт вместе с отпечатком SHA-256 проверенного файла. Проверьте исправленный документ ещё раз, прежде чем его отправлять.',
        },
      ],
      note: 'В зашифрованном PDF анализ ограничивается этим фактом: структура, текст и скрипты остаются нечитаемыми, пока файл не разблокирован.',
    },
    zh: {
      titre: '发送前检查 PDF 的步骤',
      intro: '检查会在不修改的情况下读取 PDF，并用一份报告告诉您，除可见文字之外它还泄露了什么：涂黑不彻底、早期版本、元数据、带跟踪器的链接、AI 痕迹、脚本、附件。',
      steps: [
        {
          titre: '放入要检查的 PDF',
          texte: '把文件拖进来，或点击选择。检查立即开始，全部在您的浏览器中进行；较长的文档需要几秒钟。',
        },
        {
          titre: '先看摘要，再看需要修正的项目',
          texte: '最上方是发送前需要修正的项目数量。各项目按严重程度从高到低排列：每项都带有严重程度，从“高”到“正常”。',
        },
        {
          titre: '点击“使用以下工具修正”链接',
          texte: '每个有解决办法的项目都会指向合适的 VellumPDF 工具：真正涂黑、清除元数据、修复文件以去掉早期版本、清理脚本、拼合表单。',
        },
        {
          titre: '保留检查记录',
          texte: '“下载报告（PDF）”按钮会保存报告，并附上被检查文件的 SHA-256 指纹。发送前，请再检查一遍修正后的文档。',
        },
      ],
      note: '对于已加密的 PDF，分析到这一结论为止：在文件解除密码之前，结构、文字和脚本都无法读取。',
    },
    pl: {
      titre: 'Jak sprawdzić PDF przed wysłaniem, krok po kroku',
      intro: 'Kontrola odczytuje plik PDF bez zmieniania go i mówi w jednym raporcie, co ujawnia poza widocznym tekstem: źle wykonane zaczernienie, wcześniejsze wersje, metadane, linki z elementami śledzącymi, ślady AI, skrypty, załączniki.',
      steps: [
        {
          titre: 'Upuść plik PDF do sprawdzenia',
          texte: 'Przeciągnij plik lub kliknij, aby go wybrać. Kontrola rusza od razu, w całości w przeglądarce; długi dokument zajmuje kilka sekund.',
        },
        {
          titre: 'Przeczytaj podsumowanie, a potem punkty do poprawienia',
          texte: 'Na górze widać liczbę punktów do poprawienia przed wysłaniem. Punkty następują od najpoważniejszego do najmniej poważnego: każdy ma wagę, od „Wysoka” do „OK”.',
        },
        {
          titre: 'Skorzystaj z linków „Napraw za pomocą”',
          texte: 'Każdy punkt, który ma rozwiązanie, wskazuje odpowiednie narzędzie VellumPDF: zaczernić naprawdę, usunąć metadane, naprawić plik, by pozbyć się wcześniejszych wersji, wyczyścić skrypty, spłaszczyć formularz.',
        },
        {
          titre: 'Zachowaj ślad kontroli',
          texte: 'Przycisk „Pobierz raport (PDF)” zapisuje raport wraz z odciskiem SHA-256 kontrolowanego pliku. Sprawdź poprawiony dokument jeszcze raz przed wysłaniem.',
        },
      ],
      note: 'W zaszyfrowanym pliku PDF analiza kończy się na tym prostym stwierdzeniu: struktura, tekst i skrypty pozostają nieczytelne, dopóki plik nie zostanie odblokowany.',
    },
    tr: {
      titre: 'Göndermeden önce bir PDF nasıl kontrol edilir, adım adım',
      intro: 'Kontrol, PDF’i değiştirmeden okur ve görünen metnin ötesinde neleri ele verdiğini tek bir raporda söyler: hatalı karartma, önceki sürümler, meta veriler, izleyicili bağlantılar, yapay zeka izleri, betikler, ekler.',
      steps: [
        {
          titre: 'Kontrol edilecek PDF’i bırakın',
          texte: 'Dosyayı sürükleyin veya seçmek için tıklayın. Kontrol hemen, tamamen tarayıcınızda başlar; uzun bir belge birkaç saniye sürer.',
        },
        {
          titre: 'Önce özeti, sonra düzeltilecek noktaları okuyun',
          texte: 'En üstte, göndermeden önce düzeltilecek nokta sayısı yer alır. Noktalar en ciddiden en az ciddiye doğru sıralanır: her birinin bir önem derecesi vardır, «Yüksek» ile «Tamam» arasında.',
        },
        {
          titre: '«Şununla düzelt:» bağlantılarını izleyin',
          texte: 'Çözümü olan her nokta sizi uygun VellumPDF aracına yönlendirir: gerçekten karartmak, meta verileri silmek, önceki sürümleri kaldırmak için dosyayı onarmak, betikleri temizlemek, bir formu düzleştirmek.',
        },
        {
          titre: 'Kontrolün kaydını saklayın',
          texte: '«Raporu indir (PDF)» düğmesi, kontrol edilen dosyanın SHA-256 parmak iziyle birlikte raporu kaydeder. Düzeltilen belgeyi göndermeden önce yeniden kontrol edin.',
        },
      ],
      note: 'Şifrelenmiş bir PDF’te analiz bu basit tespitte durur: dosyanın kilidi açılmadıkça yapı, metin ve betikler okunamaz kalır.',
    },
    id: {
      titre: 'Cara memeriksa PDF sebelum dikirim, langkah demi langkah',
      intro: 'Pemeriksaan membaca PDF tanpa mengubahnya dan memberi tahu Anda dalam satu laporan apa yang diungkapkannya selain teks yang terlihat: penyensoran yang gagal, versi sebelumnya, metadata, tautan pelacak, jejak AI, skrip, lampiran.',
      steps: [
        {
          titre: 'Letakkan PDF yang akan diperiksa',
          texte: 'Seret berkas ke sini atau klik untuk memilihnya. Pemeriksaan langsung dimulai, sepenuhnya di peramban Anda; dokumen panjang memerlukan beberapa detik.',
        },
        {
          titre: 'Baca ringkasan, lalu temuan yang perlu diperbaiki',
          texte: 'Di bagian atas tertera jumlah temuan yang perlu diperbaiki sebelum dikirim. Temuan menyusul dari yang paling berat hingga yang paling ringan: masing-masing memiliki tingkat keparahan, dari «Tinggi» hingga «OK».',
        },
        {
          titre: 'Ikuti tautan «Perbaiki dengan»',
          texte: 'Setiap temuan yang memiliki solusi mengarah ke alat VellumPDF yang sesuai: menyensor dengan benar, menghapus metadata, memperbaiki berkas untuk menghapus versi sebelumnya, membersihkan skrip, meratakan formulir.',
        },
        {
          titre: 'Simpan catatan pemeriksaan',
          texte: 'Tombol «Unduh laporan (PDF)» menyimpan laporan, lengkap dengan sidik jari SHA-256 dari berkas yang diperiksa. Periksa kembali dokumen yang sudah diperbaiki sebelum mengirimnya.',
        },
      ],
      note: 'Pada PDF yang terenkripsi, analisis berhenti pada temuan sederhana ini: struktur, teks, dan skrip tetap tidak dapat dibaca selama berkas belum dibuka kuncinya.',
    },
    nl: {
      titre: 'Een PDF controleren voor het verzenden, stap voor stap',
      intro: 'De controle leest de PDF zonder hem te wijzigen en zegt u in één rapport wat hij prijsgeeft buiten de zichtbare tekst: mislukte zwartlakking, eerdere versies, metadata, links met trackers, AI-resten, scripts, bijlagen.',
      steps: [
        {
          titre: 'Voeg de te controleren PDF toe',
          texte: 'Sleep het bestand erheen of klik om het te kiezen. De controle begint meteen, volledig in uw browser; een lang document kost enkele seconden.',
        },
        {
          titre: 'Lees de samenvatting en daarna de punten om te corrigeren',
          texte: 'Bovenaan staat het aantal punten dat u voor het verzenden moet corrigeren. De punten volgen van ernstig naar minder ernstig: elk heeft een ernst, van “Hoog” tot “OK”.',
        },
        {
          titre: 'Volg de links “Corrigeren met”',
          texte: 'Elk punt met een oplossing verwijst naar de juiste VellumPDF-tool: echt zwartlakken, de metadata wissen, het bestand herstellen om de eerdere versies te verwijderen, scripts opschonen, een formulier afvlakken.',
        },
        {
          titre: 'Bewaar een spoor van de controle',
          texte: 'De knop “Rapport downloaden (PDF)” slaat het rapport op, met de SHA-256-vingerafdruk van het gecontroleerde bestand. Controleer het gecorrigeerde document opnieuw voordat u het verstuurt.',
        },
      ],
      note: 'Bij een versleutelde PDF stopt de analyse bij die eenvoudige vaststelling: de structuur, de tekst en de scripts blijven onleesbaar zolang het bestand niet is ontgrendeld.',
    },
    vi: {
      titre: 'Cách kiểm tra một PDF trước khi gửi, từng bước',
      intro: 'Việc kiểm tra đọc PDF mà không thay đổi nó và cho bạn biết trong một báo cáo duy nhất tệp tiết lộ điều gì ngoài văn bản hiển thị: bôi đen không đúng cách, phiên bản trước đó, siêu dữ liệu, liên kết có trình theo dõi, dấu vết AI, script, tệp đính kèm.',
      steps: [
        {
          titre: 'Thả tệp PDF cần kiểm tra vào',
          texte: 'Kéo tệp vào hoặc nhấp để chọn. Việc kiểm tra bắt đầu ngay, hoàn toàn trong trình duyệt của bạn; một tài liệu dài cần vài giây.',
        },
        {
          titre: 'Đọc phần tóm tắt, rồi các điểm cần khắc phục',
          texte: 'Ở đầu trang là số điểm cần khắc phục trước khi gửi. Các điểm theo sau, từ nghiêm trọng nhất đến ít nghiêm trọng nhất: mỗi điểm mang một mức độ nghiêm trọng, từ «Cao» đến «OK».',
        },
        {
          titre: 'Theo các liên kết «Sửa bằng»',
          texte: 'Mỗi điểm có cách khắc phục sẽ dẫn đến đúng công cụ VellumPDF cần dùng: bôi đen thật sự, xóa siêu dữ liệu, sửa chữa tệp để loại các phiên bản trước đó, dọn dẹp script, làm phẳng biểu mẫu.',
        },
        {
          titre: 'Giữ lại dấu vết của lần kiểm tra',
          texte: 'Nút «Tải xuống báo cáo (PDF)» lưu báo cáo kèm dấu vân tay SHA-256 của tệp đã kiểm tra. Hãy kiểm tra lại tài liệu đã sửa trước khi gửi.',
        },
      ],
      note: 'Với một tệp PDF đã mã hóa, việc phân tích chỉ dừng lại ở phát hiện đơn giản đó: cấu trúc, văn bản và script vẫn không đọc được chừng nào tệp chưa được mở khóa.',
    },
  },

  accessibilite: {
    fr: {
      titre: 'Comment contrôler l’accessibilité d’un PDF, étape par étape',
      intro:
        'Ce contrôle en onze points lit ce qu’un lecteur d’écran peut réellement exploiter dans un PDF — titre, langue, structure, contraste — sans jamais modifier le fichier.',
      steps: [
        {
          titre: 'Déposez le PDF à contrôler',
          texte: 'Glissez le fichier ou cliquez pour le choisir. Le contrôle s’exécute aussitôt, entièrement dans votre navigateur.',
        },
        {
          titre: 'Lisez l’état de chaque point',
          texte:
            'Titre, langue déclarée, texte réel ou image scannée, balisage, images avec texte de remplacement, titres hiérarchisés, signets, champs de formulaire, contraste estimé, identifiant PDF/UA et restrictions d’accès : chaque point est marqué conforme, à améliorer, bloquant ou non vérifié.',
        },
        {
          titre: 'Suivez les liens « Corriger avec » quand ils existent',
          texte:
            'Une page sans texte se rattrape par la reconnaissance de caractères, des restrictions se lèvent avec l’outil de déverrouillage — mais le balisage de structure et les textes de remplacement se font dans le logiciel qui a produit le document, pas dans VellumPDF.',
        },
        {
          titre: 'Téléchargez le rapport',
          texte: 'Le bouton « Télécharger le rapport » produit un document reprenant les onze points, la date du contrôle et le nom du fichier examiné.',
        },
      ],
      note: 'Ce contrôle ne remplace pas une conformité PDF/UA (ISO 14289-1) complète : il ne vérifie ni l’ordre de lecture réel, ni les tableaux et listes balisés avec leurs en-têtes, ni la pertinence des textes de remplacement — seulement leur présence. Sur un fichier chiffré, les points concernés restent « non vérifiés » plutôt que déclarés conformes.',
    },
    de: {
      titre: 'PDF-Barrierefreiheit prüfen: Schritt für Schritt',
      intro:
        'Diese Prüfung in elf Punkten liest, was ein Screenreader in einem PDF tatsächlich nutzen kann — Titel, Sprache, Struktur, Kontrast —, ohne die Datei je zu verändern.',
      steps: [
        {
          titre: 'Legen Sie das zu prüfende PDF ab',
          texte: 'Ziehen Sie die Datei ab, oder klicken Sie, um sie auszuwählen. Die Prüfung läuft sofort, vollständig in Ihrem Browser.',
        },
        {
          titre: 'Lesen Sie den Status jedes Punkts',
          texte:
            'Titel, angegebene Sprache, echter Text oder eingescanntes Bild, Auszeichnung, Bilder mit Alternativtext, hierarchisierte Überschriften, Lesezeichen, Formularfelder, geschätzter Kontrast, PDF/UA-Kennung und Zugriffsbeschränkungen: Jeder Punkt gilt als konform, zu verbessern, blockierend oder nicht geprüft.',
        },
        {
          titre: 'Folgen Sie den Links «Beheben mit», wo vorhanden',
          texte:
            'Eine Seite ohne Text holt die Texterkennung nach, Einschränkungen hebt das Entsperren-Werkzeug auf — doch die Strukturauszeichnung und die Alternativtexte entstehen in der Software, die das Dokument erzeugt hat, nicht in VellumPDF.',
        },
        {
          titre: 'Laden Sie den Bericht herunter',
          texte: 'Die Schaltfläche «Bericht herunterladen» erzeugt ein Dokument mit den elf Punkten, dem Prüfdatum und dem Namen der geprüften Datei.',
        },
      ],
      note: 'Diese Prüfung ersetzt keine vollständige PDF/UA-Konformität (ISO 14289-1): Sie prüft weder die tatsächliche Lesereihenfolge noch getaggte Tabellen und Listen mit ihren Kopfzeilen, noch die Treffsicherheit der Alternativtexte — nur deren Vorhandensein. Bei einer verschlüsselten Datei bleiben die betroffenen Punkte «nicht geprüft» statt als konform zu gelten.',
    },
    it: {
      titre: 'Come controllare l’accessibilità di un PDF, passo dopo passo',
      intro:
        'Questo controllo in undici punti legge ciò che un lettore di schermo può realmente utilizzare in un PDF — titolo, lingua, struttura, contrasto — senza mai modificare il file.',
      steps: [
        {
          titre: 'Depositi il PDF da controllare',
          texte: 'Trascini il file oppure clicchi per selezionarlo. Il controllo si esegue subito, interamente nel Suo browser.',
        },
        {
          titre: 'Legga lo stato di ogni punto',
          texte:
            'Titolo, lingua dichiarata, testo reale o immagine scansionata, tag, immagini con testo alternativo, titoli gerarchizzati, segnalibri, campi del modulo, contrasto stimato, identificativo PDF/UA e restrizioni di accesso: ogni punto è indicato come conforme, da migliorare, bloccante o non verificato.',
        },
        {
          titre: 'Segua i link «Corregga con» quando esistono',
          texte:
            'Una pagina senza testo si recupera con il riconoscimento dei caratteri, le restrizioni si tolgono con lo strumento di sblocco — ma il tag di struttura e i testi alternativi si fanno nel programma che ha prodotto il documento, non in VellumPDF.',
        },
        {
          titre: 'Scarichi il rapporto',
          texte: 'Il pulsante «Scaricare il rapporto» produce un documento con gli undici punti, la data del controllo e il nome del file esaminato.',
        },
      ],
      note: 'Questo controllo non sostituisce una conformità PDF/UA (ISO 14289-1) completa: non verifica né l’ordine di lettura reale, né le tabelle e gli elenchi con tag e le loro intestazioni, né la pertinenza dei testi alternativi — solo la loro presenza. Su un file cifrato, i punti interessati restano «non verificati» anziché dichiarati conformi.',
    },
    en: {
      titre: 'How to check a PDF’s accessibility, step by step',
      intro:
        'This eleven-point check reads what a screen reader can actually use in a PDF — title, language, structure, contrast — without ever changing the file.',
      steps: [
        {
          titre: 'Drop the PDF to check',
          texte: 'Drag the file in, or click to browse for it. The check runs right away, entirely in your browser.',
        },
        {
          titre: 'Read the status of each point',
          texte:
            'Title, declared language, real text or scanned image, tagging, images with alternative text, ranked headings, bookmarks, form fields, estimated contrast, PDF/UA identifier and access restrictions: each point is marked compliant, to improve, blocking or not checked.',
        },
        {
          titre: 'Follow the “Fix with” links where they exist',
          texte:
            'A page with no text is fixed with text recognition, restrictions are lifted with the unlock tool — but structure tagging and alternative text are done in the software that produced the document, not in VellumPDF.',
        },
        {
          titre: 'Download the report',
          texte: 'The “Download the report” button produces a document with the eleven points, the check’s date and the name of the file examined.',
        },
      ],
      note: 'This check does not replace full PDF/UA conformance (ISO 14289-1): it checks neither the actual reading order, nor tagged tables and lists with their headers, nor how accurate the alternative texts are — only whether they exist. On an encrypted file, the affected points stay “not checked” rather than declared compliant.',
    },
    es: {
      titre: 'Cómo comprobar la accesibilidad de un PDF, paso a paso',
      intro:
        'Esta comprobación de once puntos lee lo que un lector de pantalla puede realmente aprovechar en un PDF — título, idioma, estructura, contraste — sin modificar nunca el archivo.',
      steps: [
        {
          titre: 'Suelte el PDF que desea comprobar',
          texte: 'Arrastre el archivo o haga clic para elegirlo. La comprobación se ejecuta de inmediato, íntegramente en su navegador.',
        },
        {
          titre: 'Lea el estado de cada punto',
          texte:
            'Título, idioma declarado, texto real o imagen escaneada, etiquetado, imágenes con texto alternativo, títulos jerarquizados, marcadores, campos de formulario, contraste estimado, identificador PDF/UA y restricciones de acceso: cada punto se marca como conforme, por mejorar, bloqueante o no verificado.',
        },
        {
          titre: 'Siga los enlaces «Corregir con» cuando existan',
          texte:
            'Una página sin texto se recupera mediante el reconocimiento de caracteres, las restricciones se levantan con la herramienta de desbloqueo — pero el etiquetado de estructura y los textos alternativos se hacen en el programa que produjo el documento, no en VellumPDF.',
        },
        {
          titre: 'Descargue el informe',
          texte: 'El botón «Descargar el informe» produce un documento con los once puntos, la fecha de la comprobación y el nombre del archivo examinado.',
        },
      ],
      note: 'Esta comprobación no sustituye una conformidad PDF/UA (ISO 14289-1) completa: no verifica ni el orden de lectura real, ni las tablas y listas etiquetadas con sus encabezados, ni la pertinencia de los textos alternativos — solo su presencia. En un archivo cifrado, los puntos afectados permanecen «No verificado» en lugar de declararse conformes.',
    },
    pt: {
      titre: 'Como verificar a acessibilidade de um PDF, passo a passo',
      intro:
        'Esta verificação em onze pontos lê o que um leitor de tela realmente consegue aproveitar em um PDF — título, idioma, estrutura, contraste — sem nunca alterar o arquivo.',
      steps: [
        {
          titre: 'Solte o PDF que deseja verificar',
          texte: 'Arraste o arquivo ou clique para escolhê-lo. A verificação é executada na hora, inteiramente no seu navegador.',
        },
        {
          titre: 'Leia o estado de cada ponto',
          texte:
            'Título, idioma declarado, texto real ou imagem digitalizada, etiquetagem, imagens com texto alternativo, títulos hierarquizados, marcadores, campos de formulário, contraste estimado, identificador PDF/UA e restrições de acesso: cada ponto é marcado como conforme, a melhorar, bloqueante ou não verificado.',
        },
        {
          titre: 'Siga os links «Corrigir com» quando existirem',
          texte:
            'Uma página sem texto se recupera pelo reconhecimento de caracteres, as restrições se removem com a ferramenta de desbloqueio — mas a etiquetagem de estrutura e os textos alternativos se fazem no programa que produziu o documento, não no VellumPDF.',
        },
        {
          titre: 'Baixe o relatório',
          texte: 'O botão «Baixar o relatório» produz um documento com os onze pontos, a data da verificação e o nome do arquivo examinado.',
        },
      ],
      note: 'Esta verificação não substitui uma conformidade PDF/UA (ISO 14289-1) completa: ela não verifica nem a ordem de leitura real, nem as tabelas e listas etiquetadas com os seus cabeçalhos, nem a pertinência dos textos alternativos — só a presença deles. Em um arquivo criptografado, os pontos afetados ficam como «Não verificado» em vez de serem declarados conformes.',
    },
    hi: {
      titre: 'PDF की सुगम्यता कैसे जाँचें, चरण-दर-चरण',
      intro:
        'ग्यारह बिंदुओं वाली यह जाँच पढ़ती है कि PDF में स्क्रीन रीडर असल में क्या इस्तेमाल कर सकता है — शीर्षक, भाषा, संरचना, कंट्रास्ट — फ़ाइल को कभी बदले बिना।',
      steps: [
        {
          titre: 'जाँचने वाली PDF छोड़ें',
          texte: 'फ़ाइल खींचें या उसे चुनने के लिए क्लिक करें। जाँच तुरंत चलती है, पूरी तरह आपके ब्राउज़र में।',
        },
        {
          titre: 'हर बिंदु की स्थिति पढ़ें',
          texte:
            'शीर्षक, घोषित भाषा, असली टेक्स्ट या स्कैन की इमेज, टैगिंग, वैकल्पिक टेक्स्ट वाली इमेज, श्रेणीबद्ध शीर्षक, बुकमार्क, फ़ॉर्म फ़ील्ड, अनुमानित कंट्रास्ट, PDF/UA पहचानकर्ता और पहुँच की पाबंदियाँ: हर बिंदु अनुरूप, सुधार योग्य, बाधक या सत्यापित नहीं चिह्नित होता है।',
        },
        {
          titre: 'जब हों तब “इससे ठीक करें” लिंक का अनुसरण करें',
          texte:
            'बिना टेक्स्ट वाला पृष्ठ अक्षर पहचान से सुधरता है, पाबंदियाँ अनलॉक टूल से हटती हैं — पर संरचना की टैगिंग और वैकल्पिक टेक्स्ट उसी सॉफ़्टवेयर में होते हैं जिसने दस्तावेज़ बनाया, VellumPDF में नहीं।',
        },
        {
          titre: 'रिपोर्ट डाउनलोड करें',
          texte: '“रिपोर्ट डाउनलोड करें” बटन एक ऐसा दस्तावेज़ बनाता है जिसमें ग्यारह बिंदु, जाँच की तारीख़ और जाँची गई फ़ाइल का नाम होता है।',
        },
      ],
      note: 'यह जाँच पूर्ण PDF/UA (ISO 14289-1) अनुपालन की जगह नहीं लेती: वह न असली पढ़ने के क्रम को जाँचती है, न शीर्षकों और सेल वाली टैग की गई तालिकाओं और सूचियों को, न वैकल्पिक टेक्स्ट की सार्थकता को — सिर्फ़ उनकी मौजूदगी को। एन्क्रिप्टेड फ़ाइल पर, संबंधित बिंदु अनुरूप घोषित होने के बजाय “सत्यापित नहीं” रहते हैं।',
    },
    ar: {
      titre: 'كيف تفحص إمكانية الوصول في ملف PDF، خطوة بخطوة',
      intro:
        'يقرأ هذا الفحص ذو الإحدى عشرة نقطة ما يستطيع قارئ الشاشة أن يستغله فعلًا في ملف PDF — العنوان واللغة والبنية والتباين — دون أن يعدّل الملف أبدًا.',
      steps: [
        {
          titre: 'أفلت ملف PDF المراد فحصه',
          texte: 'اسحب الملف أو انقر لاختياره. يجري الفحص فورًا، بالكامل داخل متصفحك.',
        },
        {
          titre: 'اقرأ حالة كل نقطة',
          texte:
            'العنوان، واللغة المعلنة، والنص الحقيقي أو الصورة الممسوحة، والوسم، والصور ذات النص البديل، والعناوين المرتبة هرميًا، والإشارات المرجعية، وحقول النموذج، والتباين المقدَّر، ومعرّف PDF/UA، وقيود الوصول: توسم كل نقطة بأنها مطابقة، أو تحتاج إلى تحسين، أو مانعة، أو لم يُتحقق منها.',
        },
        {
          titre: 'اتبع روابط «صحّح باستخدام» حين توجد',
          texte:
            'تُستدرك الصفحة بلا نص بالتعرّف على الحروف، وتُرفع القيود بأداة إزالة كلمة المرور — لكن وسم البنية والنصوص البديلة يتمان في البرنامج الذي أنتج المستند، لا في VellumPDF.',
        },
        {
          titre: 'نزّل التقرير',
          texte: 'ينتج الزر «تنزيل التقرير» مستندًا يضم النقاط الإحدى عشرة وتاريخ الفحص واسم الملف المفحوص.',
        },
      ],
      note: 'لا يغني هذا الفحص عن مطابقة PDF/UA (ISO 14289-1) كاملة: فهو لا يتحقق من ترتيب القراءة الفعلي، ولا من الجداول والقوائم الموسومة بعناوينها، ولا من ملاءمة النصوص البديلة — بل من وجودها فقط. وفي ملف مشفّر، تبقى النقاط المعنية «لم يُتحقق منها» بدل إعلانها مطابقة.',
    },
    th: {
      titre: 'วิธีตรวจสอบการเข้าถึงของ PDF ทีละขั้นตอน',
      intro:
        'การตรวจสอบสิบเอ็ดข้อนี้อ่านสิ่งที่โปรแกรมอ่านหน้าจอใช้ประโยชน์ได้จริงใน PDF ได้แก่ ชื่อเรื่อง ภาษา โครงสร้าง คอนทราสต์ โดยไม่แก้ไขไฟล์เลย',
      steps: [
        {
          titre: 'วาง PDF ที่ต้องการตรวจสอบ',
          texte: 'ลากไฟล์มาวาง หรือคลิกเพื่อเลือก การตรวจสอบทำงานทันที ทั้งหมดในเบราว์เซอร์ของคุณ',
        },
        {
          titre: 'อ่านสถานะของแต่ละข้อ',
          texte:
            'ชื่อเรื่อง ภาษาที่ระบุ ข้อความจริงหรือภาพสแกน แท็ก รูปภาพที่มีข้อความแทน หัวเรื่องที่จัดลำดับชั้น บุ๊กมาร์ก ช่องแบบฟอร์ม คอนทราสต์โดยประมาณ ตัวระบุ PDF/UA และข้อจำกัดการเข้าถึง แต่ละข้อถูกทำเครื่องหมายว่า สอดคล้อง ควรปรับปรุง เป็นอุปสรรคร้ายแรง หรือยังไม่ได้ตรวจสอบ',
        },
        {
          titre: 'ตามลิงก์ “แก้ไขด้วย” เมื่อมี',
          texte:
            'หน้าที่ไม่มีข้อความแก้ได้ด้วยการรู้จำอักขระ ข้อจำกัดยกเลิกได้ด้วยเครื่องมือปลดล็อก แต่แท็กโครงสร้างและข้อความแทนต้องทำในซอฟต์แวร์ที่สร้างเอกสาร ไม่ใช่ใน VellumPDF',
        },
        {
          titre: 'ดาวน์โหลดรายงาน',
          texte: 'ปุ่ม “ดาวน์โหลดรายงาน” สร้างเอกสารที่สรุปสิบเอ็ดข้อ วันที่ตรวจสอบ และชื่อไฟล์ที่ตรวจ',
        },
      ],
      note: 'การตรวจสอบนี้ไม่ได้มาแทนความสอดคล้องกับ PDF/UA (ISO 14289-1) ฉบับเต็ม ไม่ตรวจลำดับการอ่านจริง ตารางและรายการที่ทำแท็กพร้อมส่วนหัว หรือความเหมาะสมของข้อความแทน ตรวจเพียงว่ามีอยู่หรือไม่ กับไฟล์ที่เข้ารหัส ข้อที่เกี่ยวข้องจะยังเป็น “ยังไม่ได้ตรวจสอบ” แทนที่จะประกาศว่าสอดคล้อง',
    },
    ja: {
      titre: 'PDFのアクセシビリティを検査する手順',
      intro:
        'この11項目の検査は、スクリーンリーダーが、PDFから実際に何を活用できるか（タイトル、言語、構造、コントラスト）を読み取ります。ファイルを変更することは、決してありません。',
      steps: [
        {
          titre: '検査したいPDFをドロップする',
          texte: 'ファイルをドラッグするか、クリックして選びます。検査は、すぐに、すべてお使いのブラウザー内で実行されます。',
        },
        {
          titre: '各項目の状態を読む',
          texte:
            'タイトル、宣言された言語、実際のテキストかスキャン画像か、タグ付け、代替テキスト付きの画像、階層化された見出し、しおり、フォーム項目、推定のコントラスト、PDF/UA識別子、アクセス制限。各項目には、適合、要改善、阻害要因、未確認のいずれかの印が付きます。',
        },
        {
          titre: 'あれば、「修正に使うツール」のリンクをたどる',
          texte:
            'テキストのないページは、文字認識で取り戻せます。制限は、ロック解除のツールで外せます。ただし、構造のタグ付けと代替テキストは、ドキュメントを作成したソフトで行うもので、VellumPDFではできません。',
        },
        {
          titre: 'レポートをダウンロードする',
          texte: '「レポートをダウンロード」ボタンが、11項目、検査の日付、検査したファイルの名前を含むドキュメントを作ります。',
        },
      ],
      note: 'この検査は、PDF/UA（ISO 14289-1）への完全な適合の代わりにはなりません。実際の読む順序も、タグ付きの表やリストとその見出しも、代替テキストの適切さも確認せず、あるかどうかだけを見ます。暗号化されたファイルでは、影響を受ける項目は、「適合」と宣言されるのではなく、「未確認」のままになります。',
    },
    uk: {
      titre: 'Як перевірити доступність PDF, крок за кроком',
      intro:
        'Ця перевірка з одинадцяти пунктів читає, що програма екранного читання справді може використати в PDF (заголовок, мову, структуру, контраст), ніколи не змінюючи файл.',
      steps: [
        {
          titre: 'Перетягніть PDF для перевірки',
          texte: 'Перетягніть файл або натисніть, щоб його вибрати. Перевірка виконується одразу, цілком у Вашому браузері.',
        },
        {
          titre: 'Прочитайте стан кожного пункту',
          texte:
            'Заголовок, оголошена мова, справжній текст чи зображення скану, теги, зображення з альтернативним текстом, заголовки за ієрархією, закладки, поля форм, оцінений контраст, ідентифікатор PDF/UA та обмеження доступу: кожен пункт позначається як відповідний, до покращення, блокувальний чи неперевірений.',
        },
        {
          titre: 'Переходьте за посиланнями «Виправити за допомогою», коли вони є',
          texte:
            'Сторінку без тексту виправляє розпізнавання символів, обмеження знімаються інструментом розблокування, але розмітку структури й альтернативні тексти роблять у програмі, що створила документ, а не у VellumPDF.',
        },
        {
          titre: 'Завантажте звіт',
          texte: 'Кнопка «Завантажити звіт» створює документ, що містить одинадцять пунктів, дату перевірки та імʼя перевіреного файлу.',
        },
      ],
      note: 'Ця перевірка не замінює повної відповідності PDF/UA (ISO 14289-1): вона не перевіряє ні справжнього порядку читання, ні таблиць і списків із тегами та їхніх заголовків, ні доречності альтернативних текстів, лише їхню наявність. У зашифрованому файлі відповідні пункти залишаються «неперевіреними», а не оголошуються відповідними.',
    },
    ko: {
      titre: 'PDF의 접근성을 검사하는 방법, 단계별 안내',
      intro:
        '열한 가지 항목을 확인하는 이 검사는 화면 낭독기가 PDF에서 실제로 활용할 수 있는 것(제목, 언어, 구조, 대비)을 파일을 바꾸지 않고 읽습니다.',
      steps: [
        {
          titre: '검사할 PDF를 놓으세요',
          texte: '파일을 끌어다 놓거나 클릭하여 선택하세요. 검사는 전적으로 브라우저에서 바로 실행됩니다.',
        },
        {
          titre: '각 항목의 상태를 읽으세요',
          texte:
            '제목, 선언된 언어, 실제 텍스트 또는 스캔 이미지, 태그 지정, 대체 텍스트가 있는 이미지, 계층 구조의 제목, 책갈피, 양식 필드, 추정 대비, PDF/UA 식별자, 접근 제한: 각 항목은 적합, 개선 필요, 차단, 미확인 중 하나로 표시됩니다.',
        },
        {
          titre: '있다면 「수정 도구」 링크를 따라가세요',
          texte:
            '텍스트가 없는 페이지는 문자 인식으로, 제한은 잠금 해제 도구로 해결할 수 있습니다. 그러나 구조 태그 지정과 대체 텍스트는 VellumPDF가 아니라 문서를 만든 프로그램에서 해야 합니다.',
        },
        {
          titre: '보고서를 내려받으세요',
          texte: '「보고서 내려받기」 버튼이 열한 가지 항목, 검사 날짜, 검사한 파일 이름이 들어 있는 문서를 만듭니다.',
        },
      ],
      note: '이 검사는 PDF/UA(ISO 14289-1) 완전 준수를 대신하지 않습니다. 실제 읽기 순서도, 머리글과 셀이 있는 태그가 지정된 표와 목록도, 대체 텍스트의 적절성도 확인하지 않으며, 대체 텍스트가 있는지만 봅니다. 암호화된 파일에서는 영향을 받는 항목이 적합으로 판정되지 않고 「미확인」으로 남습니다.',
    },
    ru: {
      titre: 'Как проверить доступность PDF, шаг за шагом',
      intro:
        'Эта проверка из одиннадцати пунктов читает то, что программа чтения с экрана действительно может использовать в PDF, — название, язык, структуру, контраст, — ни разу не изменяя файл.',
      steps: [
        {
          titre: 'Перетащите PDF для проверки',
          texte: 'Перетащите файл или нажмите, чтобы выбрать его. Проверка выполняется сразу и полностью в вашем браузере.',
        },
        {
          titre: 'Прочтите состояние каждого пункта',
          texte:
            'Название, указанный язык, настоящий текст или отсканированное изображение, разметка, изображения с альтернативным текстом, иерархия заголовков, закладки, поля формы, оценка контраста, идентификатор PDF/UA и ограничения доступа: каждый пункт помечен как «соответствует», «нужно улучшить», «блокирующая проблема» или «не проверено».',
        },
        {
          titre: 'Переходите по ссылкам «Исправить с помощью», когда они есть',
          texte:
            'Страница без текста исправляется распознаванием символов, ограничения снимаются инструментом снятия защиты — но разметка структуры и альтернативные тексты делаются в программе, создавшей документ, а не в VellumPDF.',
        },
        {
          titre: 'Скачайте отчёт',
          texte: 'Кнопка «Скачать отчёт» создаёт документ с одиннадцатью пунктами, датой проверки и именем проверенного файла.',
        },
      ],
      note: 'Эта проверка не заменяет полное соответствие PDF/UA (ISO 14289-1): она не проверяет ни реальный порядок чтения, ни размеченные таблицы и списки с их заголовками, ни уместность альтернативных текстов — только их наличие. На зашифрованном файле соответствующие пункты остаются «не проверенными», а не объявляются соответствующими.',
    },
    zh: {
      titre: '如何检查 PDF 的无障碍性，一步一步来',
      intro:
        '这项十一点的检查，会读取屏幕阅读器在 PDF 中真正可以利用的内容——标题、语言、结构、对比度——绝不会修改文件。',
      steps: [
        {
          titre: '放入要检查的 PDF',
          texte: '拖入文件，或点击选择它。检查会立刻执行，完全在您的浏览器中进行。',
        },
        {
          titre: '查看每一项的状态',
          texte:
            '标题、声明的语言、真实文字还是扫描图像、标签、带替代文字的图片、分级标题、书签、表单字段、估算的对比度、PDF/UA 标识和访问限制：每一项都会被标为合规、有待改进、严重问题或未验证。',
        },
        {
          titre: '如果有“使用以下工具修正”的链接，请点击',
          texte:
            '没有文字的页面，可以通过字符识别来补救，限制可以用解除密码的工具来解除——但结构标签和替代文字，要在生成该文档的软件中完成，而不是在 VellumPDF 中。',
        },
        {
          titre: '下载报告',
          texte: '“下载报告”按钮会生成一份文档，包含这十一项、检查日期，以及被检查文件的名称。',
        },
      ],
      note: '这项检查不能取代完整的 PDF/UA（ISO 14289-1）合规性：它既不检查真实的阅读顺序，也不检查带标签的表格和列表及其表头，也不检查替代文字是否恰当——只检查它们是否存在。对于已加密的文件，相关的项目会保持“未验证”，而不是被判定为合规。',
    },
    pl: {
      titre: 'Jak sprawdzić dostępność pliku PDF, krok po kroku',
      intro:
        'Ta kontrola na jedenastu punktach odczytuje, co czytnik ekranu naprawdę potrafi wykorzystać w pliku PDF — tytuł, język, struktura, kontrast — nigdy nie zmieniając pliku.',
      steps: [
        {
          titre: 'Upuść plik PDF, który chcesz sprawdzić',
          texte: 'Przeciągnij plik albo kliknij, aby go wybrać. Kontrola wykonuje się od razu, całkowicie w Twojej przeglądarce.',
        },
        {
          titre: 'Przeczytaj stan każdego punktu',
          texte:
            'Tytuł, zadeklarowany język, prawdziwy tekst czy zeskanowany obraz, otagowanie, obrazy z tekstem alternatywnym, nagłówki w hierarchii, zakładki, pola formularza, szacowany kontrast, identyfikator PDF/UA i ograniczenia dostępu: każdy punkt jest oznaczony jako zgodny, do poprawy, blokujący albo niezweryfikowany.',
        },
        {
          titre: 'Skorzystaj z linków „Napraw za pomocą”, gdy są dostępne',
          texte:
            'Strona bez tekstu naprawia się przez rozpoznawanie znaków, ograniczenia usuwa się narzędziem odblokowania — ale otagowanie struktury i teksty alternatywne robi się w programie, który stworzył dokument, nie w VellumPDF.',
        },
        {
          titre: 'Pobierz raport',
          texte: 'Przycisk „Pobierz raport” tworzy dokument z jedenastoma punktami, datą kontroli i nazwą sprawdzonego pliku.',
        },
      ],
      note: 'Ta kontrola nie zastępuje pełnej zgodności PDF/UA (ISO 14289-1): nie sprawdza ani rzeczywistej kolejności czytania, ani otagowanych tabel i list z ich nagłówkami, ani trafności tekstów alternatywnych — tylko ich obecność. W zaszyfrowanym pliku odpowiednie punkty pozostają „Niezweryfikowane” zamiast zostać uznane za zgodne.',
    },
    tr: {
      titre: 'Bir PDF’in erişilebilirliği adım adım nasıl denetlenir',
      intro:
        'Bu on bir maddelik denetim, dosyayı asla değiştirmeden, bir ekran okuyucunun bir PDF’te gerçekte neleri kullanabildiğini okur — başlık, dil, yapı, kontrast.',
      steps: [
        {
          titre: 'Denetlenecek PDF’i bırakın',
          texte: 'Dosyayı sürükleyin ya da seçmek için tıklayın. Denetim hemen, tamamen tarayıcınızda çalışır.',
        },
        {
          titre: 'Her maddenin durumunu okuyun',
          texte:
            'Başlık, bildirilen dil, gerçek metin ya da taranmış görüntü, etiketleme, alternatif metinli görseller, hiyerarşik başlıklar, yer imleri, form alanları, tahmini kontrast, PDF/UA tanımlayıcısı ve erişim kısıtlamaları: her madde uygun, iyileştirilmeli, engelleyici ya da doğrulanmadı olarak işaretlenir.',
        },
        {
          titre: 'Varsa «Şununla düzelt» bağlantılarını izleyin',
          texte:
            'Metinsiz bir sayfa karakter tanıma ile düzelir, kısıtlamalar kilit açma aracıyla kaldırılır — ama yapı etiketlemesi ve alternatif metinler, VellumPDF’te değil, belgeyi üreten programda yapılır.',
        },
        {
          titre: 'Raporu indirin',
          texte: '«Raporu indir» düğmesi, on bir maddeyi, denetim tarihini ve incelenen dosyanın adını içeren bir belge üretir.',
        },
      ],
      note: 'Bu denetim, eksiksiz bir PDF/UA (ISO 14289-1) uyumluluğunun yerini tutmaz: ne gerçek okuma sırasını, ne başlıklarıyla etiketlenmiş tablo ve listeleri, ne de alternatif metinlerin isabetliliğini denetler — yalnızca varlıklarını denetler. Şifrelenmiş bir dosyada, etkilenen maddeler uygun olarak bildirilmek yerine «Doğrulanmadı» olarak kalır.',
    },
    id: {
      titre: 'Cara memeriksa aksesibilitas PDF, langkah demi langkah',
      intro:
        'Pemeriksaan sebelas poin ini membaca apa yang sebenarnya dapat dimanfaatkan pembaca layar dari sebuah PDF — judul, bahasa, struktur, kontras — tanpa pernah mengubah berkasnya.',
      steps: [
        {
          titre: 'Unggah PDF yang ingin diperiksa',
          texte:
            'Seret berkas atau klik untuk memilihnya. Pemeriksaan langsung berjalan, sepenuhnya di peramban Anda.',
        },
        {
          titre: 'Baca status setiap poin',
          texte:
            'Judul, bahasa yang tercantum, teks sungguhan atau gambar hasil pindai, penandaan, gambar dengan teks pengganti, judul berjenjang, markah, kolom formulir, kontras yang diperkirakan, pengenal PDF/UA, dan pembatasan akses: setiap poin ditandai sesuai, perlu ditingkatkan, menghalangi, atau tidak diperiksa.',
        },
        {
          titre: 'Ikuti tautan «Perbaiki dengan» jika ada',
          texte:
            'Halaman tanpa teks dapat diperbaiki dengan pengenalan karakter, pembatasan dihapus dengan alat buka kunci — tetapi penandaan struktur dan teks pengganti dilakukan di perangkat lunak yang membuat dokumen, bukan di VellumPDF.',
        },
        {
          titre: 'Unduh laporannya',
          texte:
            'Tombol «Unduh laporan» menghasilkan dokumen yang mencakup sebelas poin, tanggal pemeriksaan, dan nama berkas yang diperiksa.',
        },
      ],
      note:
        'Pemeriksaan ini tidak menggantikan kepatuhan PDF/UA (ISO 14289-1) yang lengkap: ia tidak memeriksa urutan baca sesungguhnya, tabel dan daftar yang ditandai dengan headernya, maupun relevansi teks pengganti — hanya keberadaannya. Pada berkas terenkripsi, poin terkait tetap «tidak diperiksa» alih-alih dinyatakan sesuai.',
    },
    nl: {
      titre: 'Hoe u de toegankelijkheid van een PDF controleert, stap voor stap',
      intro:
        'Deze controle op elf punten leest wat een schermlezer werkelijk kan gebruiken in een PDF — titel, taal, structuur, contrast — zonder het bestand ooit te wijzigen.',
      steps: [
        {
          titre: 'Sleep de PDF die u wilt controleren hierheen',
          texte:
            'Sleep het bestand of klik om het te kiezen. De controle wordt meteen uitgevoerd, volledig in uw browser.',
        },
        {
          titre: 'Lees de status van elk punt',
          texte:
            'Titel, opgegeven taal, echte tekst of gescande afbeelding, tagging, afbeeldingen met alternatieve tekst, hiërarchische titels, bladwijzers, formuliervelden, geschat contrast, PDF/UA-identificatie en toegangsbeperkingen: elk punt wordt gemarkeerd als conform, te verbeteren, blokkerend of niet gecontroleerd.',
        },
        {
          titre: 'Volg de links «Corrigeren met» waar aanwezig',
          texte:
            'Een pagina zonder tekst wordt hersteld via tekstherkenning, beperkingen worden verwijderd met de ontgrendeltool — maar de structuurtagging en de alternatieve teksten gebeuren in het programma waarmee het document is gemaakt, niet in VellumPDF.',
        },
        {
          titre: 'Download het rapport',
          texte:
            'De knop «Rapport downloaden» produceert een document met de elf punten, de datum van de controle en de naam van het onderzochte bestand.',
        },
      ],
      note:
        'Deze controle vervangt geen volledige PDF/UA-conformiteit (ISO 14289-1): ze controleert noch de werkelijke leesvolgorde, noch de getagde tabellen en lijsten met hun koppen, noch de relevantie van de alternatieve teksten — alleen of ze aanwezig zijn. Bij een versleuteld bestand blijven de betrokken punten «Niet gecontroleerd» in plaats van als conform te worden verklaard.',
    },
    vi: {
      titre: 'Cách kiểm tra khả năng tiếp cận của một tệp PDF, từng bước',
      intro:
        'Việc kiểm tra mười một điểm này đọc những gì một trình đọc màn hình thực sự có thể sử dụng được trong một tệp PDF — tiêu đề, ngôn ngữ, cấu trúc, độ tương phản — mà không bao giờ thay đổi tệp.',
      steps: [
        {
          titre: 'Thả tệp PDF cần kiểm tra vào',
          texte: 'Kéo tệp vào hoặc nhấp để chọn. Việc kiểm tra chạy ngay lập tức, hoàn toàn trong trình duyệt của bạn.',
        },
        {
          titre: 'Đọc trạng thái của từng điểm',
          texte:
            'Tiêu đề, ngôn ngữ được khai báo, văn bản thật hay hình ảnh đã scan, việc gắn thẻ, hình ảnh có văn bản thay thế, tiêu đề phân cấp, dấu trang, ô biểu mẫu, độ tương phản ước tính, mã định danh PDF/UA và các giới hạn truy cập: mỗi điểm được đánh dấu là đạt, cần cải thiện, gây cản trở hoặc chưa được kiểm tra.',
        },
        {
          titre: 'Theo các liên kết «Khắc phục bằng» khi có',
          texte:
            'Một trang không có văn bản được khắc phục bằng tính năng nhận dạng ký tự, các giới hạn được gỡ bằng công cụ mở khóa — nhưng việc gắn thẻ cấu trúc và văn bản thay thế phải được thực hiện trong phần mềm đã tạo ra tài liệu, chứ không phải trong VellumPDF.',
        },
        {
          titre: 'Tải xuống báo cáo',
          texte: 'Nút «Tải xuống báo cáo» tạo ra một tài liệu tổng hợp mười một điểm, ngày kiểm tra và tên tệp đã được xem xét.',
        },
      ],
      note: 'Việc kiểm tra này không thay thế cho sự tuân chuẩn PDF/UA (ISO 14289-1) đầy đủ: nó không kiểm tra thứ tự đọc thực tế, cũng không kiểm tra bảng và danh sách đã gắn thẻ cùng tiêu đề của chúng, cũng không kiểm tra mức độ chính xác của văn bản thay thế — chỉ kiểm tra sự tồn tại của chúng. Với một tệp đã mã hóa, các điểm liên quan vẫn giữ ở trạng thái «Chưa kiểm tra» thay vì được công bố là đạt.',
    },
  },

  inventaire: {
    fr: {
      titre: 'Comment créer un inventaire de PDF, étape par étape',
      intro:
        'Cet outil analyse plusieurs PDF à la fois et produit un tableau exportable de leurs pages, taille, métadonnées et particularités — sans limite de nombre de fichiers.',
      steps: [
        {
          titre: 'Déposez vos PDF',
          texte: 'Glissez un ou plusieurs fichiers, ou ajoutez-en d’autres ensuite : ils s’ajoutent au tableau existant plutôt que de le remplacer.',
        },
        {
          titre: 'Attendez l’analyse',
          texte: 'Chaque fichier est ouvert et lu tour à tour ; la progression s’affiche pendant le traitement.',
        },
        {
          titre: 'Relisez le tableau',
          texte:
            'Nom, taille, pages, format, titre, auteur, date de création, chiffrement, présence de texte et nombre de pièces jointes apparaissent en colonnes ; la corbeille retire une ligne qui ne doit pas figurer dans l’export.',
        },
        {
          titre: 'Exportez en CSV ou en Excel',
          texte: 'Les deux formats portent exactement les mêmes colonnes ; le CSV s’ouvre partout, le fichier Excel (.xlsx) se prête mieux à un tri direct dans un tableur.',
        },
      ],
      note: 'Un fichier illisible ou protégé par mot de passe apparaît quand même dans le tableau, avec son nom et sa taille : ses autres colonnes restent vides plutôt que d’être devinées.',
    },
    de: {
      titre: 'PDF-Inventar erstellen: Schritt für Schritt',
      intro:
        'Dieses Werkzeug analysiert mehrere PDF gleichzeitig und erstellt eine exportierbare Tabelle mit Seitenzahl, Grösse, Metadaten und Besonderheiten — ohne Begrenzung der Dateianzahl.',
      steps: [
        {
          titre: 'Legen Sie Ihre PDF-Dateien ab',
          texte: 'Ziehen Sie eine oder mehrere Dateien ab, oder fügen Sie später weitere hinzu: Sie ergänzen die bestehende Tabelle, statt sie zu ersetzen.',
        },
        {
          titre: 'Warten Sie die Analyse ab',
          texte: 'Jede Datei wird nacheinander geöffnet und gelesen; während der Verarbeitung wird der Fortschritt angezeigt.',
        },
        {
          titre: 'Lesen Sie die Tabelle durch',
          texte:
            'Name, Grösse, Seiten, Format, Titel, Autor, Erstellungsdatum, Verschlüsselung, Textvorhandensein und Anzahl der Anhänge erscheinen als Spalten; der Papierkorb entfernt eine Zeile, die nicht im Export erscheinen soll.',
        },
        {
          titre: 'Exportieren Sie als CSV oder Excel',
          texte: 'Beide Formate tragen genau dieselben Spalten; die CSV-Datei lässt sich überall öffnen, die Excel-Datei (.xlsx) eignet sich besser für eine direkte Sortierung in einer Tabellenkalkulation.',
        },
      ],
      note: 'Eine unlesbare oder passwortgeschützte Datei erscheint dennoch in der Tabelle, mit Namen und Grösse: Ihre übrigen Spalten bleiben leer, statt geraten zu werden.',
    },
    it: {
      titre: 'Come creare un inventario di PDF, passo dopo passo',
      intro:
        'Questo strumento analizza più PDF alla volta e produce una tabella esportabile con pagine, dimensione, metadati e particolarità — senza limite al numero di file.',
      steps: [
        {
          titre: 'Depositi i Suoi PDF',
          texte: 'Trascini uno o più file, o ne aggiunga altri in seguito: si aggiungono alla tabella esistente invece di sostituirla.',
        },
        {
          titre: 'Attenda l’analisi',
          texte: 'Ogni file viene aperto e letto uno dopo l’altro; l’avanzamento è mostrato durante l’elaborazione.',
        },
        {
          titre: 'Rilegga la tabella',
          texte:
            'Nome, dimensione, pagine, formato, titolo, autore, data di creazione, cifratura, presenza di testo e numero di allegati compaiono come colonne; il cestino rimuove una riga da non includere nell’esportazione.',
        },
        {
          titre: 'Esporti in CSV o in Excel',
          texte: 'I due formati portano esattamente le stesse colonne; il CSV si apre ovunque, il file Excel (.xlsx) si presta meglio a un ordinamento diretto in un foglio di calcolo.',
        },
      ],
      note: 'Un file illeggibile o protetto da password compare comunque nella tabella, con nome e dimensione: le altre colonne restano vuote invece di essere indovinate.',
    },
    en: {
      titre: 'How to build a PDF inventory, step by step',
      intro:
        'This tool analyzes several PDFs at once and produces an exportable table of their pages, size, metadata and particulars — with no limit on the number of files.',
      steps: [
        {
          titre: 'Drop your PDFs',
          texte: 'Drag in one or several files, or add more afterwards: they’re appended to the existing table rather than replacing it.',
        },
        {
          titre: 'Wait for the analysis',
          texte: 'Each file is opened and read in turn; progress is shown while it runs.',
        },
        {
          titre: 'Review the table',
          texte:
            'Name, size, pages, format, title, author, creation date, encryption, presence of text and number of attachments appear as columns; the trash icon removes a row that shouldn’t be in the export.',
        },
        {
          titre: 'Export as CSV or Excel',
          texte: 'Both formats carry exactly the same columns; the CSV opens anywhere, the Excel file (.xlsx) is better suited to sorting directly in a spreadsheet.',
        },
      ],
      note: 'An unreadable or password-protected file still appears in the table, with its name and size: its other columns stay blank rather than being guessed at.',
    },
    es: {
      titre: 'Cómo crear un inventario de PDF, paso a paso',
      intro:
        'Esta herramienta analiza varios PDF a la vez y produce una tabla exportable de sus páginas, tamaño, metadatos y particularidades — sin límite en el número de archivos.',
      steps: [
        {
          titre: 'Suelte sus PDF',
          texte: 'Arrastre uno o varios archivos, o añada más después: se agregan a la tabla existente en lugar de reemplazarla.',
        },
        {
          titre: 'Espere el análisis',
          texte: 'Cada archivo se abre y se lee uno tras otro; el progreso se muestra durante el procesamiento.',
        },
        {
          titre: 'Revise la tabla',
          texte:
            'Nombre, tamaño, páginas, formato, título, autor, fecha de creación, cifrado, presencia de texto y número de adjuntos aparecen en columnas; la papelera retira una fila que no debe figurar en la exportación.',
        },
        {
          titre: 'Exporte en CSV o en Excel',
          texte: 'Ambos formatos contienen exactamente las mismas columnas; el CSV se abre en cualquier lugar, el archivo Excel (.xlsx) se presta mejor para un ordenamiento directo en una hoja de cálculo.',
        },
      ],
      note: 'Un archivo ilegible o protegido con contraseña aparece igualmente en la tabla, con su nombre y su tamaño: sus otras columnas permanecen vacías en lugar de ser adivinadas.',
    },
    pt: {
      titre: 'Como criar um inventário de PDF, passo a passo',
      intro:
        'Esta ferramenta analisa vários PDF de uma vez e produz uma tabela exportável com as páginas, o tamanho, os metadados e as particularidades deles — sem limite no número de arquivos.',
      steps: [
        {
          titre: 'Solte os seus PDF',
          texte: 'Arraste um ou vários arquivos, ou acrescente mais depois: eles se somam à tabela existente em vez de substituí-la.',
        },
        {
          titre: 'Aguarde a análise',
          texte: 'Cada arquivo é aberto e lido um após o outro; o progresso é exibido durante o processamento.',
        },
        {
          titre: 'Revise a tabela',
          texte:
            'Nome, tamanho, páginas, formato, título, autor, data de criação, criptografia, presença de texto e número de anexos aparecem em colunas; a lixeira retira uma linha que não deve constar na exportação.',
        },
        {
          titre: 'Exporte em CSV ou em Excel',
          texte: 'Os dois formatos contêm exatamente as mesmas colunas; o CSV abre em qualquer lugar, o arquivo Excel (.xlsx) se presta melhor a uma ordenação direta em uma planilha.',
        },
      ],
      note: 'Um arquivo ilegível ou protegido por senha aparece mesmo assim na tabela, com o nome e o tamanho: as outras colunas dele ficam vazias em vez de serem adivinhadas.',
    },
    hi: {
      titre: 'PDF की इन्वेंटरी कैसे बनाएँ, चरण-दर-चरण',
      intro:
        'यह टूल एक साथ कई PDF का विश्लेषण करता है और उनके पृष्ठों, आकार, मेटाडेटा और ख़ासियतों की एक निर्यात योग्य तालिका बनाता है — फ़ाइलों की संख्या की कोई सीमा नहीं।',
      steps: [
        {
          titre: 'अपनी PDF छोड़ें',
          texte: 'एक या कई फ़ाइलें खींचें, या बाद में और जोड़ें: वे मौजूदा तालिका की जगह लेने के बजाय उसमें जुड़ती हैं।',
        },
        {
          titre: 'विश्लेषण का इंतज़ार करें',
          texte: 'हर फ़ाइल बारी-बारी से खोली और पढ़ी जाती है; प्रोसेसिंग के दौरान प्रगति दिखती है।',
        },
        {
          titre: 'तालिका दोबारा पढ़ें',
          texte:
            'नाम, आकार, पृष्ठ, फ़ॉर्मेट, शीर्षक, लेखक, निर्माण की तारीख़, एन्क्रिप्शन, टेक्स्ट की मौजूदगी और संलग्न फ़ाइलों की संख्या स्तंभों में दिखती हैं; कचरा किसी ऐसी पंक्ति को हटाता है जिसे एक्सपोर्ट में नहीं होना चाहिए।',
        },
        {
          titre: 'CSV या Excel में एक्सपोर्ट करें',
          texte: 'दोनों फ़ॉर्मेट में ठीक वही स्तंभ होते हैं; CSV हर जगह खुलती है, Excel (.xlsx) फ़ाइल स्प्रेडशीट में सीधे छाँटने के लिए ज़्यादा सुविधाजनक है।',
        },
      ],
      note: 'अपठनीय या पासवर्ड से सुरक्षित फ़ाइल भी तालिका में दिखती है, अपने नाम और आकार के साथ: उसके बाकी स्तंभ अंदाज़े से भरने के बजाय खाली रहते हैं।',
    },
    ar: {
      titre: 'كيف تنشئ جردًا لملفات PDF، خطوة بخطوة',
      intro:
        'تحلل هذه الأداة عدة ملفات PDF دفعة واحدة وتنتج جدولًا قابلًا للتصدير بصفحاتها وحجمها وبياناتها الوصفية وخصائصها — دون حد لعدد الملفات.',
      steps: [
        {
          titre: 'أفلت ملفات PDF',
          texte: 'اسحب ملفًا أو عدة ملفات، أو أضف غيرها بعد ذلك: فتُضاف إلى الجدول الموجود بدل أن تحل محله.',
        },
        {
          titre: 'انتظر التحليل',
          texte: 'يُفتح كل ملف ويُقرأ بدوره؛ ويظهر التقدّم أثناء المعالجة.',
        },
        {
          titre: 'أعد قراءة الجدول',
          texte:
            'يظهر الاسم والحجم والصفحات والمقاس والعنوان والمؤلف وتاريخ الإنشاء والتشفير ووجود النص وعدد المرفقات في أعمدة؛ وتزيل سلة المهملات سطرًا لا ينبغي أن يرد في التصدير.',
        },
        {
          titre: 'صدّر بصيغة CSV أو Excel',
          texte: 'للصيغتين الأعمدة نفسها تمامًا؛ ويُفتح CSV في كل مكان، أما ملف Excel (.xlsx) فيناسب أكثر الفرز المباشر في برنامج جداول.',
        },
      ],
      note: 'يظهر الملف غير المقروء أو المحمي بكلمة مرور في الجدول مع ذلك، باسمه وحجمه: وتبقى أعمدته الأخرى فارغة بدل أن تُخمَّن.',
    },
    th: {
      titre: 'วิธีสร้างสรุปรายการ PDF ทีละขั้นตอน',
      intro:
        'เครื่องมือนี้วิเคราะห์ PDF หลายไฟล์พร้อมกัน และสร้างตารางที่ส่งออกได้ ได้แก่ หน้า ขนาด เมทาดาทา และลักษณะเฉพาะ โดยไม่จำกัดจำนวนไฟล์',
      steps: [
        {
          titre: 'วาง PDF ของคุณ',
          texte: 'ลากไฟล์หนึ่งไฟล์หรือมากกว่ามาวาง หรือเพิ่มภายหลัง ไฟล์จะถูกเพิ่มลงในตารางที่มีอยู่ ไม่ได้แทนที่',
        },
        {
          titre: 'รอการวิเคราะห์',
          texte: 'แต่ละไฟล์ถูกเปิดและอ่านทีละไฟล์ ความคืบหน้าแสดงขณะประมวลผล',
        },
        {
          titre: 'ตรวจทานตาราง',
          texte:
            'ชื่อ ขนาด หน้า รูปแบบ ชื่อเรื่อง ผู้เขียน วันที่สร้าง การเข้ารหัส การมีข้อความ และจำนวนไฟล์แนบ ปรากฏเป็นคอลัมน์ ถังขยะนำแถวที่ไม่ควรอยู่ในการส่งออกออก',
        },
        {
          titre: 'ส่งออกเป็น CSV หรือ Excel',
          texte: 'ทั้งสองรูปแบบมีคอลัมน์เหมือนกันทุกประการ CSV เปิดได้ทุกที่ ไฟล์ Excel (.xlsx) เหมาะกับการเรียงลำดับโดยตรงในสเปรดชีตมากกว่า',
        },
      ],
      note: 'ไฟล์ที่อ่านไม่ได้หรือป้องกันด้วยรหัสผ่านจะปรากฏในตารางด้วย พร้อมชื่อและขนาด คอลัมน์อื่นของไฟล์นั้นเว้นว่างไว้ แทนที่จะเดา',
    },
    ja: {
      titre: 'PDFのインベントリを作成する手順',
      intro:
        'このツールは、複数のPDFを一度に解析し、そのページ、サイズ、メタデータ、特徴を、書き出せる表にします。ファイルの数に上限はありません。',
      steps: [
        {
          titre: 'PDFをドロップする',
          texte: '1つまたは複数のファイルをドラッグします。あとから追加することもでき、既存の表を置き換えるのではなく、それに加わります。',
        },
        {
          titre: '解析が終わるのを待つ',
          texte: '各ファイルは、1つずつ順に開かれ、読み取られます。処理の間、進み具合が表示されます。',
        },
        {
          titre: '表を見直す',
          texte:
            '名前、サイズ、ページ数、用紙サイズ、タイトル、作成者、作成日、暗号化、テキストの有無、添付ファイルの数が、列として表示されます。ごみ箱で、書き出しに含めたくない行を外せます。',
        },
        {
          titre: 'CSVまたはExcelで書き出す',
          texte: '2つの形式には、まったく同じ列が入ります。CSVはどこでも開け、Excelファイル（.xlsx）は、表計算の中で、そのまま並べ替えるのに向いています。',
        },
      ],
      note: '読み取れないファイル、またはパスワードで保護されたファイルも、名前とサイズとともに、表に現れます。ほかの列は、推測で埋められるのではなく、空になります。',
    },
    uk: {
      titre: 'Як створити інвентаризацію PDF, крок за кроком',
      intro:
        'Цей інструмент аналізує кілька PDF одразу й створює таблицю, що експортується, їхніх сторінок, розміру, метаданих та особливостей, без обмеження кількості файлів.',
      steps: [
        {
          titre: 'Перетягніть Ваші PDF',
          texte: 'Перетягніть один чи кілька файлів або додайте інші згодом: вони додаються до наявної таблиці, а не замінюють її.',
        },
        {
          titre: 'Зачекайте на аналіз',
          texte: 'Кожен файл відкривається й читається по черзі; прогрес показується під час обробки.',
        },
        {
          titre: 'Перечитайте таблицю',
          texte:
            'Імʼя, розмір, сторінки, формат, заголовок, автор, дата створення, шифрування, наявність тексту та кількість вкладень зʼявляються в стовпцях; кошик прибирає рядок, який не має потрапити в експорт.',
        },
        {
          titre: 'Експортуйте в CSV чи Excel',
          texte: 'Обидва формати мають точно ті самі стовпці; CSV відкривається всюди, а файл Excel (.xlsx) краще підходить для прямого сортування в електронній таблиці.',
        },
      ],
      note: 'Нечитабельний чи захищений паролем файл усе одно зʼявляється в таблиці зі своїм імʼям і розміром: його інші стовпці залишаються порожніми, а не вгадуються.',
    },
    ko: {
      titre: 'PDF 인벤토리를 만드는 방법, 단계별 안내',
      intro:
        '이 도구는 여러 PDF를 한 번에 분석하여 페이지 수, 용량, 메타데이터, 특징이 담긴 내보낼 수 있는 표를 만듭니다. 파일 수 제한이 없습니다.',
      steps: [
        {
          titre: 'PDF를 놓으세요',
          texte: '파일을 하나 또는 여러 개 끌어다 놓거나 나중에 더 추가하세요. 기존 표를 대체하지 않고 합쳐집니다.',
        },
        {
          titre: '분석이 끝나기를 기다리세요',
          texte: '각 파일이 차례로 열려 읽히며, 처리하는 동안 진행 상황이 표시됩니다.',
        },
        {
          titre: '표를 확인하세요',
          texte:
            '이름, 용량, 페이지, 크기, 제목, 작성자, 생성일, 암호화, 텍스트 유무, 첨부 파일 수가 열로 나타납니다. 휴지통은 내보내기에 넣지 않을 줄을 제거합니다.',
        },
        {
          titre: 'CSV 또는 Excel로 내보내세요',
          texte: '두 형식에는 정확히 같은 열이 들어 있습니다. CSV는 어디서나 열리고, Excel(.xlsx) 파일은 스프레드시트에서 바로 정렬하기에 더 알맞습니다.',
        },
      ],
      note: '읽을 수 없거나 비밀번호로 보호된 파일도 이름과 용량과 함께 표에 나타납니다. 나머지 열은 추측하지 않고 비워 둡니다.',
    },
    ru: {
      titre: 'Как создать опись PDF, шаг за шагом',
      intro:
        'Этот инструмент анализирует сразу несколько PDF и создаёт экспортируемую таблицу их страниц, размера, метаданных и особенностей — без ограничения по числу файлов.',
      steps: [
        {
          titre: 'Перетащите ваши PDF',
          texte: 'Перетащите один или несколько файлов или добавьте другие позже: они добавляются к существующей таблице, а не заменяют её.',
        },
        {
          titre: 'Дождитесь анализа',
          texte: 'Каждый файл открывается и читается по очереди; ход выполнения отображается во время обработки.',
        },
        {
          titre: 'Перечитайте таблицу',
          texte:
            'Имя, размер, страницы, формат, название, автор, дата создания, шифрование, наличие текста и число вложений показываются в столбцах; корзина убирает строку, которой не должно быть в экспорте.',
        },
        {
          titre: 'Экспортируйте в CSV или Excel',
          texte: 'Оба формата содержат в точности одни и те же столбцы; CSV открывается везде, а файл Excel (.xlsx) лучше подходит для прямой сортировки в электронной таблице.',
        },
      ],
      note: 'Нечитаемый файл или файл, защищённый паролем, всё равно появляется в таблице с именем и размером: остальные его столбцы остаются пустыми, а не угадываются.',
    },
    zh: {
      titre: '如何创建 PDF 清单，一步一步来',
      intro:
        '这个工具会同时分析多个 PDF，并生成一张可以导出的表格，列出它们的页数、大小、元数据和特点——文件数量不受限制。',
      steps: [
        {
          titre: '放入您的 PDF',
          texte: '拖入一个或多个文件，之后还可以继续添加：它们会添加到已有的表格中，而不是替换它。',
        },
        {
          titre: '等待分析',
          texte: '每个文件会依次被打开和读取；处理期间会显示进度。',
        },
        {
          titre: '查看表格',
          texte:
            '名称、大小、页数、页面尺寸、标题、作者、创建日期、是否加密、是否有文字，以及附件数量，都以列的形式出现；垃圾桶可以移除不应出现在导出中的一行。',
        },
        {
          titre: '导出为 CSV 或 Excel',
          texte: '两种格式的列完全相同；CSV 在任何地方都能打开，Excel（.xlsx）文件则更适合直接在电子表格中排序。',
        },
      ],
      note: '无法读取或受密码保护的文件，仍会出现在表格中，带有其名称和大小：它的其他列会保持为空，而不是被猜测。',
    },
    pl: {
      titre: 'Jak utworzyć inwentarz plików PDF, krok po kroku',
      intro:
        'To narzędzie analizuje kilka plików PDF naraz i tworzy eksportowalną tabelę z ich stronami, rozmiarem, metadanymi i szczegółami — bez limitu liczby plików.',
      steps: [
        {
          titre: 'Upuść swoje pliki PDF',
          texte: 'Przeciągnij jeden lub kilka plików, albo dodaj więcej później: dołączają się do istniejącej tabeli zamiast ją zastępować.',
        },
        {
          titre: 'Poczekaj na analizę',
          texte: 'Każdy plik jest otwierany i odczytywany po kolei; postęp jest wyświetlany podczas przetwarzania.',
        },
        {
          titre: 'Przejrzyj tabelę',
          texte:
            'Nazwa, rozmiar, strony, format, tytuł, autor, data utworzenia, szyfrowanie, obecność tekstu i liczba załączników pojawiają się w kolumnach; kosz usuwa wiersz, który nie ma znaleźć się w eksporcie.',
        },
        {
          titre: 'Eksportuj do CSV albo do Excel',
          texte: 'Oba formaty zawierają dokładnie te same kolumny; CSV otwiera się wszędzie, plik Excel (.xlsx) lepiej nadaje się do bezpośredniego sortowania w arkuszu.',
        },
      ],
      note: 'Nieczytelny albo zabezpieczony hasłem plik i tak pojawia się w tabeli, z nazwą i rozmiarem: pozostałe jego kolumny są puste, zamiast być zgadywane.',
    },
    tr: {
      titre: 'Bir PDF envanteri oluşturma, adım adım',
      intro:
        'Bu araç, birden çok PDF’i tek seferde analiz eder ve sayfa sayıları, boyutları, meta verileri ve özellikleriyle birlikte dışa aktarılabilir bir tablo üretir — dosya sayısında sınır yoktur.',
      steps: [
        {
          titre: 'PDF’lerinizi bırakın',
          texte:
            'Bir veya birden çok dosyayı sürükleyin, ya da sonradan daha fazlasını ekleyin: yeni dosyalar mevcut tabloyu değiştirmek yerine ona eklenir.',
        },
        {
          titre: 'Analizin tamamlanmasını bekleyin',
          texte:
            'Her dosya birbiri ardına açılıp okunur; işlem sırasında ilerleme gösterilir.',
        },
        {
          titre: 'Tabloyu gözden geçirin',
          texte:
            'Ad, boyut, sayfa sayısı, biçim, başlık, yazar, oluşturma tarihi, şifreleme, metin varlığı ve ek sayısı sütunlar halinde görünür; çöp kutusu simgesi, dışa aktarımda yer almaması gereken bir satırı kaldırır.',
        },
        {
          titre: 'CSV veya Excel olarak dışa aktarın',
          texte:
            'İki biçim de tam olarak aynı sütunları içerir; CSV her yerde açılır, Excel dosyası (.xlsx) bir e-tablo içinde doğrudan sıralama için daha uygundur.',
        },
      ],
      note: 'Okunamayan veya parola korumalı bir dosya, ad ve boyutuyla birlikte yine de tabloda görünür: diğer sütunları tahmin edilmek yerine boş bırakılır.',
    },
    id: {
      titre: 'Cara membuat inventaris PDF, langkah demi langkah',
      intro:
        'Alat ini menganalisis beberapa PDF sekaligus dan menghasilkan tabel yang dapat diekspor berisi halaman, ukuran, metadata, dan keistimewaannya — tanpa batas jumlah berkas.',
      steps: [
        {
          titre: 'Unggah PDF Anda',
          texte:
            'Seret satu atau beberapa berkas, atau tambahkan lebih banyak setelahnya: berkas itu ditambahkan ke tabel yang sudah ada alih-alih menggantikannya.',
        },
        {
          titre: 'Tunggu analisisnya',
          texte:
            'Setiap berkas dibuka dan dibaca satu per satu; kemajuannya ditampilkan selama pemrosesan.',
        },
        {
          titre: 'Tinjau ulang tabelnya',
          texte:
            'Nama, ukuran, halaman, format, judul, penulis, tanggal pembuatan, enkripsi, keberadaan teks, dan jumlah lampiran muncul dalam kolom; tempat sampah menghapus baris yang tidak perlu masuk ke ekspor.',
        },
        {
          titre: 'Ekspor ke CSV atau Excel',
          texte:
            'Kedua format memiliki kolom yang persis sama; CSV dapat dibuka di mana saja, berkas Excel (.xlsx) lebih cocok untuk penyortiran langsung di aplikasi lembar kerja.',
        },
      ],
      note:
        'Berkas yang tidak dapat dibaca atau dilindungi kata sandi tetap muncul dalam tabel, dengan nama dan ukurannya: kolom lainnya tetap kosong alih-alih ditebak.',
    },
    nl: {
      titre: 'Hoe u een PDF-inventaris maakt, stap voor stap',
      intro:
        'Deze tool analyseert meerdere PDF’s tegelijk en produceert een exporteerbare tabel met de pagina’s, de grootte, de metagegevens en de bijzonderheden ervan — zonder limiet op het aantal bestanden.',
      steps: [
        {
          titre: 'Sleep uw PDF’s hierheen',
          texte:
            'Sleep een of meerdere bestanden, of voeg er later meer toe: ze worden aan de bestaande tabel toegevoegd in plaats van deze te vervangen.',
        },
        {
          titre: 'Wacht op de analyse',
          texte:
            'Elk bestand wordt na elkaar geopend en gelezen; de voortgang wordt tijdens de verwerking getoond.',
        },
        {
          titre: 'Bekijk de tabel',
          texte:
            'Naam, grootte, pagina’s, formaat, titel, auteur, aanmaakdatum, versleuteling, aanwezigheid van tekst en aantal bijlagen verschijnen in kolommen; de prullenbak verwijdert een regel die niet in de export hoeft.',
        },
        {
          titre: 'Exporteer naar CSV of Excel',
          texte:
            'Beide formaten bevatten precies dezelfde kolommen; de CSV opent overal, het Excel-bestand (.xlsx) leent zich beter voor rechtstreeks sorteren in een spreadsheet.',
        },
      ],
      note:
        'Een onleesbaar of met wachtwoord beveiligd bestand verschijnt toch in de tabel, met de naam en de grootte: de andere kolommen ervan blijven leeg in plaats van te worden geraden.',
    },
    vi: {
      titre: 'Cách tạo bảng kiểm kê PDF, từng bước',
      intro:
        'Công cụ này phân tích nhiều tệp PDF cùng một lúc và tạo ra một bảng có thể xuất ra, gồm số trang, dung lượng, siêu dữ liệu và các đặc điểm riêng của chúng — không giới hạn số lượng tệp.',
      steps: [
        {
          titre: 'Thả các tệp PDF của bạn vào',
          texte: 'Kéo một hoặc nhiều tệp vào, hoặc thêm nữa sau đó: chúng sẽ được bổ sung vào bảng đã có thay vì thay thế nó.',
        },
        {
          titre: 'Chờ quá trình phân tích',
          texte: 'Mỗi tệp lần lượt được mở và đọc; tiến trình được hiển thị trong khi xử lý.',
        },
        {
          titre: 'Xem lại bảng',
          texte:
            'Tên, dung lượng, số trang, khổ giấy, tiêu đề, tác giả, ngày tạo, mã hóa, sự hiện diện của văn bản và số lượng tệp đính kèm xuất hiện dưới dạng các cột; biểu tượng thùng rác loại bỏ một hàng không nên xuất hiện trong bản xuất.',
        },
        {
          titre: 'Xuất ra CSV hoặc Excel',
          texte: 'Cả hai định dạng đều có đúng các cột như nhau; tệp CSV mở được ở mọi nơi, tệp Excel (.xlsx) phù hợp hơn để sắp xếp trực tiếp trong một ứng dụng bảng tính.',
        },
      ],
      note: 'Một tệp không đọc được hoặc được bảo vệ bằng mật khẩu vẫn xuất hiện trong bảng, cùng tên và dung lượng của nó: các cột khác của nó để trống thay vì bị đoán mò.',
    },
  },

  'retirer-filigrane': {
    fr: {
      titre: 'Comment retirer un filigrane d’un PDF, étape par étape',
      intro:
        'Cet outil détecte les filigranes posés en surcouche d’un document — tampons, calques, blocs répétés — et les excise du flux de contenu, page par page.',
      steps: [
        {
          titre: 'Déposez le PDF concerné',
          texte: 'Glissez le fichier ou cliquez pour le choisir. L’analyse démarre aussitôt à la recherche d’éléments suspects.',
        },
        {
          titre: 'Décochez ce qui doit rester',
          texte:
            'Chaque élément détecté est coché par défaut, avec son type et les pages concernées ; un en-tête ou un logo répété sur chaque page ressemble beaucoup à un filigrane, décochez-le s’il doit être conservé.',
        },
        {
          titre: 'Vérifiez l’aperçu avant/après',
          texte:
            'Les deux vignettes montrent la première page touchée par la sélection, telle qu’elle est et telle qu’elle sera ; « Actualiser l’aperçu » recalcule après chaque changement de case.',
        },
        {
          titre: 'Cliquez sur « Retirer les éléments cochés »',
          texte: 'VellumPDF reconstruit le document sans les éléments sélectionnés et le propose au téléchargement.',
        },
      ],
      note: 'Un filigrane fusionné dans l’image d’une page scannée n’est plus un élément séparable : aucun outil local ne peut le retirer sans dégrader le reste de la page. Et retirer le filigrane d’un document dont vous ne détenez pas les droits peut porter atteinte au droit d’auteur, indépendamment de la faisabilité technique.',
    },
    de: {
      titre: 'Wasserzeichen aus PDF entfernen: Schritt für Schritt',
      intro:
        'Dieses Werkzeug erkennt Wasserzeichen, die einem Dokument überlagert wurden — Stempel, Ebenen, wiederholte Blöcke —, und schneidet sie Seite für Seite aus dem Inhaltsstrom heraus.',
      steps: [
        {
          titre: 'Legen Sie das betreffende PDF ab',
          texte: 'Ziehen Sie die Datei ab, oder klicken Sie, um sie auszuwählen. Die Analyse beginnt sofort auf der Suche nach verdächtigen Elementen.',
        },
        {
          titre: 'Entfernen Sie das Häkchen bei allem, was bleiben soll',
          texte:
            'Jedes erkannte Element ist standardmässig angehakt, mit seinem Typ und den betroffenen Seiten; eine auf jeder Seite wiederholte Kopfzeile oder ein Logo sieht einem Wasserzeichen sehr ähnlich — entfernen Sie das Häkchen, wenn es erhalten bleiben soll.',
        },
        {
          titre: 'Prüfen Sie die Vorher-Nachher-Vorschau',
          texte:
            'Die beiden Vorschaubilder zeigen die erste von der Auswahl betroffene Seite, wie sie ist und wie sie sein wird; «Vorschau aktualisieren» berechnet nach jeder Änderung neu.',
        },
        {
          titre: 'Klicken Sie auf «Angehakte Elemente entfernen»',
          texte: 'VellumPDF baut das Dokument ohne die ausgewählten Elemente neu auf und stellt es zum Download bereit.',
        },
      ],
      note: 'Ein Wasserzeichen, das mit dem Bild einer eingescannten Seite verschmolzen ist, ist kein trennbares Element mehr: Kein lokales Werkzeug kann es entfernen, ohne den Rest der Seite zu beschädigen. Und das Wasserzeichen eines Dokuments zu entfernen, an dem Sie nicht die Rechte besitzen, kann unabhängig von der technischen Machbarkeit das Urheberrecht verletzen.',
    },
    it: {
      titre: 'Come rimuovere una filigrana da un PDF, passo dopo passo',
      intro:
        'Questo strumento rileva le filigrane sovrapposte a un documento — timbri, livelli, blocchi ripetuti — e le asporta dal flusso di contenuto, pagina per pagina.',
      steps: [
        {
          titre: 'Depositi il PDF interessato',
          texte: 'Trascini il file oppure clicchi per selezionarlo. L’analisi inizia subito alla ricerca di elementi sospetti.',
        },
        {
          titre: 'Deselezioni ciò che deve restare',
          texte:
            'Ogni elemento rilevato è selezionato per impostazione predefinita, con il suo tipo e le pagine interessate; un’intestazione o un logo ripetuto su ogni pagina assomiglia molto a una filigrana — lo deselezioni se deve essere conservato.',
        },
        {
          titre: 'Verifichi l’anteprima prima/dopo',
          texte:
            'Le due miniature mostrano la prima pagina toccata dalla selezione, così com’è e come sarà; «Aggiorni l’anteprima» ricalcola dopo ogni modifica della selezione.',
        },
        {
          titre: 'Clicchi su «Rimuova gli elementi selezionati»',
          texte: 'VellumPDF ricostruisce il documento senza gli elementi selezionati e lo propone per lo scaricamento.',
        },
      ],
      note: 'Una filigrana fusa nell’immagine di una pagina scansionata non è più un elemento separabile: nessuno strumento locale può rimuoverla senza degradare il resto della pagina. E rimuovere la filigrana da un documento di cui non detiene i diritti può ledere il diritto d’autore, indipendentemente dalla fattibilità tecnica.',
    },
    en: {
      titre: 'How to remove a watermark from a PDF, step by step',
      intro:
        'This tool detects watermarks laid over a document — stamps, layers, repeated blocks — and excises them from the content stream, page by page.',
      steps: [
        {
          titre: 'Drop the PDF in question',
          texte: 'Drag the file in, or click to browse for it. The analysis starts right away, looking for suspicious items.',
        },
        {
          titre: 'Uncheck anything that should stay',
          texte:
            'Each detected item is checked by default, with its type and the pages it appears on; a header or logo repeated on every page looks a lot like a watermark — uncheck it if it should be kept.',
        },
        {
          titre: 'Check the before/after preview',
          texte:
            'The two thumbnails show the first page touched by the selection, as it is and as it will be; “Refresh the preview” recalculates after every change to the selection.',
        },
        {
          titre: 'Click “Remove the checked items”',
          texte: 'VellumPDF rebuilds the document without the selected items and offers it for download.',
        },
      ],
      note: 'A watermark merged into the image of a scanned page is no longer a separable item: no local tool can remove it without degrading the rest of the page. And removing the watermark from a document you don’t hold the rights to may infringe copyright, regardless of whether it’s technically possible.',
    },
    es: {
      titre: 'Cómo quitar la marca de agua de un PDF, paso a paso',
      intro:
        'Esta herramienta detecta las marcas de agua superpuestas a un documento — sellos, capas, bloques repetidos — y las extirpa del flujo de contenido, página por página.',
      steps: [
        {
          titre: 'Suelte el PDF en cuestión',
          texte: 'Arrastre el archivo o haga clic para elegirlo. El análisis comienza de inmediato en busca de elementos sospechosos.',
        },
        {
          titre: 'Desmarque lo que deba permanecer',
          texte:
            'Cada elemento detectado está marcado de forma predeterminada, con su tipo y las páginas afectadas; un encabezado o un logotipo repetido en cada página se parece mucho a una marca de agua, desmárquelo si debe conservarse.',
        },
        {
          titre: 'Compruebe la vista previa de antes/después',
          texte:
            'Las dos miniaturas muestran la primera página afectada por la selección, tal como está y tal como quedará; «Actualizar la vista previa» recalcula tras cada cambio de casilla.',
        },
        {
          titre: 'Haga clic en «Retirar los elementos marcados»',
          texte: 'VellumPDF reconstruye el documento sin los elementos seleccionados y lo ofrece para su descarga.',
        },
      ],
      note: 'Una marca de agua fusionada en la imagen de una página escaneada ya no es un elemento separable: ninguna herramienta local puede quitarla sin degradar el resto de la página. Y quitar la marca de agua de un documento sobre el que usted no posee los derechos puede vulnerar el derecho de autor, independientemente de la viabilidad técnica.',
    },
    pt: {
      titre: 'Como remover a marca d’água de um PDF, passo a passo',
      intro:
        'Esta ferramenta detecta as marcas d’água sobrepostas a um documento — carimbos, camadas, blocos repetidos — e as extirpa do fluxo de conteúdo, página por página.',
      steps: [
        {
          titre: 'Solte o PDF em questão',
          texte: 'Arraste o arquivo ou clique para escolhê-lo. A análise começa na hora em busca de elementos suspeitos.',
        },
        {
          titre: 'Desmarque o que deve ficar',
          texte:
            'Cada elemento detectado vem marcado por padrão, com o tipo e as páginas afetadas; um cabeçalho ou um logotipo repetido em cada página se parece muito com uma marca d’água, desmarque-o se ele deve ser mantido.',
        },
        {
          titre: 'Confira a pré-visualização antes/depois',
          texte:
            'As duas miniaturas mostram a primeira página afetada pela seleção, como está e como vai ficar; «Atualizar a pré-visualização» recalcula depois de cada mudança de caixa.',
        },
        {
          titre: 'Clique em «Remover os elementos marcados»',
          texte: 'O VellumPDF reconstrói o documento sem os elementos selecionados e o oferece para download.',
        },
      ],
      note: 'Uma marca d’água fundida na imagem de uma página digitalizada já não é um elemento separável: nenhuma ferramenta local consegue removê-la sem degradar o resto da página. E remover a marca d’água de um documento sobre o qual você não detém os direitos pode violar o direito autoral, independentemente da viabilidade técnica.',
    },
    hi: {
      titre: 'PDF से वॉटरमार्क कैसे हटाएँ, चरण-दर-चरण',
      intro:
        'यह टूल दस्तावेज़ पर ऊपरी परत के रूप में रखे वॉटरमार्क — मुहरें, परतें, दोहराए गए ब्लॉक — पहचानता है और उन्हें सामग्री की धारा से, पृष्ठ-दर-पृष्ठ, काट निकालता है।',
      steps: [
        {
          titre: 'संबंधित PDF छोड़ें',
          texte: 'फ़ाइल खींचें या उसे चुनने के लिए क्लिक करें। विश्लेषण संदिग्ध तत्वों की तलाश में तुरंत शुरू होता है।',
        },
        {
          titre: 'जो रखना है उसका निशान हटाएँ',
          texte:
            'हर पहचाना गया तत्व डिफ़ॉल्ट रूप से चुना रहता है, अपने प्रकार और संबंधित पृष्ठों के साथ; हर पृष्ठ पर दोहराया गया हेडर या लोगो वॉटरमार्क से बहुत मिलता-जुलता लगता है, उसे रखना हो तो उसका निशान हटा दें।',
        },
        {
          titre: 'पहले/बाद का प्रीव्यू जाँचें',
          texte:
            'दोनों थंबनेल चयन से प्रभावित पहला पृष्ठ दिखाते हैं, जैसा वह है और जैसा वह होगा; “प्रीव्यू ताज़ा करें” हर खाना बदलने के बाद दोबारा गणना करता है।',
        },
        {
          titre: '“चुने हुए तत्व हटाएँ” पर क्लिक करें',
          texte: 'VellumPDF दस्तावेज़ को चुने हुए तत्वों के बिना दोबारा बनाता है और उसे डाउनलोड के लिए देता है।',
        },
      ],
      note: 'स्कैन किए पृष्ठ की इमेज में मिल गया वॉटरमार्क अब अलग किया जा सकने वाला तत्व नहीं रहता: कोई भी स्थानीय टूल पृष्ठ के बाकी हिस्से को बिगाड़े बिना उसे नहीं हटा सकता। और जिस दस्तावेज़ के अधिकार आपके पास नहीं हैं, उसका वॉटरमार्क हटाना, तकनीकी संभाव्यता से अलग, कॉपीराइट का उल्लंघन हो सकता है।',
    },
    ar: {
      titre: 'كيف تزيل علامة مائية من ملف PDF، خطوة بخطوة',
      intro:
        'تكتشف هذه الأداة العلامات المائية الموضوعة في طبقة علوية فوق مستند — الأختام والطبقات والكتل المكررة — وتستأصلها من تدفق المحتوى، صفحة بصفحة.',
      steps: [
        {
          titre: 'أفلت ملف PDF المعني',
          texte: 'اسحب الملف أو انقر لاختياره. يبدأ التحليل فورًا بحثًا عن عناصر مشبوهة.',
        },
        {
          titre: 'ألغِ تحديد ما يجب أن يبقى',
          texte:
            'يُحدَّد كل عنصر مكتشف افتراضيًا، مع نوعه والصفحات المعنية؛ والترويسة أو الشعار المكرر في كل صفحة يشبه العلامة المائية كثيرًا، فألغِ تحديده إذا كان يجب الاحتفاظ به.',
        },
        {
          titre: 'تحقق من معاينة قبل/بعد',
          texte:
            'تعرض الصورتان المصغّرتان أول صفحة يمسّها التحديد، كما هي وكما ستكون؛ ويعيد «تحديث المعاينة» الحساب بعد كل تغيير في الخانات.',
        },
        {
          titre: 'انقر على «إزالة العناصر المحدَّدة»',
          texte: 'يعيد VellumPDF بناء المستند دون العناصر المحدَّدة ويعرضه للتنزيل.',
        },
      ],
      note: 'العلامة المائية المدمجة في صورة صفحة ممسوحة ضوئيًا لم تعد عنصرًا قابلًا للفصل: ولا تستطيع أي أداة محلية إزالتها دون الإضرار ببقية الصفحة. وقد تمسّ إزالة العلامة المائية من مستند لا تملك حقوقه حقوق المؤلف، بصرف النظر عن الإمكان التقني.',
    },
    th: {
      titre: 'วิธีลบลายน้ำออกจาก PDF ทีละขั้นตอน',
      intro:
        'เครื่องมือนี้ตรวจจับลายน้ำที่วางซ้อนอยู่บนเอกสาร ได้แก่ ตราประทับ เลเยอร์ บล็อกที่ซ้ำ และตัดออกจากสตรีมเนื้อหา ทีละหน้า',
      steps: [
        {
          titre: 'วาง PDF ที่เกี่ยวข้อง',
          texte: 'ลากไฟล์มาวาง หรือคลิกเพื่อเลือก การวิเคราะห์เริ่มทันทีเพื่อค้นหาองค์ประกอบที่น่าสงสัย',
        },
        {
          titre: 'ยกเลิกการติ๊กสิ่งที่ต้องคงไว้',
          texte:
            'ทุกองค์ประกอบที่ตรวจพบถูกติ๊กไว้ตามค่าเริ่มต้น พร้อมประเภทและหน้าที่เกี่ยวข้อง ส่วนหัวหรือโลโก้ที่ซ้ำในทุกหน้าดูคล้ายลายน้ำมาก ยกเลิกการติ๊กหากต้องการเก็บไว้',
        },
        {
          titre: 'ตรวจสอบตัวอย่างก่อนและหลัง',
          texte:
            'ภาพขนาดย่อสองภาพแสดงหน้าแรกที่ได้รับผลจากการเลือก ทั้งตามที่เป็นและตามที่จะเป็น “รีเฟรชตัวอย่าง” คำนวณใหม่หลังการเปลี่ยนช่องทุกครั้ง',
        },
        {
          titre: 'คลิก “นำองค์ประกอบที่ติ๊กไว้ออก”',
          texte: 'VellumPDF สร้างเอกสารใหม่โดยไม่มีองค์ประกอบที่เลือก และให้ดาวน์โหลด',
        },
      ],
      note: 'ลายน้ำที่ผสานอยู่ในภาพของหน้าที่สแกนไม่ใช่องค์ประกอบที่แยกออกได้อีก ไม่มีเครื่องมือในเครื่องใดลบได้โดยไม่ทำให้ส่วนที่เหลือของหน้าเสียคุณภาพ และการลบลายน้ำออกจากเอกสารที่คุณไม่มีสิทธิ์อาจละเมิดลิขสิทธิ์ ไม่ว่าจะทำได้ในทางเทคนิคหรือไม่',
    },
    ja: {
      titre: 'PDFから透かしを削除する手順',
      intro:
        'このツールは、ドキュメントに重ねられた透かし（スタンプ、レイヤー、繰り返しブロック）を検出し、コンテンツのストリームから、ページごとに取り除きます。',
      steps: [
        {
          titre: '対象のPDFをドロップする',
          texte: 'ファイルをドラッグするか、クリックして選びます。疑わしい要素を探す解析が、すぐに始まります。',
        },
        {
          titre: '残すものはチェックを外す',
          texte:
            '検出された各要素には、種類と該当するページが示され、既定でチェックが入っています。すべてのページにあるヘッダーやロゴは、透かしによく似ています。残したいものは、チェックを外してください。',
        },
        {
          titre: '削除前と削除後のプレビューを確認する',
          texte:
            '2つのサムネイルが、選択の影響を受ける最初のページを、いまの状態と、そうなったときの状態で表示します。「プレビューを更新」は、チェックを変えるたびに、計算し直します。',
        },
        {
          titre: '「チェックした要素を削除」をクリックする',
          texte: 'VellumPDFが、選んだ要素を除いてドキュメントを再構築し、ダウンロードできるようにします。',
        },
      ],
      note: 'スキャンしたページの画像に溶け込んだ透かしは、もう分離できる要素ではありません。ローカルのどのツールでも、ページの残りを劣化させずに取り除くことはできません。また、権利をお持ちでないドキュメントから透かしを取り除くことは、技術的に可能かどうかにかかわらず、著作権を侵害するおそれがあります。',
    },
    uk: {
      titre: 'Як видалити водяний знак із PDF, крок за кроком',
      intro:
        'Цей інструмент виявляє водяні знаки, накладені на документ (штампи, шари, повторювані блоки), і вилучає їх із потоку вмісту, сторінка за сторінкою.',
      steps: [
        {
          titre: 'Перетягніть відповідний PDF',
          texte: 'Перетягніть файл або натисніть, щоб його вибрати. Аналіз починається одразу, у пошуках підозрілих елементів.',
        },
        {
          titre: 'Зніміть позначку з того, що має залишитися',
          texte:
            'Кожен виявлений елемент за замовчуванням позначений, зі своїм типом і зачепленими сторінками; колонтитул чи логотип, повторений на кожній сторінці, дуже схожий на водяний знак: зніміть позначку, якщо його треба зберегти.',
        },
        {
          titre: 'Перевірте попередній перегляд «до/після»',
          texte:
            'Дві мініатюри показують першу сторінку, яку зачіпає вибір, такою, як вона є, і такою, якою буде; «Оновити попередній перегляд» перераховує після кожної зміни прапорця.',
        },
        {
          titre: 'Натисніть «Видалити позначені елементи»',
          texte: 'VellumPDF відтворює документ без вибраних елементів і пропонує його до завантаження.',
        },
      ],
      note: 'Водяний знак, злитий із зображенням відсканованої сторінки, уже не є відокремлюваним елементом: жоден локальний інструмент не може його прибрати, не погіршивши решту сторінки. А видалення водяного знака з документа, прав на який Ви не маєте, може порушувати авторське право незалежно від технічної здійсненності.',
    },
    ko: {
      titre: 'PDF에서 워터마크를 제거하는 방법, 단계별 안내',
      intro:
        '이 도구는 문서에 겹쳐진 워터마크(스탬프, 레이어, 반복되는 블록)를 감지하여 페이지별로 콘텐츠 스트림에서 제거합니다.',
      steps: [
        {
          titre: '해당 PDF를 놓으세요',
          texte: '파일을 끌어다 놓거나 클릭하여 선택하세요. 의심되는 요소를 찾는 분석이 바로 시작됩니다.',
        },
        {
          titre: '남겨야 할 것의 선택을 해제하세요',
          texte:
            '감지된 각 요소는 유형과 영향을 받는 페이지와 함께 기본으로 선택되어 있습니다. 모든 페이지에 반복되는 머리글이나 로고는 워터마크와 매우 비슷해 보이므로, 유지해야 한다면 선택을 해제하세요.',
        },
        {
          titre: '이전/이후 미리보기를 확인하세요',
          texte:
            '두 축소판이 선택의 영향을 받는 첫 페이지를 현재 상태와 제거 후의 모습으로 보여 줍니다. 「미리보기 새로 고침」은 체크 박스를 바꿀 때마다 다시 계산합니다.',
        },
        {
          titre: '「표시한 요소 제거」를 클릭하세요',
          texte: 'VellumPDF가 선택한 요소를 뺀 문서를 다시 만들어 내려받게 합니다.',
        },
      ],
      note: '스캔한 페이지의 이미지에 합쳐진 워터마크는 더 이상 분리할 수 있는 요소가 아닙니다. 어떤 로컬 도구도 페이지의 나머지를 훼손하지 않고는 제거할 수 없습니다. 그리고 권리가 없는 문서에서 워터마크를 제거하는 것은 기술적으로 가능하더라도 저작권을 침해할 수 있습니다.',
    },
    ru: {
      titre: 'Как удалить водяной знак из PDF, шаг за шагом',
      intro:
        'Этот инструмент находит водяные знаки, наложенные поверх документа, — штампы, слои, повторяющиеся блоки — и вырезает их из потока содержимого, страница за страницей.',
      steps: [
        {
          titre: 'Перетащите нужный PDF',
          texte: 'Перетащите файл или нажмите, чтобы выбрать его. Анализ сразу начинается в поисках подозрительных элементов.',
        },
        {
          titre: 'Снимите отметку с того, что должно остаться',
          texte:
            'Каждый обнаруженный элемент по умолчанию отмечен, с указанием типа и затронутых страниц; колонтитул или логотип, повторяющийся на каждой странице, очень похож на водяной знак — снимите с него отметку, если его нужно сохранить.',
        },
        {
          titre: 'Проверьте предварительный просмотр «до/после»',
          texte:
            'Две миниатюры показывают первую страницу, затронутую выбором, какая она есть и какой станет; «Обновить просмотр» пересчитывает после каждого изменения отметок.',
        },
        {
          titre: 'Нажмите «Удалить отмеченные элементы»',
          texte: 'VellumPDF заново собирает документ без выбранных элементов и предлагает его для скачивания.',
        },
      ],
      note: 'Водяной знак, слитый с изображением отсканированной страницы, больше не является отделимым элементом: никакой локальный инструмент не может убрать его, не ухудшив остальную часть страницы. А удаление водяного знака из документа, прав на который у вас нет, может нарушить авторское право независимо от технической возможности.',
    },
    zh: {
      titre: '如何去除 PDF 中的水印，一步一步来',
      intro:
        '这个工具会检测叠加在文档之上的水印——印章、图层、重复的内容块——并逐页把它们从内容流中切除。',
      steps: [
        {
          titre: '放入相关的 PDF',
          texte: '拖入文件，或点击选择它。分析会立刻开始，查找可疑的元素。',
        },
        {
          titre: '取消勾选需要保留的内容',
          texte:
            '检测到的每个元素默认都已勾选，并附有其类型和涉及的页面；每页都有的页眉或徽标，看起来很像水印，如果需要保留，请取消勾选。',
        },
        {
          titre: '核对前后对比的预览',
          texte:
            '两张缩略图展示了受所选内容影响的第一页，分别是现在的样子和处理之后的样子；每次更改勾选框之后，“刷新预览”都会重新计算。',
        },
        {
          titre: '点击“移除已勾选的元素”',
          texte: 'VellumPDF 会重建不含所选元素的文档，并提供下载。',
        },
      ],
      note: '融入扫描页面图像中的水印，已不再是可以分离的元素：任何本地工具都无法在不损伤页面其余部分的情况下把它去除。而且，去除您不拥有权利的文档中的水印，可能侵犯著作权，这与技术上是否可行无关。',
    },
    pl: {
      titre: 'Jak usunąć znak wodny z pliku PDF, krok po kroku',
      intro:
        'To narzędzie wykrywa znaki wodne nałożone na dokument — pieczątki, warstwy, powtarzające się bloki — i usuwa je ze strumienia treści, strona po stronie.',
      steps: [
        {
          titre: 'Upuść dany plik PDF',
          texte: 'Przeciągnij plik albo kliknij, aby go wybrać. Analiza zaczyna się od razu, w poszukiwaniu podejrzanych elementów.',
        },
        {
          titre: 'Odznacz to, co ma pozostać',
          texte:
            'Każdy wykryty element jest domyślnie zaznaczony, z typem i stronami, których dotyczy; nagłówek albo logo powtarzające się na każdej stronie bardzo przypomina znak wodny — odznacz go, jeśli ma zostać zachowany.',
        },
        {
          titre: 'Sprawdź podgląd przed/po',
          texte:
            'Dwie miniatury pokazują pierwszą stronę objętą wyborem, taką jaka jest i taką, jaka będzie; „Odśwież podgląd” przelicza go po każdej zmianie zaznaczenia.',
        },
        {
          titre: 'Kliknij „Usuń zaznaczone elementy”',
          texte: 'VellumPDF odbudowuje dokument bez wybranych elementów i udostępnia go do pobrania.',
        },
      ],
      note: 'Znak wodny wtopiony w obraz zeskanowanej strony przestaje być elementem, który da się oddzielić: żadne lokalne narzędzie nie może go usunąć bez degradacji reszty strony. A usunięcie znaku wodnego z dokumentu, do którego nie masz praw, może naruszyć prawo autorskie, niezależnie od technicznej wykonalności.',
    },
    tr: {
      titre: 'Bir PDF’ten filigranı kaldırma, adım adım',
      intro:
        'Bu araç, bir belgenin üzerine bindirilmiş filigranları — damgaları, katmanları, tekrarlanan blokları — tespit eder ve bunları sayfa sayfa içerik akışından söküp atar.',
      steps: [
        {
          titre: 'İlgili PDF’i bırakın',
          texte:
            'Dosyayı sürükleyin veya seçmek için tıklayın. Şüpheli öğeler için analiz hemen başlar.',
        },
        {
          titre: 'Kalmasını istediklerinizin işaretini kaldırın',
          texte:
            'Tespit edilen her öğe, türü ve etkilenen sayfalarla birlikte varsayılan olarak işaretli gelir; her sayfada tekrarlanan bir üstbilgi veya logo bir filigrana çok benzer, korunması gerekiyorsa işaretini kaldırın.',
        },
        {
          titre: 'Öncesi/sonrası ön izlemesini kontrol edin',
          texte:
            'İki küçük resim, seçimden etkilenen ilk sayfayı olduğu hâliyle ve olacağı hâliyle gösterir; her kutu değişikliğinden sonra «Ön izlemeyi güncelle» yeniden hesaplar.',
        },
        {
          titre: '«İşaretli öğeleri kaldır» düğmesine tıklayın',
          texte:
            'VellumPDF, seçilen öğeler olmadan belgeyi yeniden oluşturur ve indirmeye sunar.',
        },
      ],
      note: 'Taranmış bir sayfanın görseline kaynaşmış bir filigran artık ayrıştırılabilir bir öğe değildir: hiçbir yerel araç, sayfanın geri kalanını bozmadan onu kaldıramaz. Ayrıca, üzerinde hak sahibi olmadığınız bir belgeden filigranı kaldırmak, teknik olarak mümkün olsa da telif hakkını ihlal edebilir.',
    },
    id: {
      titre: 'Cara menghapus tanda air dari PDF, langkah demi langkah',
      intro:
        'Alat ini mendeteksi tanda air yang ditempatkan sebagai lapisan tambahan pada dokumen — stempel, lapisan, blok berulang — dan mengeluarkannya dari alur isi, halaman demi halaman.',
      steps: [
        {
          titre: 'Unggah PDF yang bersangkutan',
          texte:
            'Seret berkas atau klik untuk memilihnya. Analisis langsung dimulai untuk mencari elemen mencurigakan.',
        },
        {
          titre: 'Batalkan centang yang ingin dipertahankan',
          texte:
            'Setiap elemen yang terdeteksi tercentang secara baku, beserta jenis dan halaman terkaitnya; header atau logo yang berulang di setiap halaman sangat mirip tanda air, batalkan centangnya jika harus dipertahankan.',
        },
        {
          titre: 'Periksa pratinjau sebelum/sesudah',
          texte:
            'Kedua miniatur menunjukkan halaman pertama yang terpengaruh pemilihan, seperti sekarang dan seperti nantinya; «Perbarui pratinjau» menghitung ulang setiap kali kotak diubah.',
        },
        {
          titre: 'Klik «Hapus elemen yang tercentang»',
          texte:
            'VellumPDF membangun ulang dokumen tanpa elemen terpilih dan menawarkannya untuk diunduh.',
        },
      ],
      note:
        'Tanda air yang menyatu dalam gambar halaman hasil pindai bukan lagi elemen yang dapat dipisahkan: tidak ada alat lokal yang dapat menghapusnya tanpa merusak sisa halaman. Dan menghapus tanda air dari dokumen yang bukan hak Anda dapat melanggar hak cipta, terlepas dari kemungkinan teknisnya.',
    },
    nl: {
      titre: 'Hoe u het watermerk van een PDF verwijdert, stap voor stap',
      intro:
        'Deze tool detecteert de watermerken die over een document zijn gelegd — stempels, lagen, herhaalde blokken — en verwijdert ze uit de inhoudsstroom, pagina voor pagina.',
      steps: [
        {
          titre: 'Sleep de betreffende PDF hierheen',
          texte:
            'Sleep het bestand of klik om het te kiezen. De analyse begint meteen op zoek naar verdachte elementen.',
        },
        {
          titre: 'Vink uit wat moet blijven',
          texte:
            'Elk gedetecteerd element staat standaard aangevinkt, met het type en de betrokken pagina’s; een kop- of voettekst of een logo dat op elke pagina terugkeert, lijkt sterk op een watermerk — vink het uit als het behouden moet blijven.',
        },
        {
          titre: 'Bekijk de voor/na-voorvertoning',
          texte:
            'De twee miniaturen tonen de eerste pagina die door de selectie wordt beïnvloed, zoals ze is en zoals ze zal worden; «Voorvertoning bijwerken» berekent opnieuw na elke wijziging van een vakje.',
        },
        {
          titre: 'Klik op «Gemarkeerde elementen verwijderen»',
          texte:
            'VellumPDF bouwt het document opnieuw op zonder de geselecteerde elementen en biedt het aan om te downloaden.',
        },
      ],
      note:
        'Een watermerk dat is versmolten met de afbeelding van een gescande pagina, is geen apart element meer: geen enkele lokale tool kan het verwijderen zonder de rest van de pagina aan te tasten. En het watermerk van een document verwijderen waarvan u niet de rechten bezit, kan het auteursrecht schenden, ongeacht de technische haalbaarheid.',
    },
    vi: {
      titre: 'Cách gỡ bỏ hình mờ khỏi một tệp PDF, từng bước',
      intro:
        'Công cụ này phát hiện các hình mờ được đặt phủ lên một tài liệu — con dấu, lớp phủ, khối lặp lại — và cắt bỏ chúng khỏi luồng nội dung, từng trang một.',
      steps: [
        {
          titre: 'Thả tệp PDF liên quan vào',
          texte: 'Kéo tệp vào hoặc nhấp để chọn. Việc phân tích bắt đầu ngay lập tức để tìm các yếu tố khả nghi.',
        },
        {
          titre: 'Bỏ chọn những gì cần giữ lại',
          texte:
            'Mỗi yếu tố được phát hiện sẽ được chọn sẵn theo mặc định, kèm loại của nó và các trang liên quan; một đầu trang hoặc logo lặp lại trên mỗi trang trông rất giống hình mờ — hãy bỏ chọn nếu bạn muốn giữ lại nó.',
        },
        {
          titre: 'Kiểm tra bản xem trước trước/sau',
          texte:
            'Hai hình thu nhỏ hiển thị trang đầu tiên bị ảnh hưởng bởi lựa chọn, đúng như hiện tại và như sau khi xử lý; «Làm mới bản xem trước» tính toán lại sau mỗi lần thay đổi lựa chọn.',
        },
        {
          titre: 'Nhấp vào «Gỡ bỏ các yếu tố đã chọn»',
          texte: 'VellumPDF dựng lại tài liệu mà không có các yếu tố đã chọn và cung cấp tệp đó để tải xuống.',
        },
      ],
      note: 'Một hình mờ đã hòa vào hình ảnh của một trang đã scan thì không còn là một yếu tố tách rời được nữa: không công cụ cục bộ nào có thể gỡ bỏ nó mà không làm hỏng phần còn lại của trang. Và việc gỡ bỏ hình mờ khỏi một tài liệu mà bạn không sở hữu quyền có thể vi phạm quyền tác giả, bất kể về mặt kỹ thuật có khả thi hay không.',
    },
  },

  'niveaux-de-gris': {
    fr: {
      titre: 'Comment convertir un PDF en niveaux de gris, étape par étape',
      intro:
        'Cet outil redessine chaque page en niveaux de gris par luminance perçue, une méthode qui préserve les contrastes plutôt que de moyenner les couleurs.',
      steps: [
        {
          titre: 'Déposez votre PDF',
          texte: 'Glissez le fichier ou cliquez pour le choisir. Un aperçu avant/après de la première page s’affiche aussitôt.',
        },
        {
          titre: 'Choisissez la définition',
          texte: '150 dpi pour l’écran ou un brouillon, 220 dpi en équilibre recommandé, 300 dpi pour une impression professionnelle — plus la définition monte, plus le fichier s’alourdit.',
        },
        {
          titre: 'Cliquez sur « Convertir en niveaux de gris »',
          texte: 'VellumPDF redessine chaque page en image grise à la définition choisie ; la progression s’affiche page par page sur un document long.',
        },
        {
          titre: 'Téléchargez le résultat',
          texte: 'Le poids avant et après conversion s’affiche à côté du bouton de téléchargement, pour comparer d’un coup d’œil.',
        },
      ],
      note: 'Le document produit est une image : le texte n’y est plus sélectionnable ni cherchable, et les formulaires, liens et signets ne sont pas conservés. Pour retrouver un texte cherchable, passez le résultat par la reconnaissance de caractères.',
    },
    de: {
      titre: 'PDF in Graustufen umwandeln: Schritt für Schritt',
      intro:
        'Dieses Werkzeug zeichnet jede Seite anhand der wahrgenommenen Helligkeit in Graustufen neu — ein Verfahren, das Kontraste erhält, statt Farben zu mitteln.',
      steps: [
        {
          titre: 'Legen Sie Ihr PDF ab',
          texte: 'Ziehen Sie die Datei ab, oder klicken Sie, um sie auszuwählen. Eine Vorher-Nachher-Vorschau der ersten Seite erscheint sofort.',
        },
        {
          titre: 'Wählen Sie die Auflösung',
          texte: '150 dpi für Bildschirm oder Entwurf, 220 dpi als empfohlener Ausgleich, 300 dpi für den professionellen Druck — je höher die Auflösung, desto grösser die Datei.',
        },
        {
          titre: 'Klicken Sie auf «In Graustufen umwandeln»',
          texte: 'VellumPDF zeichnet jede Seite in der gewählten Auflösung als Graubild neu; bei einem langen Dokument wird der Fortschritt seitenweise angezeigt.',
        },
        {
          titre: 'Laden Sie das Ergebnis herunter',
          texte: 'Die Grösse vor und nach der Umwandlung wird neben der Download-Schaltfläche angezeigt, zum direkten Vergleich.',
        },
      ],
      note: 'Das erzeugte Dokument ist ein Bild: Der Text ist darin weder markierbar noch durchsuchbar, und Formulare, Links und Lesezeichen bleiben nicht erhalten. Für durchsuchbaren Text lassen Sie das Ergebnis anschliessend durch die Texterkennung laufen.',
    },
    it: {
      titre: 'Come convertire un PDF in scala di grigi, passo dopo passo',
      intro:
        'Questo strumento ridisegna ogni pagina in scala di grigi in base alla luminanza percepita, un metodo che preserva i contrasti invece di mediare i colori.',
      steps: [
        {
          titre: 'Depositi il Suo PDF',
          texte: 'Trascini il file oppure clicchi per selezionarlo. Un’anteprima prima/dopo della prima pagina compare subito.',
        },
        {
          titre: 'Scelga la risoluzione',
          texte: '150 dpi per lo schermo o una bozza, 220 dpi come equilibrio consigliato, 300 dpi per una stampa professionale — più la risoluzione sale, più il file si appesantisce.',
        },
        {
          titre: 'Clicchi su «Converti in scala di grigi»',
          texte: 'VellumPDF ridisegna ogni pagina come immagine grigia alla risoluzione scelta; su un documento lungo l’avanzamento è mostrato pagina per pagina.',
        },
        {
          titre: 'Scarichi il risultato',
          texte: 'Il peso prima e dopo la conversione compare accanto al pulsante di scaricamento, per un confronto immediato.',
        },
      ],
      note: 'Il documento prodotto è un’immagine: il testo non è più selezionabile né ricercabile, e moduli, collegamenti e segnalibri non vengono conservati. Per ritrovare un testo ricercabile, faccia passare il risultato dal riconoscimento del testo.',
    },
    en: {
      titre: 'How to convert a PDF to grayscale, step by step',
      intro:
        'This tool redraws every page in grayscale using perceived luminance, a method that preserves contrast rather than averaging colors.',
      steps: [
        {
          titre: 'Drop your PDF',
          texte: 'Drag the file in, or click to browse for it. A before/after preview of the first page appears right away.',
        },
        {
          titre: 'Choose the resolution',
          texte: '150 dpi for screen reading or a draft, 220 dpi as the recommended balance, 300 dpi for professional printing — the higher the resolution, the heavier the file.',
        },
        {
          titre: 'Click “Convert to grayscale”',
          texte: 'VellumPDF redraws every page as a gray image at the chosen resolution; progress is shown page by page on a long document.',
        },
        {
          titre: 'Download the result',
          texte: 'The weight before and after conversion is shown next to the download button, for an at-a-glance comparison.',
        },
      ],
      note: 'The document produced is an image: its text is no longer selectable or searchable, and forms, links and bookmarks aren’t preserved. To get searchable text back, run the result through text recognition.',
    },
    es: {
      titre: 'Cómo convertir un PDF a escala de grises, paso a paso',
      intro:
        'Esta herramienta redibuja cada página en escala de grises según la luminancia percibida, un método que preserva los contrastes en lugar de promediar los colores.',
      steps: [
        {
          titre: 'Suelte su PDF',
          texte: 'Arrastre el archivo o haga clic para elegirlo. Una vista previa de antes/después de la primera página se muestra de inmediato.',
        },
        {
          titre: 'Elija la resolución',
          texte: '150 ppp para pantalla o un borrador, 220 ppp como equilibrio recomendado, 300 ppp para una impresión profesional — cuanto más alta es la resolución, más pesado se vuelve el archivo.',
        },
        {
          titre: 'Haga clic en «Convertir a escala de grises»',
          texte: 'VellumPDF redibuja cada página como imagen gris con la resolución elegida; el progreso se muestra página por página en un documento largo.',
        },
        {
          titre: 'Descargue el resultado',
          texte: 'El peso antes y después de la conversión se muestra junto al botón de descarga, para comparar de un vistazo.',
        },
      ],
      note: 'El documento producido es una imagen: el texto ya no es seleccionable ni buscable, y los formularios, enlaces y marcadores no se conservan. Para recuperar un texto buscable, pase el resultado por el OCR (reconocimiento de texto).',
    },
    pt: {
      titre: 'Como converter um PDF em tons de cinza, passo a passo',
      intro:
        'Esta ferramenta redesenha cada página em tons de cinza segundo a luminância percebida, um método que preserva os contrastes em vez de fazer a média das cores.',
      steps: [
        {
          titre: 'Solte o seu PDF',
          texte: 'Arraste o arquivo ou clique para escolhê-lo. Uma pré-visualização antes/depois da primeira página aparece na hora.',
        },
        {
          titre: 'Escolha a resolução',
          texte: '150 dpi para a tela ou um rascunho, 220 dpi como equilíbrio recomendado, 300 dpi para uma impressão profissional — quanto maior a resolução, mais pesado fica o arquivo.',
        },
        {
          titre: 'Clique em «Converter para tons de cinza»',
          texte: 'O VellumPDF redesenha cada página como imagem cinza na resolução escolhida; o progresso é exibido página por página em um documento longo.',
        },
        {
          titre: 'Baixe o resultado',
          texte: 'O peso antes e depois da conversão aparece ao lado do botão de download, para comparar de relance.',
        },
      ],
      note: 'O documento produzido é uma imagem: o texto deixa de ser selecionável ou pesquisável, e os formulários, links e marcadores não são mantidos. Para recuperar um texto pesquisável, passe o resultado pelo OCR (reconhecimento de texto).',
    },
    hi: {
      titre: 'PDF को ग्रेस्केल में कैसे बदलें, चरण-दर-चरण',
      intro:
        'यह टूल हर पृष्ठ को अनुभूत चमक के आधार पर ग्रेस्केल में दोबारा बनाता है, एक ऐसा तरीका जो रंगों का औसत निकालने के बजाय कंट्रास्ट बचाता है।',
      steps: [
        {
          titre: 'अपनी PDF छोड़ें',
          texte: 'फ़ाइल खींचें या उसे चुनने के लिए क्लिक करें। पहले पृष्ठ का पहले/बाद का प्रीव्यू तुरंत दिखता है।',
        },
        {
          titre: 'रिज़ॉल्यूशन चुनें',
          texte: 'स्क्रीन या ड्राफ़्ट के लिए 150 dpi, अनुशंसित संतुलन के रूप में 220 dpi, पेशेवर प्रिंट के लिए 300 dpi — रिज़ॉल्यूशन जितना बढ़ता है, फ़ाइल उतनी भारी होती है।',
        },
        {
          titre: '“ग्रेस्केल में बदलें” पर क्लिक करें',
          texte: 'VellumPDF हर पृष्ठ को चुने रिज़ॉल्यूशन पर ग्रे इमेज के रूप में दोबारा बनाता है; लंबे दस्तावेज़ पर प्रगति पृष्ठ-दर-पृष्ठ दिखती है।',
        },
        {
          titre: 'नतीजा डाउनलोड करें',
          texte: 'रूपांतरण से पहले और बाद का आकार डाउनलोड बटन के बगल में दिखता है, ताकि एक नज़र में तुलना हो सके।',
        },
      ],
      note: 'बनने वाला दस्तावेज़ एक इमेज है: उसमें टेक्स्ट चुना या खोजा नहीं जा सकता, और फ़ॉर्म, लिंक और बुकमार्क नहीं रखे जाते। खोजने योग्य टेक्स्ट वापस पाने के लिए, नतीजे को अक्षर पहचान से गुज़ारें।',
    },
    ar: {
      titre: 'كيف تحوّل ملف PDF إلى تدرجات الرمادي، خطوة بخطوة',
      intro:
        'تعيد هذه الأداة رسم كل صفحة بتدرجات الرمادي بحسب الإضاءة المُدرَكة، وهي طريقة تحفظ التباينات بدل أخذ متوسط الألوان.',
      steps: [
        {
          titre: 'أفلت ملف PDF',
          texte: 'اسحب الملف أو انقر لاختياره. تظهر فورًا معاينة قبل/بعد للصفحة الأولى.',
        },
        {
          titre: 'اختر الدقة',
          texte: '150 dpi للشاشة أو لمسودة، و220 dpi للتوازن الموصى به، و300 dpi للطباعة الاحترافية — وكلما ارتفعت الدقة ازداد الملف ثقلًا.',
        },
        {
          titre: 'انقر على «التحويل إلى تدرجات الرمادي»',
          texte: 'يعيد VellumPDF رسم كل صفحة كصورة رمادية بالدقة المختارة؛ ويظهر التقدّم صفحة بصفحة في مستند طويل.',
        },
        {
          titre: 'نزّل النتيجة',
          texte: 'يظهر الوزن قبل التحويل وبعده بجانب زر التنزيل، للمقارنة بنظرة واحدة.',
        },
      ],
      note: 'المستند الناتج صورة: لا يبقى النص فيه قابلًا للتحديد ولا للبحث، ولا تُحفظ النماذج ولا الروابط ولا الإشارات المرجعية. ولاستعادة نص قابل للبحث، مرّر النتيجة على التعرّف على الحروف.',
    },
    th: {
      titre: 'วิธีแปลง PDF เป็นระดับสีเทาทีละขั้นตอน',
      intro:
        'เครื่องมือนี้วาดแต่ละหน้าใหม่เป็นระดับสีเทาด้วยความสว่างที่รับรู้ ซึ่งเป็นวิธีที่รักษาคอนทราสต์ แทนที่จะเฉลี่ยสี',
      steps: [
        {
          titre: 'วาง PDF ของคุณ',
          texte: 'ลากไฟล์มาวาง หรือคลิกเพื่อเลือก ตัวอย่างก่อนและหลังของหน้าแรกจะแสดงทันที',
        },
        {
          titre: 'เลือกความละเอียด',
          texte: '150 dpi สำหรับหน้าจอหรือฉบับร่าง 220 dpi เป็นความสมดุลที่แนะนำ 300 dpi สำหรับการพิมพ์มืออาชีพ ยิ่งความละเอียดสูง ไฟล์ยิ่งหนัก',
        },
        {
          titre: 'คลิก “แปลงเป็นระดับสีเทา”',
          texte: 'VellumPDF วาดแต่ละหน้าใหม่เป็นรูปภาพสีเทาที่ความละเอียดที่เลือก ความคืบหน้าแสดงทีละหน้าสำหรับเอกสารยาว',
        },
        {
          titre: 'ดาวน์โหลดผลลัพธ์',
          texte: 'น้ำหนักก่อนและหลังการแปลงแสดงข้างปุ่มดาวน์โหลด เพื่อเปรียบเทียบได้ในพริบตา',
        },
      ],
      note: 'เอกสารที่สร้างเป็นรูปภาพ ข้อความจึงเลือกและค้นหาไม่ได้อีก และแบบฟอร์ม ลิงก์ และบุ๊กมาร์กจะไม่ถูกเก็บไว้ หากต้องการข้อความที่ค้นหาได้อีกครั้ง ให้นำผลลัพธ์ไปผ่านการรู้จำอักขระ',
    },
    ja: {
      titre: 'PDFをグレースケールに変換する手順',
      intro:
        'このツールは、各ページを、知覚される輝度にもとづいてグレースケールで描き直します。色を平均するのではなく、コントラストを保つ方法です。',
      steps: [
        {
          titre: 'PDFをドロップする',
          texte: 'ファイルをドラッグするか、クリックして選びます。1ページ目の変換前と変換後のプレビューが、すぐに表示されます。',
        },
        {
          titre: '解像度を選ぶ',
          texte: '画面や下書きなら150 dpi、おすすめのバランスは220 dpi、プロの印刷なら300 dpiです。解像度が高いほど、ファイルは重くなります。',
        },
        {
          titre: '「グレースケールに変換」をクリックする',
          texte: 'VellumPDFが、各ページを、選んだ解像度の灰色の画像として描き直します。長いドキュメントでは、ページごとに進み具合が表示されます。',
        },
        {
          titre: '結果をダウンロードする',
          texte: '変換の前後の重さが、ダウンロードボタンの隣に表示され、ひと目で比べられます。',
        },
      ],
      note: '作成されるドキュメントは画像です。テキストは、選択も検索もできなくなり、フォーム、リンク、しおりは保持されません。検索できるテキストを取り戻すには、結果を、OCR（文字認識）に通してください。',
    },
    uk: {
      titre: 'Як конвертувати PDF у відтінки сірого, крок за кроком',
      intro:
        'Цей інструмент перемальовує кожну сторінку у відтінках сірого за сприйманою яскравістю: метод, що зберігає контрасти, а не усереднює кольори.',
      steps: [
        {
          titre: 'Перетягніть Ваш PDF',
          texte: 'Перетягніть файл або натисніть, щоб його вибрати. Попередній перегляд «до/після» першої сторінки зʼявляється одразу.',
        },
        {
          titre: 'Оберіть роздільну здатність',
          texte: '150 dpi для екрана чи чернетки, 220 dpi як рекомендований баланс, 300 dpi для професійного друку: що вища роздільна здатність, то важчим стає файл.',
        },
        {
          titre: 'Натисніть «Конвертувати у відтінки сірого»',
          texte: 'VellumPDF перемальовує кожну сторінку як сіре зображення обраної роздільної здатності; на довгому документі прогрес показується сторінка за сторінкою.',
        },
        {
          titre: 'Завантажте результат',
          texte: 'Вага до й після конвертації показується поруч із кнопкою завантаження, щоб порівняти з першого погляду.',
        },
      ],
      note: 'Створений документ — це зображення: текст у ньому більше не придатний для виділення й пошуку, а форми, посилання та закладки не зберігаються. Щоб повернути текст, придатний для пошуку, пропустіть результат через розпізнавання символів.',
    },
    ko: {
      titre: 'PDF를 회색조로 변환하는 방법, 단계별 안내',
      intro:
        '이 도구는 색을 평균 내는 대신 대비를 보존하는 방식인 지각 휘도에 따라 각 페이지를 회색조로 다시 그립니다.',
      steps: [
        {
          titre: 'PDF를 놓으세요',
          texte: '파일을 끌어다 놓거나 클릭하여 선택하세요. 첫 페이지의 이전/이후 미리보기가 바로 나타납니다.',
        },
        {
          titre: '해상도를 선택하세요',
          texte: '화면이나 초안에는 150 dpi, 권장하는 균형인 220 dpi, 전문 인쇄에는 300 dpi입니다. 해상도가 높을수록 파일이 더 무거워집니다.',
        },
        {
          titre: '「회색조로 변환」을 클릭하세요',
          texte: 'VellumPDF가 각 페이지를 선택한 해상도의 회색 이미지로 다시 그립니다. 긴 문서에서는 페이지별 진행 상황이 표시됩니다.',
        },
        {
          titre: '결과를 내려받으세요',
          texte: '변환 전후의 용량이 내려받기 버튼 옆에 표시되어 한눈에 비교할 수 있습니다.',
        },
      ],
      note: '만들어진 문서는 이미지이므로 텍스트를 선택하거나 검색할 수 없으며, 양식, 링크, 책갈피는 유지되지 않습니다. 검색 가능한 텍스트를 되살리려면 결과를 OCR(텍스트 인식)로 처리하세요.',
    },
    ru: {
      titre: 'Как преобразовать PDF в оттенки серого, шаг за шагом',
      intro:
        'Этот инструмент перерисовывает каждую страницу в оттенках серого по воспринимаемой яркости — метод, который сохраняет контрасты, а не усредняет цвета.',
      steps: [
        {
          titre: 'Перетащите ваш PDF',
          texte: 'Перетащите файл или нажмите, чтобы выбрать его. Предварительный просмотр «до/после» первой страницы сразу отображается.',
        },
        {
          titre: 'Выберите разрешение',
          texte: '150 dpi — для экрана или черновика, 220 dpi — рекомендуемый баланс, 300 dpi — для профессиональной печати; чем выше разрешение, тем тяжелее файл.',
        },
        {
          titre: 'Нажмите «Преобразовать в оттенки серого»',
          texte: 'VellumPDF перерисовывает каждую страницу как серое изображение в выбранном разрешении; на длинном документе ход выполнения показывается постранично.',
        },
        {
          titre: 'Скачайте результат',
          texte: 'Вес до и после преобразования показывается рядом с кнопкой скачивания, чтобы сравнить с одного взгляда.',
        },
      ],
      note: 'Созданный документ — изображение: текст в нём больше нельзя ни выделять, ни искать, а формы, ссылки и закладки не сохраняются. Чтобы вернуть текст, по которому можно искать, пропустите результат через распознавание символов.',
    },
    zh: {
      titre: '如何把 PDF 转换为灰度，一步一步来',
      intro:
        '这个工具会按感知亮度，把每一页重新绘制为灰度，这种方法能保留对比度，而不是把颜色取平均。',
      steps: [
        {
          titre: '放入您的 PDF',
          texte: '拖入文件，或点击选择它。第一页的前后对比预览会立刻显示出来。',
        },
        {
          titre: '选择分辨率',
          texte: '150 dpi 适合屏幕或草稿，220 dpi 是推荐的平衡之选，300 dpi 适合专业打印——分辨率越高，文件越大。',
        },
        {
          titre: '点击“转换为灰度”',
          texte: 'VellumPDF 会按所选的分辨率，把每一页重新绘制为灰色图像；对于较长的文档，会逐页显示进度。',
        },
        {
          titre: '下载结果',
          texte: '转换前后的大小，会显示在下载按钮旁边，一眼就能对比。',
        },
      ],
      note: '生成的文档是图像：其中的文字不能再被选中，也不能被搜索，表单、链接和书签都不会保留。若要恢复可搜索的文字，请把结果交给字符识别处理。',
    },
    pl: {
      titre: 'Jak przekonwertować plik PDF na odcienie szarości, krok po kroku',
      intro:
        'To narzędzie odtwarza każdą stronę w odcieniach szarości według postrzeganej luminancji, metody zachowującej kontrasty zamiast uśredniać kolory.',
      steps: [
        {
          titre: 'Upuść swój plik PDF',
          texte: 'Przeciągnij plik albo kliknij, aby go wybrać. Podgląd przed/po pierwszej strony pojawia się od razu.',
        },
        {
          titre: 'Wybierz rozdzielczość',
          texte: '150 dpi do ekranu lub szkicu, 220 dpi jako zalecana równowaga, 300 dpi do druku profesjonalnego — im wyższa rozdzielczość, tym cięższy plik.',
        },
        {
          titre: 'Kliknij „Przekonwertuj na odcienie szarości”',
          texte: 'VellumPDF odtwarza każdą stronę jako szary obraz w wybranej rozdzielczości; postęp jest wyświetlany strona po stronie w długim dokumencie.',
        },
        {
          titre: 'Pobierz wynik',
          texte: 'Waga przed i po konwersji pojawia się obok przycisku pobierania, aby porównać na pierwszy rzut oka.',
        },
      ],
      note: 'Wygenerowany dokument jest obrazem: tekst przestaje być zaznaczalny lub przeszukiwalny, a formularze, linki i zakładki nie są zachowane. Aby odzyskać przeszukiwalny tekst, przepuść wynik przez OCR (rozpoznawanie tekstu).',
    },
    tr: {
      titre: 'Bir PDF’i gri tonlamaya dönüştürme, adım adım',
      intro:
        'Bu araç, algılanan parlaklığa göre her sayfayı gri tonlarında yeniden çizer; bu yöntem, renkleri ortalamak yerine kontrastları korur.',
      steps: [
        {
          titre: 'PDF’inizi bırakın',
          texte:
            'Dosyayı sürükleyin veya seçmek için tıklayın. İlk sayfanın öncesi/sonrası ön izlemesi hemen görünür.',
        },
        {
          titre: 'Çözünürlüğü seçin',
          texte:
            'Ekran veya taslak için 150 dpi, önerilen denge için 220 dpi, profesyonel baskı için 300 dpi — çözünürlük ne kadar yüksekse dosya o kadar ağır olur.',
        },
        {
          titre: '«Gri tonlamaya dönüştür» düğmesine tıklayın',
          texte:
            'VellumPDF, her sayfayı seçilen çözünürlükte gri bir görsel olarak yeniden çizer; uzun bir belgede ilerleme sayfa sayfa gösterilir.',
        },
        {
          titre: 'Sonucu indirin',
          texte:
            'Dönüştürmeden önceki ve sonraki dosya boyutu, hızlıca karşılaştırabilmeniz için indirme düğmesinin yanında görünür.',
        },
      ],
      note: 'Üretilen belge bir görseldir: metin artık seçilebilir veya aranabilir değildir, formlar, bağlantılar ve yer imleri korunmaz. Aranabilir bir metne geri dönmek için sonucu OCR’dan (metin tanıma) geçirin.',
    },
    id: {
      titre: 'Cara mengonversi PDF menjadi skala abu-abu, langkah demi langkah',
      intro:
        'Alat ini menggambar ulang setiap halaman dalam skala abu-abu berdasarkan luminansi yang dipersepsikan, metode yang mempertahankan kontras alih-alih merata-ratakan warna.',
      steps: [
        {
          titre: 'Unggah PDF Anda',
          texte:
            'Seret berkas atau klik untuk memilihnya. Pratinjau sebelum/sesudah halaman pertama langsung ditampilkan.',
        },
        {
          titre: 'Pilih resolusinya',
          texte:
            '150 dpi untuk layar atau draf, 220 dpi sebagai keseimbangan yang direkomendasikan, 300 dpi untuk pencetakan profesional — semakin tinggi resolusinya, semakin berat berkasnya.',
        },
        {
          titre: 'Klik «Konversi ke skala abu-abu»',
          texte:
            'VellumPDF menggambar ulang setiap halaman menjadi gambar abu-abu pada resolusi yang dipilih; kemajuannya ditampilkan halaman demi halaman pada dokumen yang panjang.',
        },
        {
          titre: 'Unduh hasilnya',
          texte:
            'Ukuran sebelum dan sesudah konversi ditampilkan di samping tombol unduh, untuk dibandingkan sekilas.',
        },
      ],
      note:
        'Dokumen yang dihasilkan berupa gambar: teksnya tidak lagi dapat dipilih maupun dicari, dan formulir, tautan, serta markah tidak dipertahankan. Untuk mendapatkan kembali teks yang dapat dicari, jalankan hasilnya melalui pengenalan karakter.',
    },
    nl: {
      titre: 'Hoe u een PDF omzet in grijswaarden, stap voor stap',
      intro:
        'Deze tool tekent elke pagina opnieuw in grijstinten op basis van de waargenomen helderheid, een methode die de contrasten bewaart in plaats van de kleuren te middelen.',
      steps: [
        {
          titre: 'Sleep uw PDF hierheen',
          texte:
            'Sleep het bestand of klik om het te kiezen. Een voor/na-voorvertoning van de eerste pagina verschijnt meteen.',
        },
        {
          titre: 'Kies de resolutie',
          texte:
            '150 dpi voor het scherm of een klad, 220 dpi als aanbevolen evenwicht, 300 dpi voor professioneel drukwerk — hoe hoger de resolutie, hoe zwaarder het bestand.',
        },
        {
          titre: 'Klik op «Omzetten naar grijswaarden»',
          texte:
            'VellumPDF tekent elke pagina opnieuw als grijze afbeelding in de gekozen resolutie; de voortgang wordt bij een lang document pagina voor pagina getoond.',
        },
        {
          titre: 'Download het resultaat',
          texte:
            'Het gewicht voor en na de omzetting verschijnt naast de downloadknop, om in één oogopslag te vergelijken.',
        },
      ],
      note:
        'Het geproduceerde document is een afbeelding: de tekst is niet langer selecteerbaar of doorzoekbaar, en formulieren, links en bladwijzers blijven niet behouden. Om doorzoekbare tekst terug te krijgen, laat u het resultaat door de OCR (tekstherkenning) gaan.',
    },
    vi: {
      titre: 'Cách chuyển một tệp PDF sang thang độ xám, từng bước',
      intro:
        'Công cụ này vẽ lại mỗi trang theo thang độ xám dựa trên độ sáng cảm nhận được, một phương pháp giữ được độ tương phản thay vì lấy trung bình màu sắc.',
      steps: [
        {
          titre: 'Thả tệp PDF của bạn vào',
          texte: 'Kéo tệp vào hoặc nhấp để chọn. Bản xem trước trước/sau của trang đầu tiên sẽ hiển thị ngay.',
        },
        {
          titre: 'Chọn độ phân giải',
          texte: '150 dpi cho màn hình hoặc bản nháp, 220 dpi là mức cân bằng được khuyến nghị, 300 dpi cho in ấn chuyên nghiệp — độ phân giải càng cao, tệp càng nặng.',
        },
        {
          titre: 'Nhấp vào «Chuyển sang thang độ xám»',
          texte: 'VellumPDF vẽ lại mỗi trang thành hình ảnh xám ở độ phân giải đã chọn; tiến trình được hiển thị theo từng trang với một tài liệu dài.',
        },
        {
          titre: 'Tải xuống kết quả',
          texte: 'Dung lượng trước và sau khi chuyển đổi hiển thị cạnh nút tải xuống, để so sánh chỉ bằng một cái nhìn.',
        },
      ],
      note: 'Tài liệu tạo ra là một hình ảnh: văn bản không còn chọn được hay tìm kiếm được nữa, và biểu mẫu, liên kết cùng dấu trang không được giữ lại. Để có lại văn bản tìm kiếm được, hãy cho kết quả đi qua tính năng nhận dạng ký tự.',
    },
  },

  'pdf-a': {
    fr: {
      titre: 'Comment convertir un PDF en PDF/A, étape par étape',
      intro:
        'Cet outil prépare un document pour l’archivage long terme, au choix en reconstruisant les pages en images ou en préservant le texte d’origine.',
      steps: [
        {
          titre: 'Déposez le PDF à archiver',
          texte: 'Glissez le fichier ou cliquez pour le choisir.',
        },
        {
          titre: 'Choisissez le mode de conversion',
          texte:
            'Le mode « Conforme » reconstruit les pages en images et sa conformité ISO 19005-2 est validée avec veraPDF ; le mode « Fidèle » garde le texte sélectionnable, mais sa conformité dépend du document de départ.',
        },
        {
          titre: 'Lancez la conversion',
          texte:
            'En mode conforme, chaque page est d’abord rastérisée puis réassemblée ; en mode fidèle, l’Output Intent sRGB et les métadonnées PDF/A-2B sont ajoutés directement au fichier existant.',
        },
        {
          titre: 'Relisez l’avertissement sur les polices, en mode fidèle',
          texte: 'Si des polices utilisées par le document ne sont pas embarquées, elles sont nommées : c’est le motif de rejet le plus courant en validation PDF/A.',
        },
        {
          titre: 'Téléchargez le fichier converti',
          texte: 'Le PDF/A produit se télécharge directement, prêt pour un dépôt qui exige ce format.',
        },
      ],
      note: 'Seul le mode conforme a une conformité prouvée. Le mode fidèle améliore le fichier — Output Intent, identifiant, métadonnées, suppression du JavaScript — sans convertir les couleurs CMJN, aplatir la transparence ni embarquer les polices manquantes : le fichier est amélioré, pas certifié.',
    },
    de: {
      titre: 'PDF in PDF/A umwandeln: Schritt für Schritt',
      intro:
        'Dieses Werkzeug bereitet ein Dokument für die Langzeitarchivierung vor, wahlweise durch Neuaufbau der Seiten als Bilder oder durch Erhalt des Originaltexts.',
      steps: [
        {
          titre: 'Legen Sie das zu archivierende PDF ab',
          texte: 'Ziehen Sie die Datei ab, oder klicken Sie, um sie auszuwählen.',
        },
        {
          titre: 'Wählen Sie den Umwandlungsmodus',
          texte:
            'Der Modus «Konform» baut die Seiten als Bilder neu auf, seine ISO-19005-2-Konformität ist mit veraPDF geprüft; der Modus «Originalgetreu» erhält den markierbaren Text, seine Konformität hängt aber vom Ausgangsdokument ab.',
        },
        {
          titre: 'Starten Sie die Umwandlung',
          texte:
            'Im konformen Modus wird jede Seite zunächst rasterisiert und dann neu zusammengesetzt; im originalgetreuen Modus werden der sRGB-Output-Intent und die PDF/A-2B-Metadaten direkt in die bestehende Datei eingefügt.',
        },
        {
          titre: 'Lesen Sie den Hinweis zu den Schriften im originalgetreuen Modus',
          texte: 'Sind vom Dokument verwendete Schriften nicht eingebettet, werden sie namentlich genannt: der häufigste Ablehnungsgrund bei der PDF/A-Prüfung.',
        },
        {
          titre: 'Laden Sie die umgewandelte Datei herunter',
          texte: 'Das erzeugte PDF/A wird direkt heruntergeladen, bereit für eine Einreichung, die dieses Format verlangt.',
        },
      ],
      note: 'Nur der konforme Modus hat eine nachgewiesene Konformität. Der originalgetreue Modus verbessert die Datei — Output Intent, Kennung, Metadaten, Entfernen von JavaScript —, ohne CMYK-Farben umzuwandeln, Transparenz zu reduzieren oder fehlende Schriften einzubetten: Die Datei wird verbessert, nicht zertifiziert.',
    },
    it: {
      titre: 'Come convertire un PDF in PDF/A, passo dopo passo',
      intro:
        'Questo strumento prepara un documento per l’archiviazione a lungo termine, a scelta ricostruendo le pagine come immagini o preservando il testo originale.',
      steps: [
        {
          titre: 'Depositi il PDF da archiviare',
          texte: 'Trascini il file oppure clicchi per selezionarlo.',
        },
        {
          titre: 'Scelga la modalità di conversione',
          texte:
            'La modalità «Conforme» ricostruisce le pagine come immagini e la sua conformità ISO 19005-2 è convalidata con veraPDF; la modalità «Fedele» mantiene il testo selezionabile, ma la sua conformità dipende dal documento di partenza.',
        },
        {
          titre: 'Avvii la conversione',
          texte:
            'In modalità conforme, ogni pagina viene prima rasterizzata e poi riassemblata; in modalità fedele, l’Output Intent sRGB e i metadati PDF/A-2B vengono aggiunti direttamente al file esistente.',
        },
        {
          titre: 'Rilegga l’avviso sui caratteri, in modalità fedele',
          texte: 'Se alcuni caratteri usati dal documento non sono incorporati, vengono nominati: è il motivo di rifiuto più comune nella convalida PDF/A.',
        },
        {
          titre: 'Scarichi il file convertito',
          texte: 'Il PDF/A prodotto si scarica direttamente, pronto per un deposito che richiede questo formato.',
        },
      ],
      note: 'Solo la modalità conforme ha una conformità dimostrata. La modalità fedele migliora il file — Output Intent, identificativo, metadati, rimozione del JavaScript — senza convertire i colori CMYK, appiattire la trasparenza o incorporare i caratteri mancanti: il file è migliorato, non certificato.',
    },
    en: {
      titre: 'How to convert a PDF to PDF/A, step by step',
      intro:
        'This tool prepares a document for long-term archiving, either by rebuilding the pages as images or by preserving the original text.',
      steps: [
        {
          titre: 'Drop the PDF to archive',
          texte: 'Drag the file in, or click to browse for it.',
        },
        {
          titre: 'Choose the conversion mode',
          texte:
            '“Conforming” mode rebuilds the pages as images and its ISO 19005-2 conformance is validated with veraPDF; “Faithful” mode keeps the text selectable, but its conformance depends on the source document.',
        },
        {
          titre: 'Start the conversion',
          texte:
            'In Conforming mode, each page is first rasterized then reassembled; in faithful mode, the sRGB output intent and PDF/A-2B metadata are added directly to the existing file.',
        },
        {
          titre: 'Read the font warning, in faithful mode',
          texte: 'If fonts the document uses aren’t embedded, they’re named: the most common reason PDF/A validation fails.',
        },
        {
          titre: 'Download the converted file',
          texte: 'The resulting PDF/A downloads directly, ready for a submission that requires this format.',
        },
      ],
      note: 'Only Conforming mode has proven conformance. Faithful mode improves the file — output intent, identifier, metadata, stripping JavaScript — without converting CMYK colors, flattening transparency or embedding missing fonts: the file is improved, not certified.',
    },
    es: {
      titre: 'Cómo convertir un PDF a PDF/A, paso a paso',
      intro:
        'Esta herramienta prepara un documento para el archivo a largo plazo, a elección reconstruyendo las páginas como imágenes o preservando el texto original.',
      steps: [
        {
          titre: 'Suelte el PDF que desea archivar',
          texte: 'Arrastre el archivo o haga clic para elegirlo.',
        },
        {
          titre: 'Elija el modo de conversión',
          texte:
            'El modo «Conforme» reconstruye las páginas como imágenes y su conformidad con la norma ISO 19005-2 se valida con veraPDF; el modo «Fiel» conserva el texto seleccionable, pero su conformidad depende del documento de partida.',
        },
        {
          titre: 'Inicie la conversión',
          texte:
            'En el modo conforme, cada página se rasteriza primero y luego se reensambla; en el modo fiel, el Output Intent sRGB y los metadatos PDF/A-2B se añaden directamente al archivo existente.',
        },
        {
          titre: 'Revise la advertencia sobre las fuentes, en el modo fiel',
          texte: 'Si el documento usa fuentes que no están incrustadas, se nombran: es el motivo de rechazo más frecuente en la validación PDF/A.',
        },
        {
          titre: 'Descargue el archivo convertido',
          texte: 'El PDF/A producido se descarga directamente, listo para una presentación que exija este formato.',
        },
      ],
      note: 'Solo el modo conforme tiene una conformidad comprobada. El modo fiel mejora el archivo — Output Intent, identificador, metadatos, eliminación de JavaScript — sin convertir los colores CMYK, aplanar la transparencia ni incrustar las fuentes faltantes: el archivo se mejora, no se certifica.',
    },
    pt: {
      titre: 'Como converter um PDF em PDF/A, passo a passo',
      intro:
        'Esta ferramenta prepara um documento para o arquivamento de longo prazo, à sua escolha reconstruindo as páginas como imagens ou preservando o texto original.',
      steps: [
        {
          titre: 'Solte o PDF que deseja arquivar',
          texte: 'Arraste o arquivo ou clique para escolhê-lo.',
        },
        {
          titre: 'Escolha o modo de conversão',
          texte:
            'O modo «Conforme» reconstrói as páginas como imagens e a sua conformidade com a norma ISO 19005-2 é validada com o veraPDF; o modo «Fiel» mantém o texto selecionável, mas a conformidade dele depende do documento de partida.',
        },
        {
          titre: 'Inicie a conversão',
          texte:
            'No modo conforme, cada página é primeiro rasterizada e depois remontada; no modo fiel, o Output Intent sRGB e os metadados PDF/A-2B são acrescentados diretamente ao arquivo existente.',
        },
        {
          titre: 'Revise o aviso sobre as fontes, no modo fiel',
          texte: 'Se o documento usar fontes que não estão incorporadas, elas são nomeadas: é o motivo de recusa mais frequente na validação PDF/A.',
        },
        {
          titre: 'Baixe o arquivo convertido',
          texte: 'O PDF/A produzido é baixado diretamente, pronto para uma entrega que exija esse formato.',
        },
      ],
      note: 'Só o modo conforme tem conformidade comprovada. O modo fiel melhora o arquivo — Output Intent, identificador, metadados, remoção de JavaScript — sem converter as cores CMYK, achatar a transparência nem incorporar as fontes que faltam: o arquivo sai melhorado, não certificado.',
    },
    hi: {
      titre: 'PDF को PDF/A में कैसे बदलें, चरण-दर-चरण',
      intro:
        'यह टूल दस्तावेज़ को लंबे समय के संग्रह के लिए तैयार करता है, या तो पृष्ठों को इमेज के रूप में दोबारा बनाकर या मूल टेक्स्ट को बचाकर, आपकी पसंद से।',
      steps: [
        {
          titre: 'संग्रह करने वाली PDF छोड़ें',
          texte: 'फ़ाइल खींचें या उसे चुनने के लिए क्लिक करें।',
        },
        {
          titre: 'रूपांतरण का तरीका चुनें',
          texte:
            '“अनुरूप” मोड पृष्ठों को इमेज के रूप में दोबारा बनाता है और उसकी ISO 19005-2 अनुरूपता veraPDF से सत्यापित है; “मूल-जैसा” मोड टेक्स्ट को चुनने योग्य रखता है, पर उसकी अनुरूपता शुरुआती दस्तावेज़ पर निर्भर है।',
        },
        {
          titre: 'रूपांतरण शुरू करें',
          texte:
            'अनुरूप मोड में, हर पृष्ठ पहले रास्टराइज़ होता है फिर दोबारा जोड़ा जाता है; मूल-जैसे मोड में, sRGB Output Intent और PDF/A-2B मेटाडेटा सीधे मौजूदा फ़ाइल में जोड़े जाते हैं।',
        },
        {
          titre: 'मूल-जैसे मोड में फ़ॉन्ट की चेतावनी पढ़ें',
          texte: 'अगर दस्तावेज़ में इस्तेमाल हुए कुछ फ़ॉन्ट एम्बेड नहीं हैं, तो उनके नाम बताए जाते हैं: PDF/A सत्यापन में अस्वीकृति का सबसे आम कारण यही है।',
        },
        {
          titre: 'बदली हुई फ़ाइल डाउनलोड करें',
          texte: 'बनी हुई PDF/A सीधे डाउनलोड होती है, उस जमा के लिए तैयार जो यह फ़ॉर्मेट माँगता है।',
        },
      ],
      note: 'सिर्फ़ अनुरूप मोड की अनुरूपता साबित है। मूल-जैसा मोड फ़ाइल को बेहतर बनाता है — Output Intent, पहचानकर्ता, मेटाडेटा, JavaScript हटाना — पर CMYK रंग नहीं बदलता, पारदर्शिता फ़्लैटन नहीं करता और गायब फ़ॉन्ट एम्बेड नहीं करता: फ़ाइल बेहतर बनाई गई है, प्रमाणित नहीं।',
    },
    ar: {
      titre: 'كيف تحوّل ملف PDF إلى PDF/A، خطوة بخطوة',
      intro:
        'تجهّز هذه الأداة مستندًا للأرشفة طويلة الأمد، إما بإعادة بناء الصفحات كصور أو بالحفاظ على النص الأصلي، بحسب اختيارك.',
      steps: [
        {
          titre: 'أفلت ملف PDF المراد أرشفته',
          texte: 'اسحب الملف أو انقر لاختياره.',
        },
        {
          titre: 'اختر وضع التحويل',
          texte:
            'يعيد الوضع «مطابق» بناء الصفحات كصور، وتُتحقق مطابقته للمعيار ISO 19005-2 بأداة veraPDF؛ أما الوضع «وفيّ» فيُبقي النص قابلًا للتحديد، لكن مطابقته تعتمد على المستند الأصلي.',
        },
        {
          titre: 'ابدأ التحويل',
          texte:
            'في الوضع المطابق، تُحوَّل كل صفحة أولًا إلى صورة نقطية ثم يُعاد تجميعها؛ وفي الوضع الوفيّ، يُضاف Output Intent بنمط sRGB والبيانات الوصفية PDF/A-2B مباشرة إلى الملف الموجود.',
        },
        {
          titre: 'اقرأ التنبيه بشأن الخطوط، في الوضع الوفيّ',
          texte: 'إذا كانت خطوط يستخدمها المستند غير مضمّنة، سُمّيت: وهذا أكثر أسباب الرفض شيوعًا في التحقق من PDF/A.',
        },
        {
          titre: 'نزّل الملف المحوَّل',
          texte: 'يُنزَّل ملف PDF/A الناتج مباشرة، جاهزًا لإيداع يشترط هذه الصيغة.',
        },
      ],
      note: 'الوضع المطابق وحده تثبت مطابقته. أما الوضع الوفيّ فيحسّن الملف — Output Intent والمعرّف والبيانات الوصفية وحذف JavaScript — دون تحويل ألوان CMYK ولا تسطيح الشفافية ولا تضمين الخطوط الناقصة: فالملف يُحسَّن ولا يُعتمَد.',
    },
    th: {
      titre: 'วิธีแปลง PDF เป็น PDF/A ทีละขั้นตอน',
      intro:
        'เครื่องมือนี้เตรียมเอกสารสำหรับการเก็บถาวรระยะยาว โดยเลือกสร้างหน้าใหม่เป็นรูปภาพ หรือรักษาข้อความเดิมไว้',
      steps: [
        {
          titre: 'วาง PDF ที่ต้องการเก็บถาวร',
          texte: 'ลากไฟล์มาวาง หรือคลิกเพื่อเลือก',
        },
        {
          titre: 'เลือกโหมดการแปลง',
          texte:
            'โหมด “สอดคล้องตามมาตรฐาน” สร้างหน้าใหม่เป็นรูปภาพ และความสอดคล้องกับ ISO 19005-2 ตรวจสอบด้วย veraPDF ส่วนโหมด “คงต้นฉบับ” คงข้อความที่เลือกได้ แต่ความสอดคล้องขึ้นอยู่กับเอกสารตั้งต้น',
        },
        {
          titre: 'เริ่มการแปลง',
          texte:
            'ในโหมดสอดคล้องตามมาตรฐาน แต่ละหน้าถูกแรสเตอร์ไรซ์ก่อนแล้วประกอบใหม่ ในโหมดคงต้นฉบับ Output Intent แบบ sRGB และเมทาดาทา PDF/A-2B จะถูกเพิ่มลงในไฟล์ที่มีอยู่โดยตรง',
        },
        {
          titre: 'อ่านคำเตือนเกี่ยวกับแบบอักษรในโหมดคงต้นฉบับ',
          texte: 'หากแบบอักษรที่เอกสารใช้ไม่ได้ฝังไว้ จะระบุชื่อ ซึ่งเป็นเหตุผลที่พบบ่อยที่สุดของการถูกปฏิเสธในการตรวจสอบ PDF/A',
        },
        {
          titre: 'ดาวน์โหลดไฟล์ที่แปลงแล้ว',
          texte: 'PDF/A ที่สร้างขึ้นดาวน์โหลดได้โดยตรง พร้อมสำหรับการยื่นที่ต้องการรูปแบบนี้',
        },
      ],
      note: 'มีเพียงโหมดสอดคล้องตามมาตรฐานที่พิสูจน์ความสอดคล้องได้ โหมดคงต้นฉบับปรับปรุงไฟล์ ได้แก่ Output Intent ตัวระบุ เมทาดาทา การลบ JavaScript โดยไม่แปลงสี CMYK ไม่แฟลตเทนความโปร่งใส และไม่ฝังแบบอักษรที่ขาดหายไป ไฟล์ได้รับการปรับปรุง ไม่ได้รับการรับรอง',
    },
    ja: {
      titre: 'PDFをPDF/Aに変換する手順',
      intro:
        'このツールは、ドキュメントを長期保存に向けて準備します。ページを画像として再構築するか、元のテキストを保つかを、選べます。',
      steps: [
        {
          titre: '保存したいPDFをドロップする',
          texte: 'ファイルをドラッグするか、クリックして選びます。',
        },
        {
          titre: '変換のモードを選ぶ',
          texte:
            '「準拠」モードは、ページを画像として再構築し、ISO 19005-2への準拠が、veraPDFで検証されます。「忠実」モードは、テキストを選択できるままに保ちますが、準拠は、元のドキュメントしだいです。',
        },
        {
          titre: '変換を始める',
          texte:
            '準拠モードでは、各ページが、まずラスター化され、そのあと組み直されます。忠実モードでは、sRGBのOutput IntentとPDF/A-2Bのメタデータが、既存のファイルに直接加えられます。',
        },
        {
          titre: '忠実モードでは、フォントについての警告を確認する',
          texte: 'ドキュメントが、埋め込まれていないフォントを使っている場合は、その名前が示されます。PDF/Aの検証で、最も多い不合格の理由です。',
        },
        {
          titre: '変換したファイルをダウンロードする',
          texte: '作成されたPDF/Aが、そのままダウンロードされ、この形式を求める提出にすぐ使えます。',
        },
      ],
      note: '準拠が裏づけられているのは、準拠モードだけです。忠実モードは、ファイルを改善します（Output Intent、識別子、メタデータ、JavaScriptの除去）。ただし、CMYKの色を変換することも、透明を平坦化することも、足りないフォントを埋め込むこともしません。ファイルは、改善されて出てきますが、認証されたものではありません。',
    },
    uk: {
      titre: 'Як конвертувати PDF у PDF/A, крок за кроком',
      intro:
        'Цей інструмент готує документ до довготривалого архівування, на вибір відтворюючи сторінки як зображення або зберігаючи початковий текст.',
      steps: [
        {
          titre: 'Перетягніть PDF для архівування',
          texte: 'Перетягніть файл або натисніть, щоб його вибрати.',
        },
        {
          titre: 'Оберіть режим конвертації',
          texte:
            'Режим «Відповідний» відтворює сторінки як зображення, і його відповідність ISO 19005-2 перевірена за допомогою veraPDF; режим «Вірний» зберігає текст придатним для виділення, але його відповідність залежить від вихідного документа.',
        },
        {
          titre: 'Запустіть конвертацію',
          texte:
            'У відповідному режимі кожна сторінка спершу растеризується, а потім перескладається; у вірному режимі Output Intent sRGB і метадані PDF/A-2B додаються безпосередньо до наявного файлу.',
        },
        {
          titre: 'У вірному режимі перечитайте попередження про шрифти',
          texte: 'Якщо шрифти, використані документом, не вбудовано, їх названо: це найпоширеніша причина відхилення під час перевірки PDF/A.',
        },
        {
          titre: 'Завантажте конвертований файл',
          texte: 'Створений PDF/A завантажується безпосередньо, готовий до подання, що вимагає цього формату.',
        },
      ],
      note: 'Лише відповідний режим має доведену відповідність. Вірний режим покращує файл (Output Intent, ідентифікатор, метадані, видалення JavaScript), не конвертуючи кольори CMYK, не зводячи прозорість і не вбудовуючи відсутні шрифти: файл покращено, а не сертифіковано.',
    },
    ko: {
      titre: 'PDF를 PDF/A로 변환하는 방법, 단계별 안내',
      intro:
        '이 도구는 문서를 장기 보관용으로 준비합니다. 페이지를 이미지로 다시 만들거나 원본 텍스트를 보존하는 방식 중에서 선택할 수 있습니다.',
      steps: [
        {
          titre: '보관할 PDF를 놓으세요',
          texte: '파일을 끌어다 놓거나 클릭하여 선택하세요.',
        },
        {
          titre: '변환 모드를 선택하세요',
          texte:
            '「준수」 모드는 페이지를 이미지로 다시 만들며 ISO 19005-2 표준 준수가 veraPDF로 검증됩니다. 「충실」 모드는 텍스트를 선택할 수 있게 유지하지만 준수는 원본 문서에 따라 달라집니다.',
        },
        {
          titre: '변환을 시작하세요',
          texte:
            '준수 모드에서는 각 페이지가 먼저 래스터화된 다음 다시 조립됩니다. 충실 모드에서는 sRGB Output Intent와 PDF/A-2B 메타데이터가 기존 파일에 바로 추가됩니다.',
        },
        {
          titre: '충실 모드라면 글꼴에 대한 안내를 확인하세요',
          texte: '문서가 포함되지 않은 글꼴을 사용하면 그 이름이 표시됩니다. PDF/A 검증에서 가장 흔한 거부 사유입니다.',
        },
        {
          titre: '변환된 파일을 내려받으세요',
          texte: '만들어진 PDF/A가 바로 내려받아지며, 이 형식을 요구하는 제출에 사용할 수 있습니다.',
        },
      ],
      note: '준수가 입증되는 것은 준수 모드뿐입니다. 충실 모드는 Output Intent, 식별자, 메타데이터, JavaScript 제거로 파일을 개선하지만 CMYK 색상을 변환하거나 투명도를 평면화하거나 빠진 글꼴을 포함시키지는 않습니다. 파일은 개선되어 나오지만 인증된 것은 아닙니다.',
    },
    ru: {
      titre: 'Как преобразовать PDF в PDF/A, шаг за шагом',
      intro:
        'Этот инструмент готовит документ к долгосрочному хранению — на выбор либо пересобирая страницы как изображения, либо сохраняя исходный текст.',
      steps: [
        {
          titre: 'Перетащите PDF для архивирования',
          texte: 'Перетащите файл или нажмите, чтобы выбрать его.',
        },
        {
          titre: 'Выберите режим преобразования',
          texte:
            'Режим «Соответствующий стандарту» пересобирает страницы как изображения, и его соответствие ISO 19005-2 подтверждено с помощью veraPDF; режим «Точный» сохраняет текст выделяемым, но его соответствие зависит от исходного документа.',
        },
        {
          titre: 'Запустите преобразование',
          texte:
            'В режиме соответствия каждая страница сначала растеризуется, а затем собирается заново; в точном режиме Output Intent sRGB и метаданные PDF/A-2B добавляются прямо в существующий файл.',
        },
        {
          titre: 'Прочтите предупреждение о шрифтах в точном режиме',
          texte: 'Если шрифты, используемые документом, не встроены, они называются по имени: это самая частая причина отклонения при проверке PDF/A.',
        },
        {
          titre: 'Скачайте преобразованный файл',
          texte: 'Созданный PDF/A скачивается сразу, готовый для подачи, где требуется этот формат.',
        },
      ],
      note: 'Только режим соответствия имеет доказанное соответствие. Точный режим улучшает файл — Output Intent, идентификатор, метаданные, удаление JavaScript — без преобразования цветов CMYK, сведения прозрачности и встраивания недостающих шрифтов: файл улучшен, но не сертифицирован.',
    },
    zh: {
      titre: '如何把 PDF 转换为 PDF/A，一步一步来',
      intro:
        '这个工具会为长期归档准备文档，可以选择把页面重建为图像，也可以保留原有的文字。',
      steps: [
        {
          titre: '放入要归档的 PDF',
          texte: '把文件拖入放置区，或点击选择它。',
        },
        {
          titre: '选择转换模式',
          texte:
            '“合规”模式会把页面重建为图像，其 ISO 19005-2 合规性经 veraPDF 验证；“保真”模式让文字保持可选中，但其合规性取决于原始文档。',
        },
        {
          titre: '开始转换',
          texte:
            '在合规模式下，每一页先被栅格化，再重新组装；在保真模式下，sRGB 的 Output Intent 和 PDF/A-2B 元数据会直接添加到现有的文件中。',
        },
        {
          titre: '在保真模式下，查看关于字体的警告',
          texte: '如果文档所用的字体没有嵌入，它们会被点名列出：这是 PDF/A 验证中最常见的拒收原因。',
        },
        {
          titre: '下载转换后的文件',
          texte: '生成的 PDF/A 可以直接下载，随时可以用于要求这种格式的提交。',
        },
      ],
      note: '只有合规模式的合规性是经过证明的。保真模式会改进文件——Output Intent、标识、元数据、移除 JavaScript——但不会转换 CMYK 颜色，不会拼合透明度，也不会嵌入缺失的字体：文件得到了改进，而不是得到了认证。',
    },
    pl: {
      titre: 'Jak przekonwertować plik PDF na PDF/A, krok po kroku',
      intro:
        'To narzędzie przygotowuje dokument do długoterminowej archiwizacji, według wyboru odtwarzając strony jako obrazy albo zachowując oryginalny tekst.',
      steps: [
        {
          titre: 'Upuść plik PDF, który chcesz zarchiwizować',
          texte: 'Przeciągnij plik albo kliknij, aby go wybrać.',
        },
        {
          titre: 'Wybierz tryb konwersji',
          texte:
            'Tryb „Zgodny” odtwarza strony jako obrazy, a jego zgodność z normą ISO 19005-2 jest weryfikowana za pomocą veraPDF; tryb „Wierny” zachowuje zaznaczalny tekst, ale jego zgodność zależy od dokumentu wyjściowego.',
        },
        {
          titre: 'Rozpocznij konwersję',
          texte:
            'W trybie zgodnym każda strona jest najpierw rasteryzowana, a następnie składana na nowo; w trybie wiernym zamiar wyjściowy sRGB i metadane PDF/A-2B są dodawane bezpośrednio do istniejącego pliku.',
        },
        {
          titre: 'Przejrzyj ostrzeżenie o czcionkach, w trybie wiernym',
          texte: 'Jeśli dokument używa czcionek, które nie są osadzone, są one wymienione: to najczęstszy powód odrzucenia przy walidacji PDF/A.',
        },
        {
          titre: 'Pobierz przekonwertowany plik',
          texte: 'Wygenerowany plik PDF/A jest pobierany bezpośrednio, gotowy do oddania wymagającego tego formatu.',
        },
      ],
      note: 'Tylko tryb zgodny ma potwierdzoną zgodność. Tryb wierny poprawia plik — zamiar wyjściowy, identyfikator, metadane, usunięcie JavaScript — bez konwertowania kolorów CMYK, spłaszczania przezroczystości ani osadzania brakujących czcionek: plik wychodzi ulepszony, nie certyfikowany.',
    },
    tr: {
      titre: 'Bir PDF, PDF/A’ya adım adım nasıl dönüştürülür',
      intro:
        'Bu araç, sizin tercihinize göre, sayfaları görüntü olarak yeniden oluşturarak ya da özgün metni koruyarak, bir belgeyi uzun süreli arşivleme için hazırlar.',
      steps: [
        {
          titre: 'Arşivlenecek PDF’i bırakın',
          texte: 'Dosyayı sürükleyin ya da seçmek için tıklayın.',
        },
        {
          titre: 'Dönüştürme modunu seçin',
          texte:
            '«Uyumlu» modu sayfaları görüntü olarak yeniden oluşturur ve ISO 19005-2 normuna uygunluğu veraPDF ile doğrulanır; «Sadık» modu ise metni seçilebilir tutar, ama uygunluğu başlangıç belgesine bağlıdır.',
        },
        {
          titre: 'Dönüştürmeyi başlatın',
          texte:
            'Uyumlu modda, her sayfa önce rasterleştirilir, sonra yeniden birleştirilir; sadık modda, Output Intent sRGB ve PDF/A-2B üst verileri doğrudan mevcut dosyaya eklenir.',
        },
        {
          titre: 'Sadık modda, yazı tipleri hakkındaki uyarıyı gözden geçirin',
          texte: 'Belge gömülü olmayan yazı tipleri kullanıyorsa, bunlar adlandırılır: PDF/A doğrulamasında en sık reddedilme nedeni budur.',
        },
        {
          titre: 'Dönüştürülmüş dosyayı indirin',
          texte: 'Üretilen PDF/A doğrudan indirilir, bu biçimi gerektiren bir teslimat için hazırdır.',
        },
      ],
      note: 'Yalnızca uyumlu modun kanıtlanmış bir uygunluğu vardır. Sadık mod dosyayı iyileştirir — Output Intent, tanımlayıcı, üst veriler, JavaScript’in kaldırılması — ama CMYK renklerini dönüştürmez, saydamlığı düzleştirmez, eksik yazı tiplerini gömmez: dosya sertifikalı değil, yalnızca iyileştirilmiş olarak çıkar.',
    },
    id: {
      titre: 'Cara mengonversi PDF menjadi PDF/A, langkah demi langkah',
      intro:
        'Alat ini menyiapkan dokumen untuk pengarsipan jangka panjang, dengan pilihan membangun ulang halaman menjadi gambar atau mempertahankan teks aslinya.',
      steps: [
        {
          titre: 'Unggah PDF yang ingin diarsipkan',
          texte:
            'Seret berkas atau klik untuk memilihnya.',
        },
        {
          titre: 'Pilih mode konversi',
          texte:
            'Mode «Sesuai» membangun ulang halaman menjadi gambar dan kesesuaian ISO 19005-2-nya divalidasi dengan veraPDF; mode «Setia» mempertahankan teks yang dapat dipilih, tetapi kesesuaiannya bergantung pada dokumen asalnya.',
        },
        {
          titre: 'Mulai konversi',
          texte:
            'Pada mode sesuai, setiap halaman terlebih dahulu dirasterisasi lalu dirangkai ulang; pada mode setia, Output Intent sRGB dan metadata PDF/A-2B ditambahkan langsung ke berkas yang sudah ada.',
        },
        {
          titre: 'Baca peringatan tentang font, pada mode setia',
          texte:
            'Jika ada font yang digunakan dokumen tetapi tidak disematkan, font itu disebutkan namanya: inilah alasan penolakan paling umum dalam validasi PDF/A.',
        },
        {
          titre: 'Unduh berkas yang telah dikonversi',
          texte:
            'PDF/A yang dihasilkan langsung diunduh, siap untuk diunggah ke portal yang mensyaratkan format ini.',
        },
      ],
      note:
        'Hanya mode sesuai yang kesesuaiannya terbukti. Mode setia memperbaiki berkas — Output Intent, pengenal, metadata, penghapusan JavaScript — tanpa mengonversi warna CMYK, meratakan transparansi, atau menyematkan font yang hilang: berkas ini diperbaiki, bukan disertifikasi.',
    },
    nl: {
      titre: 'Hoe u een PDF omzet naar PDF/A, stap voor stap',
      intro:
        'Deze tool bereidt een document voor op langetermijnarchivering, naar keuze door de pagina’s als afbeeldingen te herbouwen of door de oorspronkelijke tekst te behouden.',
      steps: [
        {
          titre: 'Sleep de PDF die u wilt archiveren hierheen',
          texte:
            'Sleep het bestand of klik om het te kiezen.',
        },
        {
          titre: 'Kies de omzettingsmodus',
          texte:
            'De modus «Conform» herbouwt de pagina’s als afbeeldingen en de conformiteit ervan met de norm ISO 19005-2 wordt gevalideerd met veraPDF; de modus «Getrouw» houdt de tekst selecteerbaar, maar de conformiteit ervan hangt af van het brondocument.',
        },
        {
          titre: 'Start de omzetting',
          texte:
            'In de conforme modus wordt elke pagina eerst gerasteriseerd en daarna opnieuw opgebouwd; in de getrouwe modus worden de Output Intent sRGB en de PDF/A-2B-metagegevens rechtstreeks aan het bestaande bestand toegevoegd.',
        },
        {
          titre: 'Bekijk de waarschuwing over de lettertypen, in de getrouwe modus',
          texte:
            'Gebruikt het document lettertypen die niet zijn ingesloten, dan worden ze genoemd: dit is de meest voorkomende reden voor afwijzing bij PDF/A-validatie.',
        },
        {
          titre: 'Download het omgezette bestand',
          texte:
            'De geproduceerde PDF/A wordt rechtstreeks gedownload, klaar voor een levering die dit formaat vereist.',
        },
      ],
      note:
        'Alleen de conforme modus heeft bewezen conformiteit. De getrouwe modus verbetert het bestand — Output Intent, identificatie, metagegevens, verwijdering van JavaScript — zonder de CMYK-kleuren om te zetten, de transparantie af te vlakken of de ontbrekende lettertypen in te sluiten: het bestand komt verbeterd naar buiten, niet gecertificeerd.',
    },
    vi: {
      titre: 'Cách chuyển một tệp PDF sang PDF/A, từng bước',
      intro:
        'Công cụ này chuẩn bị một tài liệu để lưu trữ lâu dài, tùy bạn chọn dựng lại các trang thành hình ảnh hoặc giữ nguyên văn bản gốc.',
      steps: [
        {
          titre: 'Thả tệp PDF cần lưu trữ vào',
          texte: 'Kéo tệp vào hoặc nhấp để chọn.',
        },
        {
          titre: 'Chọn chế độ chuyển đổi',
          texte:
            'Chế độ «Tuân chuẩn» dựng lại các trang thành hình ảnh và sự tuân chuẩn ISO 19005-2 của nó đã được xác nhận bằng veraPDF; chế độ «Trung thực» giữ văn bản có thể chọn được, nhưng sự tuân chuẩn của nó phụ thuộc vào tài liệu gốc ban đầu.',
        },
        {
          titre: 'Bắt đầu chuyển đổi',
          texte:
            'Ở chế độ tuân chuẩn, mỗi trang trước tiên được rasterize rồi ghép lại; ở chế độ trung thực, Output Intent sRGB và siêu dữ liệu PDF/A-2B được thêm trực tiếp vào tệp hiện có.',
        },
        {
          titre: 'Đọc cảnh báo về phông chữ, ở chế độ trung thực',
          texte: 'Nếu tài liệu dùng những phông chữ chưa được nhúng, chúng sẽ được nêu tên: đây là lý do bị từ chối phổ biến nhất khi kiểm định PDF/A.',
        },
        {
          titre: 'Tải xuống tệp đã chuyển đổi',
          texte: 'Tệp PDF/A tạo ra sẽ được tải xuống trực tiếp, sẵn sàng cho một lần nộp yêu cầu định dạng này.',
        },
      ],
      note: 'Chỉ chế độ tuân chuẩn mới có sự tuân chuẩn được chứng minh. Chế độ trung thực cải thiện tệp — Output Intent, mã định danh, siêu dữ liệu, loại bỏ JavaScript — mà không chuyển đổi màu CMYK, không làm phẳng độ trong suốt, cũng không nhúng các phông chữ còn thiếu: tệp được cải thiện, chứ không được chứng nhận.',
    },
  },

  'signer-certificat': {
    fr: {
      titre: 'Comment signer un PDF avec un certificat, étape par étape',
      intro:
        'Cet outil produit une signature électronique avancée au format PAdES, avec votre propre certificat .p12 : la clé privée reste sur votre appareil du début à la fin.',
      steps: [
        {
          titre: 'Déposez le PDF à signer',
          texte: 'Glissez le fichier ou cliquez pour le choisir. Un document qui porte déjà une signature est refusé : une seconde signature invaliderait la première.',
        },
        {
          titre: 'Choisissez votre fichier de certificat et son mot de passe',
          texte: 'Le fichier .p12 ou .pfx et son mot de passe sont lus dans la page, jamais envoyés ; cliquez sur « Ouvrir le certificat » pour vérifier l’identité qu’il porte.',
        },
        {
          titre: 'Renseignez les mentions de la signature',
          texte: 'Nom affiché, motif, lieu et contact sont facultatifs et s’affichent dans le cartouche si vous choisissez une signature visible.',
        },
        {
          titre: 'Choisissez l’apparence et la position',
          texte:
            'Une signature visible se place d’un clic sur l’aperçu de la page ; une signature invisible scelle le document sans rien afficher. Un paraphe dessiné à la main peut s’ajouter au cartouche.',
        },
        {
          titre: 'Activez l’horodatage si vous le souhaitez',
          texte: 'Désactivé par défaut, il fait transiter seulement l’empreinte de 32 octets de la signature — jamais le document — vers une autorité d’horodatage tierce.',
        },
        {
          titre: 'Cliquez sur « Signer et télécharger »',
          texte: 'VellumPDF produit la signature, l’intègre au PDF et propose le résultat au téléchargement.',
        },
      ],
      note: 'Cette signature est une signature électronique avancée, jamais qualifiée : elle n’a pas la valeur d’une signature qualifiée au sens de la loi suisse sur la signature électronique (ZertES) ou du règlement eIDAS, qui exige un certificat qualifié sur un dispositif sécurisé. Elle convient à un usage interne ou à un contrat sans exigence de forme, pas à un acte soumis à la forme écrite.',
    },
    de: {
      titre: 'PDF mit einem Zertifikat signieren: Schritt für Schritt',
      intro:
        'Dieses Werkzeug erzeugt eine fortgeschrittene elektronische Signatur im PAdES-Format, mit Ihrem eigenen .p12-Zertifikat: Der private Schlüssel bleibt von Anfang bis Ende auf Ihrem Gerät.',
      steps: [
        {
          titre: 'Legen Sie das zu signierende PDF ab',
          texte: 'Ziehen Sie die Datei ab, oder klicken Sie, um sie auszuwählen. Ein bereits signiertes Dokument wird abgelehnt: Eine zweite Signatur würde die erste ungültig machen.',
        },
        {
          titre: 'Wählen Sie Ihre Zertifikatsdatei und ihr Passwort',
          texte: 'Die .p12- oder .pfx-Datei und ihr Passwort werden auf der Seite gelesen, nie gesendet; klicken Sie auf «Zertifikat öffnen», um die darin enthaltene Identität zu prüfen.',
        },
        {
          titre: 'Geben Sie die Angaben zur Signatur ein',
          texte: 'Angezeigter Name, Grund, Ort und Kontakt sind optional und erscheinen im Signaturfeld, wenn Sie eine sichtbare Signatur wählen.',
        },
        {
          titre: 'Wählen Sie Darstellung und Position',
          texte:
            'Eine sichtbare Signatur wird mit einem Klick auf der Seitenvorschau platziert; eine unsichtbare Signatur versiegelt das Dokument, ohne etwas anzuzeigen. Ein handschriftlich gezeichnetes Kürzel kann dem Feld hinzugefügt werden.',
        },
        {
          titre: 'Aktivieren Sie den Zeitstempel, falls gewünscht',
          texte: 'Standardmässig deaktiviert, überträgt er nur den 32-Byte-Hashwert der Signatur — nie das Dokument — an eine externe Zeitstempelstelle.',
        },
        {
          titre: 'Klicken Sie auf «Signieren und herunterladen»',
          texte: 'VellumPDF erzeugt die Signatur, bettet sie in das PDF ein und stellt das Ergebnis zum Download bereit.',
        },
      ],
      note: 'Diese Signatur ist eine fortgeschrittene elektronische Signatur, nie eine qualifizierte: Sie hat nicht den Wert einer qualifizierten Signatur im Sinne des Schweizer ZertES oder der eIDAS-Verordnung, die ein qualifiziertes Zertifikat auf einem sicheren Trägermedium verlangt. Sie eignet sich für den internen Gebrauch oder einen Vertrag ohne Formvorschrift, nicht für ein Rechtsgeschäft, das der Schriftform bedarf.',
    },
    it: {
      titre: 'Come firmare un PDF con un certificato, passo dopo passo',
      intro:
        'Questo strumento produce una firma elettronica avanzata in formato PAdES, con il Suo certificato .p12: la chiave privata resta sul Suo dispositivo dall’inizio alla fine.',
      steps: [
        {
          titre: 'Depositi il PDF da firmare',
          texte: 'Trascini il file oppure clicchi per selezionarlo. Un documento che porta già una firma viene rifiutato: una seconda firma invaliderebbe la prima.',
        },
        {
          titre: 'Scelga il Suo file di certificato e la relativa password',
          texte: 'Il file .p12 o .pfx e la sua password vengono letti nella pagina, mai inviati; clicchi su «Aprire il certificato» per verificare l’identità che porta.',
        },
        {
          titre: 'Compili le indicazioni della firma',
          texte: 'Nome visualizzato, motivo, luogo e contatto sono facoltativi e compaiono nel riquadro se sceglie una firma visibile.',
        },
        {
          titre: 'Scelga l’aspetto e la posizione',
          texte:
            'Una firma visibile si posiziona con un clic sull’anteprima della pagina; una firma invisibile sigilla il documento senza mostrare nulla. Un paraffo disegnato a mano può aggiungersi al riquadro.',
        },
        {
          titre: 'Attivi la marca temporale se lo desidera',
          texte: 'Disattivata per impostazione predefinita, fa transitare solo l’impronta di 32 byte della firma — mai il documento — verso un’autorità di marcatura temporale terza.',
        },
        {
          titre: 'Clicchi su «Firmare e scaricare»',
          texte: 'VellumPDF produce la firma, la integra nel PDF e propone il risultato per lo scaricamento.',
        },
      ],
      note: 'Questa firma è una firma elettronica avanzata, mai qualificata: non ha il valore di una firma qualificata ai sensi della legge svizzera sulla firma elettronica (ZertES) o del regolamento eIDAS, che richiede un certificato qualificato su un dispositivo sicuro. È adatta a un uso interno o a un contratto senza requisiti di forma, non a un atto soggetto alla forma scritta.',
    },
    en: {
      titre: 'How to sign a PDF with a certificate, step by step',
      intro:
        'This tool produces an advanced electronic signature in PAdES format, using your own .p12 certificate: the private key stays on your device from start to finish.',
      steps: [
        {
          titre: 'Drop the PDF to sign',
          texte: 'Drag the file in, or click to browse for it. A document that already carries a signature is refused: a second signature would invalidate the first.',
        },
        {
          titre: 'Choose your certificate file and its password',
          texte: 'The .p12 or .pfx file and its password are read on the page, never sent; click “Open the certificate” to check the identity it carries.',
        },
        {
          titre: 'Fill in the signature’s details',
          texte: 'Displayed name, reason, place and contact are optional and appear in the signature box if you choose a visible signature.',
        },
        {
          titre: 'Choose the appearance and position',
          texte:
            'A visible signature is placed with a click on the page preview; an invisible signature seals the document without displaying anything. A hand-drawn initial can be added to the box.',
        },
        {
          titre: 'Turn on the timestamp if you want one',
          texte: 'Off by default, it sends only the signature’s 32-byte hash — never the document — to a third-party timestamp authority.',
        },
        {
          titre: 'Click “Sign and download”',
          texte: 'VellumPDF produces the signature, embeds it in the PDF, and offers the result for download.',
        },
      ],
      note: 'This signature is an advanced electronic signature, never a qualified one: it does not carry the weight of a qualified signature under the Swiss electronic signature act (ZertES) or the eIDAS regulation, which requires a qualified certificate on a secure device. It suits internal use or a contract with no formal requirement, not an act that requires written form.',
    },
    es: {
      titre: 'Cómo firmar un PDF con un certificado, paso a paso',
      intro:
        'Esta herramienta produce una firma electrónica avanzada en formato PAdES, con su propio certificado .p12: la clave privada permanece en su dispositivo de principio a fin.',
      steps: [
        {
          titre: 'Suelte el PDF que desea firmar',
          texte: 'Arrastre el archivo o haga clic para elegirlo. Un documento que ya lleva una firma se rechaza: una segunda firma invalidaría la primera.',
        },
        {
          titre: 'Elija su archivo de certificado y su contraseña',
          texte: 'El archivo .p12 o .pfx y su contraseña se leen en la página, nunca se envían; haga clic en «Abrir el certificado» para verificar la identidad que contiene.',
        },
        {
          titre: 'Complete los datos de la firma',
          texte: 'Nombre mostrado, motivo, lugar y contacto son opcionales y se muestran en el recuadro si elige una firma visible.',
        },
        {
          titre: 'Elija el aspecto y la posición',
          texte:
            'Una firma visible se coloca con un clic en la vista previa de la página; una firma invisible sella el documento sin mostrar nada. Puede añadirse una rúbrica dibujada a mano en el recuadro.',
        },
        {
          titre: 'Active el sellado de tiempo si lo desea',
          texte: 'Desactivado de forma predeterminada, solo hace transitar la huella de 32 bytes de la firma — nunca el documento — hacia una autoridad de sellado de tiempo externa.',
        },
        {
          titre: 'Haga clic en «Firmar y descargar»',
          texte: 'VellumPDF produce la firma, la integra en el PDF y ofrece el resultado para su descarga.',
        },
      ],
      note: 'Esta firma es una firma electrónica avanzada, nunca cualificada: no tiene el valor de una firma cualificada en el sentido de la ley suiza sobre la firma electrónica (ZertES) o del reglamento eIDAS, que exige un certificado cualificado en un dispositivo seguro. Es adecuada para un uso interno o un contrato sin exigencia de forma, no para un acto sujeto a la forma escrita.',
    },
    pt: {
      titre: 'Como assinar um PDF com um certificado, passo a passo',
      intro:
        'Esta ferramenta produz uma assinatura eletrônica avançada no formato PAdES, com o seu próprio certificado .p12: a chave privada permanece no seu dispositivo do início ao fim.',
      steps: [
        {
          titre: 'Solte o PDF que deseja assinar',
          texte: 'Arraste o arquivo ou clique para escolhê-lo. Um documento que já tem uma assinatura é recusado: uma segunda assinatura invalidaria a primeira.',
        },
        {
          titre: 'Escolha o arquivo do certificado e a senha dele',
          texte: 'O arquivo .p12 ou .pfx e a senha são lidos na página, nunca enviados; clique em «Abrir o certificado» para conferir a identidade que ele contém.',
        },
        {
          titre: 'Preencha os dados da assinatura',
          texte: 'Nome exibido, motivo, local e contato são opcionais e aparecem no quadro se você escolher uma assinatura visível.',
        },
        {
          titre: 'Escolha a aparência e a posição',
          texte:
            'Uma assinatura visível é posicionada com um clique na pré-visualização da página; uma assinatura invisível sela o documento sem exibir nada. Uma rubrica desenhada à mão pode ser acrescentada ao quadro.',
        },
        {
          titre: 'Ative o carimbo de tempo, se quiser',
          texte: 'Desativado por padrão, ele só faz passar a impressão digital de 32 bytes da assinatura — nunca o documento — para uma autoridade de carimbo de tempo externa.',
        },
        {
          titre: 'Clique em «Assinar e baixar»',
          texte: 'O VellumPDF produz a assinatura, a integra ao PDF e oferece o resultado para download.',
        },
      ],
      note: 'Esta assinatura é uma assinatura eletrônica avançada, nunca qualificada: ela não tem o valor de uma assinatura qualificada no sentido da lei suíça sobre a assinatura eletrônica (ZertES) ou do regulamento eIDAS, que exige um certificado qualificado em um dispositivo seguro. Ela é adequada para uso interno ou para um contrato sem exigência de forma, não para um ato sujeito à forma escrita.',
    },
    hi: {
      titre: 'प्रमाणपत्र से PDF पर हस्ताक्षर कैसे करें, चरण-दर-चरण',
      intro:
        'यह टूल आपके अपने .p12 प्रमाणपत्र के साथ PAdES फ़ॉर्मेट में उन्नत इलेक्ट्रॉनिक हस्ताक्षर बनाता है: निजी कुंजी शुरू से अंत तक आपके डिवाइस पर रहती है।',
      steps: [
        {
          titre: 'हस्ताक्षर करने वाली PDF छोड़ें',
          texte: 'फ़ाइल खींचें या उसे चुनने के लिए क्लिक करें। जिस दस्तावेज़ पर पहले से हस्ताक्षर है, वह अस्वीकार हो जाता है: दूसरा हस्ताक्षर पहले को अमान्य कर देता।',
        },
        {
          titre: 'अपनी प्रमाणपत्र फ़ाइल और उसका पासवर्ड चुनें',
          texte: '.p12 या .pfx फ़ाइल और उसका पासवर्ड पृष्ठ में ही पढ़े जाते हैं, कभी भेजे नहीं जाते; उसमें दर्ज पहचान जाँचने के लिए “प्रमाणपत्र खोलें” पर क्लिक करें।',
        },
        {
          titre: 'हस्ताक्षर का विवरण भरें',
          texte: 'दिखाया जाने वाला नाम, कारण, स्थान और संपर्क वैकल्पिक हैं और अगर आप दिखने वाला हस्ताक्षर चुनें तो बॉक्स में दिखते हैं।',
        },
        {
          titre: 'रूप और स्थिति चुनें',
          texte:
            'दिखने वाला हस्ताक्षर पृष्ठ के प्रीव्यू पर एक क्लिक से रखा जाता है; अदृश्य हस्ताक्षर कुछ दिखाए बिना दस्तावेज़ को सील करता है। हाथ से बनाए आद्याक्षर बॉक्स में जोड़े जा सकते हैं।',
        },
        {
          titre: 'अगर चाहें तो टाइमस्टैंप चालू करें',
          texte: 'डिफ़ॉल्ट रूप से बंद, यह हस्ताक्षर का सिर्फ़ 32 बाइट का फ़िंगरप्रिंट — दस्तावेज़ कभी नहीं — किसी तीसरे टाइमस्टैंप प्राधिकरण तक पहुँचाता है।',
        },
        {
          titre: '“हस्ताक्षर करें और डाउनलोड करें” पर क्लिक करें',
          texte: 'VellumPDF हस्ताक्षर बनाता है, उसे PDF में जोड़ता है और नतीजा डाउनलोड के लिए देता है।',
        },
      ],
      note: 'यह हस्ताक्षर उन्नत इलेक्ट्रॉनिक हस्ताक्षर है, योग्य कभी नहीं: स्विस इलेक्ट्रॉनिक हस्ताक्षर क़ानून (ZertES) या eIDAS विनियम के अर्थ में योग्य हस्ताक्षर जैसा मूल्य उसका नहीं है, जो किसी सुरक्षित उपकरण पर योग्य प्रमाणपत्र माँगता है। वह आंतरिक इस्तेमाल या बिना रूप-विशेष की ज़रूरत वाले अनुबंध के लिए ठीक है, लिखित रूप की ज़रूरत वाले कृत्य के लिए नहीं।',
    },
    ar: {
      titre: 'كيف توقّع ملف PDF بشهادة، خطوة بخطوة',
      intro:
        'تنتج هذه الأداة توقيعًا إلكترونيًا متقدمًا بصيغة PAdES، بشهادتك الخاصة .p12: يبقى المفتاح الخاص على جهازك من البداية إلى النهاية.',
      steps: [
        {
          titre: 'أفلت ملف PDF المراد توقيعه',
          texte: 'اسحب الملف أو انقر لاختياره. ويُرفض المستند الذي يحمل توقيعًا بالفعل: فتوقيع ثانٍ سيُبطل الأول.',
        },
        {
          titre: 'اختر ملف شهادتك وكلمة مرورها',
          texte: 'يُقرأ ملف .p12 أو .pfx وكلمة مروره داخل الصفحة، ولا يُرسلان أبدًا؛ وانقر على «فتح الشهادة» للتحقق من الهوية التي تحملها.',
        },
        {
          titre: 'أدخل بيانات التوقيع',
          texte: 'الاسم المعروض والسبب والمكان وجهة الاتصال اختيارية، وتظهر في الإطار إذا اخترت توقيعًا مرئيًا.',
        },
        {
          titre: 'اختر المظهر والموضع',
          texte:
            'يوضع التوقيع المرئي بنقرة على معاينة الصفحة؛ ويختم التوقيع غير المرئي المستند دون عرض أي شيء. ويمكن إضافة توقيع مختصر مرسوم بخط اليد إلى الإطار.',
        },
        {
          titre: 'فعّل الختم الزمني إن شئت',
          texte: 'وهو معطّل افتراضيًا، فلا يمر منه سوى بصمة التوقيع البالغة 32 بايتًا — لا المستند أبدًا — إلى جهة ختم زمني تابعة لطرف ثالث.',
        },
        {
          titre: 'انقر على «توقيع وتنزيل»',
          texte: 'ينتج VellumPDF التوقيع، ويدمجه في ملف PDF، ويعرض النتيجة للتنزيل.',
        },
      ],
      note: 'هذا التوقيع توقيع إلكتروني متقدم، لا مؤهَّل أبدًا: فليست له قيمة التوقيع المؤهَّل بمفهوم القانون السويسري للتوقيع الإلكتروني (ZertES) أو لائحة eIDAS، الذي يتطلب شهادة مؤهَّلة على جهاز آمن. ويناسب الاستخدام الداخلي أو عقدًا لا يشترط شكلًا معينًا، ولا يناسب عملًا خاضعًا لشرط الكتابة.',
    },
    th: {
      titre: 'วิธีลงนาม PDF ด้วยใบรับรองทีละขั้นตอน',
      intro:
        'เครื่องมือนี้สร้างลายมือชื่ออิเล็กทรอนิกส์ขั้นสูงในรูปแบบ PAdES ด้วยใบรับรอง .p12 ของคุณเอง กุญแจส่วนตัวอยู่บนอุปกรณ์ของคุณตั้งแต่ต้นจนจบ',
      steps: [
        {
          titre: 'วาง PDF ที่ต้องการลงนาม',
          texte: 'ลากไฟล์มาวาง หรือคลิกเพื่อเลือก เอกสารที่มีลายมือชื่ออยู่แล้วจะถูกปฏิเสธ เพราะลายมือชื่อที่สองจะทำให้ลายมือชื่อแรกใช้ไม่ได้',
        },
        {
          titre: 'เลือกไฟล์ใบรับรองและรหัสผ่านของใบรับรอง',
          texte: 'ไฟล์ .p12 หรือ .pfx และรหัสผ่านถูกอ่านในหน้านี้ ไม่เคยถูกส่งออกไป คลิก “เปิดใบรับรอง” เพื่อตรวจสอบตัวตนที่ปรากฏในใบรับรอง',
        },
        {
          titre: 'กรอกรายละเอียดของลายมือชื่อ',
          texte: 'ชื่อที่แสดง เหตุผล สถานที่ และผู้ติดต่อ เป็นตัวเลือก และจะแสดงในกรอบหากคุณเลือกลายมือชื่อที่มองเห็นได้',
        },
        {
          titre: 'เลือกรูปลักษณ์และตำแหน่ง',
          texte:
            'ลายมือชื่อที่มองเห็นได้วางด้วยการคลิกบนตัวอย่างหน้า ลายมือชื่อที่มองไม่เห็นผนึกเอกสารโดยไม่แสดงอะไร ลายเซ็นย่อที่วาดด้วยมือเพิ่มลงในกรอบได้',
        },
        {
          titre: 'เปิดใช้การประทับเวลาหากต้องการ',
          texte: 'ปิดไว้ตามค่าเริ่มต้น จะส่งผ่านเฉพาะค่าสรุปขนาด 32 ไบต์ของลายมือชื่อ ไม่เคยส่งตัวเอกสาร ไปยังหน่วยงานประทับเวลาของบุคคลที่สาม',
        },
        {
          titre: 'คลิก “ลงนามและดาวน์โหลด”',
          texte: 'VellumPDF สร้างลายมือชื่อ ฝังลงใน PDF และให้ดาวน์โหลดผลลัพธ์',
        },
      ],
      note: 'ลายมือชื่อนี้เป็นลายมือชื่ออิเล็กทรอนิกส์ขั้นสูง ไม่ใช่ขั้นที่ผ่านการรับรอง จึงไม่มีผลเท่าลายมือชื่อที่ผ่านการรับรองตามความหมายของกฎหมายสวิสว่าด้วยลายมือชื่ออิเล็กทรอนิกส์ (ZertES) หรือข้อบังคับ eIDAS ซึ่งต้องใช้ใบรับรองที่ผ่านการรับรองบนอุปกรณ์ที่ปลอดภัย เหมาะกับการใช้ภายในหรือสัญญาที่ไม่มีข้อกำหนดเรื่องแบบ ไม่เหมาะกับนิติกรรมที่ต้องทำเป็นหนังสือ',
    },
    ja: {
      titre: '証明書でPDFに署名する手順',
      intro:
        'このツールは、ご自身の.p12証明書を使って、PAdES形式の高度電子署名を作成します。秘密鍵は、最初から最後まで、お使いのデバイスの中にとどまります。',
      steps: [
        {
          titre: '署名するPDFをドロップする',
          texte: 'ファイルをドラッグするか、クリックして選びます。すでに署名のあるドキュメントは拒否されます。2つ目の署名は、1つ目を無効にしてしまうためです。',
        },
        {
          titre: '証明書のファイルとそのパスワードを選ぶ',
          texte: '.p12または.pfxファイルとパスワードは、ページ内で読み取られ、送信されることは決してありません。「証明書を開く」をクリックすると、そこに含まれる身元を確認できます。',
        },
        {
          titre: '署名の詳細を入力する',
          texte: '表示名、理由、場所、連絡先は任意で、署名を表示する場合に、枠の中に表示されます。',
        },
        {
          titre: '見た目と位置を選ぶ',
          texte:
            '表示する署名は、ページのプレビュー上でクリックして配置します。非表示の署名は、何も表示せずに、ドキュメントを封印します。手書きのイニシャルを、枠に加えることもできます。',
        },
        {
          titre: '必要なら、タイムスタンプを有効にする',
          texte: '既定ではオフで、署名の32バイトのフィンガープリントだけが、外部のタイムスタンプ局に渡されます。ドキュメントが渡されることは、決してありません。',
        },
        {
          titre: '「署名してダウンロード」をクリックする',
          texte: 'VellumPDFが、署名を作成してPDFに組み込み、結果をダウンロードできるようにします。',
        },
      ],
      note: 'この署名は、高度電子署名であり、適格電子署名ではありません。スイスの電子署名法（ZertES）やeIDAS規則でいう適格電子署名には、安全なデバイス上の適格証明書が必要で、その価値はありません。社内での利用や、方式の定めのない契約には適していますが、書面が要求される行為には適しません。',
    },
    uk: {
      titre: 'Як підписати PDF сертифікатом, крок за кроком',
      intro:
        'Цей інструмент створює розширений електронний підпис у форматі PAdES за допомогою Вашого власного сертифіката .p12: приватний ключ залишається на Вашому пристрої від початку до кінця.',
      steps: [
        {
          titre: 'Перетягніть PDF, який треба підписати',
          texte: 'Перетягніть файл або натисніть, щоб його вибрати. Документ, що вже має підпис, відхиляється: другий підпис зробив би перший недійсним.',
        },
        {
          titre: 'Оберіть файл сертифіката та його пароль',
          texte: 'Файл .p12 чи .pfx і його пароль читаються на сторінці й ніколи не надсилаються; натисніть «Відкрити сертифікат», щоб перевірити особу, яку він містить.',
        },
        {
          titre: 'Заповніть відомості підпису',
          texte: 'Імʼя, що відображається, причина, місце й контакт необовʼязкові та зʼявляються в штампі, якщо Ви обираєте видимий підпис.',
        },
        {
          titre: 'Оберіть вигляд і положення',
          texte:
            'Видимий підпис розміщується одним натисканням на попередньому перегляді сторінки; невидимий підпис скріплює документ, нічого не показуючи. До штампа можна додати підпис-ініціали, намальований від руки.',
        },
        {
          titre: 'За бажанням увімкніть позначку часу',
          texte: 'За замовчуванням вимкнена: вона передає лише 32-байтовий відбиток підпису, а ніколи не документ, стороннім органом позначок часу.',
        },
        {
          titre: 'Натисніть «Підписати й завантажити»',
          texte: 'VellumPDF створює підпис, вбудовує його в PDF і пропонує результат до завантаження.',
        },
      ],
      note: 'Цей підпис є розширеним електронним підписом, ніколи не кваліфікованим: він не має сили кваліфікованого підпису в розумінні швейцарського закону про електронний підпис (ZertES) чи регламенту eIDAS, який вимагає кваліфікованого сертифіката на захищеному пристрої. Він підходить для внутрішнього використання чи договору без вимоги особливої форми, а не для акта, що підпадає під письмову форму.',
    },
    ko: {
      titre: '인증서로 PDF에 서명하는 방법, 단계별 안내',
      intro:
        '이 도구는 내 .p12 인증서로 PAdES 형식의 고급 전자서명을 만듭니다. 개인 키는 처음부터 끝까지 사용자의 기기에 남습니다.',
      steps: [
        {
          titre: '서명할 PDF를 놓으세요',
          texte: '파일을 끌어다 놓거나 클릭하여 선택하세요. 이미 서명이 있는 문서는 거부됩니다. 두 번째 서명이 첫 번째 서명을 무효로 만들기 때문입니다.',
        },
        {
          titre: '인증서 파일과 그 비밀번호를 선택하세요',
          texte: '.p12 또는 .pfx 파일과 비밀번호는 페이지에서 읽히며 절대 전송되지 않습니다. 「인증서 열기」를 클릭하여 그 안에 든 신원을 확인하세요.',
        },
        {
          titre: '서명 정보를 입력하세요',
          texte: '표시할 이름, 사유, 장소, 연락처는 선택 사항이며, 보이는 서명을 선택하면 서명란에 나타납니다.',
        },
        {
          titre: '모양과 위치를 선택하세요',
          texte:
            '보이는 서명은 페이지 미리보기를 클릭하여 위치를 지정하고, 보이지 않는 서명은 아무것도 표시하지 않고 문서를 봉인합니다. 손으로 그린 서명을 서명란에 추가할 수도 있습니다.',
        },
        {
          titre: '원하면 타임스탬프를 켜세요',
          texte: '기본값은 꺼짐이며, 서명의 32바이트 지문만 외부 타임스탬프 기관으로 전달되고 문서는 절대 전달되지 않습니다.',
        },
        {
          titre: '「서명하고 내려받기」를 클릭하세요',
          texte: 'VellumPDF가 서명을 만들어 PDF에 넣고 결과를 내려받게 합니다.',
        },
      ],
      note: '이 서명은 고급 전자서명이며 적격 서명은 아닙니다. 스위스 전자서명법(ZertES)이나 eIDAS 규정의 의미에서 보안 장치의 적격 인증서가 필요한 적격 서명의 효력은 없습니다. 내부 용도나 형식 요건이 없는 계약에는 적합하지만, 서면 방식이 요구되는 행위에는 적합하지 않습니다.',
    },
    ru: {
      titre: 'Как подписать PDF сертификатом, шаг за шагом',
      intro:
        'Этот инструмент создаёт усовершенствованную электронную подпись в формате PAdES с вашим собственным сертификатом .p12: закрытый ключ остаётся на вашем устройстве от начала до конца.',
      steps: [
        {
          titre: 'Перетащите PDF, который нужно подписать',
          texte: 'Перетащите файл или нажмите, чтобы выбрать его. Документ, который уже содержит подпись, отклоняется: вторая подпись сделала бы недействительной первую.',
        },
        {
          titre: 'Выберите файл сертификата и его пароль',
          texte: 'Файл .p12 или .pfx и его пароль читаются на странице и никуда не отправляются; нажмите «Открыть сертификат», чтобы проверить указанные в нём сведения о владельце.',
        },
        {
          titre: 'Заполните сведения о подписи',
          texte: 'Отображаемое имя, причина, место и контакт необязательны и показываются в рамке подписи, если вы выберете видимую подпись.',
        },
        {
          titre: 'Выберите вид и положение',
          texte:
            'Видимая подпись размещается одним щелчком на предварительном просмотре страницы; невидимая подпись скрепляет документ, ничего не показывая. К рамке подписи можно добавить рукописную визу.',
        },
        {
          titre: 'Включите отметку времени, если хотите',
          texte: 'Отключённая по умолчанию, она передаёт только 32-байтовый хэш подписи — никогда не документ — в стороннюю службу отметок времени.',
        },
        {
          titre: 'Нажмите «Подписать и скачать»',
          texte: 'VellumPDF создаёт подпись, встраивает её в PDF и предлагает результат для скачивания.',
        },
      ],
      note: 'Эта подпись — усовершенствованная электронная подпись, но не квалифицированная: она не имеет силы квалифицированной подписи в смысле швейцарского закона об электронной подписи (ZertES) или регламента eIDAS, который требует квалифицированного сертификата на защищённом устройстве. Она подходит для внутреннего использования или договора, к форме которого нет требований, но не для акта, подчинённого письменной форме.',
    },
    zh: {
      titre: '如何用证书为 PDF 签名，一步一步来',
      intro:
        '这个工具会用您自己的 .p12 证书，生成 PAdES 格式的高级电子签名：私钥自始至终都留在您的设备上。',
      steps: [
        {
          titre: '放入要签名的 PDF',
          texte: '拖入文件，或点击选择它。已经带有签名的文档会被拒绝：第二个签名会使第一个签名失效。',
        },
        {
          titre: '选择您的证书文件及其密码',
          texte: '.p12 或 .pfx 文件及其密码，都在页面内读取，绝不会发送；点击“打开证书”，可以核对它所包含的身份信息。',
        },
        {
          titre: '填写签名信息',
          texte: '显示的姓名、签署原因、地点和联系方式都是可选的，如果您选择了可见的签名，它们会显示在签名框中。',
        },
        {
          titre: '选择外观和位置',
          texte:
            '可见的签名，在页面预览上点击一下即可放置；不可见的签名会为文档加封，而不显示任何内容。还可以把手绘的签名添加到签名框中。',
        },
        {
          titre: '如有需要，启用时间戳',
          texte: '默认关闭，启用后只有 32 字节的签名指纹——绝不是文档——会发往第三方的时间戳机构。',
        },
        {
          titre: '点击“签名并下载”',
          texte: 'VellumPDF 会生成签名，把它嵌入 PDF，并提供结果的下载。',
        },
      ],
      note: '这个签名是高级电子签名，绝不是合格签名：它不具备瑞士《电子签名法》（ZertES）或欧盟 eIDAS 条例意义上合格签名的效力，后者需要保存在安全设备上的合格证书。它适用于内部使用，或没有形式要求的合同，不适用于必须采用书面形式的文书。',
    },
    pl: {
      titre: 'Jak podpisać plik PDF certyfikatem, krok po kroku',
      intro:
        'To narzędzie tworzy zaawansowany podpis elektroniczny w formacie PAdES, przy użyciu Twojego własnego certyfikatu .p12: klucz prywatny pozostaje na Twoim urządzeniu od początku do końca.',
      steps: [
        {
          titre: 'Upuść plik PDF, który chcesz podpisać',
          texte: 'Przeciągnij plik albo kliknij, aby go wybrać. Dokument, który już ma podpis, jest odrzucany: drugi podpis unieważniłby pierwszy.',
        },
        {
          titre: 'Wybierz plik certyfikatu i jego hasło',
          texte: 'Plik .p12 lub .pfx oraz hasło są odczytywane na stronie, nigdy nie wysyłane; kliknij „Otwórz certyfikat”, aby sprawdzić tożsamość, którą zawiera.',
        },
        {
          titre: 'Wypełnij dane podpisu',
          texte: 'Wyświetlana nazwa, powód, miejsce i kontakt są opcjonalne i pojawiają się w ramce, jeśli wybierzesz widoczny podpis.',
        },
        {
          titre: 'Wybierz wygląd i pozycję',
          texte:
            'Widoczny podpis jest umieszczany kliknięciem na podglądzie strony; niewidoczny podpis pieczętuje dokument, nic nie wyświetlając. Parafka narysowana ręcznie może zostać dodana do ramki.',
        },
        {
          titre: 'W razie potrzeby włącz znacznik czasu',
          texte: 'Domyślnie wyłączony, przekazuje jedynie 32-bajtowy odcisk cyfrowy podpisu — nigdy dokument — do zewnętrznego urzędu znacznika czasu.',
        },
        {
          titre: 'Kliknij „Podpisz i pobierz”',
          texte: 'VellumPDF tworzy podpis, integruje go z plikiem PDF i udostępnia wynik do pobrania.',
        },
      ],
      note: 'Ten podpis to zaawansowany podpis elektroniczny, nigdy kwalifikowany: nie ma wartości podpisu kwalifikowanego w rozumieniu szwajcarskiej ustawy o podpisie elektronicznym (ZertES) lub rozporządzenia eIDAS, które wymaga certyfikatu kwalifikowanego na bezpiecznym urządzeniu. Nadaje się do użytku wewnętrznego lub umowy bez wymogu formy, nie do czynności wymagającej formy pisemnej.',
    },
    tr: {
      titre: 'Bir PDF, bir sertifikayla adım adım nasıl imzalanır',
      intro:
        'Bu araç, kendi .p12 sertifikanızla, PAdES biçiminde gelişmiş bir elektronik imza üretir: özel anahtar baştan sona cihazınızda kalır.',
      steps: [
        {
          titre: 'İmzalanacak PDF’i bırakın',
          texte: 'Dosyayı sürükleyin ya da seçmek için tıklayın. Zaten bir imza taşıyan bir belge reddedilir: ikinci bir imza, ilkini geçersiz kılar.',
        },
        {
          titre: 'Sertifika dosyanızı ve şifresini seçin',
          texte: '.p12 ya da .pfx dosyası ve şifresi sayfada okunur, asla gönderilmez; taşıdığı kimliği kontrol etmek için «Sertifikayı aç»a tıklayın.',
        },
        {
          titre: 'İmza bilgilerini doldurun',
          texte: 'Görüntülenen ad, gerekçe, yer ve iletişim bilgileri isteğe bağlıdır ve görünür bir imza seçerseniz çerçevede görünür.',
        },
        {
          titre: 'Görünümü ve konumu seçin',
          texte:
            'Görünür bir imza, sayfa ön izlemesinde bir tıklamayla konumlandırılır; görünmez bir imza, hiçbir şey göstermeden belgeyi mühürler. Elle çizilmiş bir paraf çerçeveye eklenebilir.',
        },
        {
          titre: 'İsterseniz zaman damgasını etkinleştirin',
          texte: 'Varsayılan olarak devre dışıdır; etkinleştirildiğinde yalnızca imzanın 32 baytlık parmak izini — belgeyi asla değil — harici bir zaman damgası otoritesine gönderir.',
        },
        {
          titre: '«İmzala ve indir»e tıklayın',
          texte: 'VellumPDF imzayı üretir, PDF’e entegre eder ve sonucu indirmeye sunar.',
        },
      ],
      note: 'Bu imza, gelişmiş bir elektronik imzadır, asla nitelikli değildir: İsviçre elektronik imza yasası (ZertES) ya da eIDAS düzenlemesi anlamında nitelikli bir imzanın değerini taşımaz; bu, güvenli bir cihazda nitelikli bir sertifika gerektirir. İç kullanım için ya da şekil şartı aranmayan bir sözleşme için uygundur, yazılı şekil şartına tabi bir işlem için değildir.',
    },
    id: {
      titre: 'Cara menandatangani PDF dengan sertifikat, langkah demi langkah',
      intro:
        'Alat ini menghasilkan tanda tangan elektronik tingkat lanjut berformat PAdES, dengan sertifikat .p12 Anda sendiri: kunci privat tetap berada di perangkat Anda dari awal hingga akhir.',
      steps: [
        {
          titre: 'Unggah PDF yang ingin ditandatangani',
          texte:
            'Seret berkas atau klik untuk memilihnya. Dokumen yang sudah memiliki tanda tangan ditolak: tanda tangan kedua akan membatalkan yang pertama.',
        },
        {
          titre: 'Pilih berkas sertifikat dan kata sandinya',
          texte:
            'Berkas .p12 atau .pfx beserta kata sandinya dibaca di halaman, tidak pernah dikirim; klik «Buka sertifikat» untuk memeriksa identitas yang dikandungnya.',
        },
        {
          titre: 'Isi keterangan tanda tangan',
          texte:
            'Nama yang ditampilkan, alasan, lokasi, dan kontak bersifat opsional dan ditampilkan dalam kartu jika Anda memilih tanda tangan yang terlihat.',
        },
        {
          titre: 'Pilih tampilan dan posisinya',
          texte:
            'Tanda tangan yang terlihat ditempatkan dengan satu klik pada pratinjau halaman; tanda tangan tak terlihat menyegel dokumen tanpa menampilkan apa pun. Sebuah paraf yang digambar tangan dapat ditambahkan pada kartu.',
        },
        {
          titre: 'Aktifkan stempel waktu jika Anda mau',
          texte:
            'Dinonaktifkan secara baku, fitur ini hanya mengirimkan sidik jari 32 byte dari tanda tangan — tidak pernah dokumennya — ke otoritas stempel waktu pihak ketiga.',
        },
        {
          titre: 'Klik «Tandatangani dan unduh»',
          texte:
            'VellumPDF menghasilkan tanda tangan, menyematkannya ke PDF, dan menawarkan hasilnya untuk diunduh.',
        },
      ],
      note:
        'Tanda tangan ini adalah tanda tangan elektronik tingkat lanjut, tidak pernah yang memenuhi syarat: nilainya tidak setara tanda tangan yang memenuhi syarat menurut hukum tanda tangan elektronik Swiss (ZertES) atau regulasi eIDAS, yang mensyaratkan sertifikat yang memenuhi syarat pada perangkat aman. Ini cocok untuk penggunaan internal atau kontrak tanpa persyaratan bentuk, bukan untuk dokumen yang tunduk pada bentuk tertulis.',
    },
    nl: {
      titre: 'Hoe u een PDF ondertekent met een certificaat, stap voor stap',
      intro:
        'Deze tool produceert een geavanceerde elektronische handtekening in PAdES-formaat, met uw eigen .p12-certificaat: de privésleutel blijft van begin tot eind op uw apparaat.',
      steps: [
        {
          titre: 'Sleep de PDF die u wilt ondertekenen hierheen',
          texte:
            'Sleep het bestand of klik om het te kiezen. Een document dat al een handtekening heeft, wordt geweigerd: een tweede handtekening zou de eerste ongeldig maken.',
        },
        {
          titre: 'Kies het certificaatbestand en het bijbehorende wachtwoord',
          texte:
            'Het .p12- of .pfx-bestand en het wachtwoord worden op de pagina zelf gelezen, nooit verzonden; klik op «Certificaat openen» om de identiteit erin te controleren.',
        },
        {
          titre: 'Vul de gegevens van de handtekening in',
          texte:
            'Weergegeven naam, reden, locatie en contact zijn optioneel en verschijnen in het kader als u een zichtbare handtekening kiest.',
        },
        {
          titre: 'Kies het uiterlijk en de positie',
          texte:
            'Een zichtbare handtekening wordt geplaatst met een klik op de voorvertoning van de pagina; een onzichtbare handtekening verzegelt het document zonder iets te tonen. Een met de hand getekende paraaf kan aan het kader worden toegevoegd.',
        },
        {
          titre: 'Activeer de tijdstempel, indien gewenst',
          texte:
            'Standaard uitgeschakeld, stuurt deze alleen de 32-byte vingerafdruk van de handtekening — nooit het document — naar een externe tijdstempelautoriteit.',
        },
        {
          titre: 'Klik op «Ondertekenen en downloaden»',
          texte:
            'VellumPDF produceert de handtekening, voegt deze in de PDF in en biedt het resultaat aan om te downloaden.',
        },
      ],
      note:
        'Deze handtekening is een geavanceerde elektronische handtekening, nooit een gekwalificeerde: ze heeft niet de waarde van een gekwalificeerde handtekening in de zin van de Zwitserse wet op de elektronische handtekening (ZertES) of de eIDAS-verordening, die een gekwalificeerd certificaat op een beveiligd apparaat vereist. Ze is geschikt voor intern gebruik of voor een overeenkomst zonder vormvereiste, niet voor een handeling die schriftelijke vorm vereist.',
    },
    vi: {
      titre: 'Cách ký một tệp PDF bằng chứng chỉ, từng bước',
      intro:
        'Công cụ này tạo ra một chữ ký điện tử nâng cao theo định dạng PAdES, dùng chứng chỉ .p12 của riêng bạn: khóa riêng tư ở lại trên thiết bị của bạn từ đầu đến cuối.',
      steps: [
        {
          titre: 'Thả tệp PDF cần ký vào',
          texte: 'Kéo tệp vào hoặc nhấp để chọn. Một tài liệu đã có sẵn chữ ký sẽ bị từ chối: một chữ ký thứ hai sẽ làm mất hiệu lực chữ ký đầu tiên.',
        },
        {
          titre: 'Chọn tệp chứng chỉ của bạn và mật khẩu của nó',
          texte: 'Tệp .p12 hoặc .pfx và mật khẩu của nó được đọc ngay trên trang, không bao giờ được gửi đi; nhấp vào «Mở chứng chỉ» để kiểm tra danh tính mà nó mang theo.',
        },
        {
          titre: 'Điền các thông tin của chữ ký',
          texte: 'Tên hiển thị, lý do, địa điểm và liên hệ đều không bắt buộc và sẽ hiển thị trong khung chữ ký nếu bạn chọn chữ ký hiển thị.',
        },
        {
          titre: 'Chọn hình thức và vị trí',
          texte:
            'Một chữ ký hiển thị được đặt chỉ bằng một cú nhấp trên bản xem trước của trang; một chữ ký vô hình niêm phong tài liệu mà không hiển thị gì cả. Một chữ ký tắt vẽ tay có thể được thêm vào khung.',
        },
        {
          titre: 'Bật tính năng đóng dấu thời gian nếu bạn muốn',
          texte: 'Mặc định tắt, nó chỉ chuyển mã băm 32 byte của chữ ký — không bao giờ chuyển cả tài liệu — đến một cơ quan đóng dấu thời gian bên thứ ba.',
        },
        {
          titre: 'Nhấp vào «Ký và tải xuống»',
          texte: 'VellumPDF tạo ra chữ ký, nhúng nó vào tệp PDF và cung cấp kết quả để tải xuống.',
        },
      ],
      note: 'Chữ ký này là một chữ ký điện tử nâng cao, không bao giờ là chữ ký đủ điều kiện: nó không có giá trị của một chữ ký đủ điều kiện theo luật chữ ký điện tử của Thụy Sĩ (ZertES) hay quy định eIDAS, vốn yêu cầu một chứng chỉ đủ điều kiện trên một thiết bị bảo mật. Nó phù hợp cho sử dụng nội bộ hoặc một hợp đồng không yêu cầu hình thức đặc biệt, không phù hợp cho một văn bản pháp lý yêu cầu hình thức viết.',
    },
  },

  'verifier-signature': {
    fr: {
      titre: 'Comment vérifier la signature d’un PDF, étape par étape',
      intro:
        'Ce rapport en lecture seule recalcule l’empreinte de chaque signature cryptographique d’un PDF et la compare à celle scellée dans le fichier, sans jamais le modifier.',
      steps: [
        {
          titre: 'Déposez le PDF à vérifier',
          texte: 'Glissez le fichier ou cliquez pour le choisir. L’analyse s’exécute aussitôt dans votre navigateur.',
        },
        {
          titre: 'Lisez le verdict de chaque signature',
          texte: '« Document intact », « Modifié après signature », « Non déterminé » ou « Le contenu signé a changé » — chaque verdict est accompagné d’une explication en clair.',
        },
        {
          titre: 'Consultez le détail du certificat',
          texte: 'Signataire, émetteur, validité, numéro de série et algorithmes utilisés s’affichent pour chaque signature, avec la chaîne de certificats incluse dans le fichier.',
        },
        {
          titre: 'Vérifiez l’horodatage, s’il y en a un',
          texte: 'Quand un horodatage RFC 3161 est présent, la date qu’il porte et son lien avec la signature sont indiqués séparément de la date simplement déclarée par le signataire.',
        },
        {
          titre: 'Lisez les notes sur la confiance et la révocation',
          texte: 'En bas du rapport, deux rappels expliquent ce que ce contrôle ne peut pas dire — sans jamais afficher un rouge qui ne serait pas mathématiquement prouvé.',
        },
      ],
      note: 'Un navigateur n’a pas de magasin d’autorités de confiance : VellumPDF ne peut donc pas dire si l’émetteur du certificat est reconnu, ni interroger sa révocation (CRL, OCSP). Cela ne rend pas le certificat invalide — vérifiez vous-même le nom de l’émetteur, ou ouvrez le document dans Acrobat Reader, qui applique sa propre liste.',
    },
    de: {
      titre: 'PDF-Signatur prüfen: Schritt für Schritt',
      intro:
        'Dieser reine Lesebericht berechnet den Hashwert jeder kryptografischen Signatur eines PDF neu und vergleicht ihn mit dem in der Datei versiegelten Wert, ohne sie je zu verändern.',
      steps: [
        {
          titre: 'Legen Sie das zu prüfende PDF ab',
          texte: 'Ziehen Sie die Datei ab, oder klicken Sie, um sie auszuwählen. Die Analyse läuft sofort in Ihrem Browser.',
        },
        {
          titre: 'Lesen Sie das Urteil zu jeder Signatur',
          texte: '«Dokument unverändert», «Nach der Signatur ergänzt», «Nicht bestimmbar» oder «Der signierte Inhalt hat sich geändert» — jedes Urteil wird verständlich erklärt.',
        },
        {
          titre: 'Sehen Sie sich die Zertifikatsdetails an',
          texte: 'Unterzeichner, Aussteller, Gültigkeit, Seriennummer und verwendete Algorithmen werden für jede Signatur angezeigt, samt der in der Datei enthaltenen Zertifikatskette.',
        },
        {
          titre: 'Prüfen Sie den Zeitstempel, falls vorhanden',
          texte: 'Ist ein RFC-3161-Zeitstempel vorhanden, werden sein Datum und seine Bindung an die Signatur getrennt vom blossen, vom Unterzeichner angegebenen Datum ausgewiesen.',
        },
        {
          titre: 'Lesen Sie die Hinweise zu Vertrauen und Widerruf',
          texte: 'Am Ende des Berichts erklären zwei Hinweise, was diese Prüfung nicht aussagen kann — ohne je ein Rot anzuzeigen, das nicht mathematisch belegt wäre.',
        },
      ],
      note: 'Ein Browser hat keinen Speicher vertrauenswürdiger Stellen: VellumPDF kann daher nicht sagen, ob der Aussteller des Zertifikats anerkannt ist, und fragt auch keinen Widerruf ab (CRL, OCSP). Das macht das Zertifikat nicht ungültig — prüfen Sie den Namen des Ausstellers selbst, oder öffnen Sie das Dokument in Acrobat Reader, der seine eigene Liste anwendet.',
    },
    it: {
      titre: 'Come verificare la firma di un PDF, passo dopo passo',
      intro:
        'Questo rapporto in sola lettura ricalcola l’impronta di ogni firma crittografica di un PDF e la confronta con quella sigillata nel file, senza mai modificarlo.',
      steps: [
        {
          titre: 'Depositi il PDF da verificare',
          texte: 'Trascini il file oppure clicchi per selezionarlo. L’analisi si esegue subito nel Suo browser.',
        },
        {
          titre: 'Legga il verdetto di ogni firma',
          texte: '«Documento intatto», «Modificato dopo la firma», «Non determinato» o «Il contenuto firmato è cambiato» — ogni verdetto è accompagnato da una spiegazione in chiaro.',
        },
        {
          titre: 'Consulti il dettaglio del certificato',
          texte: 'Firmatario, emittente, validità, numero di serie e algoritmi utilizzati compaiono per ogni firma, con la catena di certificati inclusa nel file.',
        },
        {
          titre: 'Verifichi la marca temporale, se presente',
          texte: 'Quando è presente una marca temporale RFC 3161, la data che porta e il suo legame con la firma sono indicati separatamente dalla semplice data dichiarata dal firmatario.',
        },
        {
          titre: 'Legga le note su fiducia e revoca',
          texte: 'In fondo al rapporto, due promemoria spiegano cosa questo controllo non può dire — senza mai mostrare un rosso che non sia matematicamente dimostrato.',
        },
      ],
      note: 'Un browser non dispone di un archivio di autorità attendibili: VellumPDF non può quindi dire se l’emittente del certificato è riconosciuto, né interrogarne la revoca (CRL, OCSP). Ciò non rende il certificato invalido — verifichi Lei stesso il nome dell’emittente, oppure apra il documento in Acrobat Reader, che applica il proprio elenco.',
    },
    en: {
      titre: 'How to check a PDF’s signature, step by step',
      intro:
        'This read-only report recomputes the digest of every cryptographic signature in a PDF and compares it to the one sealed in the file, without ever changing it.',
      steps: [
        {
          titre: 'Drop the PDF to check',
          texte: 'Drag the file in, or click to browse for it. The analysis runs right away in your browser.',
        },
        {
          titre: 'Read the verdict for each signature',
          texte: '“Document intact”, “Modified after signing”, “Undetermined” or “The signed content has changed” — each verdict comes with a plain-language explanation.',
        },
        {
          titre: 'Look at the certificate details',
          texte: 'Signer, issuer, validity, serial number and the algorithms used are shown for each signature, along with the certificate chain included in the file.',
        },
        {
          titre: 'Check the timestamp, if there is one',
          texte: 'When an RFC 3161 timestamp is present, its date and its link to the signature are shown separately from the date merely declared by the signer.',
        },
        {
          titre: 'Read the notes on trust and revocation',
          texte: 'At the bottom of the report, two notes explain what this check cannot tell you — never showing red unless it’s mathematically proven.',
        },
      ],
      note: 'A browser has no trust store: VellumPDF therefore cannot say whether the certificate’s issuer is recognized, nor check its revocation (CRL, OCSP). That does not make the certificate invalid — check the issuer’s name yourself, or open the document in Acrobat Reader, which applies its own list.',
    },
    es: {
      titre: 'Cómo verificar la firma de un PDF, paso a paso',
      intro:
        'Este informe de solo lectura recalcula la huella de cada firma criptográfica de un PDF y la compara con la sellada en el archivo, sin modificarlo nunca.',
      steps: [
        {
          titre: 'Suelte el PDF que desea verificar',
          texte: 'Arrastre el archivo o haga clic para elegirlo. El análisis se ejecuta de inmediato en su navegador.',
        },
        {
          titre: 'Lea el veredicto de cada firma',
          texte: '«Documento intacto», «Modificado después de la firma», «Sin determinar» o «El contenido firmado ha cambiado» — cada veredicto va acompañado de una explicación en lenguaje claro.',
        },
        {
          titre: 'Consulte el detalle del certificado',
          texte: 'Firmante, emisor, validez, número de serie y algoritmos utilizados se muestran para cada firma, junto con la cadena de certificados incluida en el archivo.',
        },
        {
          titre: 'Compruebe el sellado de tiempo, si lo hay',
          texte: 'Cuando hay un sellado de tiempo RFC 3161, su fecha y su vínculo con la firma se indican por separado de la fecha simplemente declarada por el firmante.',
        },
        {
          titre: 'Lea las notas sobre la confianza y la revocación',
          texte: 'Al final del informe, dos advertencias explican lo que esta comprobación no puede decir — sin mostrar nunca un rojo que no esté matemáticamente demostrado.',
        },
      ],
      note: 'Un navegador no dispone de un almacén de autoridades de confianza: VellumPDF no puede, por tanto, decir si el emisor del certificado está reconocido, ni consultar su revocación (CRL, OCSP). Esto no invalida el certificado — verifique usted mismo el nombre del emisor, o abra el documento en Acrobat Reader, que aplica su propia lista.',
    },
    pt: {
      titre: 'Como verificar a assinatura de um PDF, passo a passo',
      intro:
        'Este relatório somente de leitura recalcula a impressão digital de cada assinatura criptográfica de um PDF e a compara com a selada no arquivo, sem nunca alterá-lo.',
      steps: [
        {
          titre: 'Solte o PDF que deseja verificar',
          texte: 'Arraste o arquivo ou clique para escolhê-lo. A análise é executada na hora no seu navegador.',
        },
        {
          titre: 'Leia o veredito de cada assinatura',
          texte: '«Documento intacto», «Modificado após a assinatura», «Não determinado» ou «O conteúdo assinado mudou» — cada veredito vem acompanhado de uma explicação em linguagem clara.',
        },
        {
          titre: 'Consulte o detalhe do certificado',
          texte: 'Signatário, emissor, validade, número de série e algoritmos usados são exibidos para cada assinatura, junto com a cadeia de certificados incluída no arquivo.',
        },
        {
          titre: 'Confira o carimbo de tempo, se houver',
          texte: 'Quando há um carimbo de tempo RFC 3161, a data dele e o vínculo com a assinatura são indicados separadamente da data simplesmente declarada pelo signatário.',
        },
        {
          titre: 'Leia as notas sobre a confiança e a revogação',
          texte: 'No fim do relatório, dois avisos explicam o que esta verificação não consegue dizer — sem nunca exibir um vermelho que não esteja matematicamente demonstrado.',
        },
      ],
      note: 'Um navegador não dispõe de um repositório de autoridades de confiança: o VellumPDF não consegue, portanto, dizer se o emissor do certificado é reconhecido, nem consultar a revogação dele (CRL, OCSP). Isso não invalida o certificado — confira você mesmo o nome do emissor, ou abra o documento no Acrobat Reader, que aplica a sua própria lista.',
    },
    hi: {
      titre: 'PDF का हस्ताक्षर कैसे सत्यापित करें, चरण-दर-चरण',
      intro:
        'यह सिर्फ़ पढ़ने वाली रिपोर्ट PDF के हर क्रिप्टोग्राफ़िक हस्ताक्षर का फ़िंगरप्रिंट दोबारा निकालती है और उसकी तुलना फ़ाइल में सील किए फ़िंगरप्रिंट से करती है, उसे कभी बदले बिना।',
      steps: [
        {
          titre: 'जाँचने वाली PDF छोड़ें',
          texte: 'फ़ाइल खींचें या उसे चुनने के लिए क्लिक करें। विश्लेषण तुरंत आपके ब्राउज़र में चलता है।',
        },
        {
          titre: 'हर हस्ताक्षर का फ़ैसला पढ़ें',
          texte: '“दस्तावेज़ सही-सलामत”, “हस्ताक्षर के बाद बदला गया”, “निर्धारित नहीं” या “हस्ताक्षरित सामग्री बदल गई है” — हर फ़ैसले के साथ सरल भाषा में एक व्याख्या होती है।',
        },
        {
          titre: 'प्रमाणपत्र का ब्यौरा देखें',
          texte: 'हर हस्ताक्षर के लिए हस्ताक्षरकर्ता, जारीकर्ता, वैधता, क्रम संख्या और इस्तेमाल हुए एल्गोरिद्म दिखते हैं, फ़ाइल में शामिल प्रमाणपत्रों की श्रृंखला के साथ।',
        },
        {
          titre: 'अगर टाइमस्टैंप हो तो उसे जाँचें',
          texte: 'जब RFC 3161 टाइमस्टैंप मौजूद हो, तो उसकी तारीख़ और हस्ताक्षर से उसका संबंध हस्ताक्षरकर्ता द्वारा सिर्फ़ घोषित तारीख़ से अलग दिखाया जाता है।',
        },
        {
          titre: 'भरोसे और निरस्तीकरण के नोट पढ़ें',
          texte: 'रिपोर्ट के नीचे, दो याद-दिहानियाँ बताती हैं कि यह जाँच क्या नहीं कह सकती — कभी ऐसा लाल निशान दिखाए बिना जो गणितीय रूप से साबित न हो।',
        },
      ],
      note: 'ब्राउज़र के पास भरोसेमंद प्राधिकरणों का कोई भंडार नहीं होता: इसलिए VellumPDF न यह बता सकता है कि प्रमाणपत्र का जारीकर्ता मान्यता-प्राप्त है, न उसके निरस्तीकरण (CRL, OCSP) की पूछताछ कर सकता है। इससे प्रमाणपत्र अमान्य नहीं हो जाता — जारीकर्ता का नाम खुद जाँचें, या दस्तावेज़ को Acrobat Reader में खोलें, जो अपनी सूची लगाता है।',
    },
    ar: {
      titre: 'كيف تتحقق من توقيع ملف PDF، خطوة بخطوة',
      intro:
        'يعيد هذا التقرير للقراءة فقط حساب بصمة كل توقيع تشفيري في ملف PDF ويقارنها بالبصمة المختومة في الملف، دون أن يعدّله أبدًا.',
      steps: [
        {
          titre: 'أفلت ملف PDF المراد التحقق منه',
          texte: 'اسحب الملف أو انقر لاختياره. يجري التحليل فورًا في متصفحك.',
        },
        {
          titre: 'اقرأ حكم كل توقيع',
          texte: '«المستند سليم» أو «عُدّل بعد التوقيع» أو «غير محدَّد» أو «تغيّر المحتوى الموقَّع» — ويصحب كل حكم شرح واضح.',
        },
        {
          titre: 'اطّلع على تفاصيل الشهادة',
          texte: 'يظهر لكل توقيع الموقِّع والجهة المُصدِرة والصلاحية والرقم التسلسلي والخوارزميات المستخدمة، مع سلسلة الشهادات المضمّنة في الملف.',
        },
        {
          titre: 'تحقق من الختم الزمني، إن وُجد',
          texte: 'عند وجود ختم زمني RFC 3161، يُبيَّن التاريخ الذي يحمله وصلته بالتوقيع على حدة، بمعزل عن التاريخ الذي أعلنه الموقِّع فحسب.',
        },
        {
          titre: 'اقرأ الملاحظات عن الثقة والإلغاء',
          texte: 'في أسفل التقرير، تشرح تذكرتان ما لا يستطيع هذا الفحص قوله — دون أن يعرض أبدًا لونًا أحمر لم يثبت رياضيًا.',
        },
      ],
      note: 'ليس للمتصفح مخزن لجهات الثقة: لذلك لا يستطيع VellumPDF القول إن كانت الجهة المُصدِرة للشهادة معترفًا بها، ولا الاستعلام عن إلغائها (CRL وOCSP). وهذا لا يجعل الشهادة غير صالحة — تحقق بنفسك من اسم الجهة المُصدِرة، أو افتح المستند في Acrobat Reader، الذي يطبّق قائمته الخاصة.',
    },
    th: {
      titre: 'วิธีตรวจสอบลายมือชื่อของ PDF ทีละขั้นตอน',
      intro:
        'รายงานแบบอ่านอย่างเดียวนี้คำนวณค่าสรุปของทุกลายมือชื่อเข้ารหัสลับใน PDF ใหม่ แล้วเทียบกับค่าที่ผนึกอยู่ในไฟล์ โดยไม่แก้ไขไฟล์เลย',
      steps: [
        {
          titre: 'วาง PDF ที่ต้องการตรวจสอบ',
          texte: 'ลากไฟล์มาวาง หรือคลิกเพื่อเลือก การวิเคราะห์ทำงานทันทีในเบราว์เซอร์ของคุณ',
        },
        {
          titre: 'อ่านผลตัดสินของแต่ละลายมือชื่อ',
          texte: '“เอกสารสมบูรณ์” “แก้ไขหลังลงนาม” “ยังไม่ทราบผล” หรือ “เนื้อหาที่ลงนามเปลี่ยนไป” แต่ละผลตัดสินมาพร้อมคำอธิบายที่เข้าใจง่าย',
        },
        {
          titre: 'ดูรายละเอียดของใบรับรอง',
          texte: 'ผู้ลงนาม ผู้ออก ระยะเวลาที่มีผล เลขที่ซีเรียล และอัลกอริทึมที่ใช้ แสดงสำหรับแต่ละลายมือชื่อ พร้อมสายใบรับรองที่รวมอยู่ในไฟล์',
        },
        {
          titre: 'ตรวจสอบการประทับเวลา หากมี',
          texte: 'เมื่อมีการประทับเวลา RFC 3161 วันที่ที่ระบุและความเชื่อมโยงกับลายมือชื่อจะแสดงแยกจากวันที่ที่ผู้ลงนามเพียงระบุเอง',
        },
        {
          titre: 'อ่านหมายเหตุเรื่องความเชื่อถือและการเพิกถอน',
          texte: 'ท้ายรายงานมีข้อเตือนสองข้อที่อธิบายสิ่งที่การตรวจสอบนี้บอกไม่ได้ โดยไม่เคยแสดงสีแดงที่ไม่ได้รับการพิสูจน์ทางคณิตศาสตร์',
        },
      ],
      note: 'เบราว์เซอร์ไม่มีที่เก็บหน่วยงานที่เชื่อถือได้ VellumPDF จึงบอกไม่ได้ว่าผู้ออกใบรับรองเป็นที่ยอมรับหรือไม่ และสอบถามการเพิกถอน (CRL, OCSP) ไม่ได้ ซึ่งไม่ได้ทำให้ใบรับรองไม่ถูกต้อง โปรดตรวจสอบชื่อผู้ออกด้วยตนเอง หรือเปิดเอกสารใน Acrobat Reader ซึ่งใช้รายชื่อของตนเอง',
    },
    ja: {
      titre: 'PDFの署名を検証する手順',
      intro:
        'この読み取り専用のレポートは、PDFにある各暗号署名のフィンガープリントを再計算し、ファイルに封印されているものと比べます。ファイルを変更することは、決してありません。',
      steps: [
        {
          titre: '確認したいPDFをドロップする',
          texte: 'ファイルをドラッグするか、クリックして選びます。解析は、すぐに、お使いのブラウザー内で実行されます。',
        },
        {
          titre: '各署名の判定を読む',
          texte: '「ドキュメントは無傷です」「署名後に変更されています」「判定できません」「署名された内容が変わっています」。各判定には、わかりやすい言葉による説明が付きます。',
        },
        {
          titre: '証明書の詳細を確認する',
          texte: '署名ごとに、署名者、発行者、有効期間、シリアル番号、使われたアルゴリズムが表示され、ファイルに含まれる証明書のチェーンも示されます。',
        },
        {
          titre: 'あれば、タイムスタンプを確認する',
          texte: 'RFC 3161のタイムスタンプがある場合、その日時と、署名との結び付きは、署名者が単に申告した日時とは別に示されます。',
        },
        {
          titre: '信頼と失効についての注記を読む',
          texte: 'レポートの終わりに、2つの注意書きが、この検証でわからないことを説明します。数学的に示されていない赤色の警告が、表示されることはありません。',
        },
      ],
      note: 'ブラウザーには、信頼できる認証局のストアがありません。そのため、VellumPDFは、証明書の発行者が認められたものかどうかも、その失効（CRL、OCSP）を確認することもできません。証明書が無効になるわけではありません。発行者の名前をご自身で確認するか、独自の一覧を適用するAcrobat Readerでドキュメントを開いてください。',
    },
    uk: {
      titre: 'Як перевірити підпис PDF, крок за кроком',
      intro:
        'Цей звіт лише для читання заново обчислює відбиток кожного криптографічного підпису PDF і порівнює його з тим, що скріплений у файлі, ніколи його не змінюючи.',
      steps: [
        {
          titre: 'Перетягніть PDF для перевірки',
          texte: 'Перетягніть файл або натисніть, щоб його вибрати. Аналіз виконується одразу у Вашому браузері.',
        },
        {
          titre: 'Прочитайте вердикт кожного підпису',
          texte: '«Документ неушкоджений», «Змінено після підписання», «Не визначено» чи «Підписаний вміст змінився»: кожен вердикт супроводжується поясненням простими словами.',
        },
        {
          titre: 'Перегляньте подробиці сертифіката',
          texte: 'Підписант, емітент, чинність, серійний номер і використані алгоритми показуються для кожного підпису, разом із ланцюгом сертифікатів, включеним у файл.',
        },
        {
          titre: 'Перевірте позначку часу, якщо вона є',
          texte: 'Коли є позначка часу RFC 3161, дата, яку вона містить, і її звʼязок із підписом указуються окремо від дати, просто заявленої підписантом.',
        },
        {
          titre: 'Прочитайте примітки про довіру та відкликання',
          texte: 'Унизу звіту два нагадування пояснюють, чого ця перевірка не може сказати, ніколи не показуючи червоного, який не було б математично доведено.',
        },
      ],
      note: 'Браузер не має сховища довірених центрів: тому VellumPDF не може сказати, чи визнано емітента сертифіката, ані запитати його відкликання (CRL, OCSP). Це не робить сертифікат недійсним: перевірте самі імʼя емітента або відкрийте документ в Acrobat Reader, який застосовує власний список.',
    },
    ko: {
      titre: 'PDF의 서명을 확인하는 방법, 단계별 안내',
      intro:
        '읽기 전용인 이 보고서는 PDF의 각 암호화 서명의 지문을 다시 계산하여 파일에 봉인된 지문과 비교하며, 파일은 절대 바꾸지 않습니다.',
      steps: [
        {
          titre: '확인할 PDF를 놓으세요',
          texte: '파일을 끌어다 놓거나 클릭하여 선택하세요. 분석은 브라우저에서 바로 실행됩니다.',
        },
        {
          titre: '각 서명의 판정을 읽으세요',
          texte: '「문서가 온전합니다」, 「서명 후 수정되었습니다」, 「판정할 수 없음」, 「서명된 내용이 바뀌었습니다」 중 하나이며, 각 판정에는 쉬운 말로 된 설명이 함께 나옵니다.',
        },
        {
          titre: '인증서의 세부 정보를 확인하세요',
          texte: '각 서명마다 서명자, 발급 기관, 유효 기간, 일련번호, 사용된 알고리즘이 표시되며, 파일에 포함된 인증서 체인도 함께 나옵니다.',
        },
        {
          titre: '있다면 타임스탬프를 확인하세요',
          texte: 'RFC 3161 타임스탬프가 있으면 그 날짜와 서명과의 연결이, 서명자가 단순히 선언한 날짜와 따로 표시됩니다.',
        },
        {
          titre: '신뢰와 폐기에 관한 안내를 읽으세요',
          texte: '보고서 끝의 두 가지 안내가 이 검사로는 말할 수 없는 것을 설명하며, 수학적으로 입증되지 않은 붉은색은 절대 표시하지 않습니다.',
        },
      ],
      note: '브라우저에는 신뢰할 수 있는 기관의 저장소가 없으므로, VellumPDF는 인증서 발급 기관이 공인된 곳인지 알려 드릴 수 없고 폐기 여부(CRL, OCSP)도 조회할 수 없습니다. 이것이 인증서를 무효로 만들지는 않습니다. 발급 기관의 이름을 직접 확인하거나, 자체 목록을 적용하는 Acrobat Reader에서 문서를 열어 보세요.',
    },
    ru: {
      titre: 'Как проверить подпись PDF, шаг за шагом',
      intro:
        'Этот отчёт только для чтения заново вычисляет хэш каждой криптографической подписи PDF и сравнивает его с хэшем, скреплённым в файле, ни разу не изменяя его.',
      steps: [
        {
          titre: 'Перетащите PDF для проверки',
          texte: 'Перетащите файл или нажмите, чтобы выбрать его. Анализ сразу выполняется в вашем браузере.',
        },
        {
          titre: 'Прочтите вывод по каждой подписи',
          texte: '«Документ не изменён», «Изменён после подписания», «Не определено» или «Подписанное содержимое изменилось» — каждый вывод сопровождается понятным объяснением.',
        },
        {
          titre: 'Просмотрите подробности сертификата',
          texte: 'Подписант, издатель, срок действия, серийный номер и использованные алгоритмы отображаются для каждой подписи вместе с цепочкой сертификатов, включённой в файл.',
        },
        {
          titre: 'Проверьте отметку времени, если она есть',
          texte: 'Когда есть отметка времени RFC 3161, указанная в ней дата и её связь с подписью показываются отдельно от даты, которую просто заявил подписант.',
        },
        {
          titre: 'Прочтите заметки о доверии и отзыве',
          texte: 'Внизу отчёта два напоминания объясняют, чего эта проверка сказать не может, — не показывая красного, который не был бы математически доказан.',
        },
      ],
      note: 'В браузере нет хранилища доверенных центров: поэтому VellumPDF не может сказать, признан ли издатель сертификата, и не может запросить его отзыв (CRL, OCSP). Это не делает сертификат недействительным — проверьте имя издателя сами или откройте документ в Acrobat Reader, который применяет собственный список.',
    },
    zh: {
      titre: '如何验证 PDF 的签名，一步一步来',
      intro:
        '这份只读报告会重新计算 PDF 中每个密码学签名的指纹，并与文件中所封存的指纹比对，绝不会修改文件。',
      steps: [
        {
          titre: '放入要验证的 PDF',
          texte: '拖入文件，或点击选择它。分析会立刻在您的浏览器中执行。',
        },
        {
          titre: '查看每个签名的结论',
          texte: '“文档完好无损”“签名后被修改”“无法确定”或“已签名的内容发生了变化”——每个结论都附有通俗的解释。',
        },
        {
          titre: '查看证书的详细信息',
          texte: '每个签名都会显示签名人、颁发者、有效期、序列号和所使用的算法，以及文件中包含的证书链。',
        },
        {
          titre: '如果有时间戳，请核对它',
          texte: '如果存在 RFC 3161 时间戳，它所标明的日期及其与签名的关联，会与签名人自行声明的日期分开显示。',
        },
        {
          titre: '阅读关于信任和吊销的说明',
          texte: '在报告的底部，有两条提示，说明这项检查无法说明什么——绝不会显示数学上没有得到证明的红色结论。',
        },
      ],
      note: '浏览器没有受信任的证书颁发机构库：因此 VellumPDF 无法判断证书的颁发者是否被认可，也无法查询其吊销情况（CRL、OCSP）。这并不会使证书无效——请您自行核对颁发者的名称，或在 Acrobat Reader 中打开文档，它使用自己的列表。',
    },
    pl: {
      titre: 'Jak zweryfikować podpis pliku PDF, krok po kroku',
      intro:
        'Ten raport tylko do odczytu przelicza odcisk cyfrowy każdego podpisu kryptograficznego pliku PDF i porównuje go z tym zapieczętowanym w pliku, nigdy go nie zmieniając.',
      steps: [
        {
          titre: 'Upuść plik PDF, który chcesz zweryfikować',
          texte: 'Przeciągnij plik albo kliknij, aby go wybrać. Analiza wykonuje się od razu w Twojej przeglądarce.',
        },
        {
          titre: 'Przeczytaj werdykt każdego podpisu',
          texte: '„Dokument nienaruszony”, „Zmieniony po podpisaniu”, „Nieokreślony” albo „Podpisana treść uległa zmianie” — każdemu werdyktowi towarzyszy wyjaśnienie w prostym języku.',
        },
        {
          titre: 'Sprawdź szczegóły certyfikatu',
          texte: 'Podpisujący, wystawca, ważność, numer seryjny i użyte algorytmy są wyświetlane dla każdego podpisu, wraz z łańcuchem certyfikatów dołączonym do pliku.',
        },
        {
          titre: 'Sprawdź znacznik czasu, jeśli jest',
          texte: 'Gdy istnieje znacznik czasu RFC 3161, jego data i powiązanie z podpisem są wskazane osobno od daty po prostu zadeklarowanej przez podpisującego.',
        },
        {
          titre: 'Przeczytaj notatki o zaufaniu i unieważnieniu',
          texte: 'Na końcu raportu dwa ostrzeżenia wyjaśniają, czego ta weryfikacja nie potrafi stwierdzić — nigdy nie pokazując czerwonego koloru, który nie byłby matematycznie udowodniony.',
        },
      ],
      note: 'Przeglądarka nie dysponuje repozytorium zaufanych urzędów: VellumPDF nie może więc stwierdzić, czy wystawca certyfikatu jest rozpoznawany, ani sprawdzić jego unieważnienia (CRL, OCSP). Nie unieważnia to certyfikatu — sam sprawdź nazwę wystawcy albo otwórz dokument w Acrobat Reader, który stosuje własną listę.',
    },
    tr: {
      titre: 'Bir PDF’in imzası nasıl doğrulanır, adım adım',
      intro:
        'Bu salt okunur rapor, bir PDF’teki her kriptografik imzanın parmak izini yeniden hesaplar ve dosyaya damgalanmış olanla karşılaştırır; dosyayı asla değiştirmez.',
      steps: [
        {
          titre: 'Doğrulamak istediğiniz PDF’i bırakın',
          texte: 'Dosyayı sürükleyin veya seçmek için tıklayın. Analiz hemen tarayıcınızda çalışır.',
        },
        {
          titre: 'Her imzanın sonucunu okuyun',
          texte: '«Belge bozulmamış», «İmzadan sonra değiştirilmiş», «Belirlenemedi» veya «İmzalanan içerik değişti» — her sonuç, sade bir dille açıklamayla birlikte gelir.',
        },
        {
          titre: 'Sertifikanın ayrıntılarına bakın',
          texte: 'İmzalayan, veren kurum, geçerlilik, seri numarası ve kullanılan algoritmalar, dosyaya dahil edilen sertifika zinciriyle birlikte her imza için gösterilir.',
        },
        {
          titre: 'Varsa zaman damgasını kontrol edin',
          texte: 'RFC 3161 zaman damgası varsa, tarihi ve imzayla bağlantısı, imzalayan tarafından yalnızca beyan edilen tarihten ayrı olarak belirtilir.',
        },
        {
          titre: 'Güven ve iptal hakkındaki notları okuyun',
          texte: 'Raporun sonunda, bu doğrulamanın söyleyemeyeceklerini açıklayan iki not yer alır — matematiksel olarak kanıtlanmadıkça asla kırmızı gösterilmez.',
        },
      ],
      note: 'Bir tarayıcının güvenilir kök sertifika deposu yoktur: bu nedenle VellumPDF, sertifikayı verenin tanınıp tanınmadığını söyleyemez, iptalini de (CRL, OCSP) sorgulayamaz. Bu, sertifikayı geçersiz kılmaz — verenin adını kendiniz kontrol edin veya belgeyi kendi listesini uygulayan Acrobat Reader’da açın.',
    },
    id: {
      titre: 'Cara memverifikasi tanda tangan PDF, langkah demi langkah',
      intro:
        'Laporan yang hanya dapat dibaca ini menghitung ulang sidik jari setiap tanda tangan kriptografis PDF dan membandingkannya dengan yang tersegel dalam berkas, tanpa pernah mengubahnya.',
      steps: [
        {
          titre: 'Unggah PDF yang ingin diverifikasi',
          texte:
            'Seret berkas atau klik untuk memilihnya. Analisis langsung berjalan di peramban Anda.',
        },
        {
          titre: 'Baca hasil setiap tanda tangan',
          texte:
            '«Dokumen utuh», «Diubah setelah ditandatangani», «Tidak dapat ditentukan», atau «Isi yang ditandatangani telah berubah» — setiap hasil disertai penjelasan yang jelas.',
        },
        {
          titre: 'Lihat rincian sertifikatnya',
          texte:
            'Penandatangan, penerbit, masa berlaku, nomor seri, dan algoritma yang digunakan ditampilkan untuk setiap tanda tangan, beserta rantai sertifikat yang tersimpan dalam berkas.',
        },
        {
          titre: 'Periksa stempel waktu, jika ada',
          texte:
            'Ketika stempel waktu RFC 3161 ada, tanggal yang dikandungnya dan kaitannya dengan tanda tangan ditunjukkan terpisah dari tanggal yang sekadar dinyatakan oleh penandatangan.',
        },
        {
          titre: 'Baca catatan tentang kepercayaan dan pencabutan',
          texte:
            'Di bagian bawah laporan, dua pengingat menjelaskan apa yang tidak dapat diungkapkan pemeriksaan ini — tanpa pernah menampilkan tanda merah yang tidak terbukti secara matematis.',
        },
      ],
      note:
        'Peramban tidak memiliki penyimpanan otoritas kepercayaan: VellumPDF karenanya tidak dapat menyatakan apakah penerbit sertifikat itu diakui, maupun memeriksa pencabutannya (CRL, OCSP). Ini tidak membuat sertifikat itu tidak valid — periksa sendiri nama penerbitnya, atau buka dokumen di Acrobat Reader, yang menerapkan daftarnya sendiri.',
    },
    nl: {
      titre: 'Hoe u de handtekening van een PDF controleert, stap voor stap',
      intro:
        'Dit alleen-lezen rapport berekent opnieuw de vingerafdruk van elke cryptografische handtekening van een PDF en vergelijkt deze met de in het bestand verzegelde, zonder het ooit te wijzigen.',
      steps: [
        {
          titre: 'Sleep de PDF die u wilt controleren hierheen',
          texte:
            'Sleep het bestand of klik om het te kiezen. De analyse wordt meteen in uw browser uitgevoerd.',
        },
        {
          titre: 'Lees het oordeel over elke handtekening',
          texte:
            '«Document intact», «Gewijzigd na ondertekening», «Niet vast te stellen» of «De ondertekende inhoud is gewijzigd» — elk oordeel gaat vergezeld van een uitleg in duidelijke taal.',
        },
        {
          titre: 'Raadpleeg de details van het certificaat',
          texte:
            'Ondertekenaar, uitgever, geldigheid, serienummer en gebruikte algoritmen worden voor elke handtekening getoond, samen met de certificaatketen die in het bestand is opgenomen.',
        },
        {
          titre: 'Controleer de tijdstempel, indien aanwezig',
          texte:
            'Is er een RFC 3161-tijdstempel, dan worden de datum ervan en de koppeling met de handtekening apart aangegeven van de datum die de ondertekenaar zelf opgaf.',
        },
        {
          titre: 'Lees de opmerkingen over vertrouwen en intrekking',
          texte:
            'Onderaan het rapport leggen twee waarschuwingen uit wat deze controle niet kan zeggen — zonder ooit een rode markering te tonen die niet wiskundig is aangetoond.',
        },
      ],
      note:
        'Een browser beschikt niet over een register van vertrouwde autoriteiten: VellumPDF kan dus niet zeggen of de uitgever van het certificaat wordt erkend, en kan ook niet de intrekking ervan raadplegen (CRL, OCSP). Dit maakt het certificaat niet ongeldig — controleer zelf de naam van de uitgever, of open het document in Acrobat Reader, dat zijn eigen lijst toepast.',
    },
    vi: {
      titre: 'Cách kiểm tra chữ ký của một tệp PDF, từng bước',
      intro:
        'Bản báo cáo chỉ để đọc này tính lại mã băm của mỗi chữ ký mật mã học trong một tệp PDF và so sánh nó với mã đã được niêm phong trong tệp, mà không bao giờ thay đổi tệp đó.',
      steps: [
        {
          titre: 'Thả tệp PDF cần kiểm tra vào',
          texte: 'Kéo tệp vào hoặc nhấp để chọn. Việc phân tích chạy ngay lập tức trong trình duyệt của bạn.',
        },
        {
          titre: 'Đọc kết luận của từng chữ ký',
          texte: '«Tài liệu còn nguyên vẹn», «Đã sửa đổi sau khi ký», «Chưa xác định được» hoặc «Nội dung đã ký đã thay đổi» — mỗi kết luận đều kèm theo lời giải thích rõ ràng.',
        },
        {
          titre: 'Xem chi tiết chứng chỉ',
          texte: 'Người ký, bên cấp, hiệu lực, số sê-ri và các thuật toán được dùng đều hiển thị cho mỗi chữ ký, cùng với chuỗi chứng chỉ có trong tệp.',
        },
        {
          titre: 'Kiểm tra dấu thời gian, nếu có',
          texte: 'Khi có một dấu thời gian RFC 3161, ngày của nó và mối liên hệ với chữ ký được hiển thị riêng biệt với ngày chỉ đơn giản do người ký khai báo.',
        },
        {
          titre: 'Đọc các ghi chú về sự tin cậy và việc thu hồi',
          texte: 'Ở cuối báo cáo, hai ghi chú giải thích những gì việc kiểm tra này không thể cho biết — không bao giờ hiển thị màu đỏ nếu điều đó chưa được chứng minh về mặt toán học.',
        },
      ],
      note: 'Một trình duyệt không có kho lưu trữ cơ quan tin cậy: vì vậy VellumPDF không thể cho biết liệu bên cấp chứng chỉ có được công nhận hay không, cũng không thể kiểm tra việc thu hồi chứng chỉ (CRL, OCSP). Điều đó không khiến chứng chỉ trở nên không hợp lệ — hãy tự kiểm tra tên bên cấp, hoặc mở tài liệu trong Acrobat Reader, vốn áp dụng danh sách riêng của nó.',
    },
  },

  'monter-un-dossier': {
    fr: {
      titre: 'Comment monter un dossier de candidature, étape par étape',
      intro:
        'Cet outil assemble plusieurs pièces en un seul PDF prêt à déposer, avec page de garde, sommaire et signets, ajusté aux exigences d’un portail suisse si vous en choisissez un.',
      steps: [
        {
          titre: 'Choisissez pour quoi vous montez ce dossier',
          texte: 'Candidature, bourse d’études, logement ou liste libre : le choix détermine les pièces types proposées ensuite, obligatoires ou non.',
        },
        {
          titre: 'Déposez les pièces dans l’ordre du dépôt',
          texte:
            'Chaque case accepte un PDF, une photo (JPEG, PNG, WEBP) ou un document Word, Excel ou PowerPoint ; les flèches réordonnent la liste, et « Ajouter une pièce » complète les modèles proposés.',
        },
        {
          titre: 'Sélectionnez le portail de dépôt, si l’un des profils correspond',
          texte:
            'Chaque profil affiche la limite de taille, les exigences connues et un lien vers la page officielle où elles ont été relevées ; « Limite personnalisée » couvre les portails non répertoriés.',
        },
        {
          titre: 'Complétez le titre et votre nom, et activez l’amélioration des photos si besoin',
          texte: 'Le titre s’affiche sur la page de garde ; l’amélioration nettoie le fond et relève le contraste d’une pièce photographiée au téléphone.',
        },
        {
          titre: 'Cliquez sur « Monter le dossier »',
          texte:
            'VellumPDF assemble les pièces, ajoute la page de garde et le sommaire, pose les signets et, si la limite du portail est dépassée, compresse par paliers jusqu’à tenir dessous.',
        },
        {
          titre: 'Téléchargez le PDF et relisez le compte rendu',
          texte: 'Le compte rendu liste chaque pièce incluse ou absente, la taille finale, et si une compression ou un retrait de protection a eu lieu.',
        },
      ],
      note: 'Une pièce obligatoire manquante bloque la production, sauf à cocher « Produire malgré les pièces manquantes » ; un PDF exigeant un mot de passe d’ouverture doit d’abord être déverrouillé, l’outil ne le devine jamais. Les profils de portails citent une page officielle et sa date de relevé — vérifiez-la si le règlement a pu changer depuis.',
    },
    de: {
      titre: 'Bewerbungsdossier zusammenstellen: Schritt für Schritt',
      intro:
        'Dieses Werkzeug fügt mehrere Unterlagen zu einem einzigen, einreichfertigen PDF zusammen, mit Deckblatt, Inhaltsverzeichnis und Lesezeichen, auf Wunsch angepasst an die Anforderungen eines Schweizer Portals.',
      steps: [
        {
          titre: 'Wählen Sie, wofür Sie dieses Dossier erstellen',
          texte: 'Bewerbung, Stipendium, Wohnung oder freie Liste: Die Wahl bestimmt die anschliessend vorgeschlagenen typischen Unterlagen, verpflichtend oder nicht.',
        },
        {
          titre: 'Legen Sie die Unterlagen in der Reihenfolge der Einreichung ab',
          texte:
            'Jedes Feld akzeptiert ein PDF, ein Foto (JPEG, PNG, WEBP) oder ein Word-, Excel- oder PowerPoint-Dokument; die Pfeile ordnen die Liste neu, und «Unterlage hinzufügen» ergänzt die vorgeschlagenen Vorlagen.',
        },
        {
          titre: 'Wählen Sie das Einreichungsportal, falls einer der Profile passt',
          texte:
            'Jedes Profil zeigt die Grössengrenze, die bekannten Anforderungen und einen Link zur offiziellen Seite, auf der sie erhoben wurden; «Eigene Grenze» deckt nicht erfasste Portale ab.',
        },
        {
          titre: 'Ergänzen Sie Titel und Ihren Namen, und aktivieren Sie bei Bedarf die Fotoverbesserung',
          texte: 'Der Titel erscheint auf dem Deckblatt; die Verbesserung glättet den Hintergrund und erhöht den Kontrast eines mit dem Handy fotografierten Belegs.',
        },
        {
          titre: 'Klicken Sie auf «Dossier zusammenstellen»',
          texte:
            'VellumPDF fügt die Unterlagen zusammen, ergänzt Deckblatt und Inhaltsverzeichnis, setzt die Lesezeichen und komprimiert bei Bedarf stufenweise, bis die Portalgrenze eingehalten wird.',
        },
        {
          titre: 'Laden Sie das PDF herunter und lesen Sie den Bericht',
          texte: 'Der Bericht listet jede enthaltene oder fehlende Unterlage, die Endgrösse und ob eine Komprimierung oder ein Schutzentzug stattgefunden hat.',
        },
      ],
      note: 'Eine fehlende Pflichtunterlage blockiert die Erstellung, ausser Sie aktivieren «Trotz fehlender Unterlagen erstellen»; ein PDF mit erforderlichem Öffnungspasswort muss zuerst entsperrt werden, das Werkzeug rät nie ein Passwort. Die Portalprofile nennen eine offizielle Seite und das Datum der Erhebung — prüfen Sie diese, falls sich das Reglement seither geändert haben könnte.',
    },
    it: {
      titre: 'Come montare un fascicolo di candidatura, passo dopo passo',
      intro:
        'Questo strumento riunisce più documenti in un unico PDF pronto per il deposito, con copertina, sommario e segnalibri, adattato alle esigenze di un portale svizzero se ne sceglie uno.',
      steps: [
        {
          titre: 'Scelga per cosa sta montando questo fascicolo',
          texte: 'Candidatura, borsa di studio, alloggio o elenco libero: la scelta determina i documenti tipo proposti in seguito, obbligatori o meno.',
        },
        {
          titre: 'Depositi i documenti nell’ordine del deposito',
          texte:
            'Ogni casella accetta un PDF, una foto (JPEG, PNG, WEBP) o un documento Word, Excel o PowerPoint; le frecce riordinano l’elenco, e «Aggiungi un documento» completa i modelli proposti.',
        },
        {
          titre: 'Selezioni il portale di deposito, se uno dei profili corrisponde',
          texte:
            'Ogni profilo mostra il limite di dimensione, le esigenze note e un link alla pagina ufficiale dove sono state rilevate; «Limite personalizzato» copre i portali non censiti.',
        },
        {
          titre: 'Completi il titolo e il Suo nome, e attivi il miglioramento delle foto se serve',
          texte: 'Il titolo compare sulla copertina; il miglioramento schiarisce lo sfondo e alza il contrasto di un documento fotografato con il telefono.',
        },
        {
          titre: 'Clicchi su «Prepara il dossier»',
          texte:
            'VellumPDF riunisce i documenti, aggiunge copertina e sommario, appone i segnalibri e, se il limite del portale viene superato, comprime per gradi finché non vi rientra.',
        },
        {
          titre: 'Scarichi il PDF e rilegga il resoconto',
          texte: 'Il resoconto elenca ogni documento incluso o assente, la dimensione finale, e se è avvenuta una compressione o una rimozione di protezione.',
        },
      ],
      note: 'Un documento obbligatorio mancante blocca la produzione, a meno di selezionare «Produrre nonostante i documenti mancanti»; un PDF che richiede una password di apertura deve prima essere sbloccato, lo strumento non la indovina mai. I profili dei portali citano una pagina ufficiale e la data del rilevamento — la verifichi se il regolamento può essere cambiato da allora.',
    },
    en: {
      titre: 'How to assemble an application file, step by step',
      intro:
        'This tool combines several documents into a single, submission-ready PDF with a cover page, contents and bookmarks, adjusted to a Swiss portal’s requirements if you pick one.',
      steps: [
        {
          titre: 'Choose what you are assembling this file for',
          texte: 'Application, study grant, housing or free list: the choice sets the typical documents suggested next, required or not.',
        },
        {
          titre: 'Drop the documents in filing order',
          texte:
            'Each slot accepts a PDF, a photo (JPEG, PNG, WEBP) or a Word, Excel or PowerPoint document; the arrows reorder the list, and “Add a document” fills in beyond the suggested templates.',
        },
        {
          titre: 'Select the submission portal, if one of the profiles matches',
          texte:
            'Each profile shows the size limit, the known requirements and a link to the official page where they were read; “Custom limit” covers portals not on the list.',
        },
        {
          titre: 'Fill in the title and your name, and turn on photo enhancement if needed',
          texte: 'The title appears on the cover page; enhancement cleans the background and lifts the contrast of a document photographed with a phone.',
        },
        {
          titre: 'Click “Assemble the file”',
          texte:
            'VellumPDF combines the documents, adds the cover page and contents, places the bookmarks, and, if the portal’s limit is exceeded, compresses in steps until it fits.',
        },
        {
          titre: 'Download the PDF and read the report',
          texte: 'The report lists each document included or missing, the final size, and whether compression or protection removal took place.',
        },
      ],
      note: 'A missing required document blocks production, unless you tick “Produce despite the missing documents”; a PDF requiring an opening password must be unlocked first — the tool never guesses one. The portal profiles cite an official page and the date it was checked — verify it, since the rules may have changed since.',
    },
    es: {
      titre: 'Cómo armar un expediente de candidatura, paso a paso',
      intro:
        'Esta herramienta reúne varios documentos en un único PDF listo para presentar, con portada, sumario y marcadores, ajustado a las exigencias de un portal suizo si elige uno.',
      steps: [
        {
          titre: 'Elija para qué está armando este expediente',
          texte: 'Candidatura, beca de estudios, vivienda o lista libre: la elección determina los documentos tipo propuestos a continuación, obligatorios o no.',
        },
        {
          titre: 'Suelte los documentos en el orden de presentación',
          texte:
            'Cada casilla acepta un PDF, una foto (JPEG, PNG, WEBP) o un documento Word, Excel o PowerPoint; las flechas reordenan la lista, y «Añadir un documento» completa los modelos propuestos.',
        },
        {
          titre: 'Seleccione el portal de presentación, si uno de los perfiles corresponde',
          texte:
            'Cada perfil muestra el límite de tamaño, las exigencias conocidas y un enlace a la página oficial donde se recopilaron; «Límite personalizado» cubre los portales no incluidos en la lista.',
        },
        {
          titre: 'Complete el título y su nombre, y active la mejora de fotos si es necesario',
          texte: 'El título se muestra en la portada; la mejora limpia el fondo y aumenta el contraste de un documento fotografiado con el teléfono.',
        },
        {
          titre: 'Haga clic en «Preparar el expediente»',
          texte:
            'VellumPDF reúne los documentos, añade la portada y el sumario, coloca los marcadores y, si se supera el límite del portal, comprime por etapas hasta situarse por debajo de él.',
        },
        {
          titre: 'Descargue el PDF y revise el informe',
          texte: 'El informe enumera cada documento incluido o ausente, el tamaño final, y si se produjo una compresión o una eliminación de protección.',
        },
      ],
      note: 'Un documento obligatorio faltante bloquea la producción, salvo que marque «Generar a pesar de los documentos faltantes»; un PDF que exija una contraseña de apertura debe desbloquearse primero, la herramienta nunca la adivina. Los perfiles de los portales citan una página oficial y su fecha de consulta — verifíquela si el reglamento pudo haber cambiado desde entonces.',
    },
    pt: {
      titre: 'Como montar um dossiê de candidatura, passo a passo',
      intro:
        'Esta ferramenta reúne vários documentos em um único PDF pronto para entregar, com página de rosto, sumário e marcadores, ajustado às exigências de um portal suíço se você escolher um.',
      steps: [
        {
          titre: 'Escolha para que você está montando este dossiê',
          texte: 'Candidatura, bolsa de estudos, moradia ou lista livre: a escolha determina os documentos-tipo propostos em seguida, obrigatórios ou não.',
        },
        {
          titre: 'Solte os documentos na ordem de apresentação',
          texte:
            'Cada casa aceita um PDF, uma foto (JPEG, PNG, WEBP) ou um documento Word, Excel ou PowerPoint; as setas reordenam a lista, e «Adicionar um documento» completa os modelos propostos.',
        },
        {
          titre: 'Selecione o portal de envio, se um dos perfis corresponder',
          texte:
            'Cada perfil mostra o limite de tamanho, as exigências conhecidas e um link para a página oficial onde elas foram levantadas; «Limite personalizado» cobre os portais que não estão na lista.',
        },
        {
          titre: 'Preencha o título e o seu nome, e ative a melhoria das fotos se necessário',
          texte: 'O título aparece na página de rosto; a melhoria limpa o fundo e aumenta o contraste de um documento fotografado com o celular.',
        },
        {
          titre: 'Clique em «Montar o dossiê»',
          texte:
            'O VellumPDF reúne os documentos, acrescenta a página de rosto e o sumário, coloca os marcadores e, se o limite do portal for ultrapassado, comprime em etapas até ficar abaixo dele.',
        },
        {
          titre: 'Baixe o PDF e revise o relatório',
          texte: 'O relatório lista cada documento incluído ou ausente, o tamanho final e se houve uma compressão ou uma remoção de proteção.',
        },
      ],
      note: 'Um documento obrigatório faltando bloqueia a geração, a menos que você marque «Gerar mesmo com documentos faltando»; um PDF que exija uma senha de abertura precisa ser desbloqueado primeiro, a ferramenta nunca a adivinha. Os perfis dos portais citam uma página oficial e a data de consulta — confira-a se o regulamento puder ter mudado desde então.',
    },
    hi: {
      titre: 'आवेदन फ़ाइल कैसे तैयार करें, चरण-दर-चरण',
      intro:
        'यह टूल कई कागज़ात को जमा करने के लिए तैयार एक ही PDF में जोड़ता है, कवर पेज, विषय-सूची और बुकमार्क के साथ, और अगर आप कोई स्विस पोर्टल चुनें तो उसकी आवश्यकताओं के अनुसार ढाला जाता है।',
      steps: [
        {
          titre: 'चुनें कि आप यह फ़ाइल किस लिए तैयार कर रहे हैं',
          texte: 'आवेदन, छात्रवृत्ति, आवास या मनचाही सूची: चुनाव तय करता है कि आगे कौन-से नमूना कागज़ात सुझाए जाएँगे, अनिवार्य या नहीं।',
        },
        {
          titre: 'कागज़ात जमा करने के क्रम में छोड़ें',
          texte:
            'हर खाना PDF, फ़ोटो (JPEG, PNG, WEBP) या Word, Excel या PowerPoint दस्तावेज़ स्वीकार करता है; तीर सूची का क्रम बदलते हैं, और “कागज़ जोड़ें” सुझाए गए नमूनों को पूरा करता है।',
        },
        {
          titre: 'अगर कोई प्रोफ़ाइल मेल खाए तो जमा करने का पोर्टल चुनें',
          texte:
            'हर प्रोफ़ाइल आकार की सीमा, ज्ञात आवश्यकताएँ और उस आधिकारिक पृष्ठ का लिंक दिखाता है जहाँ वे दर्ज की गई थीं; “कस्टम सीमा” उन पोर्टलों के लिए है जो सूची में नहीं हैं।',
        },
        {
          titre: 'शीर्षक और अपना नाम भरें, और ज़रूरत हो तो फ़ोटो बेहतर बनाने का विकल्प चालू करें',
          texte: 'शीर्षक कवर पेज पर दिखता है; सुधार फ़ोन से खींचे गए कागज़ की पृष्ठभूमि साफ़ करता है और कंट्रास्ट बढ़ाता है।',
        },
        {
          titre: '“आवेदन फ़ाइल तैयार करें” पर क्लिक करें',
          texte:
            'VellumPDF कागज़ात जोड़ता है, कवर पेज और विषय-सूची जोड़ता है, बुकमार्क लगाता है और, अगर पोर्टल की सीमा पार हो जाए, तो उसके नीचे आने तक चरणों में कंप्रेस करता है।',
        },
        {
          titre: 'PDF डाउनलोड करें और रिपोर्ट दोबारा पढ़ें',
          texte: 'रिपोर्ट हर शामिल या गायब कागज़, अंतिम आकार, और यह सूचीबद्ध करती है कि कोई कंप्रेशन या सुरक्षा हटाना हुआ या नहीं।',
        },
      ],
      note: 'कोई अनिवार्य कागज़ गायब हो तो फ़ाइल बनना रुक जाता है, जब तक “गायब कागज़ात के बावजूद बनाएँ” न चुना जाए; खोलने के पासवर्ड वाली PDF को पहले अनलॉक करना होगा, टूल उसका कभी अंदाज़ा नहीं लगाता। पोर्टल के प्रोफ़ाइल एक आधिकारिक पृष्ठ और उसकी दर्ज की गई तारीख़ का हवाला देते हैं — अगर तब से नियम बदल गया हो सकता है तो उसे जाँच लें।',
    },
    ar: {
      titre: 'كيف تجمّع ملف طلب التحاق، خطوة بخطوة',
      intro:
        'تجمع هذه الأداة عدة مستندات في ملف PDF واحد جاهز للإيداع، مع صفحة غلاف وفهرس وإشارات مرجعية، مضبوط بحسب متطلبات بوابة سويسرية إن اخترت إحداها.',
      steps: [
        {
          titre: 'اختر لأي غرض تجمع ملف الطلب هذا',
          texte: 'طلب التحاق، أو منحة دراسية، أو سكن، أو قائمة حرة: يحدد الاختيار المستندات النموذجية المقترحة بعد ذلك، الإلزامية منها وغيرها.',
        },
        {
          titre: 'أفلت المستندات بترتيب الإيداع',
          texte:
            'تقبل كل خانة ملف PDF أو صورة (JPEG وPNG وWEBP) أو مستند Word أو Excel أو PowerPoint؛ وتعيد الأسهم ترتيب القائمة، وتكمل «إضافة مستند» النماذج المقترحة.',
        },
        {
          titre: 'اختر بوابة الإيداع، إن طابقها أحد الملفات التعريفية',
          texte:
            'يعرض كل ملف تعريفي حد الحجم والمتطلبات المعروفة ورابطًا إلى الصفحة الرسمية التي رُصدت فيها؛ ويغطي «حد مخصّص» البوابات غير المدرجة.',
        },
        {
          titre: 'أكمل العنوان واسمك، وفعّل تحسين الصور عند الحاجة',
          texte: 'يظهر العنوان على صفحة الغلاف؛ ويُنظّف التحسين الخلفية ويرفع التباين في مستند صُوِّر بالهاتف.',
        },
        {
          titre: 'انقر على «تجميع ملف الطلب»',
          texte:
            'يجمع VellumPDF المستندات، ويضيف صفحة الغلاف والفهرس، ويضع الإشارات المرجعية، وإذا تجاوز حد البوابة، يضغط على مراحل حتى يقع دونه.',
        },
        {
          titre: 'نزّل ملف PDF وأعد قراءة التقرير',
          texte: 'يسرد التقرير كل مستند مُدرج أو غائب، والحجم النهائي، وما إذا جرى ضغط أو إزالة حماية.',
        },
      ],
      note: 'يمنع المستند الإلزامي الناقص الإنتاج، إلا إذا حدّدت «الإنتاج رغم المستندات الناقصة»؛ أما ملف PDF الذي يشترط كلمة مرور للفتح فيجب أولًا إزالة الحماية عنه، فالأداة لا تخمّنها أبدًا. وتستشهد ملفات البوابات التعريفية بصفحة رسمية وتاريخ رصدها — فتحقق منها إذا كان من الممكن أن تكون اللائحة قد تغيّرت منذ ذلك.',
    },
    th: {
      titre: 'วิธีจัดทำแฟ้มสมัครทีละขั้นตอน',
      intro:
        'เครื่องมือนี้ประกอบเอกสารหลายรายการเป็น PDF เดียวพร้อมยื่น พร้อมหน้าปก สารบัญ และบุ๊กมาร์ก ปรับตามข้อกำหนดของพอร์ทัลสวิสหากคุณเลือก',
      steps: [
        {
          titre: 'เลือกว่าคุณจัดทำแฟ้มนี้เพื่ออะไร',
          texte: 'ใบสมัคร ทุนการศึกษา ที่พัก หรือรายการอิสระ ตัวเลือกกำหนดเอกสารตัวอย่างที่เสนอต่อไป ทั้งที่จำเป็นและไม่จำเป็น',
        },
        {
          titre: 'วางเอกสารตามลำดับการยื่น',
          texte:
            'แต่ละช่องรับ PDF รูปถ่าย (JPEG, PNG, WEBP) หรือเอกสาร Word, Excel หรือ PowerPoint ลูกศรจัดลำดับรายการใหม่ และ “เพิ่มเอกสาร” เติมจากตัวอย่างที่เสนอ',
        },
        {
          titre: 'เลือกพอร์ทัลสำหรับยื่น หากมีโปรไฟล์ใดตรงกัน',
          texte:
            'แต่ละโปรไฟล์แสดงขีดจำกัดขนาด ข้อกำหนดที่ทราบ และลิงก์ไปยังหน้าทางการที่อ่านพบ “ขีดจำกัดที่กำหนดเอง” ครอบคลุมพอร์ทัลที่ไม่มีในรายการ',
        },
        {
          titre: 'กรอกชื่อแฟ้มและชื่อของคุณ และเปิดการปรับปรุงรูปถ่ายหากต้องการ',
          texte: 'ชื่อแฟ้มแสดงบนหน้าปก การปรับปรุงทำความสะอาดพื้นหลังและเพิ่มคอนทราสต์ของเอกสารที่ถ่ายด้วยโทรศัพท์',
        },
        {
          titre: 'คลิก “จัดทำแฟ้มเอกสาร”',
          texte:
            'VellumPDF ประกอบเอกสาร เพิ่มหน้าปกและสารบัญ ใส่บุ๊กมาร์ก และหากเกินขีดจำกัดของพอร์ทัล จะบีบอัดเป็นขั้น ๆ จนอยู่ใต้ขีดจำกัด',
        },
        {
          titre: 'ดาวน์โหลด PDF และตรวจทานรายงาน',
          texte: 'รายงานระบุแต่ละเอกสารที่รวมหรือขาดไป ขนาดสุดท้าย และว่ามีการบีบอัดหรือการนำการป้องกันออกหรือไม่',
        },
      ],
      note: 'เอกสารที่จำเป็นแต่ขาดไปจะขัดขวางการสร้างไฟล์ เว้นแต่เลือก “สร้างไฟล์แม้ขาดเอกสาร” PDF ที่ต้องใช้รหัสผ่านสำหรับเปิดไฟล์ต้องปลดล็อกก่อน เครื่องมือไม่เคยเดารหัสผ่าน โปรไฟล์ของพอร์ทัลอ้างหน้าทางการและวันที่บันทึก โปรดตรวจสอบหากระเบียบอาจเปลี่ยนไปแล้ว',
    },
    ja: {
      titre: '応募書類一式を作成する手順',
      intro:
        'このツールは、複数のドキュメントを、そのまま提出できる1つのPDFにまとめ、表紙、目次、しおりを付けます。スイスのポータルを選べば、その要件に合わせます。',
      steps: [
        {
          titre: '何のために、この書類一式を作るのかを選ぶ',
          texte: '応募、奨学金、住まい、または自由な一覧です。選択によって、そのあとに提案される、必須かどうかを含めた、書類の種類が決まります。',
        },
        {
          titre: '書類を、提示する順序でドロップする',
          texte:
            '各欄には、PDF、写真（JPEG、PNG、WEBP）、またはWord、Excel、PowerPointのドキュメントを入れられます。矢印で一覧を並べ替え、「書類を追加」で、提案された雛形を補います。',
        },
        {
          titre: 'プロファイルに合うものがあれば、提出先のポータルを選ぶ',
          texte:
            '各プロファイルには、サイズの上限、わかっている要件、それを確認した公式ページへのリンクが示されます。「カスタムの上限」は、一覧にないポータルに対応します。',
        },
        {
          titre: 'タイトルとお名前を入力し、必要なら、写真の補正を有効にする',
          texte: 'タイトルは、表紙に表示されます。補正は、スマートフォンで撮影した書類の背景を明るくし、コントラストを強めます。',
        },
        {
          titre: '「書類一式を作成」をクリックする',
          texte:
            'VellumPDFが、書類をまとめ、表紙と目次を加え、しおりを付けます。ポータルの上限を超える場合は、それを下回るまで、段階的に圧縮します。',
        },
        {
          titre: 'PDFをダウンロードして、レポートを確認する',
          texte: 'レポートには、含まれている、または不足している各書類、最終サイズ、圧縮や保護の解除があったかどうかが一覧になります。',
        },
      ],
      note: '必須の書類が不足していると、「書類が足りなくても作成する」にチェックを入れない限り、作成はブロックされます。開くためのパスワードが必要なPDFは、先にロックを解除する必要があります。ツールが、パスワードを推測することは、決してありません。ポータルのプロファイルには、公式ページと確認日が記載されています。それ以降に規則が変わった可能性があるなら、ご確認ください。',
    },
    uk: {
      titre: 'Як зібрати досьє кандидата, крок за кроком',
      intro:
        'Цей інструмент збирає кілька документів в один PDF, готовий до подання, із титульною сторінкою, змістом і закладками, підігнаний до вимог швейцарського порталу, якщо Ви його оберете.',
      steps: [
        {
          titre: 'Оберіть, для чого Ви складаєте це досьє',
          texte: 'Заявка, стипендія, житло чи вільний список: вибір визначає типові документи, які пропонуються далі, обовʼязкові чи ні.',
        },
        {
          titre: 'Перетягніть документи в порядку подання',
          texte:
            'Кожна клітинка приймає PDF, фото (JPEG, PNG, WEBP) чи документ Word, Excel або PowerPoint; стрілки змінюють порядок списку, а «Додати документ» доповнює запропоновані шаблони.',
        },
        {
          titre: 'Оберіть портал подання, якщо один із профілів підходить',
          texte:
            'Кожен профіль показує ліміт розміру, відомі вимоги та посилання на офіційну сторінку, де їх було переглянуто; «Власний ліміт» охоплює портали, яких немає у переліку.',
        },
        {
          titre: 'Заповніть заголовок і Ваше імʼя й за потреби увімкніть покращення фото',
          texte: 'Заголовок показується на титульній сторінці; покращення очищає тло й підвищує контраст документа, сфотографованого телефоном.',
        },
        {
          titre: 'Натисніть «Зібрати досьє»',
          texte:
            'VellumPDF збирає документи, додає титульну сторінку й зміст, ставить закладки і, якщо ліміт порталу перевищено, стискає ступенями, доки не вміститься під ним.',
        },
        {
          titre: 'Завантажте PDF і перечитайте звіт',
          texte: 'Звіт перелічує кожен включений чи відсутній документ, остаточний розмір і те, чи відбулося стиснення або зняття захисту.',
        },
      ],
      note: 'Бракуючий обовʼязковий документ блокує створення, якщо не позначити «Створити, навіть якщо бракує документів»; PDF, що вимагає пароль для відкриття, треба спершу розблокувати, інструмент ніколи його не вгадує. Профілі порталів цитують офіційну сторінку та дату перегляду: перевірте її, якщо регламент міг змінитися відтоді.',
    },
    ko: {
      titre: '지원 서류 묶음을 만드는 방법, 단계별 안내',
      intro:
        '이 도구는 여러 문서를 표지, 목차, 책갈피가 있는 제출용 PDF 하나로 모으며, 스위스 포털 중 하나를 선택하면 그 포털의 요구 사항에 맞춥니다.',
      steps: [
        {
          titre: '이 서류를 무엇을 위해 만드는지 선택하세요',
          texte: '지원, 장학금, 주거 또는 자유 목록: 선택에 따라 이어서 제안되는 필수 또는 선택 서류 항목이 정해집니다.',
        },
        {
          titre: '제출 순서대로 서류를 놓으세요',
          texte:
            '각 항목은 PDF, 사진(JPEG, PNG, WEBP), 또는 Word, Excel, PowerPoint 문서를 받습니다. 화살표로 목록의 순서를 바꾸고, 「서류 추가」로 제안된 항목을 보충하세요.',
        },
        {
          titre: '해당하는 프로필이 있다면 제출 포털을 선택하세요',
          texte:
            '각 프로필에는 용량 제한, 알려진 요구 사항, 그 내용을 확인한 공식 페이지로 가는 링크가 표시됩니다. 「사용자 지정 제한」은 목록에 없는 포털을 위한 것입니다.',
        },
        {
          titre: '제목과 이름을 입력하고, 필요하면 사진 개선을 켜세요',
          texte: '제목은 표지에 나타납니다. 사진 개선은 휴대폰으로 찍은 서류의 배경을 밝게 하고 대비를 높입니다.',
        },
        {
          titre: '「서류 묶음 만들기」를 클릭하세요',
          texte:
            'VellumPDF가 서류를 모으고, 표지와 목차를 추가하고, 책갈피를 넣으며, 포털의 제한을 넘으면 그 이하가 될 때까지 단계적으로 압축합니다.',
        },
        {
          titre: 'PDF를 내려받고 보고서를 확인하세요',
          texte: '보고서에는 포함되었거나 빠진 각 서류, 최종 용량, 압축이나 보호 해제가 있었는지가 나열됩니다.',
        },
      ],
      note: '필수 서류가 빠져 있으면 「서류가 빠져 있어도 만들기」를 선택하지 않는 한 생성이 막힙니다. 열기 비밀번호가 필요한 PDF는 먼저 잠금을 해제해야 하며, 도구는 비밀번호를 절대 추측하지 않습니다. 포털 프로필에는 공식 페이지와 확인 날짜가 표시되므로, 그 이후 규정이 바뀌었을 수 있다면 직접 확인하세요.',
    },
    ru: {
      titre: 'Как собрать досье кандидата, шаг за шагом',
      intro:
        'Этот инструмент собирает несколько документов в один PDF, готовый к подаче, с титульным листом, оглавлением и закладками, подогнанный под требования швейцарского портала, если вы его выберете.',
      steps: [
        {
          titre: 'Выберите, для чего вы собираете это досье',
          texte: 'Заявка кандидата, учебная стипендия, жильё или свободный список: выбор определяет типовые документы, предлагаемые затем, — обязательные или нет.',
        },
        {
          titre: 'Загрузите документы в порядке подачи',
          texte:
            'Каждая ячейка принимает PDF, фото (JPEG, PNG, WEBP) или документ Word, Excel или PowerPoint; стрелки меняют порядок списка, а «Добавить документ» дополняет предложенные образцы.',
        },
        {
          titre: 'Выберите портал подачи, если подходит один из профилей',
          texte:
            'Каждый профиль показывает лимит размера, известные требования и ссылку на официальную страницу, где они были найдены; «Свой лимит» охватывает порталы, которых нет в списке.',
        },
        {
          titre: 'Заполните название и ваше имя и при необходимости включите улучшение фотографий',
          texte: 'Название показывается на титульном листе; улучшение очищает фон и повышает контраст документа, сфотографированного на телефон.',
        },
        {
          titre: 'Нажмите «Собрать досье»',
          texte:
            'VellumPDF собирает документы, добавляет титульный лист и оглавление, расставляет закладки и, если лимит портала превышен, сжимает ступенями, пока не уложится.',
        },
        {
          titre: 'Скачайте PDF и перечитайте отчёт',
          texte: 'Отчёт перечисляет каждый включённый или отсутствующий документ, итоговый размер и то, выполнялись ли сжатие или снятие защиты.',
        },
      ],
      note: 'Недостающий обязательный документ блокирует создание, если только не отметить «Создать, несмотря на недостающие документы»; PDF, требующий пароль на открытие, нужно сначала разблокировать — инструмент никогда не угадывает его. Профили порталов ссылаются на официальную страницу и дату получения сведений — проверьте её, если правила могли измениться с тех пор.',
    },
    zh: {
      titre: '如何整理申请材料包，一步一步来',
      intro:
        '这个工具会把多项材料合并成一个可以直接提交的 PDF，附带封面、目录和书签，如果您选择了某个瑞士门户，还会按其要求进行调整。',
      steps: [
        {
          titre: '选择您为什么要整理这份材料',
          texte: '申请、助学金、租房或自定义清单：您的选择，决定了随后提供的标准材料类型，是否必需。',
        },
        {
          titre: '按提交的顺序放入各项材料',
          texte:
            '每个格子接受一个 PDF、一张照片（JPEG、PNG、WEBP），或一个 Word、Excel 或 PowerPoint 文档；箭头可以重新排列列表，“添加材料”则用来补充所提供的模板。',
        },
        {
          titre: '如果有对应的配置，请选择提交门户',
          texte:
            '每个配置都会显示大小限制、已知的要求，以及指向查阅这些要求的官方页面的链接；“自定义限制”适用于没有收录的门户。',
        },
        {
          titre: '填写标题和您的姓名，需要时启用照片优化',
          texte: '标题会显示在封面上；优化会清理背景，并提高用手机拍摄的材料的对比度。',
        },
        {
          titre: '点击“整理材料包”',
          texte:
            'VellumPDF 会组装各项材料，添加封面和目录，设置书签，并且如果超出了门户的限制，会分档压缩，直到低于限制。',
        },
        {
          titre: '下载 PDF，并查看报告',
          texte: '报告会列出每一项已包含或缺失的材料、最终大小，以及是否进行了压缩或移除保护。',
        },
      ],
      note: '缺少必需的材料，会阻止生成，除非勾选“即使缺少材料，也照常生成”；需要打开密码的 PDF，必须先解除密码，工具绝不会去猜测。门户配置会引用一个官方页面及其查阅日期——如果规定在此之后可能发生了变化，请核实。',
    },
    pl: {
      titre: 'Jak zmontować dokumentację kandydatury, krok po kroku',
      intro:
        'To narzędzie zbiera kilka dokumentów w jeden plik PDF gotowy do oddania, ze stroną tytułową, spisem treści i zakładkami, dopasowany do wymagań szwajcarskiego portalu, jeśli go wybierzesz.',
      steps: [
        {
          titre: 'Wybierz, do czego montujesz tę dokumentację',
          texte: 'Kandydatura, stypendium, mieszkanie albo lista dowolna: wybór określa proponowane potem typowe dokumenty, obowiązkowe lub nie.',
        },
        {
          titre: 'Upuść dokumenty w kolejności prezentacji',
          texte:
            'Każde pole akceptuje plik PDF, zdjęcie (JPEG, PNG, WEBP) albo dokument Word, Excel lub PowerPoint; strzałki zmieniają kolejność listy, a „Dodaj dokument” uzupełnia zaproponowane szablony.',
        },
        {
          titre: 'Wybierz portal wysyłki, jeśli jeden z profili pasuje',
          texte:
            'Każdy profil pokazuje limit rozmiaru, znane wymagania i link do oficjalnej strony, na której zostały sprawdzone; „Limit niestandardowy” obejmuje portale, których nie ma na liście.',
        },
        {
          titre: 'Wypełnij tytuł i swoje imię i nazwisko, i w razie potrzeby włącz poprawę zdjęć',
          texte: 'Tytuł pojawia się na stronie tytułowej; poprawa czyści tło i zwiększa kontrast dokumentu sfotografowanego telefonem.',
        },
        {
          titre: 'Kliknij „Zmontuj dokumentację”',
          texte:
            'VellumPDF zbiera dokumenty, dodaje stronę tytułową i spis treści, umieszcza zakładki i, jeśli limit portalu zostanie przekroczony, kompresuje etapami, aż zmieści się poniżej niego.',
        },
        {
          titre: 'Pobierz plik PDF i przejrzyj raport',
          texte: 'Raport wymienia każdy dołączony lub brakujący dokument, rozmiar końcowy oraz czy doszło do kompresji lub usunięcia zabezpieczenia.',
        },
      ],
      note: 'Brakujący obowiązkowy dokument blokuje generowanie, chyba że zaznaczysz „Utwórz mimo brakujących dokumentów”; plik PDF wymagający hasła otwarcia trzeba najpierw odblokować, narzędzie nigdy go nie zgaduje. Profile portali podają oficjalną stronę i datę sprawdzenia — sprawdź ją, jeśli regulamin mógł się od tego czasu zmienić.',
    },
    tr: {
      titre: 'Bir başvuru dosyası adım adım nasıl oluşturulur',
      intro:
        'Bu araç, birden çok belgeyi kapak sayfası, içindekiler ve yer imleriyle teslime hazır tek bir PDF’te birleştirir; seçerseniz bir İsviçre portalının gereksinimlerine göre ayarlanır.',
      steps: [
        {
          titre: 'Bu dosyayı ne için hazırladığınızı seçin',
          texte: 'Başvuru, burs, konut veya serbest liste: seçiminiz, ardından önerilen zorunlu veya isteğe bağlı belge türlerini belirler.',
        },
        {
          titre: 'Belgeleri sunum sırasına göre bırakın',
          texte:
            'Her alan bir PDF, bir fotoğraf (JPEG, PNG, WEBP) veya bir Word, Excel ya da PowerPoint belgesi kabul eder; oklar listeyi yeniden sıralar, «Belge ekle» önerilen şablonları tamamlar.',
        },
        {
          titre: 'Profillerden biri uyuyorsa gönderim portalını seçin',
          texte:
            'Her profil boyut sınırını, bilinen gereksinimleri ve bunların alındığı resmi sayfaya bir bağlantıyı gösterir; «Özel sınır» listede olmayan portalleri kapsar.',
        },
        {
          titre: 'Başlığı ve adınızı girin, gerekirse fotoğraf iyileştirmeyi etkinleştirin',
          texte: 'Başlık kapak sayfasında görünür; iyileştirme, telefonla çekilmiş bir belgenin arka planını temizler ve kontrastını artırır.',
        },
        {
          titre: '«Dosyayı oluştur» düğmesine tıklayın',
          texte:
            'VellumPDF belgeleri birleştirir, kapak sayfasını ve içindekileri ekler, yer imlerini yerleştirir ve portal sınırı aşılırsa altına inene kadar kademeli olarak sıkıştırır.',
        },
        {
          titre: 'PDF’i indirin ve raporu gözden geçirin',
          texte: 'Rapor, dahil edilen veya eksik olan her belgeyi, nihai boyutu ve bir sıkıştırma ya da koruma kaldırma yapılıp yapılmadığını listeler.',
        },
      ],
      note: 'Zorunlu bir belgenin eksik olması, «Eksik belgelerle birlikte de oluştur» seçeneğini işaretlemediğiniz sürece oluşturmayı engeller; açma parolası gereken bir PDF önce kilidi açılmalıdır, araç bunu asla tahmin etmez. Portal profilleri resmi bir sayfa ve inceleme tarihi belirtir — o tarihten beri kural değişmiş olabileceğinden kontrol edin.',
    },
    id: {
      titre: 'Cara menyusun berkas lamaran, langkah demi langkah',
      intro:
        'Alat ini menggabungkan beberapa dokumen menjadi satu PDF siap diunggah, lengkap dengan halaman sampul, daftar isi, dan markah, disesuaikan dengan persyaratan portal Swiss jika Anda memilih salah satu.',
      steps: [
        {
          titre: 'Pilih untuk keperluan apa Anda menyusun berkas ini',
          texte:
            'Lamaran, beasiswa, perumahan, atau daftar bebas: pilihan ini menentukan dokumen standar yang ditawarkan selanjutnya, wajib atau tidak.',
        },
        {
          titre: 'Unggah dokumen sesuai urutan pengunggahan',
          texte:
            'Setiap kotak menerima PDF, foto (JPEG, PNG, WEBP), atau dokumen Word, Excel, atau PowerPoint; panah menyusun ulang daftar, dan «Tambahkan dokumen» melengkapi templat yang ditawarkan.',
        },
        {
          titre: 'Pilih portal unggahan, jika salah satu profil sesuai',
          texte:
            'Setiap profil menampilkan batas ukuran, persyaratan yang diketahui, dan tautan ke halaman resmi tempat persyaratan itu dicatat; «Batas kustom» mencakup portal yang tidak terdaftar.',
        },
        {
          titre: 'Lengkapi judul dan nama Anda, lalu aktifkan peningkatan foto jika perlu',
          texte:
            'Judul ditampilkan pada halaman sampul; peningkatan membersihkan latar dan meningkatkan kontras dokumen yang difoto dengan ponsel.',
        },
        {
          titre: 'Klik «Susun berkas»',
          texte:
            'VellumPDF menggabungkan dokumen, menambahkan halaman sampul dan daftar isi, memasang markah, dan, jika batas portal terlampaui, mengompresi secara bertahap hingga sesuai.',
        },
        {
          titre: 'Unduh PDF dan tinjau ulang laporannya',
          texte:
            'Laporan mendaftar setiap dokumen yang disertakan atau tidak ada, ukuran akhirnya, dan apakah kompresi atau penghapusan perlindungan telah dilakukan.',
        },
      ],
      note:
        'Dokumen wajib yang hilang memblokir pembuatan berkas, kecuali Anda mencentang «Buat meski ada dokumen yang hilang»; PDF yang memerlukan kata sandi pembuka harus dibuka kuncinya terlebih dahulu, alat ini tidak pernah menebaknya. Profil portal mengutip halaman resmi beserta tanggal pencatatannya — periksa kembali jika peraturan mungkin telah berubah sejak itu.',
    },
    nl: {
      titre: 'Hoe u een sollicitatiedossier samenstelt, stap voor stap',
      intro:
        'Deze tool voegt meerdere documenten samen tot één PDF, klaar om in te dienen, met titelpagina, inhoudsopgave en bladwijzers, afgestemd op de eisen van een Zwitsers portaal als u er een kiest.',
      steps: [
        {
          titre: 'Kies waarvoor u dit dossier samenstelt',
          texte:
            'Sollicitatie, studiebeurs, huisvesting of vrije lijst: de keuze bepaalt de standaarddocumenten die vervolgens worden voorgesteld, verplicht of niet.',
        },
        {
          titre: 'Sleep de documenten in de volgorde van indiening',
          texte:
            'Elk vak accepteert een PDF, een foto (JPEG, PNG, WEBP) of een Word-, Excel- of PowerPoint-document; de pijlen herordenen de lijst, en «Een document toevoegen» vult de voorgestelde modellen aan.',
        },
        {
          titre: 'Selecteer het indieningsportaal, als een van de profielen past',
          texte:
            'Elk profiel toont de groottelimiet, de bekende eisen en een link naar de officiële pagina waar deze zijn opgezocht; «Aangepaste limiet» dekt de portalen die niet in de lijst staan.',
        },
        {
          titre: 'Vul de titel en uw naam in, en activeer indien nodig de fotoverbetering',
          texte:
            'De titel verschijnt op de titelpagina; de verbetering reinigt de achtergrond en verhoogt het contrast van een met de telefoon gefotografeerd document.',
        },
        {
          titre: 'Klik op «Dossier samenstellen»',
          texte:
            'VellumPDF voegt de documenten samen, voegt de titelpagina en de inhoudsopgave toe, plaatst de bladwijzers en comprimeert, als de limiet van het portaal wordt overschreden, stapsgewijs totdat het eronder valt.',
        },
        {
          titre: 'Download de PDF en bekijk het rapport',
          texte:
            'Het rapport vermeldt elk opgenomen of ontbrekend document, de uiteindelijke grootte en of er een compressie of een verwijdering van beveiliging heeft plaatsgevonden.',
        },
      ],
      note:
        'Een ontbrekend verplicht document blokkeert het genereren, tenzij u «Toch genereren met ontbrekende documenten» aanvinkt; een PDF die een openingswachtwoord vereist, moet eerst worden ontgrendeld, de tool raadt het nooit. De portaalprofielen verwijzen naar een officiële pagina en de raadpleegdatum — controleer deze als de regelgeving sindsdien kan zijn gewijzigd.',
    },
    vi: {
      titre: 'Cách lắp ráp một bộ hồ sơ ứng tuyển, từng bước',
      intro:
        'Công cụ này gộp nhiều tài liệu thành một tệp PDF duy nhất sẵn sàng để nộp, kèm trang bìa, mục lục và dấu trang, được điều chỉnh theo yêu cầu của một cổng nộp hồ sơ Thụy Sĩ nếu bạn chọn một cổng.',
      steps: [
        {
          titre: 'Chọn mục đích bạn đang lắp ráp bộ hồ sơ này',
          texte: 'Ứng tuyển, học bổng, nhà ở hoặc danh sách tự do: lựa chọn này quyết định các tài liệu mẫu được đề xuất sau đó, dù bắt buộc hay không.',
        },
        {
          titre: 'Thả các tài liệu theo đúng thứ tự nộp',
          texte:
            'Mỗi ô chấp nhận một tệp PDF, một bức ảnh (JPEG, PNG, WEBP) hoặc một tài liệu Word, Excel hay PowerPoint; các mũi tên sắp xếp lại danh sách, và «Thêm một tài liệu» bổ sung ngoài các mẫu được đề xuất.',
        },
        {
          titre: 'Chọn cổng nộp hồ sơ, nếu một trong các hồ sơ mẫu phù hợp',
          texte:
            'Mỗi hồ sơ mẫu hiển thị giới hạn dung lượng, các yêu cầu đã biết và một liên kết đến trang chính thức nơi chúng được tham khảo; «Giới hạn tùy chỉnh» dùng cho các cổng không có trong danh sách.',
        },
        {
          titre: 'Điền tiêu đề và tên của bạn, và bật tính năng cải thiện ảnh nếu cần',
          texte: 'Tiêu đề hiển thị trên trang bìa; tính năng cải thiện làm sạch nền và tăng độ tương phản của một tài liệu chụp bằng điện thoại.',
        },
        {
          titre: 'Nhấp vào «Lắp ráp bộ hồ sơ»',
          texte:
            'VellumPDF gộp các tài liệu, thêm trang bìa và mục lục, đặt các dấu trang, và nếu vượt quá giới hạn của cổng nộp, sẽ nén dần từng bước cho đến khi nằm dưới giới hạn đó.',
        },
        {
          titre: 'Tải xuống tệp PDF và đọc lại bản tổng kết',
          texte: 'Bản tổng kết liệt kê từng tài liệu đã có hoặc còn thiếu, dung lượng cuối cùng, và liệu có việc nén hoặc gỡ bỏ bảo vệ nào đã diễn ra hay không.',
        },
      ],
      note: 'Một tài liệu bắt buộc còn thiếu sẽ chặn việc tạo hồ sơ, trừ khi bạn chọn «Vẫn tạo dù thiếu tài liệu»; một tệp PDF yêu cầu mật khẩu mở phải được mở khóa trước, công cụ không bao giờ đoán mật khẩu đó. Các hồ sơ mẫu của cổng nộp trích dẫn một trang chính thức và ngày tham khảo — hãy kiểm tra lại nếu quy định có thể đã thay đổi kể từ đó.',
    },
  },
}
