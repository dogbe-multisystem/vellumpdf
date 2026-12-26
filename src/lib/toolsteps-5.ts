import type { StepsParOutil } from './toolsteps-types'

/**
 * Modes d'emploi, fichier 5 (ajouté après le découpage initial en 4 pour ne
 * pas rouvrir les gros fichiers existants). Voir `toolsteps-types.ts` pour la
 * règle de rédaction.
 *
 * Groupe de ce fichier : transfert-appareils.
 */
export const toolSteps5: StepsParOutil = {
  'transfert-appareils': {
    fr: {
      titre: 'Comment transférer un fichier d’un appareil à l’autre, étape par étape',
      intro:
        'Les deux appareils se connectent directement l’un à l’autre (WebRTC) grâce à un code QR ; le fichier ne passe jamais par un serveur.',
      steps: [
        {
          titre: 'Affichez le code QR sur un appareil',
          texte:
            'Cliquez sur « Afficher le code QR ». Une invitation chiffrée est déposée sur le relais de mise en relation de VellumPDF, valable cinq minutes.',
        },
        {
          titre: 'Lisez le code avec l’autre appareil',
          texte:
            'L’appareil photo suffit : le lien ouvre directement la page, récupère l’invitation, puis efface la clé de la barre d’adresse une fois utilisée.',
        },
        {
          titre: 'Attendez la connexion directe',
          texte:
            'Chaque appareil demande son adresse publique à un serveur STUN, puis les deux s’échangent leurs adresses par le relais chiffré et établissent une connexion WebRTC directe. Faute de serveur de relais du trafic (TURN), certains réseaux d’entreprise ou mobiles bloquent cette étape ; le même Wi-Fi passe presque toujours.',
        },
        {
          titre: 'Déposez les fichiers à envoyer',
          texte:
            'Une fois « Les deux appareils sont connectés » affiché, glissez ou choisissez les fichiers ; ils partent par morceaux de 16 Ko directement vers l’autre appareil, dans les deux sens à la fois si besoin.',
        },
        {
          titre: 'Vérifiez et enregistrez le fichier reçu',
          texte:
            'À la fin du transfert, l’empreinte SHA-256 recalculée confirme que le fichier est intact ; le bouton « Enregistrer » n’apparaît qu’une fois cette vérification faite.',
        },
      ],
      note: 'Le témoin affiché en bas de page indique le nombre de requêtes envoyées au relais et leur poids chiffré : les fichiers eux-mêmes, eux, n’en font partie pour aucun octet.',
    },
    de: {
      titre: 'Datei von einem Gerät zum anderen übertragen: Schritt für Schritt',
      intro:
        'Die beiden Geräte verbinden sich dank eines QR-Codes direkt miteinander (WebRTC); die Datei läuft dabei nie über einen Server.',
      steps: [
        {
          titre: 'Zeigen Sie den QR-Code auf einem Gerät an',
          texte:
            'Klicken Sie auf «QR-Code anzeigen». Eine verschlüsselte Einladung wird auf dem Vermittlungs-Relais von VellumPDF abgelegt, fünf Minuten gültig.',
        },
        {
          titre: 'Scannen Sie den Code mit dem anderen Gerät',
          texte:
            'Die Kamera genügt: Der Link öffnet direkt die Seite, holt die Einladung ab und entfernt danach den Schlüssel aus der Adressleiste.',
        },
        {
          titre: 'Warten Sie auf die direkte Verbindung',
          texte:
            'Jedes Gerät fragt einen STUN-Server nach seiner öffentlichen Adresse; dann tauschen die beiden ihre Adressen über das verschlüsselte Relais aus und bauen eine direkte WebRTC-Verbindung auf. Da es keinen Relais-Server für den Datenverkehr (TURN) gibt, blockieren manche Firmen- oder Mobilfunknetze diesen Schritt; das gleiche WLAN funktioniert fast immer.',
        },
        {
          titre: 'Legen Sie die zu sendenden Dateien ab',
          texte:
            'Sobald «Die beiden Geräte sind verbunden» erscheint, ziehen Sie die Dateien hinein oder wählen sie aus; sie gehen in 16-KB-Stücken direkt an das andere Gerät, bei Bedarf in beide Richtungen gleichzeitig.',
        },
        {
          titre: 'Prüfen und speichern Sie die empfangene Datei',
          texte:
            'Am Ende der Übertragung bestätigt die neu berechnete SHA-256-Prüfsumme, dass die Datei unversehrt ist; die Schaltfläche «Speichern» erscheint erst nach dieser Prüfung.',
        },
      ],
      note: 'Der Zähler unten auf der Seite zeigt die Anzahl der Anfragen an das Relais und deren verschlüsseltes Gewicht; die Dateien selbst sind darin mit keinem einzigen Byte enthalten.',
    },
    it: {
      titre: 'Come trasferire un file da un dispositivo all’altro, passo dopo passo',
      intro:
        'I due dispositivi si collegano direttamente tra loro (WebRTC) grazie a un codice QR; il file non passa mai da un server.',
      steps: [
        {
          titre: 'Mostri il codice QR su un dispositivo',
          texte:
            'Clicchi su «Mostra il codice QR». Un invito cifrato viene depositato sul relè di messa in contatto di VellumPDF, valido cinque minuti.',
        },
        {
          titre: 'Inquadri il codice con l’altro dispositivo',
          texte:
            'Basta la fotocamera: il link apre direttamente la pagina, recupera l’invito e poi cancella la chiave dalla barra degli indirizzi una volta usata.',
        },
        {
          titre: 'Attenda la connessione diretta',
          texte:
            'Ogni dispositivo chiede il proprio indirizzo pubblico a un server STUN; poi i due si scambiano gli indirizzi attraverso il relè cifrato e stabiliscono una connessione WebRTC diretta. In assenza di un server relè per il traffico (TURN), alcune reti aziendali o mobili bloccano questo passaggio; la stessa rete Wi-Fi funziona quasi sempre.',
        },
        {
          titre: 'Depositi i file da inviare',
          texte:
            'Una volta mostrato «I due dispositivi sono collegati», trascini o scelga i file; partono in blocchi da 16 KB direttamente verso l’altro dispositivo, in entrambe le direzioni se necessario.',
        },
        {
          titre: 'Verifichi e salvi il file ricevuto',
          texte:
            'Alla fine del trasferimento, l’impronta SHA-256 ricalcolata conferma che il file è integro; il pulsante «Salva» compare solo dopo questa verifica.',
        },
      ],
      note: 'Il contatore mostrato in fondo alla pagina indica il numero di richieste inviate al relè e il loro peso cifrato: i file stessi, invece, non ne fanno parte per nessun byte.',
    },
    en: {
      titre: 'How to transfer a file from one device to another, step by step',
      intro:
        'The two devices connect directly to each other (WebRTC) thanks to a QR code; the file never passes through a server.',
      steps: [
        {
          titre: 'Show the QR code on one device',
          texte:
            'Click "Show the QR code". An encrypted invitation is deposited on VellumPDF’s pairing relay, valid for five minutes.',
        },
        {
          titre: 'Scan the code with the other device',
          texte:
            'The camera is enough: the link opens the page directly, retrieves the invitation, then clears the key from the address bar once it has been used.',
        },
        {
          titre: 'Wait for the direct connection',
          texte:
            'Each device asks a STUN server for its public address; the two then exchange their addresses through the encrypted relay and establish a direct WebRTC connection. With no traffic relay server (TURN), some company or mobile networks block this step; the same Wi-Fi almost always works.',
        },
        {
          titre: 'Drop in the files to send',
          texte:
            'Once "The two devices are connected" is shown, drag in or pick the files; they go out in 16 KB chunks straight to the other device, in both directions at once if needed.',
        },
        {
          titre: 'Check and save the received file',
          texte:
            'At the end of the transfer, the recomputed SHA-256 checksum confirms the file is intact; the "Save" button only appears once that check has passed.',
        },
      ],
      note: 'The witness shown at the bottom of the page reports the number of requests sent to the relay and their encrypted weight: the files themselves make up none of it, not one byte.',
    },
    es: {
      titre: 'Cómo transferir un archivo de un dispositivo a otro, paso a paso',
      intro:
        'Los dos dispositivos se conectan directamente entre sí (WebRTC) gracias a un código QR; el archivo nunca pasa por un servidor.',
      steps: [
        {
          titre: 'Muestre el código QR en un dispositivo',
          texte:
            'Haga clic en «Mostrar el código QR». Se deposita una invitación cifrada en el relé de emparejamiento de VellumPDF, válida cinco minutos.',
        },
        {
          titre: 'Lea el código con el otro dispositivo',
          texte:
            'Basta la cámara: el enlace abre directamente la página, recupera la invitación y luego borra la clave de la barra de direcciones una vez utilizada.',
        },
        {
          titre: 'Espere la conexión directa',
          texte:
            'Cada dispositivo pide su dirección pública a un servidor STUN, luego ambos intercambian sus direcciones a través del relé cifrado y establecen una conexión WebRTC directa. A falta de un servidor de retransmisión del tráfico (TURN), algunas redes empresariales o móviles bloquean este paso; la misma Wi-Fi casi siempre funciona.',
        },
        {
          titre: 'Deposite los archivos a enviar',
          texte:
            'Una vez que aparece «Los dos dispositivos están conectados», arrastre o elija los archivos; salen en fragmentos de 16 KB directamente hacia el otro dispositivo, en ambos sentidos a la vez si es necesario.',
        },
        {
          titre: 'Verifique y guarde el archivo recibido',
          texte:
            'Al final de la transferencia, la huella SHA-256 recalculada confirma que el archivo está intacto; el botón «Guardar» solo aparece una vez hecha esta verificación.',
        },
      ],
      note: 'El testigo de red mostrado al pie de la página indica el número de solicitudes enviadas al relé y su peso cifrado: los archivos en sí no forman parte de ello, ni un solo byte.',
    },
    pt: {
      titre: 'Como transferir um arquivo de um dispositivo para outro, passo a passo',
      intro:
        'Os dois dispositivos se conectam diretamente entre si (WebRTC) graças a um código QR; o arquivo nunca passa por um servidor.',
      steps: [
        {
          titre: 'Exiba o código QR em um dispositivo',
          texte:
            'Clique em «Exibir o código QR». Um convite criptografado é depositado no retransmissor de pareamento do VellumPDF, válido por cinco minutos.',
        },
        {
          titre: 'Leia o código com o outro dispositivo',
          texte:
            'A câmera basta: o link abre diretamente a página, recupera o convite e depois apaga a chave da barra de endereços depois de usada.',
        },
        {
          titre: 'Aguarde a conexão direta',
          texte:
            'Cada dispositivo pede o seu endereço público a um servidor STUN, depois os dois trocam os endereços pelo retransmissor criptografado e estabelecem uma conexão WebRTC direta. Na falta de um servidor de retransmissão de tráfego (TURN), algumas redes corporativas ou móveis bloqueiam essa etapa; a mesma rede Wi-Fi quase sempre funciona.',
        },
        {
          titre: 'Deposite os arquivos a enviar',
          texte:
            'Assim que aparecer «Os dois dispositivos estão conectados.», arraste ou escolha os arquivos; eles saem em fragmentos de 16 KB diretamente para o outro dispositivo, nos dois sentidos ao mesmo tempo, se necessário.',
        },
        {
          titre: 'Confira e salve o arquivo recebido',
          texte:
            'No fim da transferência, a impressão digital SHA-256 recalculada confirma que o arquivo está íntegro; o botão «Salvar» só aparece depois dessa verificação.',
        },
      ],
      note: 'O indicador de rede exibido no rodapé da página mostra o número de requisições enviadas ao retransmissor e o peso criptografado delas: os arquivos em si não entram nessa conta, nem um único byte.',
    },
    hi: {
      titre: 'एक डिवाइस से दूसरे डिवाइस पर फ़ाइल कैसे भेजें, चरण-दर-चरण',
      intro:
        'दोनों डिवाइस एक QR कोड की मदद से सीधे एक-दूसरे से जुड़ते हैं (WebRTC); फ़ाइल कभी किसी सर्वर से होकर नहीं गुज़रती।',
      steps: [
        {
          titre: 'एक डिवाइस पर QR कोड दिखाएँ',
          texte:
            '“QR कोड दिखाएँ” पर क्लिक करें। एक एन्क्रिप्टेड निमंत्रण VellumPDF के कनेक्शन-रिले पर रखा जाता है, जो पाँच मिनट तक मान्य रहता है।',
        },
        {
          titre: 'दूसरे डिवाइस से कोड स्कैन करें',
          texte:
            'कैमरा ही काफ़ी है: लिंक सीधे पृष्ठ खोलता है, निमंत्रण ले लेता है, और इस्तेमाल हो जाने के बाद कुंजी को एड्रेस बार से मिटा देता है।',
        },
        {
          titre: 'सीधे कनेक्शन का इंतज़ार करें',
          texte:
            'हर डिवाइस एक STUN सर्वर से अपना सार्वजनिक पता पूछता है, फिर दोनों एन्क्रिप्टेड रिले के ज़रिए अपने पते आपस में बदलते हैं और सीधा WebRTC कनेक्शन बनाते हैं। ट्रैफ़िक रिले सर्वर (TURN) के बिना, कुछ कंपनी या मोबाइल नेटवर्क इस चरण को रोक देते हैं; एक ही Wi-Fi पर यह लगभग हमेशा चल जाता है।',
        },
        {
          titre: 'भेजने वाली फ़ाइलें छोड़ें',
          texte:
            '“दोनों डिवाइस जुड़ गए हैं” दिखने के बाद, फ़ाइलें खींचकर छोड़ें या चुनें; वे 16 KB के टुकड़ों में सीधे दूसरे डिवाइस तक जाती हैं, ज़रूरत हो तो एक साथ दोनों दिशाओं में।',
        },
        {
          titre: 'मिली हुई फ़ाइल जाँचें और सहेजें',
          texte:
            'ट्रांसफ़र पूरा होने पर, दोबारा निकाला गया SHA-256 फ़िंगरप्रिंट पुष्टि करता है कि फ़ाइल सही-सलामत है; “सहेजें” बटन यह जाँच हो जाने के बाद ही दिखता है।',
        },
      ],
      note: 'पृष्ठ के नीचे दिखने वाला सूचक रिले को भेजे गए अनुरोधों की संख्या और उनका एन्क्रिप्टेड आकार बताता है: फ़ाइलों का अपना एक बाइट भी इसमें शामिल नहीं होता।',
    },
    ar: {
      titre: 'كيف تنقل ملفًا من جهاز إلى آخر، خطوة بخطوة',
      intro:
        'يتصل الجهازان ببعضهما مباشرة (WebRTC) بفضل رمز QR؛ ولا يمر الملف أبدًا عبر خادم.',
      steps: [
        {
          titre: 'اعرض رمز QR على أحد الجهازين',
          texte:
            'انقر على «عرض رمز QR». تُودَع دعوة مشفّرة على وسيط الربط في VellumPDF، صالحة خمس دقائق.',
        },
        {
          titre: 'اقرأ الرمز بالجهاز الآخر',
          texte:
            'تكفي الكاميرا: يفتح الرابط الصفحة مباشرة، ويسترجع الدعوة، ثم يمحو المفتاح من شريط العنوان بعد استخدامه.',
        },
        {
          titre: 'انتظر الاتصال المباشر',
          texte:
            'يطلب كل جهاز عنوانه العام من خادم STUN، ثم يتبادل الجهازان عنوانيهما عبر الوسيط المشفّر ويقيمان اتصال WebRTC مباشرًا. ومن دون خادم لترحيل الحركة (TURN)، تحجب بعض شبكات الشركات أو الهاتف المحمول هذه الخطوة؛ أما شبكة Wi-Fi نفسها فتنجح تقريبًا دائمًا.',
        },
        {
          titre: 'أفلت الملفات المراد إرسالها',
          texte:
            'بعد ظهور «الجهازان متصلان»، اسحب الملفات أو اخترها؛ وتنطلق على شكل قطع من 16 ك.ب مباشرة إلى الجهاز الآخر، في الاتجاهين معًا عند الحاجة.',
        },
        {
          titre: 'تحقق من الملف المستلَم واحفظه',
          texte:
            'عند نهاية النقل، تؤكد بصمة SHA-256 المعاد حسابها أن الملف سليم؛ ولا يظهر الزر «حفظ» إلا بعد إجراء هذا التحقق.',
        },
      ],
      note: 'يبيّن المؤشر المعروض أسفل الصفحة عدد الطلبات المرسلة إلى الوسيط ووزنها المشفّر: أما الملفات نفسها فلا يدخل منها أي بايت.',
    },
    th: {
      titre: 'วิธีถ่ายโอนไฟล์จากอุปกรณ์หนึ่งไปอีกอุปกรณ์หนึ่งทีละขั้นตอน',
      intro:
        'อุปกรณ์ทั้งสองเชื่อมต่อกันโดยตรง (WebRTC) ด้วยคิวอาร์โค้ด ไฟล์ไม่เคยผ่านเซิร์ฟเวอร์',
      steps: [
        {
          titre: 'แสดงคิวอาร์โค้ดบนอุปกรณ์หนึ่ง',
          texte:
            'คลิก “แสดงคิวอาร์โค้ด” คำเชิญที่เข้ารหัสจะถูกวางไว้บนตัวส่งต่อการเชื่อมต่อของ VellumPDF มีผลห้านาที',
        },
        {
          titre: 'สแกนโค้ดด้วยอีกอุปกรณ์',
          texte:
            'ใช้กล้องก็พอ ลิงก์จะเปิดหน้าโดยตรง รับคำเชิญ แล้วลบกุญแจออกจากแถบที่อยู่หลังใช้แล้ว',
        },
        {
          titre: 'รอการเชื่อมต่อโดยตรง',
          texte:
            'แต่ละอุปกรณ์ขอที่อยู่สาธารณะของตนจากเซิร์ฟเวอร์ STUN จากนั้นทั้งสองแลกเปลี่ยนที่อยู่กันผ่านตัวส่งต่อที่เข้ารหัส และสร้างการเชื่อมต่อ WebRTC โดยตรง เมื่อไม่มีเซิร์ฟเวอร์ส่งต่อทราฟฟิก (TURN) เครือข่ายขององค์กรหรือมือถือบางแห่งจะบล็อกขั้นตอนนี้ Wi-Fi เดียวกันแทบจะผ่านเสมอ',
        },
        {
          titre: 'วางไฟล์ที่ต้องการส่ง',
          texte:
            'เมื่อแสดง “อุปกรณ์ทั้งสองเชื่อมต่อกันแล้ว” ให้ลากหรือเลือกไฟล์ ไฟล์จะถูกส่งเป็นชิ้นขนาด 16 KB ตรงไปยังอีกอุปกรณ์ ทั้งสองทิศทางพร้อมกันได้หากต้องการ',
        },
        {
          titre: 'ตรวจสอบและบันทึกไฟล์ที่ได้รับ',
          texte:
            'เมื่อการถ่ายโอนเสร็จ ค่าแฮช SHA-256 ที่คำนวณใหม่ยืนยันว่าไฟล์สมบูรณ์ ปุ่ม “บันทึก” จะปรากฏเมื่อตรวจสอบเสร็จแล้วเท่านั้น',
        },
      ],
      note: 'ตัววัดที่แสดงท้ายหน้าบอกจำนวนคำขอที่ส่งไปยังตัวส่งต่อและน้ำหนักที่เข้ารหัส ส่วนตัวไฟล์เองไม่มีไบต์ใดอยู่ในนั้นเลย',
    },
    ja: {
      titre: 'デバイスからデバイスへファイルを転送する手順',
      intro:
        '2つのデバイスは、QRコードのおかげで、直接つながります（WebRTC）。ファイルがサーバーを経由することはありません。',
      steps: [
        {
          titre: '一方のデバイスに、QRコードを表示する',
          texte:
            '「QRコードを表示」をクリックします。暗号化された招待が、VellumPDFのペアリング用の中継に預けられ、5分間有効です。',
        },
        {
          titre: 'もう一方のデバイスで、コードを読み取る',
          texte:
            'カメラがあれば十分です。リンクがそのままページを開き、招待を取り出し、使い終えた鍵をアドレスバーから消します。',
        },
        {
          titre: '直接の接続を待つ',
          texte:
            '各デバイスが、STUNサーバーに自分の公開アドレスを尋ね、そのあと、2つのデバイスが、暗号化された中継を通じてアドレスを交換し、直接のWebRTC接続を確立します。通信を中継するサーバー（TURN）がないため、一部の企業ネットワークや携帯回線では、この段階がブロックされます。同じWi-Fiネットワークなら、ほぼ必ずうまくいきます。',
        },
        {
          titre: '送信するファイルをドロップする',
          texte:
            '「2つのデバイスが接続されました。」と表示されたら、ファイルをドラッグするか選択します。ファイルは、16 KBずつの断片で、もう一方のデバイスに直接送られます。必要なら、双方向に同時に送れます。',
        },
        {
          titre: '受信したファイルを確認して、保存する',
          texte:
            '転送の終わりに、再計算したSHA-256フィンガープリントが、ファイルが無傷であることを確認します。「保存」ボタンは、この確認のあとにだけ表示されます。',
        },
      ],
      note: 'ページ下部に表示されるネットワークのインジケーターには、中継に送られたリクエストの数と、その暗号化されたサイズが表示されます。ファイルそのものは、この数に含まれません。1バイトたりとも、です。',
    },
    uk: {
      titre: 'Як передати файл з одного пристрою на інший, крок за кроком',
      intro:
        'Обидва пристрої зʼєднуються напряму один з одним (WebRTC) за допомогою QR-коду; файл ніколи не проходить через сервер.',
      steps: [
        {
          titre: 'Покажіть QR-код на одному пристрої',
          texte:
            'Натисніть «Показати QR-код». Зашифроване запрошення розміщується на ретрансляторі зіставлення VellumPDF і діє пʼять хвилин.',
        },
        {
          titre: 'Зчитайте код іншим пристроєм',
          texte:
            'Достатньо камери: посилання відкриває безпосередньо сторінку, отримує запрошення, а потім стирає ключ із адресного рядка після використання.',
        },
        {
          titre: 'Зачекайте на пряме зʼєднання',
          texte:
            'Кожен пристрій запитує свою публічну адресу в сервера STUN, а потім обидва обмінюються адресами через зашифрований ретранслятор і встановлюють пряме зʼєднання WebRTC. Через відсутність сервера ретрансляції трафіку (TURN) деякі корпоративні чи мобільні мережі блокують цей крок; та сама мережа Wi-Fi майже завжди проходить.',
        },
        {
          titre: 'Перетягніть файли для надсилання',
          texte:
            'Коли зʼявилося «Обидва пристрої зʼєднано», перетягніть або виберіть файли; вони йдуть частинами по 16 КБ безпосередньо на інший пристрій, за потреби в обидва боки одночасно.',
        },
        {
          titre: 'Перевірте й збережіть отриманий файл',
          texte:
            'Наприкінці передавання повторно обчислений відбиток SHA-256 підтверджує, що файл цілий; кнопка «Зберегти» зʼявляється лише після цієї перевірки.',
        },
      ],
      note: 'Індикатор унизу сторінки вказує кількість запитів, надісланих ретранслятору, та їхню зашифровану вагу: самі файли не входять до цього жодним байтом.',
    },
    ko: {
      titre: '한 기기에서 다른 기기로 파일을 전송하는 방법, 단계별 안내',
      intro:
        '두 기기는 QR 코드를 통해 서로 직접 연결(WebRTC)되며, 파일은 서버를 거치지 않습니다.',
      steps: [
        {
          titre: '한 기기에 QR 코드를 표시하세요',
          texte:
            '「QR 코드 표시」를 클릭하세요. 암호화된 초대가 VellumPDF의 페어링 중계 서버에 맡겨지며, 5분 동안 유효합니다.',
        },
        {
          titre: '다른 기기로 코드를 읽으세요',
          texte:
            '카메라면 충분합니다. 링크가 페이지를 바로 열고 초대를 가져온 다음, 사용한 키는 주소 표시줄에서 지웁니다.',
        },
        {
          titre: '직접 연결을 기다리세요',
          texte:
            '각 기기가 STUN 서버에 공인 주소를 묻고, 두 기기가 암호화된 중계 서버를 통해 주소를 교환하여 직접 WebRTC 연결을 맺습니다. 트래픽 중계 서버(TURN)가 없으므로 일부 회사망이나 모바일망은 이 단계를 차단합니다. 같은 Wi-Fi 네트워크라면 거의 항상 작동합니다.',
        },
        {
          titre: '보낼 파일을 놓으세요',
          texte:
            '「두 기기가 연결되었습니다.」가 나타나면 파일을 끌어다 놓거나 선택하세요. 파일은 16 KB 단위로 다른 기기로 바로 전달되며, 필요하면 양방향으로 동시에 오갈 수 있습니다.',
        },
        {
          titre: '받은 파일을 확인하고 저장하세요',
          texte:
            '전송이 끝나면 다시 계산한 SHA-256 지문이 파일이 온전함을 확인해 주며, 「저장」 버튼은 이 확인이 끝난 뒤에야 나타납니다.',
        },
      ],
      note: '페이지 하단에 표시되는 네트워크 표시기에는 중계 서버로 보낸 요청 수와 그 암호화된 용량이 나타납니다. 파일 자체는 이 계산에 한 바이트도 들어가지 않습니다.',
    },
    ru: {
      titre: 'Как передать файл с одного устройства на другое, шаг за шагом',
      intro:
        'Два устройства соединяются напрямую друг с другом (WebRTC) с помощью QR-кода; файл никогда не проходит через сервер.',
      steps: [
        {
          titre: 'Покажите QR-код на одном устройстве',
          texte:
            'Нажмите «Показать QR-код». Зашифрованное приглашение помещается на ретранслятор VellumPDF для установления связи и действует пять минут.',
        },
        {
          titre: 'Считайте код другим устройством',
          texte:
            'Достаточно камеры: ссылка сразу открывает страницу, получает приглашение, а затем стирает ключ из адресной строки после использования.',
        },
        {
          titre: 'Дождитесь прямого соединения',
          texte:
            'Каждое устройство запрашивает свой публичный адрес у сервера STUN, затем оба обмениваются адресами через зашифрованный ретранслятор и устанавливают прямое соединение WebRTC. Без сервера для ретрансляции трафика (TURN) некоторые корпоративные и мобильные сети блокируют этот этап; одна и та же сеть Wi-Fi почти всегда проходит.',
        },
        {
          titre: 'Перетащите файлы для отправки',
          texte:
            'Когда отобразится «Оба устройства соединены», перетащите или выберите файлы; они уходят частями по 16 КБ прямо на другое устройство, при необходимости одновременно в обе стороны.',
        },
        {
          titre: 'Проверьте и сохраните полученный файл',
          texte:
            'По окончании передачи пересчитанный хэш SHA-256 подтверждает, что файл не изменён; кнопка «Сохранить» появляется только после этой проверки.',
        },
      ],
      note: 'Индикатор внизу страницы показывает число запросов, отправленных на ретранслятор, и их зашифрованный вес: сами файлы в него не входят ни одним байтом.',
    },
    zh: {
      titre: '如何把文件从一台设备传到另一台设备，一步一步来',
      intro:
        '两台设备借助二维码直接相互连接（WebRTC）；文件从不经过服务器。',
      steps: [
        {
          titre: '在一台设备上显示二维码',
          texte:
            '点击“显示二维码”。一份加密的邀请会被放到 VellumPDF 的连接中继上，有效期五分钟。',
        },
        {
          titre: '用另一台设备扫描二维码',
          texte:
            '用相机扫描就够了：链接会直接打开页面，取回邀请，并在使用后把密钥从地址栏中清除。',
        },
        {
          titre: '等待直接连接建立',
          texte:
            '每台设备向 STUN 服务器查询自己的公网地址，然后两台设备通过加密的中继交换地址，建立直接的 WebRTC 连接。由于没有流量中继服务器（TURN），有些企业网络或移动网络会阻止这一步；同一个 Wi-Fi 几乎总能通过。',
        },
        {
          titre: '放入要发送的文件',
          texte:
            '显示“两台设备已连接”之后，拖入或选择文件；它们会以 16 KB 为单位的小块，直接发往另一台设备，必要时还可以同时双向传输。',
        },
        {
          titre: '核对并保存收到的文件',
          texte:
            '传输结束时，重新计算的 SHA-256 指纹会确认文件完好无损；只有完成这项核对之后，才会出现“保存”按钮。',
        },
      ],
      note: '页面底部显示的监测，会给出发送到中继的请求数量及其加密后的大小：而文件本身，没有一个字节属于其中。',
    },
    pl: {
      titre: 'Jak przenieść plik z jednego urządzenia na drugie, krok po kroku',
      intro:
        'Oba urządzenia łączą się bezpośrednio ze sobą (WebRTC) dzięki kodowi QR; plik nigdy nie przechodzi przez serwer.',
      steps: [
        {
          titre: 'Wyświetl kod QR na jednym urządzeniu',
          texte:
            'Kliknij „Wyświetl kod QR”. Zaszyfrowane zaproszenie zostaje umieszczone w przekaźniku parowania VellumPDF, ważne przez pięć minut.',
        },
        {
          titre: 'Zeskanuj kod drugim urządzeniem',
          texte:
            'Wystarczy kamera: link otwiera bezpośrednio stronę, odzyskuje zaproszenie, a następnie usuwa klucz z paska adresu po użyciu.',
        },
        {
          titre: 'Poczekaj na bezpośrednie połączenie',
          texte:
            'Każde urządzenie pyta o swój publiczny adres serwer STUN, a następnie oba wymieniają adresy przez zaszyfrowany przekaźnik i nawiązują bezpośrednie połączenie WebRTC. Bez serwera przekazywania ruchu (TURN) niektóre sieci firmowe lub komórkowe blokują ten etap; ta sama sieć Wi-Fi niemal zawsze działa.',
        },
        {
          titre: 'Upuść pliki do wysłania',
          texte:
            'Gdy tylko pojawi się „Oba urządzenia są połączone.”, przeciągnij lub wybierz pliki; wychodzą w fragmentach po 16 KB bezpośrednio na drugie urządzenie, w obu kierunkach jednocześnie, jeśli trzeba.',
        },
        {
          titre: 'Sprawdź i zapisz odebrany plik',
          texte:
            'Na koniec transferu ponownie obliczony odcisk SHA-256 potwierdza, że plik jest nienaruszony; przycisk „Zapisz” pojawia się dopiero po tej weryfikacji.',
        },
      ],
      note: 'Wskaźnik sieci wyświetlany w stopce strony pokazuje liczbę żądań wysłanych do przekaźnika i ich zaszyfrowaną wagę: same pliki nie wliczają się do tego, ani jeden bajt.',
    },
    tr: {
      titre: 'Bir cihazdan diğerine dosya nasıl aktarılır, adım adım',
      intro:
        'İki cihaz, bir QR kod sayesinde birbirine doğrudan bağlanır (WebRTC); dosya hiçbir zaman bir sunucudan geçmez.',
      steps: [
        {
          titre: 'QR kodunu bir cihazda gösterin',
          texte:
            '«QR kodunu göster»e tıklayın. VellumPDF’in eşleştirme aktarıcısına şifreli bir davet bırakılır; beş dakika geçerlidir.',
        },
        {
          titre: 'Kodu diğer cihazla okutun',
          texte:
            'Kamera yeterlidir: bağlantı sayfayı doğrudan açar, daveti alır, ardından kullanıldıktan sonra anahtarı adres çubuğundan siler.',
        },
        {
          titre: 'Doğrudan bağlantıyı bekleyin',
          texte:
            'Her cihaz, herkese açık adresini bir STUN sunucusuna sorar; ardından ikisi adreslerini şifreli aktarıcı üzerinden değiştirir ve doğrudan bir WebRTC bağlantısı kurar. Trafik aktarma sunucusu (TURN) bulunmadığından, bazı kurumsal veya mobil ağlar bu adımı engeller; aynı Wi-Fi neredeyse her zaman çalışır.',
        },
        {
          titre: 'Gönderilecek dosyaları bırakın',
          texte:
            '«İki cihaz bağlandı» göründükten sonra, dosyaları sürükleyin veya seçin; dosyalar 16 KB’lık parçalar hâlinde doğrudan diğer cihaza gider, gerekirse aynı anda iki yönde de.',
        },
        {
          titre: 'Alınan dosyayı kontrol edin ve kaydedin',
          texte:
            'Aktarımın sonunda, yeniden hesaplanan SHA-256 parmak izi dosyanın bozulmadığını doğrular; «Kaydet» düğmesi ancak bu doğrulama yapıldıktan sonra görünür.',
        },
      ],
      note: 'Sayfanın altında gösterilen gösterge, aktarıcıya gönderilen istek sayısını ve bunların şifreli ağırlığını belirtir: dosyaların kendisi bunun bir baytına bile dahil değildir.',
    },
    id: {
      titre: 'Cara mentransfer berkas dari satu perangkat ke perangkat lain, langkah demi langkah',
      intro:
        'Kedua perangkat saling terhubung langsung (WebRTC) berkat kode QR; berkas tidak pernah melewati server.',
      steps: [
        {
          titre: 'Tampilkan kode QR di satu perangkat',
          texte:
            'Klik «Tampilkan kode QR». Undangan terenkripsi disimpan di relai pemasangan VellumPDF, berlaku selama lima menit.',
        },
        {
          titre: 'Pindai kode dengan perangkat lain',
          texte:
            'Cukup dengan kamera: tautan langsung membuka halaman, mengambil undangan, lalu menghapus kunci dari bilah alamat setelah digunakan.',
        },
        {
          titre: 'Tunggu koneksi langsung',
          texte:
            'Setiap perangkat meminta alamat publiknya ke server STUN, lalu kedua perangkat saling bertukar alamat melalui relai terenkripsi dan membangun koneksi WebRTC langsung. Tanpa server relai lalu lintas (TURN), beberapa jaringan perusahaan atau seluler memblokir langkah ini; Wi-Fi yang sama hampir selalu berhasil.',
        },
        {
          titre: 'Letakkan berkas yang akan dikirim',
          texte:
            'Setelah «Kedua perangkat telah terhubung» muncul, seret atau pilih berkas; berkas dikirim dalam potongan 16 KB langsung ke perangkat lain, dalam dua arah sekaligus jika perlu.',
        },
        {
          titre: 'Periksa dan simpan berkas yang diterima',
          texte:
            'Di akhir transfer, sidik jari SHA-256 yang dihitung ulang mengonfirmasi bahwa berkas tersebut utuh; tombol «Simpan» hanya muncul setelah pemeriksaan ini selesai.',
        },
      ],
      note: 'Indikator yang ditampilkan di bagian bawah halaman menunjukkan jumlah permintaan yang dikirim ke relai beserta beratnya yang terenkripsi: berkas itu sendiri sama sekali tidak termasuk di dalamnya, bahkan satu byte pun tidak.',
    },
    nl: {
      titre: 'Hoe u een bestand van het ene apparaat naar het andere overzet, stap voor stap',
      intro:
        'De twee apparaten maken rechtstreeks verbinding met elkaar (WebRTC) via een QR-code; het bestand passeert nooit een server.',
      steps: [
        {
          titre: 'Toon de QR-code op een apparaat',
          texte:
            'Klik op «QR-code tonen». Er wordt een versleutelde uitnodiging neergezet op de koppelingsrelais van VellumPDF, vijf minuten geldig.',
        },
        {
          titre: 'Scan de code met het andere apparaat',
          texte:
            'De camera volstaat: de link opent rechtstreeks de pagina, haalt de uitnodiging op en wist daarna de sleutel uit de adresbalk zodra deze is gebruikt.',
        },
        {
          titre: 'Wacht op de rechtstreekse verbinding',
          texte:
            'Elk apparaat vraagt zijn publieke adres op bij een STUN-server, waarna beide hun adressen uitwisselen via het versleutelde relais en een rechtstreekse WebRTC-verbinding tot stand brengen. Bij ontbreken van een doorgeefserver voor verkeer (TURN) blokkeren sommige bedrijfs- of mobiele netwerken deze stap; hetzelfde wifi-netwerk werkt bijna altijd.',
        },
        {
          titre: 'Zet de te verzenden bestanden neer',
          texte:
            'Zodra «Beide apparaten zijn verbonden.» verschijnt, sleept u de bestanden of kiest u ze: ze gaan in fragmenten van 16 KB rechtstreeks naar het andere apparaat, indien nodig in beide richtingen tegelijk.',
        },
        {
          titre: 'Controleer en bewaar het ontvangen bestand',
          texte:
            'Aan het einde van de overdracht bevestigt de opnieuw berekende SHA-256-vingerafdruk dat het bestand intact is; de knop «Bewaren» verschijnt pas na deze controle.',
        },
      ],
      note:
        'De netwerkindicator onderaan de pagina toont het aantal verzoeken naar het relais en het versleutelde gewicht ervan: de bestanden zelf tellen daarbij niet mee, geen enkele byte.',
    },
    vi: {
      titre: 'Cách chuyển tệp từ thiết bị này sang thiết bị khác, từng bước',
      intro:
        'Hai thiết bị kết nối trực tiếp với nhau (WebRTC) nhờ một mã QR; tệp không bao giờ đi qua máy chủ.',
      steps: [
        {
          titre: 'Hiển thị mã QR trên một thiết bị',
          texte:
            'Nhấp vào «Hiển thị mã QR». Một lời mời được mã hóa sẽ được gửi lên máy chủ trung gian ghép nối của VellumPDF, có hiệu lực trong năm phút.',
        },
        {
          titre: 'Quét mã bằng thiết bị kia',
          texte:
            'Chỉ cần camera là đủ: liên kết mở trực tiếp trang, lấy lời mời, rồi xóa khóa khỏi thanh địa chỉ ngay sau khi dùng xong.',
        },
        {
          titre: 'Chờ kết nối trực tiếp',
          texte:
            'Mỗi thiết bị hỏi địa chỉ công khai của mình từ một máy chủ STUN, sau đó cả hai trao đổi địa chỉ qua kênh trung gian đã mã hóa và thiết lập kết nối WebRTC trực tiếp. Vì không có máy chủ chuyển tiếp lưu lượng (TURN), một số mạng công ty hoặc mạng di động chặn bước này; cùng một mạng Wi-Fi thì hầu như luôn hoạt động.',
        },
        {
          titre: 'Thả các tệp cần gửi vào',
          texte:
            'Ngay khi dòng chữ «Hai thiết bị đã kết nối» xuất hiện, hãy kéo thả hoặc chọn các tệp; chúng được gửi theo từng phần 16 KB trực tiếp đến thiết bị kia, theo cả hai chiều cùng lúc nếu cần.',
        },
        {
          titre: 'Kiểm tra và lưu tệp đã nhận',
          texte:
            'Khi kết thúc quá trình chuyển, mã băm SHA-256 tính lại xác nhận tệp còn nguyên vẹn; nút «Lưu» chỉ xuất hiện sau khi kiểm tra này hoàn tất.',
        },
      ],
      note: 'Chỉ báo hiển thị ở cuối trang cho biết số yêu cầu đã gửi đến máy chủ trung gian và dung lượng đã mã hóa của chúng: bản thân các tệp không hề nằm trong đó, dù chỉ một byte.',
    },
  },
}
