import type { StepsParOutil } from './toolsteps-types'
/**
 * Modes d'emploi, fichier 8 : nettoyer-texte-ia
 * — ajouté le 26.10.2026. Voir `toolsteps-types.ts` pour la règle de rédaction.
 */
export const toolSteps8: StepsParOutil = {
  'nettoyer-texte-ia': {
    fr: {
      titre: 'Comment nettoyer un texte copié depuis ChatGPT, étape par étape',
      intro: 'Le texte collé, ou le fichier .txt ou .md, est analysé dans votre navigateur : rien n’est envoyé.',
      steps: [
        {
          titre: 'Collez le texte ou déposez un fichier',
          texte: 'Collez la réponse de ChatGPT, Claude, Gemini ou Copilot dans « Texte à nettoyer », ou déposez un fichier .txt ou .md.',
        },
        {
          titre: 'Cliquez sur « Nettoyer le texte »',
          texte: 'VellumPDF relève les caractères invisibles, les espaces spéciales, les lettres sosies, les restes de Markdown, les renvois de sources, les traceurs de liens et les phrases du chatbot.',
        },
        {
          titre: 'Vérifiez les corrections',
          texte: 'Dans « Corrections techniques », chaque famille se déplie. Décochez une ligne pour annuler une correction : le texte nettoyé se met à jour aussitôt.',
        },
        {
          titre: 'Relisez les indices surlignés',
          texte: 'Les « Indices de style » signalent des tournures fréquentes chez les IA. Reformulez celles qui ne vous ressemblent pas : ce ne sont pas des fautes.',
        },
        {
          titre: 'Copiez ou téléchargez le résultat',
          texte: '« Copier le texte » le place dans le presse-papiers ; « Télécharger (.txt) » l’enregistre dans un fichier texte.',
        },
      ],
      note: 'L’outil ne dit pas si un texte a été écrit par une IA et ne promet pas de tromper un détecteur : il retire des traces techniques et montre des tournures à revoir.',
    },
    de: {
      titre: 'Von ChatGPT kopierten Text bereinigen: Schritt für Schritt',
      intro: 'Der eingefügte Text oder die .txt- oder .md-Datei wird in Ihrem Browser analysiert: Nichts wird hochgeladen.',
      steps: [
        {
          titre: 'Fügen Sie den Text ein oder legen Sie eine Datei ab',
          texte: 'Fügen Sie die Antwort von ChatGPT, Claude, Gemini oder Copilot in «Zu bereinigender Text» ein, oder legen Sie eine .txt- oder .md-Datei ab.',
        },
        {
          titre: 'Klicken Sie auf «Text bereinigen»',
          texte: 'VellumPDF findet unsichtbare Zeichen, Sonderleerzeichen, verwechselbare Buchstaben, Markdown-Reste, Quellenverweise, Link-Tracker und Chatbot-Sätze.',
        },
        {
          titre: 'Prüfen Sie die Korrekturen',
          texte: 'Unter «Technische Korrekturen» lässt sich jede Gruppe aufklappen. Entfernen Sie das Häkchen einer Zeile, um die Korrektur rückgängig zu machen: Der bereinigte Text passt sich sofort an.',
        },
        {
          titre: 'Lesen Sie die markierten Hinweise',
          texte: 'Die «Stilhinweise» zeigen Wendungen, die bei KI häufig sind. Formulieren Sie jene um, die nicht nach Ihnen klingen: Fehler sind es nicht.',
        },
        {
          titre: 'Kopieren oder laden Sie das Ergebnis herunter',
          texte: '«Text kopieren» legt es in die Zwischenablage; «Herunterladen (.txt)» speichert es als Textdatei.',
        },
      ],
      note: 'Das Werkzeug sagt nicht, ob ein Text von einer KI stammt, und verspricht nicht, einen Detektor zu täuschen: Es entfernt technische Spuren und zeigt Wendungen, die eine Überarbeitung lohnen.',
    },
    it: {
      titre: 'Come pulire un testo copiato da ChatGPT, passo dopo passo',
      intro: 'Il testo incollato, o il file .txt o .md, viene analizzato nel Suo browser: nulla viene inviato.',
      steps: [
        {
          titre: 'Incolli il testo o depositi un file',
          texte: 'Incolli la risposta di ChatGPT, Claude, Gemini o Copilot in «Testo da pulire», oppure depositi un file .txt o .md.',
        },
        {
          titre: 'Clicchi su «Pulire il testo»',
          texte: 'VellumPDF individua caratteri invisibili, spazi speciali, lettere sosia, resti di Markdown, rimandi a fonti, tracciatori dei link e frasi del chatbot.',
        },
        {
          titre: 'Verifichi le correzioni',
          texte: 'In «Correzioni tecniche» ogni gruppo si apre. Tolga la spunta a una riga per annullare la correzione: il testo pulito si aggiorna subito.',
        },
        {
          titre: 'Rilegga gli indizi evidenziati',
          texte: 'Gli «Indizi di stile» segnalano formule frequenti nelle IA. Riformuli quelle che non Le somigliano: non sono errori.',
        },
        {
          titre: 'Copi o scarichi il risultato',
          texte: '«Copiare il testo» lo mette negli appunti; «Scaricare (.txt)» lo salva in un file di testo.',
        },
      ],
      note: 'Lo strumento non dice se un testo è stato scritto da un’IA e non promette di ingannare un rilevatore: toglie tracce tecniche e mostra formule da rivedere.',
    },
    en: {
      titre: 'How to clean text copied from ChatGPT, step by step',
      intro: 'The pasted text, or the .txt or .md file, is analysed in your browser: nothing is uploaded.',
      steps: [
        {
          titre: 'Paste the text or drop a file',
          texte: 'Paste the answer from ChatGPT, Claude, Gemini or Copilot into “Text to clean”, or drop a .txt or .md file.',
        },
        {
          titre: 'Click “Clean the text”',
          texte: 'VellumPDF finds invisible characters, special spaces, look-alike letters, leftover Markdown, source markers, link trackers and chatbot phrases.',
        },
        {
          titre: 'Check the fixes',
          texte: 'Under “Technical fixes”, each group can be expanded. Untick a line to undo that fix: the cleaned text updates at once.',
        },
        {
          titre: 'Reread the highlighted hints',
          texte: '“Style hints” flag phrasing that is common in AI output. Rephrase the ones that don’t sound like you: they are not mistakes.',
        },
        {
          titre: 'Copy or download the result',
          texte: '“Copy text” puts it on the clipboard; “Download (.txt)” saves it as a text file.',
        },
      ],
      note: 'The tool does not say whether a text was written by AI and does not promise to fool a detector: it removes technical traces and shows phrasing worth revising.',
    },
    es: {
      titre: 'Cómo limpiar un texto copiado de ChatGPT, paso a paso',
      intro: 'El texto pegado, o el archivo .txt o .md, se analiza en su navegador: no se envía nada.',
      steps: [
        {
          titre: 'Pegue el texto o suelte un archivo',
          texte: 'Pegue la respuesta de ChatGPT, Claude, Gemini o Copilot en «Texto que limpiar», o suelte un archivo .txt o .md.',
        },
        {
          titre: 'Haga clic en «Limpiar el texto»',
          texte: 'VellumPDF detecta los caracteres invisibles, los espacios especiales, las letras parecidas, los restos de Markdown, las referencias a fuentes, los rastreadores de enlaces y las frases del chatbot.',
        },
        {
          titre: 'Revise las correcciones',
          texte: 'En «Correcciones técnicas», cada familia se despliega. Desmarque una línea para deshacer una corrección: el texto limpio se actualiza al instante.',
        },
        {
          titre: 'Relea los indicios resaltados',
          texte: 'Los «Indicios de estilo» señalan expresiones frecuentes en las IA. Reformule las que no le representen: no son errores.',
        },
        {
          titre: 'Copie o descargue el resultado',
          texte: '«Copiar el texto» lo coloca en el portapapeles; «Descargar (.txt)» lo guarda en un archivo de texto.',
        },
      ],
      note: 'La herramienta no dice si un texto lo ha escrito una IA ni promete engañar a un detector: quita huellas técnicas y muestra expresiones que conviene revisar.',
    },
    pt: {
      titre: 'Como limpar um texto copiado do ChatGPT, passo a passo',
      intro: 'O texto colado, ou o arquivo .txt ou .md, é analisado no seu navegador: nada é enviado.',
      steps: [
        {
          titre: 'Cole o texto ou solte um arquivo',
          texte: 'Cole a resposta do ChatGPT, do Claude, do Gemini ou do Copilot em «Texto a limpar», ou solte um arquivo .txt ou .md.',
        },
        {
          titre: 'Clique em «Limpar o texto»',
          texte: 'O VellumPDF identifica os caracteres invisíveis, os espaços especiais, as letras parecidas, os restos de Markdown, as referências a fontes, os rastreadores de links e as frases do chatbot.',
        },
        {
          titre: 'Confira as correções',
          texte: 'Em «Correções técnicas», cada família se expande. Desmarque uma linha para desfazer uma correção: o texto limpo é atualizado na hora.',
        },
        {
          titre: 'Releia os indícios destacados',
          texte: 'Os «Indícios de estilo» apontam construções frequentes nas IAs. Reformule as que não combinam com você: não são erros.',
        },
        {
          titre: 'Copie ou baixe o resultado',
          texte: '«Copiar o texto» o coloca na área de transferência; «Baixar (.txt)» o salva em um arquivo de texto.',
        },
      ],
      note: 'A ferramenta não diz se um texto foi escrito por uma IA e não promete enganar um detector: ela remove vestígios técnicos e mostra construções que vale a pena revisar.',
    },
    hi: {
      titre: 'ChatGPT से कॉपी किया टेक्स्ट कैसे साफ़ करें, चरण-दर-चरण',
      intro: 'पेस्ट किया गया टेक्स्ट, या .txt या .md फ़ाइल, आपके ब्राउज़र में जाँची जाती है: कुछ भी भेजा नहीं जाता।',
      steps: [
        {
          titre: 'टेक्स्ट पेस्ट करें या फ़ाइल छोड़ें',
          texte: 'ChatGPT, Claude, Gemini या Copilot का उत्तर “साफ़ करने के लिए टेक्स्ट” में पेस्ट करें, या .txt या .md फ़ाइल छोड़ें।',
        },
        {
          titre: '“टेक्स्ट साफ़ करें” पर क्लिक करें',
          texte: 'VellumPDF अदृश्य अक्षर, विशेष स्पेस, हमशक्ल अक्षर, बचा हुआ Markdown, स्रोत-संकेत, लिंक ट्रैकर और चैटबॉट के वाक्य ढूँढ़ता है।',
        },
        {
          titre: 'सुधार जाँचें',
          texte: '“तकनीकी सुधार” में हर समूह खोला जा सकता है। किसी पंक्ति का चेक हटाने से वह सुधार वापस हो जाता है: साफ़ किया हुआ टेक्स्ट तुरंत अपडेट हो जाता है।',
        },
        {
          titre: 'हाइलाइट किए संकेत दोबारा पढ़ें',
          texte: '“शैली संकेत” AI आउटपुट में आम वाक्यांश बताते हैं। जो आपकी अपनी शैली जैसे न लगें, उन्हें दोबारा लिखें: ये गलतियाँ नहीं हैं।',
        },
        {
          titre: 'नतीजा कॉपी या डाउनलोड करें',
          texte: '“टेक्स्ट कॉपी करें” उसे क्लिपबोर्ड में रखता है; “डाउनलोड करें (.txt)” उसे टेक्स्ट फ़ाइल में सहेजता है।',
        },
      ],
      note: 'यह टूल नहीं बताता कि टेक्स्ट AI ने लिखा है या नहीं, और डिटेक्टर को चकमा देने का वादा नहीं करता: यह तकनीकी निशान हटाता है और ऐसे वाक्यांश दिखाता है जिन्हें दोबारा देखना ठीक रहेगा।',
    },
    ar: {
      titre: 'كيف تنظّف نصًا منسوخًا من ChatGPT، خطوة بخطوة',
      intro: 'يُحلَّل النص الملصوق، أو ملف .txt أو .md، في متصفحك: لا يُرسل شيء.',
      steps: [
        {
          titre: 'الصق النص أو أفلت ملفًا',
          texte: 'الصق إجابة ChatGPT أو Claude أو Gemini أو Copilot في «النص المراد تنظيفه»، أو أفلت ملف .txt أو .md.',
        },
        {
          titre: 'انقر على «تنظيف النص»',
          texte: 'يرصد VellumPDF الأحرف غير المرئية، والمسافات الخاصة، والأحرف المشابهة، وبقايا Markdown، وإحالات المصادر، ومتتبّعات الروابط، وعبارات روبوت الدردشة.',
        },
        {
          titre: 'راجع التصحيحات',
          texte: 'في «تصحيحات تقنية» يمكن فتح كل مجموعة. ألغِ تحديد سطر للتراجع عن تصحيحه: يُحدَّث النص المنظَّف فورًا.',
        },
        {
          titre: 'أعد قراءة التلميحات المظلَّلة',
          texte: 'تشير «تلميحات الأسلوب» إلى صياغات شائعة لدى الذكاء الاصطناعي. أعد صياغة ما لا يشبهك منها: فهي ليست أخطاء.',
        },
        {
          titre: 'انسخ النتيجة أو نزّلها',
          texte: '«نسخ النص» يضعه في الحافظة؛ و«تنزيل (.txt)» يحفظه في ملف نصي.',
        },
      ],
      note: 'لا تقول الأداة إن كان النص مكتوبًا بالذكاء الاصطناعي، ولا تعد بخداع أي كاشف: فهي تزيل آثارًا تقنية وتُظهر صياغات تستحق المراجعة.',
    },
    th: {
      titre: 'วิธีล้างข้อความที่คัดลอกมาจาก ChatGPT ทีละขั้นตอน',
      intro: 'ข้อความที่วาง หรือไฟล์ .txt หรือ .md จะถูกวิเคราะห์ในเบราว์เซอร์ของคุณ ไม่มีการส่งข้อมูลออกไป',
      steps: [
        {
          titre: 'วางข้อความหรือวางไฟล์',
          texte: 'วางคำตอบจาก ChatGPT, Claude, Gemini หรือ Copilot ลงใน “ข้อความที่จะล้าง” หรือวางไฟล์ .txt หรือ .md',
        },
        {
          titre: 'คลิก “ล้างข้อความ”',
          texte: 'VellumPDF จะหาอักขระที่มองไม่เห็น ช่องว่างพิเศษ ตัวอักษรหน้าตาเหมือนกัน Markdown ที่หลงเหลือ เครื่องหมายแหล่งที่มา ตัวติดตามในลิงก์ และประโยคของแชตบอต',
        },
        {
          titre: 'ตรวจสอบการแก้ไข',
          texte: 'ใน “การแก้ไขทางเทคนิค” แต่ละกลุ่มสามารถขยายดูได้ เอาเครื่องหมายถูกของบรรทัดออกเพื่อยกเลิกการแก้ไขนั้น ข้อความที่ล้างแล้วจะอัปเดตทันที',
        },
        {
          titre: 'อ่านคำใบ้ที่ไฮไลต์อีกครั้ง',
          texte: '“คำใบ้เรื่องสไตล์” ชี้สำนวนที่พบบ่อยในผลลัพธ์ของ AI ลองเรียบเรียงใหม่ในส่วนที่ไม่เหมือนสำนวนของคุณ เพราะสิ่งเหล่านี้ไม่ใช่ข้อผิดพลาด',
        },
        {
          titre: 'คัดลอกหรือดาวน์โหลดผลลัพธ์',
          texte: '“คัดลอกข้อความ” นำผลลัพธ์ไปไว้ในคลิปบอร์ด ส่วน “ดาวน์โหลด (.txt)” บันทึกเป็นไฟล์ข้อความ',
        },
      ],
      note: 'เครื่องมือนี้ไม่บอกว่าข้อความเขียนโดย AI หรือไม่ และไม่สัญญาว่าจะหลอกตัวตรวจจับได้ แต่นำร่องรอยทางเทคนิคออกและแสดงสำนวนที่ควรทบทวน',
    },
    ja: {
      titre: 'ChatGPTからコピーしたテキストをクリーンアップする手順',
      intro: '貼り付けたテキストや.txt・.mdファイルは、ブラウザーの中で解析されます。何も送信されません。',
      steps: [
        {
          titre: 'テキストを貼り付けるか、ファイルをドロップする',
          texte: 'ChatGPT、Claude、Gemini、Copilotの回答を「クリーンアップするテキスト」に貼り付けるか、.txtまたは.mdファイルをドロップします。',
        },
        {
          titre: '「テキストをクリーンアップ」をクリックする',
          texte: 'VellumPDFが、不可視文字、特殊スペース、見た目が似た文字、残ったMarkdown、出典表記、リンクのトラッカー、チャットボットの定型文を見つけます。',
        },
        {
          titre: '修正内容を確認する',
          texte: '「技術的な修正」では、グループごとに開くことができます。チェックを外すとその修正が取り消され、クリーンアップしたテキストはすぐに更新されます。',
        },
        {
          titre: 'ハイライトされたヒントを読み直す',
          texte: '「スタイルのヒント」は、AIの出力に多い言い回しを示します。自分らしくないと感じるものは、言い換えてください。誤りではありません。',
        },
        {
          titre: '結果をコピーするかダウンロードする',
          texte: '「テキストをコピー」でクリップボードに入り、「ダウンロード（.txt）」でテキストファイルとして保存されます。',
        },
      ],
      note: 'このツールは、テキストがAIによって書かれたかどうかを判定せず、検出器を欺けるとも約束しません。技術的な痕跡を取り除き、見直すとよい言い回しを示すだけです。',
    },
    uk: {
      titre: 'Як очистити текст, скопійований із ChatGPT, крок за кроком',
      intro: 'Вставлений текст або файл .txt чи .md аналізується у Вашому браузері: нічого не надсилається.',
      steps: [
        {
          titre: 'Вставте текст або перетягніть файл',
          texte: 'Вставте відповідь ChatGPT, Claude, Gemini чи Copilot у поле «Текст для очищення» або перетягніть файл .txt чи .md.',
        },
        {
          titre: 'Натисніть «Очистити текст»',
          texte: 'VellumPDF знаходить невидимі символи, спеціальні пробіли, літери-двійники, залишки Markdown, посилання на джерела, трекери в посиланнях і фрази чат-бота.',
        },
        {
          titre: 'Перевірте виправлення',
          texte: 'У розділі «Технічні виправлення» кожну групу можна розгорнути. Зніміть прапорець із рядка, щоб скасувати виправлення: очищений текст оновиться одразу.',
        },
        {
          titre: 'Перечитайте підсвічені підказки',
          texte: '«Підказки щодо стилю» вказують на звороти, часті в ШІ. Перефразуйте ті, що звучать не як Ви: це не помилки.',
        },
        {
          titre: 'Скопіюйте або завантажте результат',
          texte: '«Копіювати текст» поміщає його в буфер обміну; «Завантажити (.txt)» зберігає його в текстовий файл.',
        },
      ],
      note: 'Інструмент не каже, чи текст написав ШІ, і не обіцяє обдурити детектор: він прибирає технічні сліди й показує звороти, які варто переглянути.',
    },
    ko: {
      titre: 'ChatGPT에서 복사한 텍스트를 정리하는 방법, 단계별 안내',
      intro: '붙여넣은 텍스트나 .txt, .md 파일은 브라우저 안에서 분석됩니다. 아무것도 전송되지 않습니다.',
      steps: [
        {
          titre: '텍스트를 붙여넣거나 파일을 놓으세요',
          texte: 'ChatGPT, Claude, Gemini, Copilot의 답변을 「정리할 텍스트」에 붙여넣거나, .txt 또는 .md 파일을 놓으세요.',
        },
        {
          titre: '「텍스트 정리」를 클릭하세요',
          texte: 'VellumPDF가 보이지 않는 문자, 특수 공백, 모양이 비슷한 문자, 남은 Markdown, 출처 표시, 링크 추적 정보, 챗봇의 상투적인 문구를 찾아냅니다.',
        },
        {
          titre: '수정 내용을 확인하세요',
          texte: '「기술적 수정」에서는 그룹마다 펼쳐 볼 수 있습니다. 줄의 체크를 해제하면 그 수정이 취소되며, 정리한 텍스트는 즉시 갱신됩니다.',
        },
        {
          titre: '강조된 힌트를 다시 읽어 보세요',
          texte: '「스타일 힌트」는 AI 결과물에 흔한 표현을 알려 줍니다. 자신의 말투 같지 않은 표현은 바꿔 쓰세요. 잘못된 것이 아닙니다.',
        },
        {
          titre: '결과를 복사하거나 다운로드하세요',
          texte: '「텍스트 복사」는 결과를 클립보드에 넣고, 「다운로드(.txt)」는 텍스트 파일로 저장합니다.',
        },
      ],
      note: '이 도구는 텍스트를 AI가 썼는지 알려 주지 않으며, 검사기를 속일 수 있다고 약속하지도 않습니다. 기술적인 흔적을 제거하고 다시 살펴볼 만한 표현을 보여 줄 뿐입니다.',
    },
    ru: {
      titre: 'Как очистить текст, скопированный из ChatGPT, шаг за шагом',
      intro: 'Вставленный текст или файл .txt или .md анализируется в вашем браузере: ничего не отправляется.',
      steps: [
        {
          titre: 'Вставьте текст или перетащите файл',
          texte: 'Вставьте ответ ChatGPT, Claude, Gemini или Copilot в поле «Текст для очистки» или перетащите файл .txt или .md.',
        },
        {
          titre: 'Нажмите «Очистить текст»',
          texte: 'VellumPDF находит невидимые символы, особые пробелы, буквы-двойники, остатки Markdown, отсылки к источникам, трекеры в ссылках и фразы чат-бота.',
        },
        {
          titre: 'Проверьте исправления',
          texte: 'В разделе «Технические исправления» каждую группу можно развернуть. Снимите флажок со строки, чтобы отменить исправление: очищенный текст обновится сразу.',
        },
        {
          titre: 'Перечитайте подсвеченные подсказки',
          texte: '«Подсказки по стилю» указывают на обороты, частые у ИИ. Перефразируйте те, что звучат не как вы: это не ошибки.',
        },
        {
          titre: 'Скопируйте или скачайте результат',
          texte: '«Копировать текст» помещает его в буфер обмена; «Скачать (.txt)» сохраняет его в текстовый файл.',
        },
      ],
      note: 'Инструмент не говорит, написан ли текст ИИ, и не обещает обмануть детектор: он убирает технические следы и показывает обороты, которые стоит пересмотреть.',
    },
    zh: {
      titre: '如何清理从 ChatGPT 复制的文本，一步一步来',
      intro: '粘贴的文本，或 .txt、.md 文件，会在您的浏览器中分析：不会上传任何内容。',
      steps: [
        {
          titre: '粘贴文本或放入文件',
          texte: '把 ChatGPT、Claude、Gemini 或 Copilot 的回答粘贴到“待清理的文本”中，或放入 .txt 或 .md 文件。',
        },
        {
          titre: '点击“清理文本”',
          texte: 'VellumPDF 会找出不可见字符、特殊空格、形近字母、残留的 Markdown、来源标记、链接追踪参数和聊天机器人的套话。',
        },
        {
          titre: '检查修正内容',
          texte: '在“技术修正”中，每一类都可以展开。取消勾选某一行即可撤销该处修正：清理后的文本会立即更新。',
        },
        {
          titre: '重读高亮的提示',
          texte: '“风格提示”会标出 AI 输出中常见的表述。把不像您自己说话的地方改写一下：这些并不是错误。',
        },
        {
          titre: '复制或下载结果',
          texte: '“复制文本”会把结果放入剪贴板；“下载 (.txt)”会把它保存为文本文件。',
        },
      ],
      note: '这个工具不会判断文本是不是 AI 写的，也不承诺能骗过检测器：它只是清除技术痕迹，并指出值得修改的表述。',
    },
    pl: {
      titre: 'Jak wyczyścić tekst skopiowany z ChatGPT, krok po kroku',
      intro: 'Wklejony tekst albo plik .txt lub .md jest analizowany w Twojej przeglądarce: nic nie jest wysyłane.',
      steps: [
        {
          titre: 'Wklej tekst albo upuść plik',
          texte: 'Wklej odpowiedź z ChatGPT, Claude, Gemini lub Copilota w polu „Tekst do wyczyszczenia” albo upuść plik .txt lub .md.',
        },
        {
          titre: 'Kliknij „Wyczyść tekst”',
          texte: 'VellumPDF wykrywa niewidoczne znaki, spacje specjalne, litery-sobowtóry, resztki Markdown, odwołania do źródeł, znaczniki śledzące w linkach i zdania chatbota.',
        },
        {
          titre: 'Sprawdź poprawki',
          texte: 'W sekcji „Poprawki techniczne” każdą grupę można rozwinąć. Odznacz wiersz, aby cofnąć poprawkę: wyczyszczony tekst aktualizuje się natychmiast.',
        },
        {
          titre: 'Przeczytaj podświetlone wskazówki',
          texte: '„Wskazówki stylistyczne” wskazują sformułowania częste u AI. Przeformułuj te, które nie brzmią jak Ty: to nie są błędy.',
        },
        {
          titre: 'Skopiuj lub pobierz wynik',
          texte: '„Kopiuj tekst” umieszcza go w schowku; „Pobierz (.txt)” zapisuje go w pliku tekstowym.',
        },
      ],
      note: 'Narzędzie nie mówi, czy tekst napisała AI, i nie obiecuje oszukać detektora: usuwa ślady techniczne i pokazuje sformułowania do ponownego przejrzenia.',
    },
    tr: {
      titre: 'ChatGPT’den kopyalanan bir metin nasıl temizlenir, adım adım',
      intro: 'Yapıştırılan metin veya .txt ya da .md dosyası tarayıcınızda çözümlenir: hiçbir şey gönderilmez.',
      steps: [
        {
          titre: 'Metni yapıştırın veya bir dosya bırakın',
          texte: 'ChatGPT, Claude, Gemini veya Copilot yanıtını «Temizlenecek metin» alanına yapıştırın ya da bir .txt veya .md dosyası bırakın.',
        },
        {
          titre: '«Metni temizle» düğmesine tıklayın',
          texte: 'VellumPDF görünmez karakterleri, özel boşlukları, benzer görünümlü harfleri, artık Markdown işaretlerini, kaynak göndermelerini, bağlantı izleyicilerini ve sohbet robotu cümlelerini bulur.',
        },
        {
          titre: 'Düzeltmeleri kontrol edin',
          texte: '«Teknik düzeltmeler» altında her grup açılabilir. Bir düzeltmeyi geri almak için satırın işaretini kaldırın: temizlenen metin hemen güncellenir.',
        },
        {
          titre: 'Vurgulanan ipuçlarını yeniden okuyun',
          texte: '«Üslup ipuçları», yapay zekâda sık görülen kalıpları gösterir. Size benzemeyenleri yeniden ifade edin: bunlar hata değildir.',
        },
        {
          titre: 'Sonucu kopyalayın veya indirin',
          texte: '«Metni kopyala» sonucu panoya yerleştirir; «İndir (.txt)» onu bir metin dosyasına kaydeder.',
        },
      ],
      note: 'Araç, bir metnin yapay zekâ tarafından yazılıp yazılmadığını söylemez ve bir dedektörü kandırmayı vaat etmez: teknik izleri kaldırır ve gözden geçirilecek kalıpları gösterir.',
    },
    id: {
      titre: 'Cara membersihkan teks yang disalin dari ChatGPT, langkah demi langkah',
      intro: 'Teks yang ditempel, atau berkas .txt atau .md, dianalisis di peramban Anda: tidak ada yang dikirim.',
      steps: [
        {
          titre: 'Tempel teks atau letakkan berkas',
          texte: 'Tempel jawaban dari ChatGPT, Claude, Gemini, atau Copilot ke «Teks yang akan dibersihkan», atau letakkan berkas .txt atau .md.',
        },
        {
          titre: 'Klik «Bersihkan teks»',
          texte: 'VellumPDF menemukan karakter tak terlihat, spasi khusus, huruf serupa, sisa Markdown, rujukan sumber, pelacak tautan, dan kalimat chatbot.',
        },
        {
          titre: 'Periksa perbaikannya',
          texte: 'Di bawah «Perbaikan teknis», setiap kelompok dapat dibuka. Hapus centang pada satu baris untuk membatalkan perbaikan itu: teks yang sudah dibersihkan langsung diperbarui.',
        },
        {
          titre: 'Baca ulang petunjuk yang disorot',
          texte: '«Petunjuk gaya» menandai gaya bahasa yang sering muncul pada AI. Susun ulang yang terdengar tidak seperti Anda: itu bukan kesalahan.',
        },
        {
          titre: 'Salin atau unduh hasilnya',
          texte: '«Salin teks» menaruhnya di papan klip; «Unduh (.txt)» menyimpannya sebagai berkas teks.',
        },
      ],
      note: 'Alat ini tidak menyatakan apakah suatu teks ditulis oleh AI dan tidak menjanjikan dapat mengelabui detektor: alat ini menghapus jejak teknis dan menunjukkan gaya bahasa yang layak ditinjau ulang.',
    },
    nl: {
      titre: 'Hoe u een uit ChatGPT gekopieerde tekst opschoont, stap voor stap',
      intro: 'De geplakte tekst, of het .txt- of .md-bestand, wordt in uw browser geanalyseerd: er wordt niets verzonden.',
      steps: [
        {
          titre: 'Plak de tekst of sleep een bestand hierheen',
          texte: 'Plak het antwoord van ChatGPT, Claude, Gemini of Copilot in «Tekst om op te schonen», of sleep een .txt- of .md-bestand hierheen.',
        },
        {
          titre: 'Klik op «Tekst opschonen»',
          texte: 'VellumPDF vindt de onzichtbare tekens, speciale spaties, gelijkende letters, achtergebleven Markdown, bronverwijzingen, linktrackers en chatbotzinnen.',
        },
        {
          titre: 'Controleer de correcties',
          texte: 'Onder «Technische correcties» kan elke groep worden uitgeklapt. Vink een regel uit om een correctie ongedaan te maken: de opgeschoonde tekst wordt meteen bijgewerkt.',
        },
        {
          titre: 'Lees de gemarkeerde aanwijzingen na',
          texte: 'De «Stijlaanwijzingen» wijzen op formuleringen die vaak in AI-teksten voorkomen. Herformuleer de zinnen die niet bij u passen: het zijn geen fouten.',
        },
        {
          titre: 'Kopieer of download het resultaat',
          texte: '«Tekst kopiëren» zet het op het klembord; «Downloaden (.txt)» slaat het op in een tekstbestand.',
        },
      ],
      note: 'De tool zegt niet of een tekst door AI is geschreven en belooft niet een detector te misleiden: hij verwijdert technische sporen en toont formuleringen die u beter herziet.',
    },
    vi: {
      titre: 'Cách làm sạch văn bản sao chép từ ChatGPT, từng bước',
      intro: 'Văn bản đã dán, hoặc tệp .txt hay .md, được phân tích trong trình duyệt của bạn: không có gì được gửi đi.',
      steps: [
        {
          titre: 'Dán văn bản hoặc thả tệp',
          texte: 'Dán câu trả lời của ChatGPT, Claude, Gemini hoặc Copilot vào «Văn bản cần làm sạch», hoặc thả một tệp .txt hay .md.',
        },
        {
          titre: 'Nhấp vào «Làm sạch văn bản»',
          texte: 'VellumPDF tìm ra các ký tự vô hình, khoảng trắng đặc biệt, chữ cái giống hệt, phần Markdown còn sót, tham chiếu nguồn, mã theo dõi trong liên kết và câu của chatbot.',
        },
        {
          titre: 'Kiểm tra các chỉnh sửa',
          texte: 'Trong «Chỉnh sửa kỹ thuật», mỗi nhóm có thể mở rộng. Bỏ chọn một dòng để hoàn tác chỉnh sửa đó: văn bản đã làm sạch được cập nhật ngay.',
        },
        {
          titre: 'Đọc lại các gợi ý được tô sáng',
          texte: '«Gợi ý văn phong» chỉ ra những cách diễn đạt thường gặp ở AI. Hãy viết lại những câu nghe không giống bạn: đó không phải là lỗi.',
        },
        {
          titre: 'Sao chép hoặc tải xuống kết quả',
          texte: '«Sao chép văn bản» đặt nó vào bộ nhớ tạm; «Tải xuống (.txt)» lưu nó thành một tệp văn bản.',
        },
      ],
      note: 'Công cụ không cho biết một văn bản có do AI viết hay không và không hứa sẽ qua mặt công cụ phát hiện: nó loại bỏ các dấu vết kỹ thuật và chỉ ra những cách diễn đạt đáng xem lại.',
    },
  },
}
