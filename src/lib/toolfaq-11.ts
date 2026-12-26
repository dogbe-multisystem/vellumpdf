import type { Lang } from './i18n'
import type { ToolFaqEntry } from './toolfaq-1'

export const toolFaq11: Record<string, Partial<Record<Lang, ToolFaqEntry[]>>> = {
  chaine: {
    fr: [
      {
        q: 'En quoi la chaîne de traitement diffère-t-elle du traitement par lots ?',
        a: 'Le traitement par lots applique une seule opération à plusieurs fichiers. La chaîne applique plusieurs opérations à la suite, dans l’ordre choisi (par exemple redresser, puis compresser, puis numéroter), à plusieurs fichiers en une seule fois.',
      },
      {
        q: 'La recette est-elle envoyée quelque part pour être réutilisée ?',
        a: 'Non. Elle est enregistrée dans le navigateur (stockage local de l’appareil). Pour la partager avec un collègue, exportez-la en petit fichier texte (.vellum-chaine.json) : c’est lui qui l’importe ensuite sur son propre poste, sans compte ni serveur intermédiaire.',
      },
      {
        q: 'Pourquoi « protéger » ne peut-il être que la dernière étape d’une recette ?',
        a: 'Un PDF chiffré ne peut plus être ouvert ni retraité sans son mot de passe. Placer une autre étape après « protéger » ferait donc systématiquement échouer le fichier : l’interface refuse cet ordre avant de lancer la recette.',
      },
      {
        q: 'Pourquoi PDF/A et « protéger » sont-ils incompatibles dans la même recette ?',
        a: 'La norme PDF/A interdit le chiffrement du document. Une recette qui contiendrait les deux étapes ne pourrait jamais aboutir : VellumPDF le signale à la composition plutôt que de laisser échouer chaque fichier au moment du traitement.',
      },
      {
        q: 'La reconnaissance de texte (OCR) fait-elle partie des étapes disponibles ?',
        a: 'Non, volontairement : l’OCR est coûteux en calcul, et l’appliquer page par page à des dizaines de fichiers dans une même recette dépasserait ce que la chaîne doit rester. Passez vos scans par l’outil de reconnaissance de texte dédié avant ou après la chaîne.',
      },
      {
        q: 'Qu’arrive-t-il si un fichier échoue au milieu de la recette ?',
        a: 'Le traitement de ce fichier s’arrête à l’étape en cause, qui est indiquée nommément à côté de son nom. Le fichier n’apparaît jamais parmi les réussites, même partiellement : seuls les fichiers qui ont traversé toute la recette entrent dans l’archive téléchargée.',
      },
    ],
    de: [
      {
        q: 'Worin unterscheidet sich die Verarbeitungskette von der Stapelverarbeitung?',
        a: 'Die Stapelverarbeitung wendet einen einzigen Vorgang auf mehrere Dateien an. Die Kette wendet mehrere Vorgänge nacheinander an, in der gewählten Reihenfolge (zum Beispiel ausrichten, dann komprimieren, dann nummerieren), auf mehrere Dateien gleichzeitig.',
      },
      {
        q: 'Wird das Rezept irgendwohin gesendet, um wiederverwendet zu werden?',
        a: 'Nein. Es wird im Browser gespeichert (lokaler Speicher des Geräts). Um es mit einer Kollegin zu teilen, exportieren Sie es als kleine Textdatei (.vellum-chaine.json): Diese wird dann auf dem anderen Gerät importiert, ohne Konto und ohne zwischengeschalteten Server.',
      },
      {
        q: 'Warum kann „Schützen“ nur der letzte Schritt eines Rezepts sein?',
        a: 'Ein verschlüsseltes PDF lässt sich ohne sein Passwort weder öffnen noch weiterverarbeiten. Ein weiterer Schritt nach „Schützen“ würde die Datei deshalb jedes Mal scheitern lassen: Die Oberfläche lehnt diese Reihenfolge ab, bevor das Rezept gestartet wird.',
      },
      {
        q: 'Warum sind PDF/A und „Schützen“ im selben Rezept unvereinbar?',
        a: 'Der PDF/A-Standard verbietet die Verschlüsselung des Dokuments. Ein Rezept mit beiden Schritten könnte nie gelingen: VellumPDF weist beim Zusammenstellen darauf hin, statt jede Datei erst bei der Verarbeitung scheitern zu lassen.',
      },
      {
        q: 'Gehört die Texterkennung (OCR) zu den verfügbaren Schritten?',
        a: 'Nein, bewusst nicht: OCR ist rechenintensiv, und sie Seite für Seite auf Dutzende Dateien in einem einzigen Rezept anzuwenden, würde den Rahmen der Kette sprengen. Lassen Sie Ihre Scans vor oder nach der Kette durch das eigene Texterkennungs-Werkzeug laufen.',
      },
      {
        q: 'Was passiert, wenn eine Datei mitten im Rezept scheitert?',
        a: 'Die Verarbeitung dieser Datei stoppt beim betroffenen Schritt, der namentlich neben ihrem Namen angezeigt wird. Die Datei erscheint nie unter den Erfolgen, auch nicht teilweise: Nur Dateien, die das gesamte Rezept durchlaufen haben, landen im heruntergeladenen Archiv.',
      },
    ],
    it: [
      {
        q: 'In cosa la catena di elaborazione si differenzia dall’elaborazione in blocco?',
        a: 'L’elaborazione in blocco applica una sola operazione a più file. La catena applica più operazioni in successione, nell’ordine scelto (ad esempio raddrizzare, poi comprimere, poi numerare), a più file in un colpo solo.',
      },
      {
        q: 'La ricetta viene inviata da qualche parte per essere riutilizzata?',
        a: 'No. Viene salvata nel browser (memoria locale del dispositivo). Per condividerla con un collega, la esporti come piccolo file di testo (.vellum-chaine.json): sarà lui a importarla poi sul proprio dispositivo, senza account né server intermedio.',
      },
      {
        q: 'Perché “proteggere” può essere solo l’ultimo passaggio di una ricetta?',
        a: 'Un PDF cifrato non può più essere aperto né rielaborato senza la sua password. Un altro passaggio dopo “proteggere” farebbe quindi fallire sistematicamente il file: l’interfaccia rifiuta questo ordine prima di avviare la ricetta.',
      },
      {
        q: 'Perché PDF/A e “proteggere” sono incompatibili nella stessa ricetta?',
        a: 'Lo standard PDF/A vieta la cifratura del documento. Una ricetta con entrambi i passaggi non potrebbe mai riuscire: VellumPDF lo segnala già in fase di composizione, invece di lasciare fallire ogni file al momento dell’elaborazione.',
      },
      {
        q: 'Il riconoscimento del testo (OCR) fa parte dei passaggi disponibili?',
        a: 'No, volutamente: l’OCR è costoso in termini di calcolo, e applicarlo pagina per pagina a decine di file nella stessa ricetta andrebbe oltre ciò che la catena deve restare. Faccia passare le Sue scansioni dallo strumento di riconoscimento del testo dedicato, prima o dopo la catena.',
      },
      {
        q: 'Cosa succede se un file fallisce a metà della ricetta?',
        a: 'L’elaborazione di quel file si ferma al passaggio responsabile, indicato nominalmente accanto al suo nome. Il file non compare mai tra i successi, nemmeno parzialmente: solo i file che hanno attraversato l’intera ricetta finiscono nell’archivio scaricato.',
      },
    ],
    en: [
      {
        q: 'How does the processing workflow differ from batch processing?',
        a: 'Batch processing applies a single operation to several files. The workflow applies several operations in sequence, in the chosen order (for example straighten, then compress, then number), to several files at once.',
      },
      {
        q: 'Is the recipe sent anywhere so it can be reused?',
        a: 'No. It is saved in the browser (the device’s local storage). To share it with a colleague, export it as a small text file (.vellum-chaine.json): they then import it on their own machine, with no account and no intermediate server.',
      },
      {
        q: 'Why can “Protect” only be the last step of a recipe?',
        a: 'An encrypted PDF can no longer be opened or reprocessed without its password. Any step placed after “Protect” would therefore always fail the file: the interface refuses that order before the recipe is run.',
      },
      {
        q: 'Why are PDF/A and “Protect” incompatible in the same recipe?',
        a: 'The PDF/A standard forbids encrypting the document. A recipe containing both steps could never succeed: VellumPDF flags this while the recipe is being composed, rather than letting every file fail during processing.',
      },
      {
        q: 'Is text recognition (OCR) one of the available steps?',
        a: 'No, deliberately not: OCR is computationally expensive, and running it page by page across dozens of files within one recipe would be out of proportion with what the workflow tool should stay. Run your scans through the dedicated text-recognition tool before or after the workflow.',
      },
      {
        q: 'What happens if a file fails partway through the recipe?',
        a: 'Processing of that file stops at the step responsible, named next to its filename. The file never appears among the successes, not even partially: only files that made it through the whole recipe go into the downloaded archive.',
      },
    ],
    es: [
      {
        q: '¿En qué se diferencia la cadena de procesamiento del procesamiento por lotes?',
        a: 'El procesamiento por lotes aplica una sola operación a varios archivos. La cadena aplica varias operaciones seguidas, en el orden elegido (por ejemplo, enderezar, luego comprimir, luego numerar), a varios archivos de una sola vez.',
      },
      {
        q: '¿La receta se envía a algún sitio para poder reutilizarse?',
        a: 'No. Se guarda en el navegador (almacenamiento local del dispositivo). Para compartirla con un colega, expórtela como un pequeño archivo de texto (.vellum-chaine.json): es él quien la importa después en su propio equipo, sin cuenta ni servidor intermediario.',
      },
      {
        q: '¿Por qué «proteger» solo puede ser el último paso de una receta?',
        a: 'Un PDF cifrado ya no se puede abrir ni volver a procesar sin su contraseña. Colocar otro paso después de «proteger» haría, por tanto, fallar sistemáticamente el archivo: la interfaz rechaza ese orden antes de iniciar la receta.',
      },
      {
        q: '¿Por qué PDF/A y «proteger» son incompatibles en la misma receta?',
        a: 'La norma PDF/A prohíbe el cifrado del documento. Una receta que contuviera ambos pasos nunca podría completarse: VellumPDF lo señala al componerla, en lugar de dejar que cada archivo falle en el momento del procesamiento.',
      },
      {
        q: '¿El reconocimiento de texto (OCR) forma parte de los pasos disponibles?',
        a: 'No, deliberadamente: el OCR es costoso en cálculo, y aplicarlo página por página a decenas de archivos dentro de una misma receta excedería lo que la cadena debe seguir siendo. Pase sus escaneos por la herramienta de reconocimiento de texto dedicada, antes o después de la cadena.',
      },
      {
        q: '¿Qué ocurre si un archivo falla a mitad de la receta?',
        a: 'El procesamiento de ese archivo se detiene en el paso responsable, indicado por su nombre junto al del archivo. El archivo nunca aparece entre los correctos, ni siquiera parcialmente: solo los archivos que han superado toda la receta entran en el archivo comprimido descargado.',
      },
    ],
    pt: [
      {
        q: 'Em que a cadeia de processamento difere do processamento em lote?',
        a: 'O processamento em lote aplica uma única operação a vários arquivos. A cadeia aplica várias operações em sequência, na ordem escolhida (por exemplo, endireitar, depois comprimir, depois numerar), a vários arquivos de uma só vez.',
      },
      {
        q: 'A receita é enviada a algum lugar para poder ser reutilizada?',
        a: 'Não. Ela é guardada no navegador (armazenamento local do dispositivo). Para compartilhá-la com um colega, exporte-a como um pequeno arquivo de texto (.vellum-chaine.json): é ele quem a importa depois no próprio computador, sem conta nem servidor intermediário.',
      },
      {
        q: 'Por que «proteger» só pode ser a última etapa de uma receta?',
        a: 'Um PDF criptografado não pode mais ser aberto nem processado de novo sem a senha dele. Colocar outra etapa depois de «proteger» faria, portanto, o arquivo falhar sistematicamente: a interface recusa essa ordem antes de iniciar a receta.',
      },
      {
        q: 'Por que PDF/A e «proteger» são incompatíveis na mesma receta?',
        a: 'A norma PDF/A proíbe a criptografia do documento. Uma receta que contivesse as duas etapas nunca poderia ser concluída: o VellumPDF aponta isso na hora de montá-la, em vez de deixar cada arquivo falhar no momento do processamento.',
      },
      {
        q: 'O reconhecimento de texto (OCR) faz parte das etapas disponíveis?',
        a: 'Não, de propósito: o OCR é pesado em cálculo, e aplicá-lo página por página a dezenas de arquivos dentro de uma mesma receta iria além do que a cadeia deve continuar sendo. Passe as suas digitalizações pela ferramenta de reconhecimento de texto dedicada, antes ou depois da cadeia.',
      },
      {
        q: 'O que acontece se um arquivo falhar no meio da receta?',
        a: 'O processamento desse arquivo para na etapa responsável, indicada pelo nome ao lado do nome do arquivo. O arquivo nunca aparece entre os corretos, nem mesmo parcialmente: só os arquivos que passaram por toda a receta entram no arquivo compactado baixado.',
      },
    ],
    hi: [
      {
        q: 'प्रोसेसिंग चेन बैच प्रोसेसिंग से कैसे अलग है?',
        a: 'बैच प्रोसेसिंग एक ही क्रिया को कई फ़ाइलों पर लागू करती है। चेन कई क्रियाओं को चुने हुए क्रम में एक के बाद एक लागू करती है (जैसे पहले सीधा करना, फिर कंप्रेस करना, फिर पृष्ठ संख्या डालना), और यह कई फ़ाइलों पर एक ही बार में होता है।',
      },
      {
        q: 'क्या रेसिपी दोबारा इस्तेमाल के लिए कहीं भेजी जाती है?',
        a: 'नहीं। वह ब्राउज़र में (डिवाइस के स्थानीय स्टोरेज में) सहेजी जाती है। किसी सहकर्मी के साथ साझा करने के लिए उसे एक छोटी टेक्स्ट फ़ाइल (.vellum-chaine.json) के रूप में एक्सपोर्ट करें: फिर वह उसे अपने कंप्यूटर पर इंपोर्ट करता है, बिना खाते और बिना किसी बीच के सर्वर के।',
      },
      {
        q: '“सुरक्षित करें” रेसिपी का आख़िरी चरण ही क्यों हो सकता है?',
        a: 'एन्क्रिप्टेड PDF अपने पासवर्ड के बिना न खोली जा सकती है, न दोबारा प्रोसेस की जा सकती है। “सुरक्षित करें” के बाद कोई और चरण रखने से फ़ाइल हर बार विफल होगी: इसलिए रेसिपी शुरू करने से पहले ही इंटरफ़ेस यह क्रम अस्वीकार कर देता है।',
      },
      {
        q: 'एक ही रेसिपी में PDF/A और “सुरक्षित करें” साथ क्यों नहीं चल सकते?',
        a: 'PDF/A मानक दस्तावेज़ के एन्क्रिप्शन को मना करता है। जिस रेसिपी में दोनों चरण हों, वह कभी पूरी नहीं हो सकती: VellumPDF इसे रेसिपी बनाते समय ही बता देता है, बजाय इसके कि प्रोसेसिंग के समय हर फ़ाइल को विफल होने दे।',
      },
      {
        q: 'क्या टेक्स्ट पहचान (OCR) उपलब्ध चरणों में शामिल है?',
        a: 'नहीं, जानबूझकर: OCR में गणना बहुत लगती है, और एक ही रेसिपी में दर्जनों फ़ाइलों पर पृष्ठ-दर-पृष्ठ इसे लागू करना चेन के दायरे से बाहर चला जाएगा। अपने स्कैन को चेन से पहले या बाद में समर्पित टेक्स्ट पहचान टूल से गुज़ारें।',
      },
      {
        q: 'अगर रेसिपी के बीच में कोई फ़ाइल विफल हो जाए तो क्या होता है?',
        a: 'उस फ़ाइल की प्रोसेसिंग उसी चरण पर रुक जाती है जिसमें गड़बड़ी हुई, जिसका नाम फ़ाइल के नाम के बगल में बताया जाता है। फ़ाइल कभी, आंशिक रूप से भी, सफल फ़ाइलों में नहीं गिनी जाती: डाउनलोड होने वाली आर्काइव में सिर्फ़ वही फ़ाइलें आती हैं जो पूरी रेसिपी से गुज़री हैं।',
      },
    ],
    ar: [
      {
        q: 'بماذا تختلف سلسلة المعالجة عن المعالجة الدفعية؟',
        a: 'تطبّق المعالجة الدفعية عملية واحدة على عدة ملفات. أما السلسلة فتطبّق عدة عمليات متتالية، بالترتيب المختار (مثلًا تصحيح الاتجاه، ثم الضغط، ثم الترقيم)، على عدة ملفات دفعة واحدة.',
      },
      {
        q: 'هل تُرسل الوصفة إلى مكان ما لإعادة استخدامها؟',
        a: 'لا. تُحفظ في المتصفح (التخزين المحلي للجهاز). ولمشاركتها مع زميل، صدّرها في ملف نصي صغير (.vellum-chaine.json): وهو الذي يستورده بعد ذلك على جهازه، دون حساب ودون خادم وسيط.',
      },
      {
        q: 'لماذا لا يمكن أن تكون «الحماية» إلا الخطوة الأخيرة في وصفة؟',
        a: 'لا يمكن فتح ملف PDF المشفّر ولا إعادة معالجته من دون كلمة مروره. فوضع خطوة أخرى بعد «الحماية» سيجعل الملف يفشل دائمًا: وترفض الواجهة هذا الترتيب قبل تشغيل الوصفة.',
      },
      {
        q: 'لماذا يتعارض PDF/A و«الحماية» في الوصفة نفسها؟',
        a: 'يمنع معيار PDF/A تشفير المستند. ووصفة تحتوي على الخطوتين لن تنجح أبدًا: ويشير VellumPDF إلى ذلك عند التركيب بدل ترك كل ملف يفشل لحظة المعالجة.',
      },
      {
        q: 'هل التعرّف على النص (OCR) من الخطوات المتاحة؟',
        a: 'لا، عن قصد: فـOCR مكلف في الحساب، وتطبيقه صفحة بصفحة على عشرات الملفات في وصفة واحدة يتجاوز ما ينبغي أن تبقى عليه السلسلة. مرّر مسوحاتك الضوئية على أداة التعرّف على النص المخصصة قبل السلسلة أو بعدها.',
      },
      {
        q: 'ماذا يحدث إذا فشل ملف في منتصف الوصفة؟',
        a: 'تتوقف معالجة هذا الملف عند الخطوة المعنية، التي تُذكر بالاسم بجانب اسمه. ولا يظهر الملف أبدًا بين الناجحين، حتى جزئيًا: ولا يدخل الأرشيف المنزَّل إلا الملفات التي اجتازت الوصفة كلها.',
      },
    ],
    th: [
      {
        q: 'สายการประมวลผลต่างจากการประมวลผลเป็นชุดอย่างไร',
        a: 'การประมวลผลเป็นชุดใช้การดำเนินการเดียวกับหลายไฟล์ ส่วนสายการประมวลผลใช้หลายการดำเนินการต่อเนื่องกันตามลำดับที่เลือก (เช่น ปรับให้ตรง แล้วบีบอัด แล้วใส่เลขหน้า) กับหลายไฟล์ในครั้งเดียว',
      },
      {
        q: 'สูตรถูกส่งไปที่ไหนเพื่อนำกลับมาใช้หรือไม่',
        a: 'ไม่ สูตรบันทึกไว้ในเบราว์เซอร์ (พื้นที่จัดเก็บในเครื่องของอุปกรณ์) หากต้องการแชร์กับเพื่อนร่วมงาน ให้ส่งออกเป็นไฟล์ข้อความเล็ก ๆ (.vellum-chaine.json) แล้วเพื่อนร่วมงานนำเข้าบนเครื่องของตนเอง โดยไม่ต้องมีบัญชีหรือเซิร์ฟเวอร์ตัวกลาง',
      },
      {
        q: 'ทำไม “ป้องกัน” จึงเป็นได้เฉพาะขั้นตอนสุดท้ายของสูตร',
        a: 'PDF ที่เข้ารหัสแล้วเปิดหรือประมวลผลต่อไม่ได้หากไม่มีรหัสผ่าน การวางขั้นตอนอื่นไว้หลัง “ป้องกัน” จึงทำให้ไฟล์ล้มเหลวทุกครั้ง อินเทอร์เฟซจึงปฏิเสธลำดับนี้ก่อนเริ่มสูตร',
      },
      {
        q: 'ทำไม PDF/A กับ “ป้องกัน” จึงใช้ร่วมกันในสูตรเดียวไม่ได้',
        a: 'มาตรฐาน PDF/A ห้ามการเข้ารหัสเอกสาร สูตรที่มีทั้งสองขั้นตอนจะสำเร็จไม่ได้เลย VellumPDF จึงแจ้งตั้งแต่ตอนประกอบสูตร แทนที่จะปล่อยให้แต่ละไฟล์ล้มเหลวตอนประมวลผล',
      },
      {
        q: 'การรู้จำข้อความ (OCR) เป็นหนึ่งในขั้นตอนที่มีให้หรือไม่',
        a: 'ไม่ โดยตั้งใจ เพราะ OCR ใช้การคำนวณมาก และการใช้ทีละหน้ากับไฟล์หลายสิบไฟล์ในสูตรเดียวเกินกว่าที่สายการประมวลผลควรเป็น โปรดนำภาพสแกนของคุณไปผ่านเครื่องมือรู้จำข้อความโดยเฉพาะ ก่อนหรือหลังสายการประมวลผล',
      },
      {
        q: 'จะเกิดอะไรขึ้นหากไฟล์ล้มเหลวกลางสูตร',
        a: 'การประมวลผลไฟล์นั้นหยุดที่ขั้นตอนที่เกี่ยวข้อง ซึ่งระบุชื่อไว้ข้างชื่อไฟล์ ไฟล์นั้นไม่เคยปรากฏอยู่ในรายการที่สำเร็จ แม้เพียงบางส่วน มีเพียงไฟล์ที่ผ่านทั้งสูตรเท่านั้นที่เข้าไปอยู่ในไฟล์เก็บถาวรที่ดาวน์โหลด',
      },
    ],
    ja: [
      {
        q: '処理チェーンは、バッチ処理と何が違いますか？',
        a: 'バッチ処理は、複数のファイルに、1つの操作を適用します。チェーンは、選んだ順序で複数の操作（たとえば、傾き補正、次に圧縮、次にページ番号）を、複数のファイルに一度に適用します。',
      },
      {
        q: 'レシピは、再利用するために、どこかに送られますか？',
        a: 'いいえ。ブラウザー（デバイスのローカルストレージ）に保存されます。同僚と共有するには、小さなテキストファイル（.vellum-chaine.json）として書き出してください。同僚が、自分のパソコンで読み込みます。アカウントも、中継のサーバーも要りません。',
      },
      {
        q: 'レシピの中で、「保護」が最後の工程にしかできないのは、なぜですか？',
        a: '暗号化されたPDFは、そのパスワードなしには、もう開くことも、再び処理することもできません。「保護」のあとに別の工程を置くと、ファイルが必ず失敗するので、画面は、レシピを始める前に、その順序を拒否します。',
      },
      {
        q: 'PDF/Aと「保護」が、同じレシピで両立しないのは、なぜですか？',
        a: 'PDF/A規格は、ドキュメントの暗号化を禁じています。この2つの工程を含むレシピは、決して完了できません。VellumPDFは、各ファイルが処理の時点で失敗するのに任せるのではなく、レシピを組み立てるときに、それを指摘します。',
      },
      {
        q: '文字認識（OCR）は、使える工程に含まれますか？',
        a: 'いいえ。意図的にです。OCRは計算量が大きく、1つのレシピの中で、数十個のファイルに、ページごとに適用することは、チェーンがあるべき範囲を超えてしまいます。スキャンした書類は、チェーンの前後どちらかで、専用の文字認識ツールに通してください。',
      },
      {
        q: 'レシピの途中で、ファイルが失敗すると、どうなりますか？',
        a: 'そのファイルの処理は、原因となった工程で止まり、ファイル名の横に、工程の名前が示されます。そのファイルが、成功したものに混じることは、一部であっても、ありません。ダウンロードする圧縮ファイルに入るのは、レシピのすべてを通ったファイルだけです。',
      },
    ],
    uk: [
      {
        q: 'Чим ланцюг обробки відрізняється від пакетної обробки?',
        a: 'Пакетна обробка застосовує одну операцію до кількох файлів. Ланцюг застосовує кілька операцій поспіль, у обраному порядку (наприклад, вирівняти, потім стиснути, потім пронумерувати), до кількох файлів за один раз.',
      },
      {
        q: 'Чи рецепт кудись надсилається, щоб його повторно використати?',
        a: 'Ні. Він зберігається в браузері (локальне сховище пристрою). Щоб поділитися ним із колегою, експортуйте його в невеликий текстовий файл (.vellum-chaine.json): потім колега імпортує його на власному компʼютері, без облікового запису й без проміжного сервера.',
      },
      {
        q: 'Чому «захистити» може бути лише останнім кроком рецепта?',
        a: 'Зашифрований PDF більше не можна ні відкрити, ні обробити без його пароля. Тому розміщення іншого кроку після «захистити» систематично призводило б до невдачі файлу: інтерфейс відхиляє такий порядок до запуску рецепта.',
      },
      {
        q: 'Чому PDF/A і «захистити» несумісні в одному рецепті?',
        a: 'Стандарт PDF/A забороняє шифрування документа. Рецепт, що містив би обидва кроки, ніколи не міг би завершитися: VellumPDF повідомляє про це під час складання, а не дозволяє кожному файлу зазнати невдачі в момент обробки.',
      },
      {
        q: 'Чи розпізнавання тексту (OCR) входить до доступних кроків?',
        a: 'Ні, свідомо: OCR затратне в обчисленнях, і застосовувати його сторінка за сторінкою до десятків файлів в одному рецепті виходило б за межі того, чим ланцюг має залишатися. Пропустіть Ваші скани через окремий інструмент розпізнавання тексту до або після ланцюга.',
      },
      {
        q: 'Що буде, якщо файл зазнає невдачі посеред рецепта?',
        a: 'Обробка цього файлу зупиняється на відповідному кроці, який указується поіменно поруч із його імʼям. Файл ніколи не зʼявляється серед успішних, навіть частково: до завантаженого архіву потрапляють лише файли, що пройшли весь рецепт.',
      },
    ],
    ko: [
      {
        q: '처리 체인은 일괄 처리와 무엇이 다른가요?',
        a: '일괄 처리는 여러 파일에 하나의 작업을 적용합니다. 체인은 여러 파일에 여러 작업을 선택한 순서대로(예: 방향 바로잡기, 그다음 압축, 그다음 번호 매기기) 한 번에 적용합니다.',
      },
      {
        q: '레시피를 다시 쓰기 위해 어딘가로 전송되나요?',
        a: '아니요. 레시피는 브라우저(기기의 로컬 저장소)에 보관됩니다. 동료와 공유하려면 작은 텍스트 파일(.vellum-chaine.json)로 내보내세요. 동료가 자신의 컴퓨터에서 가져오며, 계정도 중간 서버도 필요 없습니다.',
      },
      {
        q: '레시피에서 「보호」는 왜 마지막 단계여야 하나요?',
        a: '암호화된 PDF는 비밀번호 없이는 더 이상 열거나 다시 처리할 수 없습니다. 따라서 「보호」 뒤에 다른 단계를 두면 파일이 항상 실패합니다. 인터페이스는 레시피를 시작하기 전에 이런 순서를 거부합니다.',
      },
      {
        q: '같은 레시피에서 PDF/A와 「보호」를 함께 쓸 수 없는 이유는 무엇인가요?',
        a: 'PDF/A 표준은 문서의 암호화를 금지하기 때문입니다. 두 단계를 모두 담은 레시피는 끝까지 실행될 수 없습니다. VellumPDF는 각 파일이 처리 시점에 실패하도록 두는 대신, 레시피를 구성하는 순간에 이를 알려 줍니다.',
      },
      {
        q: '텍스트 인식(OCR)도 사용할 수 있는 단계에 포함되나요?',
        a: '아니요, 일부러 제외했습니다. OCR은 계산량이 많아, 하나의 레시피 안에서 수십 개의 파일에 페이지별로 적용하면 체인이 지켜야 할 범위를 넘어섭니다. 스캔한 문서는 체인의 앞이나 뒤에서 전용 텍스트 인식 도구로 처리하세요.',
      },
      {
        q: '레시피 도중에 파일 하나가 실패하면 어떻게 되나요?',
        a: '해당 파일의 처리는 책임이 있는 단계에서 중단되며, 파일 이름 옆에 단계 이름이 표시됩니다. 파일은 성공한 파일들 사이에 나타나지 않으며, 부분적으로도 나타나지 않습니다. 레시피 전체를 통과한 파일만 내려받는 ZIP 파일에 들어갑니다.',
      },
    ],
    ru: [
      {
        q: 'Чем цепочка обработки отличается от пакетной обработки?',
        a: 'Пакетная обработка применяет одну операцию к нескольким файлам. Цепочка применяет несколько операций подряд, в выбранном порядке (например, выровнять, затем сжать, затем пронумеровать), к нескольким файлам за один раз.',
      },
      {
        q: 'Отправляется ли рецепт куда-либо для повторного использования?',
        a: 'Нет. Он сохраняется в браузере (локальное хранилище устройства). Чтобы поделиться им с коллегой, экспортируйте его в небольшой текстовый файл (.vellum-chaine.json): коллега затем сам импортирует его на своём компьютере, без аккаунта и без промежуточного сервера.',
      },
      {
        q: 'Почему «защитить» может быть только последним шагом рецепта?',
        a: 'Зашифрованный PDF больше нельзя открыть или обработать без его пароля. Поэтому любой другой шаг после «защитить» систематически приводил бы файл к ошибке: интерфейс отклоняет такой порядок до запуска рецепта.',
      },
      {
        q: 'Почему PDF/A и «защитить» несовместимы в одном рецепте?',
        a: 'Стандарт PDF/A запрещает шифрование документа. Рецепт, содержащий оба шага, никогда не мог бы завершиться: VellumPDF сообщает об этом при составлении, а не позволяет каждому файлу завершиться ошибкой в момент обработки.',
      },
      {
        q: 'Входит ли распознавание текста (OCR) в число доступных шагов?',
        a: 'Нет, намеренно: OCR требует больших вычислений, а применять его постранично к десяткам файлов в одном рецепте выходило бы за рамки того, чем должна оставаться цепочка. Пропускайте сканы через отдельный инструмент распознавания текста до или после цепочки.',
      },
      {
        q: 'Что будет, если файл завершится ошибкой посреди рецепта?',
        a: 'Обработка этого файла останавливается на соответствующем шаге, который указывается поимённо рядом с его именем. Файл никогда не попадает в число успешных, даже частично: в скачиваемый архив входят только файлы, прошедшие весь рецепт.',
      },
    ],
    zh: [
      {
        q: '处理流程与批量处理有什么区别？',
        a: '批量处理是把一种操作，应用到多个文件上。处理流程则是把多种操作，按所选的顺序（例如先校正，再压缩，再编页码）依次应用，并一次性针对多个文件。',
      },
      {
        q: '配方会被发送到什么地方，以便重复使用吗？',
        a: '不会。它保存在浏览器中（设备的本地存储）。如果要与同事分享，请把它导出为一个小的文本文件（.vellum-chaine.json）：随后由他在自己的电脑上导入，无需账号，也没有中间服务器。',
      },
      {
        q: '为什么“密码保护”只能是配方的最后一步？',
        a: '加密后的 PDF，没有密码，就不能再被打开，也不能再被处理。如果在“密码保护”之后再放别的步骤，文件就必然失败：界面会在运行配方之前，拒绝这样的顺序。',
      },
      {
        q: '为什么在同一个配方中，PDF/A 与“密码保护”互不兼容？',
        a: 'PDF/A 标准禁止对文档加密。同时包含这两个步骤的配方，永远无法成功：VellumPDF 会在组合时就指出这一点，而不是让每个文件在处理时都失败。',
      },
      {
        q: '文字识别（OCR）属于可用的步骤之一吗？',
        a: '不属于，这是有意为之：OCR 的计算成本很高，而在同一个配方中，对几十个文件逐页应用它，会超出处理流程应有的定位。请在处理流程之前或之后，把您的扫描件交给专门的文字识别工具处理。',
      },
      {
        q: '如果有个文件在配方中途失败了，会怎样？',
        a: '该文件的处理会在出问题的那一步停止，并在其名称旁点名指出这一步。这个文件绝不会出现在成功的文件之列，哪怕是部分成功：只有走完整个配方的文件，才会进入下载的压缩包。',
      },
    ],
    pl: [
      {
        q: 'Czym łańcuch przetwarzania różni się od przetwarzania wsadowego?',
        a: 'Przetwarzanie wsadowe stosuje jedną operację do kilku plików. Łańcuch stosuje kilka operacji po kolei, w wybranej kolejności (na przykład wyprostuj, potem skompresuj, potem ponumeruj), do kilku plików naraz.',
      },
      {
        q: 'Czy przepis jest gdzieś wysyłany, aby móc go ponownie wykorzystać?',
        a: 'Nie. Jest zapisywany w przeglądarce (lokalna pamięć urządzenia). Aby udostępnić go koledze, wyeksportuj go jako mały plik tekstowy (.vellum-chaine.json): to on jest potem importowany na innym komputerze, bez konta ani pośredniego serwera.',
      },
      {
        q: 'Dlaczego „zabezpiecz” może być tylko ostatnim krokiem przepisu?',
        a: 'Zaszyfrowanego pliku PDF nie da się już otworzyć ani ponownie przetworzyć bez hasła. Umieszczenie innego kroku po „zabezpiecz” sprawiłoby więc, że plik systematycznie by zawodził: interfejs odrzuca taką kolejność, zanim przepis się rozpocznie.',
      },
      {
        q: 'Dlaczego PDF/A i „zabezpiecz” są niekompatybilne w tym samym przepisie?',
        a: 'Norma PDF/A zabrania szyfrowania dokumentu. Przepis zawierający oba kroki nigdy nie mógłby zostać ukończony: VellumPDF wskazuje to w momencie układania przepisu, zamiast pozwolić każdemu plikowi zawieść w chwili przetwarzania.',
      },
      {
        q: 'Czy rozpoznawanie tekstu (OCR) jest jednym z dostępnych kroków?',
        a: 'Nie, celowo: OCR jest obliczeniowo ciężkie, a stosowanie go strona po stronie do dziesiątek plików w ramach jednego przepisu wykraczałoby poza to, czym łańcuch ma pozostać. Przepuść swoje skany przez dedykowane narzędzie rozpoznawania tekstu, przed łańcuchem albo po nim.',
      },
      {
        q: 'Co się dzieje, jeśli plik zawiedzie w trakcie przepisu?',
        a: 'Przetwarzanie tego pliku zatrzymuje się na odpowiedzialnym kroku, wskazanym nazwą obok nazwy pliku. Plik nigdy nie pojawia się wśród poprawnych, nawet częściowo: do pobranego spakowanego pliku trafiają tylko pliki, które przeszły cały przepis.',
      },
    ],
    tr: [
      {
        q: 'İşleme zinciri toplu işlemeden nasıl farklıdır?',
        a: 'Toplu işleme, birden çok dosyaya tek bir işlem uygular. Zincir ise, tek seferde birden çok dosyaya, seçilen sırayla (örneğin önce düzelt, sonra sıkıştır, sonra numaralandır) birden çok işlemi art arda uygular.',
      },
      {
        q: 'Yeniden kullanılabilmesi için tarif bir yere mi gönderiliyor?',
        a: 'Hayır. Tarayıcıda (cihazın yerel deposunda) kaydedilir. Bir meslektaşla paylaşmak için, onu küçük bir metin dosyası (.vellum-chaine.json) olarak dışa aktarın: ardından bunu kendi cihazında, hesapsız ve aracı bir sunucu olmadan içe aktarır.',
      },
      {
        q: '«Koru» neden bir tarifin yalnızca son adımı olabilir?',
        a: 'Şifrelenmiş bir PDF, parolası olmadan artık açılamaz veya yeniden işlenemez. «Koru»dan sonra başka bir adım yerleştirmek bu nedenle dosyayı her zaman başarısız kılardı: arayüz, tarif çalıştırılmadan önce bu sırayı reddeder.',
      },
      {
        q: 'PDF/A ve «Koru» neden aynı tarifte uyumsuz?',
        a: 'PDF/A standardı belgenin şifrelenmesini yasaklar. Her iki adımı da içeren bir tarif hiçbir zaman başarılı olamaz: VellumPDF bunu, her dosyanın işleme sırasında başarısız olmasına izin vermek yerine, tarif oluşturulurken bildirir.',
      },
      {
        q: 'Metin tanıma (OCR) kullanılabilir adımlardan biri mi?',
        a: 'Hayır, bilinçli olarak: OCR hesaplama açısından maliyetlidir ve aynı tarif içinde onlarca dosyada sayfa sayfa çalıştırmak, zincir aracının kalması gereken sınırı aşardı. Taramalarınızı zincirden önce veya sonra özel metin tanıma aracından geçirin.',
      },
      {
        q: 'Tarifin ortasında bir dosya başarısız olursa ne olur?',
        a: 'O dosyanın işlenmesi, adının yanında adıyla belirtilen sorumlu adımda durur. Dosya, kısmen bile olsa, hiçbir zaman başarılı olanlar arasında görünmez: yalnızca tarifin tamamından geçen dosyalar indirilen arşive girer.',
      },
    ],
    id: [
      {
        q: 'Apa perbedaan rantai pemrosesan dengan pemrosesan massal?',
        a: 'Pemrosesan massal menerapkan satu operasi tunggal ke beberapa berkas. Rantai pemrosesan menerapkan beberapa operasi berturut-turut, sesuai urutan yang Anda pilih (misalnya meluruskan, lalu mengompres, lalu memberi nomor halaman), ke beberapa berkas sekaligus.',
      },
      {
        q: 'Apakah resep dikirim ke suatu tempat agar bisa digunakan kembali?',
        a: 'Tidak. Resep disimpan di peramban (penyimpanan lokal perangkat). Untuk membagikannya kepada rekan kerja, ekspor sebagai berkas teks kecil (.vellum-chaine.json): rekan Anda kemudian mengimpornya di perangkatnya sendiri, tanpa akun maupun server perantara.',
      },
      {
        q: 'Mengapa «lindungi» hanya boleh menjadi langkah terakhir dalam sebuah resep?',
        a: 'PDF yang dienkripsi tidak dapat lagi dibuka atau diproses ulang tanpa kata sandinya. Menempatkan langkah lain setelah «lindungi» akan selalu membuat berkas gagal: antarmuka menolak urutan tersebut sebelum resep dijalankan.',
      },
      {
        q: 'Mengapa PDF/A dan «lindungi» tidak dapat digabungkan dalam resep yang sama?',
        a: 'Standar PDF/A melarang enkripsi dokumen. Resep yang berisi kedua langkah tersebut tidak akan pernah berhasil: VellumPDF menandainya saat resep disusun, alih-alih membiarkan setiap berkas gagal pada saat pemrosesan.',
      },
      {
        q: 'Apakah pengenalan teks (OCR) termasuk salah satu langkah yang tersedia?',
        a: 'Tidak, dan ini disengaja: OCR membutuhkan komputasi yang berat, dan menerapkannya halaman demi halaman ke puluhan berkas dalam satu resep akan melampaui batas yang seharusnya dipertahankan oleh rantai pemrosesan ini. Jalankan hasil pindai Anda melalui alat pengenalan teks khusus sebelum atau sesudah rantai pemrosesan.',
      },
      {
        q: 'Apa yang terjadi jika sebuah berkas gagal di tengah resep?',
        a: 'Pemrosesan berkas tersebut berhenti pada langkah yang menyebabkan kegagalan, yang disebutkan namanya di samping nama berkas. Berkas itu tidak akan pernah muncul di antara yang berhasil, bahkan sebagian pun tidak: hanya berkas yang berhasil melewati seluruh resep yang masuk ke dalam arsip yang diunduh.',
      },
    ],
    nl: [
      {
        q: 'Waarin verschilt de verwerkingsketen van batchverwerking?',
        a: 'Batchverwerking past één enkele bewerking toe op meerdere bestanden. De keten past meerdere bewerkingen na elkaar toe, in de gekozen volgorde (bijvoorbeeld rechttrekken, dan comprimeren, dan nummeren), op meerdere bestanden tegelijk.',
      },
      {
        q: 'Wordt het recept ergens naartoe verstuurd zodat het opnieuw kan worden gebruikt?',
        a: 'Nee. Het wordt bewaard in de browser (lokale opslag van het apparaat). Om het met een collega te delen, exporteert u het als een klein tekstbestand (.vellum-chaine.json): dat bestand wordt daarna op de eigen computer geïmporteerd, zonder account en zonder tussenliggende server.',
      },
      {
        q: 'Waarom kan “beveiligen” alleen de laatste stap van een recept zijn?',
        a: 'Een versleutelde PDF kan niet meer worden geopend of opnieuw verwerkt zonder het bijbehorende wachtwoord. Nog een stap na “beveiligen” toevoegen zou het bestand dus systematisch laten mislukken: de interface weigert deze volgorde al voordat het recept wordt gestart.',
      },
      {
        q: 'Waarom zijn PDF/A en “beveiligen” onverenigbaar in hetzelfde recept?',
        a: 'De PDF/A-norm verbiedt versleuteling van het document. Een recept met beide stappen zou nooit kunnen worden voltooid: VellumPDF wijst hier al op bij het samenstellen ervan, in plaats van elk bestand tijdens de verwerking te laten mislukken.',
      },
      {
        q: 'Maakt tekstherkenning (OCR) deel uit van de beschikbare stappen?',
        a: 'Nee, met opzet: OCR is rekenintensief, en het pagina voor pagina toepassen op tientallen bestanden binnen hetzelfde recept zou verder gaan dan wat de keten moet blijven. Laat uw scans eerst door de aparte tool voor tekstherkenning gaan, vóór of na de keten.',
      },
      {
        q: 'Wat gebeurt er als een bestand halverwege het recept mislukt?',
        a: 'De verwerking van dat bestand stopt bij de verantwoordelijke stap, aangegeven met de naam ervan naast de bestandsnaam. Het bestand verschijnt nooit tussen de geslaagde bestanden, ook niet gedeeltelijk: alleen bestanden die het hele recept hebben doorlopen, komen in het gedownloade zip-bestand terecht.',
      },
    ],
    vi: [
      {
        q: 'Chuỗi xử lý khác gì so với xử lý hàng loạt?',
        a: 'Xử lý hàng loạt áp dụng một thao tác duy nhất cho nhiều tệp. Chuỗi xử lý áp dụng nhiều thao tác liên tiếp, theo thứ tự đã chọn (ví dụ: làm thẳng, rồi nén, rồi đánh số), cho nhiều tệp cùng một lúc.',
      },
      {
        q: 'Công thức có được gửi đi đâu để dùng lại không?',
        a: 'Không. Nó được lưu trong trình duyệt (bộ nhớ cục bộ của thiết bị). Để chia sẻ với đồng nghiệp, hãy xuất nó thành một tệp văn bản nhỏ (.vellum-chaine.json): chính họ sẽ nhập tệp đó vào máy của mình, không cần tài khoản cũng không qua máy chủ trung gian.',
      },
      {
        q: 'Vì sao «bảo vệ» chỉ có thể là bước cuối cùng của một công thức?',
        a: 'Một tệp PDF đã mã hóa không thể mở hay xử lý tiếp nếu không có mật khẩu. Vì vậy, đặt thêm một bước sau «bảo vệ» sẽ luôn khiến tệp thất bại: giao diện từ chối thứ tự đó trước khi công thức được chạy.',
      },
      {
        q: 'Vì sao PDF/A và «bảo vệ» không thể cùng có mặt trong một công thức?',
        a: 'Chuẩn PDF/A cấm mã hóa tài liệu. Một công thức chứa cả hai bước này sẽ không bao giờ thành công: VellumPDF báo điều đó ngay khi bạn soạn công thức, thay vì để mỗi tệp thất bại vào lúc xử lý.',
      },
      {
        q: 'Nhận dạng ký tự (OCR) có phải là một trong các bước có sẵn không?',
        a: 'Không, đây là điều có chủ đích: OCR tốn nhiều tài nguyên tính toán, và áp dụng nó theo từng trang cho hàng chục tệp trong cùng một công thức sẽ vượt quá những gì chuỗi xử lý nên giữ ở mức đó. Hãy cho các bản scan của bạn đi qua công cụ nhận dạng ký tự chuyên dụng, trước hoặc sau chuỗi xử lý.',
      },
      {
        q: 'Điều gì xảy ra nếu một tệp thất bại giữa chừng công thức?',
        a: 'Việc xử lý tệp đó dừng lại ở bước gây lỗi, được nêu tên ngay cạnh tên tệp. Tệp đó không bao giờ xuất hiện trong danh sách thành công, dù chỉ một phần: chỉ những tệp đã đi hết toàn bộ công thức mới được đưa vào tệp nén tải xuống.',
      },
    ],
  },
}
