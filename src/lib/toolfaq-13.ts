import type { Lang } from './i18n'
import type { ToolFaqEntry } from './toolfaq-1'

export const toolFaq13: Record<string, Partial<Record<Lang, ToolFaqEntry[]>>> = {
  assistant: {
    fr: [
      {
        q: 'Le contenu de mon PDF part-il sur un serveur pour que l’assistant réponde ?',
        a: 'Non. Le modèle de langue tourne dans votre navigateur, sur la carte graphique de votre appareil, une fois téléchargé. Le témoin réseau affiché sous chaque réponse le montre : 0 octet envoyé pendant que l’assistant répond. Seul le téléchargement initial du modèle, annoncé avant votre clic, provient d’un autre site (huggingface.co et raw.githubusercontent.com).',
      },
      {
        q: 'Pourquoi faut-il télécharger quelque chose avant de commencer ?',
        a: 'Le modèle de langue lui-même (environ 850 Mo par défaut, ou 2,2 Go pour l’option « plus précis ») n’est pas inclus dans VellumPDF : il se télécharge une fois, à votre clic, et reste ensuite dans le cache de votre navigateur. Un bouton « Supprimer le modèle de cet appareil » l’efface quand vous le souhaitez.',
      },
      {
        q: 'Que se passe-t-il si mon navigateur ne prend pas en charge WebGPU ?',
        a: 'Le panneau l’explique et ne propose aucun bouton de chargement : il n’y a pas de repli sur un serveur. WebGPU est disponible sur les versions récentes de Chrome, Edge et Firefox, et sur Safari à partir de la version 26. Sur téléphone, il faut Chrome, Edge ou Samsung Internet sur Android 12 ou plus récent, ou Safari sur iOS 26 ; Firefox pour Android ne l’expose pas encore.',
      },
      {
        q: 'Les résumés et réponses de l’assistant sont-ils fiables à 100 % ?',
        a: 'Non, et l’interface le rappelle en permanence : c’est un petit modèle qui tourne sur votre appareil, capable d’un résumé fidèle mais pas d’un avis de juriste. Vérifiez toujours les éléments importants dans le document lui-même, en particulier les montants et les dates extraits.',
      },
      {
        q: 'Comment l’assistant traite-t-il un document trop long pour tenir dans une seule requête ?',
        a: 'Le texte est découpé par pages en tranches d’environ 2 400 jetons. Un résumé au-delà d’une tranche se fait en deux passes — résumé de chaque partie, puis résumé de ces résumés — et l’interface le dit en une phrase. Pour une question, le modèle, sur votre appareil, ne lit que les deux tranches les plus pertinentes.',
      },
      {
        q: 'Peut-on créer des fiches de révision à partir d’un cours ?',
        a: 'Oui. « Fiches de révision » tire du document des questions et leurs réponses, jusqu’à quatre parties d’un long cours. Chaque réponse est comparée au texte : si ses mots porteurs n’y figurent pas, la fiche est marquée « à vérifier dans le cours », car un petit modèle peut se tromper. « Télécharger pour Anki (.txt) » exporte les fiches, une par ligne, pour Anki, Quizlet ou Mnemosyne.',
      },
    ],
    de: [
      {
        q: 'Verlässt der Inhalt meines PDF meinen Rechner, damit der Assistent antworten kann?',
        a: 'Nein. Das Sprachmodell läuft, einmal heruntergeladen, in Ihrem Browser auf der Grafikkarte Ihres Geräts. Der Netzwerk-Zeuge unter jeder Antwort zeigt es: 0 Byte gesendet, während der Assistent antwortet. Nur der anfängliche Download des Modells, vor Ihrem Klick angekündigt, stammt von einer anderen Seite (huggingface.co und raw.githubusercontent.com).',
      },
      {
        q: 'Warum muss vor dem Start etwas heruntergeladen werden?',
        a: 'Das Sprachmodell selbst (rund 850 MB in der Standardeinstellung, oder 2,2 GB für die Option «präziser») ist nicht in VellumPDF enthalten: Es wird einmal, mit Ihrem Klick, heruntergeladen und bleibt danach im Cache Ihres Browsers. Eine Schaltfläche «Modell von diesem Gerät entfernen» löscht es, wenn Sie es wünschen.',
      },
      {
        q: 'Was passiert, wenn mein Browser WebGPU nicht unterstützt?',
        a: 'Das Panel erklärt es und bietet keine Lade-Schaltfläche an: Es gibt keinen Rückgriff auf einen Server. WebGPU ist in aktuellen Versionen von Chrome, Edge und Firefox verfügbar, sowie in Safari ab Version 26. Auf dem Smartphone braucht es Chrome, Edge oder Samsung Internet auf Android 12 oder neuer, oder Safari auf iOS 26; Firefox für Android bietet es noch nicht.',
      },
      {
        q: 'Sind die Zusammenfassungen und Antworten des Assistenten zu 100 % zuverlässig?',
        a: 'Nein, und die Oberfläche erinnert ständig daran: Es handelt sich um ein kleines Modell auf Ihrem Gerät, fähig zu einer wortgetreuen Zusammenfassung, aber nicht zu einer juristischen Einschätzung. Prüfen Sie wichtige Angaben stets im Dokument selbst, insbesondere extrahierte Beträge und Daten.',
      },
      {
        q: 'Wie geht der Assistent mit einem Dokument um, das zu lang für eine einzelne Anfrage ist?',
        a: 'Der Text wird seitenweise in Abschnitte von rund 2400 Token aufgeteilt. Eine Zusammenfassung über einen Abschnitt hinaus erfolgt in zwei Durchgängen — Zusammenfassung jedes Teils, dann Zusammenfassung dieser Zusammenfassungen — und die Oberfläche sagt dies in einem Satz. Bei einer Frage liest das Modell auf Ihrem Gerät nur die zwei relevantesten Abschnitte.',
      },
      {
        q: 'Kann man aus einem Kurs Lernkarten erstellen?',
        a: 'Ja. «Lernkarten» zieht Fragen und Antworten aus dem Dokument, bei einem langen Kurs aus bis zu vier Teilen. Jede Antwort wird mit dem Text verglichen: Stehen ihre tragenden Wörter nicht darin, wird die Karte mit «im Kurs prüfen» markiert, denn ein kleines Modell kann sich irren. «Für Anki herunterladen (.txt)» exportiert die Karten, eine pro Zeile, für Anki, Quizlet oder Mnemosyne.',
      },
    ],
    it: [
      {
        q: 'Il contenuto del mio PDF viene inviato a un server perché l’assistente possa rispondere?',
        a: 'No. Il modello linguistico gira nel Suo browser, sulla scheda grafica del Suo dispositivo, una volta scaricato. Il testimone di rete mostrato sotto ogni risposta lo dimostra: 0 byte inviati mentre l’assistente risponde. Solo il download iniziale del modello, annunciato prima del clic, proviene da un altro sito (huggingface.co e raw.githubusercontent.com).',
      },
      {
        q: 'Perché occorre scaricare qualcosa prima di iniziare?',
        a: 'Il modello linguistico in sé (circa 850 MB per l’opzione predefinita, o 2,2 GB per l’opzione «più precisa») non è incluso in VellumPDF: si scarica una sola volta, al Suo clic, e resta poi nella cache del Suo browser. Un pulsante «Eliminare il modello da questo dispositivo» lo cancella quando lo desidera.',
      },
      {
        q: 'Cosa succede se il mio browser non supporta WebGPU?',
        a: 'Il pannello lo spiega e non propone alcun pulsante di caricamento: non esiste un ripiego su un server. WebGPU è disponibile nelle versioni recenti di Chrome, Edge e Firefox, e in Safari a partire dalla versione 26. Su smartphone servono Chrome, Edge o Samsung Internet su Android 12 o successivo, oppure Safari su iOS 26; Firefox per Android non lo espone ancora.',
      },
      {
        q: 'I riassunti e le risposte dell’assistente sono affidabili al 100%?',
        a: 'No, e l’interfaccia lo ricorda costantemente: è un piccolo modello che gira sul Suo dispositivo, capace di un riassunto fedele ma non di un parere legale. Verifichi sempre gli elementi importanti nel documento stesso, in particolare gli importi e le date estratti.',
      },
      {
        q: 'Come tratta l’assistente un documento troppo lungo per stare in un’unica richiesta?',
        a: 'Il testo viene suddiviso, pagina per pagina, in parti di circa 2400 token. Un riassunto oltre una singola parte avviene in due fasi — riassunto di ogni parte, poi riassunto di questi riassunti — e l’interfaccia lo comunica in una frase. Per una domanda, il modello, sul Suo dispositivo, legge solo le due parti più pertinenti.',
      },
      {
        q: 'Si possono creare schede di ripasso da un corso?',
        a: 'Sì. «Schede di ripasso» ricava dal documento domande e risposte, fino a quattro parti di un corso lungo. Ogni risposta è confrontata con il testo: se le sue parole chiave non vi compaiono, la scheda è segnata «da verificare nel corso», perché un piccolo modello può sbagliare. «Scaricare per Anki (.txt)» esporta le schede, una per riga, per Anki, Quizlet o Mnemosyne.',
      },
    ],
    en: [
      {
        q: 'Does my PDF’s content get sent to a server for the assistant to answer?',
        a: 'No. The language model runs in your browser, on your device’s graphics card, once downloaded. The network witness shown under each answer proves it: 0 bytes sent while the assistant is answering. Only the initial model download, announced before your click, comes from another site (huggingface.co and raw.githubusercontent.com).',
      },
      {
        q: 'Why do I need to download something before I can start?',
        a: 'The language model itself (about 850 MB by default, or 2.2 GB for the "more precise" option) is not bundled with VellumPDF: it downloads once, on your click, and then stays in your browser’s cache. A "Delete the model from this device" button erases it whenever you want.',
      },
      {
        q: 'What happens if my browser does not support WebGPU?',
        a: 'The panel explains it and offers no loading button: there is no fallback to a server. WebGPU is available in recent versions of Chrome, Edge and Firefox, and in Safari from version 26 onward. On phones it takes Chrome, Edge or Samsung Internet on Android 12 or later, or Safari on iOS 26; Firefox for Android does not expose it yet.',
      },
      {
        q: 'Are the assistant’s summaries and answers 100% reliable?',
        a: 'No, and the interface says so at every step: it is a small model running on your device, capable of a faithful summary but not a legal opinion. Always check important details in the document itself, especially extracted amounts and dates.',
      },
      {
        q: 'How does the assistant handle a document too long for a single request?',
        a: 'The text is split by page into chunks of about 2,400 tokens. A summary spanning more than one chunk is done in two passes — a summary of each chunk, then a summary of those summaries — and the interface says so in one sentence. For a question, the model, on your device, reads only the two most relevant chunks.',
      },
      {
        q: 'Can I make flashcards from my course notes?',
        a: 'Yes. “Flashcards” draws questions and their answers from the document, from up to four parts of a long course. Each answer is checked against the text: if its key words are not in it, the card is marked “check in your notes”, because a small model can be wrong. “Download for Anki (.txt)” exports the cards, one per line, for Anki, Quizlet or Mnemosyne.',
      },
    ],
    es: [
      {
        q: '¿El contenido de mi PDF se envía a un servidor para que el asistente responda?',
        a: 'No. El modelo de lenguaje se ejecuta en su navegador, en la tarjeta gráfica de su dispositivo, una vez descargado. El testigo de red que aparece bajo cada respuesta lo demuestra: 0 bytes enviados mientras el asistente responde. Solo la descarga inicial del modelo, anunciada antes de su clic, proviene de otro sitio (huggingface.co y raw.githubusercontent.com).',
      },
      {
        q: '¿Por qué hay que descargar algo antes de empezar?',
        a: 'El modelo de lenguaje en sí (unos 850 MB por defecto, o 2,2 GB para la opción «más preciso») no está incluido en VellumPDF: se descarga una vez, con su clic, y luego permanece en la caché de su navegador. Un botón «Eliminar el modelo de este dispositivo» lo borra cuando lo desee.',
      },
      {
        q: '¿Qué ocurre si mi navegador no admite WebGPU?',
        a: 'El panel lo explica y no ofrece ningún botón de carga: no hay repliegue a un servidor. WebGPU está disponible en las versiones recientes de Chrome, Edge y Firefox, y en Safari a partir de la versión 26. En el teléfono hacen falta Chrome, Edge o Samsung Internet en Android 12 o posterior, o Safari en iOS 26; Firefox para Android todavía no lo expone.',
      },
      {
        q: '¿Son los resúmenes y las respuestas del asistente fiables al 100 %?',
        a: 'No, y la interfaz lo recuerda constantemente: es un modelo pequeño que se ejecuta en su dispositivo, capaz de un resumen fiel pero no de una opinión jurídica. Verifique siempre los elementos importantes en el propio documento, en particular los importes y las fechas extraídos.',
      },
      {
        q: '¿Cómo trata el asistente un documento demasiado largo para una sola solicitud?',
        a: 'El texto se divide por páginas en fragmentos de unos 2400 tokens. Un resumen que abarque más de un fragmento se hace en dos pasadas — resumen de cada parte, luego resumen de esos resúmenes — y la interfaz lo indica en una frase. Para una pregunta, el modelo, en su dispositivo, solo lee los dos fragmentos más pertinentes.',
      },
      {
        q: '¿Se pueden crear fichas de repaso a partir de un curso?',
        a: 'Sí. «Fichas de repaso» saca del documento preguntas y sus respuestas, de hasta cuatro partes de un curso largo. Cada respuesta se compara con el texto: si sus palabras clave no figuran en él, la ficha se marca «a verificar en el curso», porque un modelo pequeño puede equivocarse. «Descargar para Anki (.txt)» exporta las fichas, una por línea, para Anki, Quizlet o Mnemosyne.',
      },
    ],
    pt: [
      {
        q: 'O conteúdo do meu PDF é enviado a um servidor para que o assistente responda?',
        a: 'Não. O modelo de linguagem é executado no seu navegador, na placa de vídeo do seu dispositivo, depois de baixado. O indicador de rede exibido sob cada resposta comprova isso: 0 byte enviado enquanto o assistente responde. Só o download inicial do modelo, anunciado antes do seu clique, vem de outro lugar (huggingface.co e raw.githubusercontent.com).',
      },
      {
        q: 'Por que é preciso baixar algo antes de começar?',
        a: 'O modelo de linguagem em si (cerca de 850 MB por padrão, ou 2,2 GB para a opção «Mais preciso») não está incluído no VellumPDF: ele é baixado uma vez, com o seu clique, e depois fica no cache do seu navegador. Um botão «Excluir o modelo deste dispositivo» o apaga quando você quiser.',
      },
      {
        q: 'O que acontece se o meu navegador não for compatível com WebGPU?',
        a: 'O painel explica isso e não oferece nenhum botão de carregamento: não há recurso a um servidor. O WebGPU está disponível nas versões recentes do Chrome, do Edge e do Firefox, e no Safari a partir da versão 26. No celular é preciso Chrome, Edge ou Samsung Internet no Android 12 ou mais recente, ou Safari no iOS 26; o Firefox para Android ainda não o oferece.',
      },
      {
        q: 'Os resumos e as respostas do assistente são 100 % confiáveis?',
        a: 'Não, e a interface lembra isso o tempo todo: é um modelo pequeno executado no seu dispositivo, capaz de um resumo fiel, mas não de um parecer jurídico. Confira sempre os elementos importantes no próprio documento, em especial os valores e as datas extraídos.',
      },
      {
        q: 'Como o assistente trata um documento longo demais para uma única solicitação?',
        a: 'O texto é dividido por páginas em trechos de cerca de 2400 tokens. Um resumo que abranja mais de um trecho é feito em duas passagens — resumo de cada parte, depois resumo desses resumos — e a interface indica isso em uma frase. Para uma pergunta, o modelo, no seu dispositivo, só lê os dois trechos mais pertinentes.',
      },
      {
        q: 'É possível criar fichas de revisão a partir de um curso?',
        a: 'Sim. «Fichas de revisão» tira do documento perguntas e as respostas, de até quatro partes de um curso longo. Cada resposta é comparada com o texto: se as suas palavras-chave não constam dele, a ficha é marcada «a verificar no curso», porque um modelo pequeno pode errar. «Baixar para o Anki (.txt)» exporta as fichas, uma por linha, para Anki, Quizlet ou Mnemosyne.',
      },
    ],
    hi: [
      {
        q: 'क्या असिस्टेंट के जवाब देने के लिए मेरी PDF की सामग्री किसी सर्वर पर जाती है?',
        a: 'नहीं। भाषा मॉडल आपके ब्राउज़र में, आपके डिवाइस के ग्राफ़िक्स कार्ड पर चलता है, एक बार डाउनलोड होने के बाद। हर जवाब के नीचे दिखने वाला नेटवर्क सूचक यह दिखाता है: असिस्टेंट के जवाब देते समय 0 बाइट भेजे गए। सिर्फ़ मॉडल का शुरुआती डाउनलोड, जो आपके क्लिक से पहले बताया जाता है, किसी दूसरी साइट से आता है (huggingface.co और raw.githubusercontent.com)।',
      },
      {
        q: 'शुरू करने से पहले कुछ डाउनलोड क्यों करना पड़ता है?',
        a: 'भाषा मॉडल खुद (डिफ़ॉल्ट रूप से लगभग 850 MB, या “ज़्यादा सटीक” विकल्प के लिए 2.2 GB) VellumPDF में शामिल नहीं है: वह आपके क्लिक पर एक बार डाउनलोड होता है और फिर आपके ब्राउज़र के कैश में रहता है। “इस डिवाइस से मॉडल हटाएँ” बटन उसे जब चाहें मिटा देता है।',
      },
      {
        q: 'अगर मेरा ब्राउज़र WebGPU समर्थित नहीं करता तो क्या होता है?',
        a: 'पैनल यह समझाता है और लोड करने का कोई बटन नहीं देता: किसी सर्वर पर लौटने का कोई विकल्प नहीं है। WebGPU Chrome, Edge और Firefox के हाल के संस्करणों में उपलब्ध है, और Safari में संस्करण 26 से। फ़ोन पर, Android 12 या नए पर Chrome, Edge या Samsung Internet चाहिए, या iOS 26 पर Safari; Android के लिए Firefox उसे अभी नहीं देता।',
      },
      {
        q: 'क्या असिस्टेंट के सारांश और जवाब 100% भरोसेमंद हैं?',
        a: 'नहीं, और इंटरफ़ेस यह लगातार याद दिलाता है: यह आपके डिवाइस पर चलने वाला एक छोटा मॉडल है, जो निष्ठापूर्वक सारांश दे सकता है पर किसी वकील की राय नहीं। महत्वपूर्ण बातें हमेशा दस्तावेज़ में ही जाँचें, ख़ासकर निकाली गई राशियाँ और तारीख़ें।',
      },
      {
        q: 'असिस्टेंट ऐसे दस्तावेज़ को कैसे सँभालता है जो एक ही अनुरोध में समाने के लिए बहुत लंबा है?',
        a: 'टेक्स्ट को पृष्ठों के हिसाब से लगभग 2 400 टोकन के टुकड़ों में काटा जाता है। एक टुकड़े से आगे का सारांश दो चरणों में होता है — हर भाग का सारांश, फिर उन सारांशों का सारांश — और इंटरफ़ेस यह एक वाक्य में बता देता है। किसी सवाल के लिए, आपके डिवाइस का मॉडल सिर्फ़ दो सबसे प्रासंगिक टुकड़े पढ़ता है।',
      },
      {
        q: 'क्या किसी पाठ्यक्रम से रिवीज़न कार्ड बनाए जा सकते हैं?',
        a: 'हाँ। “रिवीज़न कार्ड” दस्तावेज़ से सवाल और उनके जवाब निकालता है, किसी लंबे पाठ्यक्रम के चार भागों तक। हर जवाब की तुलना टेक्स्ट से की जाती है: अगर उसके मुख्य शब्द उसमें नहीं मिलते, तो कार्ड पर “पाठ्यक्रम में जाँचें” का निशान लगता है, क्योंकि छोटा मॉडल गलती कर सकता है। “Anki के लिए डाउनलोड करें (.txt)” कार्डों को, हर पंक्ति में एक, Anki, Quizlet या Mnemosyne के लिए एक्सपोर्ट करता है।',
      },
    ],
    ar: [
      {
        q: 'هل يُرسل محتوى ملف PDF الخاص بي إلى خادم ليجيب المساعد؟',
        a: 'لا. يعمل النموذج اللغوي داخل متصفحك، على البطاقة الرسومية لجهازك، بعد تنزيله. ويبيّن ذلك مؤشر الشبكة المعروض تحت كل إجابة: 0 بايت مُرسَل أثناء إجابة المساعد. ولا يأتي من موقع آخر سوى التنزيل الأولي للنموذج، المعلَن قبل نقرتك (huggingface.co وraw.githubusercontent.com).',
      },
      {
        q: 'لماذا يجب تنزيل شيء قبل البدء؟',
        a: 'النموذج اللغوي نفسه (نحو 850 م.ب افتراضيًا، أو 2.2 غيغابايت لخيار «أكثر دقة») غير مضمَّن في VellumPDF: بل يُنزَّل مرة واحدة، عند نقرتك، ثم يبقى في ذاكرة التخزين المؤقت لمتصفحك. ويمحوه الزر «حذف النموذج من هذا الجهاز» متى شئت.',
      },
      {
        q: 'ماذا يحدث إذا كان متصفحي لا يدعم WebGPU؟',
        a: 'تشرح اللوحة ذلك ولا تعرض أي زر تحميل: فلا يوجد بديل عبر خادم. وتتوفر WebGPU في الإصدارات الحديثة من Chrome وEdge وFirefox، وفي Safari ابتداءً من الإصدار 26. وعلى الهاتف، يلزم Chrome أو Edge أو Samsung Internet على Android 12 أو أحدث، أو Safari على iOS 26؛ ولا يتيحها Firefox لنظام Android بعد.',
      },
      {
        q: 'هل ملخصات المساعد وإجاباته موثوقة بنسبة 100%؟',
        a: 'لا، وتذكّر الواجهة بذلك باستمرار: فهو نموذج صغير يعمل على جهازك، قادر على ملخص أمين لا على رأي مختص قانوني. فتحقق دائمًا من العناصر المهمة في المستند نفسه، خصوصًا المبالغ والتواريخ المستخرجة.',
      },
      {
        q: 'كيف يعالج المساعد مستندًا أطول من أن يتسع في طلب واحد؟',
        a: 'يُقطَّع النص بحسب الصفحات إلى شرائح من نحو 2400 رمز. ويجري التلخيص الذي يتجاوز شريحة على مرحلتين — ملخص كل جزء، ثم ملخص هذه الملخصات — وتذكر الواجهة ذلك بجملة. وفي السؤال، لا يقرأ النموذج، على جهازك، سوى الشريحتين الأكثر صلة.',
      },
      {
        q: 'هل يمكن إنشاء بطاقات مراجعة من درس؟',
        a: 'نعم. تستخرج «بطاقات مراجعة» من المستند أسئلة وأجوبتها، حتى أربعة أجزاء من درس طويل. وتُقارَن كل إجابة بالنص: فإذا لم ترد كلماتها الحاملة فيه، وُسمت البطاقة «للتحقق منها في الدرس»، لأن نموذجًا صغيرًا قد يخطئ. ويصدّر «تنزيل لـ Anki (.txt)» البطاقات، بطاقة في كل سطر، لـAnki أو Quizlet أو Mnemosyne.',
      },
    ],
    th: [
      {
        q: 'เนื้อหาของ PDF ถูกส่งไปที่เซิร์ฟเวอร์เพื่อให้ผู้ช่วยตอบหรือไม่',
        a: 'ไม่ โมเดลภาษาทำงานในเบราว์เซอร์ของคุณ บนการ์ดจอของอุปกรณ์คุณ หลังดาวน์โหลดแล้ว ตัววัดเครือข่ายที่แสดงใต้คำตอบแต่ละข้อแสดงให้เห็น คือส่งออก 0 ไบต์ขณะที่ผู้ช่วยตอบ มีเพียงการดาวน์โหลดโมเดลครั้งแรก ซึ่งแจ้งไว้ก่อนการคลิกของคุณ ที่มาจากเว็บไซต์อื่น (huggingface.co และ raw.githubusercontent.com)',
      },
      {
        q: 'ทำไมต้องดาวน์โหลดบางอย่างก่อนเริ่ม',
        a: 'ตัวโมเดลภาษา (ประมาณ 850 MB ตามค่าเริ่มต้น หรือ 2.2 GB สำหรับตัวเลือก “แม่นยำกว่า”) ไม่ได้รวมอยู่ใน VellumPDF จะดาวน์โหลดหนึ่งครั้งเมื่อคุณคลิก แล้วอยู่ในแคชของเบราว์เซอร์ ปุ่ม “ลบโมเดลออกจากอุปกรณ์นี้” ลบออกได้เมื่อคุณต้องการ',
      },
      {
        q: 'จะเกิดอะไรขึ้นหากเบราว์เซอร์ของฉันไม่รองรับ WebGPU',
        a: 'แผงจะอธิบายและไม่มีปุ่มโหลดให้ เพราะไม่มีตัวสำรองบนเซิร์ฟเวอร์ WebGPU มีใน Chrome, Edge และ Firefox เวอร์ชันล่าสุด และใน Safari ตั้งแต่เวอร์ชัน 26 บนโทรศัพท์ ต้องใช้ Chrome, Edge หรือ Samsung Internet บน Android 12 หรือใหม่กว่า หรือ Safari บน iOS 26 Firefox สำหรับ Android ยังไม่รองรับ',
      },
      {
        q: 'บทสรุปและคำตอบของผู้ช่วยเชื่อถือได้ 100% หรือไม่',
        a: 'ไม่ และอินเทอร์เฟซเตือนอยู่เสมอ เป็นโมเดลขนาดเล็กที่ทำงานบนอุปกรณ์ของคุณ ทำบทสรุปที่ซื่อตรงได้ แต่ไม่ใช่ความเห็นของนักกฎหมาย โปรดตรวจสอบสิ่งสำคัญในตัวเอกสารเสมอ โดยเฉพาะจำนวนเงินและวันที่ที่ดึงมา',
      },
      {
        q: 'ผู้ช่วยจัดการเอกสารที่ยาวเกินกว่าจะอยู่ในคำขอเดียวอย่างไร',
        a: 'ข้อความถูกแบ่งตามหน้าเป็นส่วนละประมาณ 2,400 โทเค็น การสรุปที่เกินหนึ่งส่วนทำสองรอบ คือสรุปแต่ละส่วน แล้วสรุปของบทสรุปเหล่านั้น และอินเทอร์เฟซบอกในหนึ่งประโยค สำหรับคำถาม โมเดลบนอุปกรณ์ของคุณอ่านเฉพาะสองส่วนที่เกี่ยวข้องที่สุด',
      },
      {
        q: 'สร้างการ์ดทบทวนจากบทเรียนได้หรือไม่',
        a: 'ได้ “การ์ดทบทวน” ดึงคำถามและคำตอบจากเอกสาร ได้ถึงสี่ส่วนของบทเรียนยาว แต่ละคำตอบถูกเทียบกับข้อความ หากคำสำคัญของคำตอบไม่มีอยู่ในข้อความ การ์ดจะถูกทำเครื่องหมาย “ควรตรวจสอบกับเนื้อหาบทเรียน” เพราะโมเดลขนาดเล็กอาจผิดพลาดได้ “ดาวน์โหลดสำหรับ Anki (.txt)” ส่งออกการ์ด หนึ่งบรรทัดต่อหนึ่งการ์ด สำหรับ Anki, Quizlet หรือ Mnemosyne',
      },
    ],
    ja: [
      {
        q: 'アシスタントが回答するために、PDFの内容はサーバーに送られますか？',
        a: 'いいえ。言語モデルは、ダウンロードしたあと、お使いのブラウザー内の、デバイスのグラフィックカード上で動作します。各回答の下に表示されるネットワークのインジケーターが、それを裏づけます。アシスタントが回答している間、送信は0バイトです。クリックの前に告知される、最初のモデルのダウンロードだけが、別の場所（huggingface.coとraw.githubusercontent.com）から来ます。',
      },
      {
        q: '始める前に、何かをダウンロードする必要があるのは、なぜですか？',
        a: '言語モデルそのもの（既定で約850 MB、「高精度」では2.2 GB）は、VellumPDFには含まれていません。あなたのクリックで1回だけダウンロードされ、そのあと、ブラウザーのキャッシュに保存されます。「このデバイスからモデルを削除」ボタンで、いつでも消せます。',
      },
      {
        q: 'お使いのブラウザーがWebGPUに対応していない場合は、どうなりますか？',
        a: 'パネルがそのことを説明し、読み込みのボタンは表示されません。サーバーに頼る手段は、ありません。WebGPUは、Chrome、Edge、Firefoxの最近のバージョンと、Safari 26以降で使えます。スマートフォンでは、Android 12以降のChrome、Edge、Samsung Internet、またはiOS 26のSafariが必要です。Android版のFirefoxは、まだ対応していません。',
      },
      {
        q: 'アシスタントの要約や回答は、100％信頼できますか？',
        a: 'いいえ。画面も、常にそのことを思い出させます。お使いのデバイス上で動く小さなモデルで、忠実な要約はできても、法的な見解は出せません。重要な点、とくに抽出された金額や日付は、必ずドキュメント自体でご確認ください。',
      },
      {
        q: '1回のリクエストには長すぎるドキュメントを、アシスタントはどう扱いますか？',
        a: 'テキストは、ページ単位で、約2400トークンのまとまりに分けられます。複数のまとまりにまたがる要約は、2回に分けて行われます。各パートの要約をして、そのあと、その要約の要約をし、画面が、一文でそのことを示します。質問では、お使いのデバイス上のモデルが、最も関連の深い2つのまとまりだけを読みます。',
      },
      {
        q: '講義の内容から、復習カードを作れますか？',
        a: 'はい。「復習カード」は、長い講義の最大4つのパートから、ドキュメントの問いと答えを作ります。各答えは、テキストと照合され、その主要な語がテキストにない場合、カードに「授業の内容で要確認」の印が付きます。小さなモデルは、間違えることがあるためです。「Anki用にダウンロード（.txt）」は、カードを、1行に1枚で、Anki、Quizlet、Mnemosyne向けに書き出します。',
      },
    ],
    uk: [
      {
        q: 'Чи вміст мого PDF надсилається на сервер, щоб асистент відповів?',
        a: 'Ні. Мовна модель працює у Вашому браузері, на відеокарті Вашого пристрою, після завантаження. Індикатор мережі під кожною відповіддю це показує: 0 байтів надіслано, поки асистент відповідає. Лише початкове завантаження моделі, про яке повідомляють перед Вашим натисканням, надходить з іншого сайту (huggingface.co та raw.githubusercontent.com).',
      },
      {
        q: 'Чому перед початком треба щось завантажити?',
        a: 'Сама мовна модель (близько 850 МБ за замовчуванням або 2,2 ГБ для варіанта «точніша») не входить до VellumPDF: вона завантажується один раз, за Вашим натисканням, а потім залишається в кеші Вашого браузера. Кнопка «Видалити модель із цього пристрою» стирає її, коли Ви захочете.',
      },
      {
        q: 'Що буде, якщо мій браузер не підтримує WebGPU?',
        a: 'Панель пояснює це й не пропонує жодної кнопки завантаження: резервного варіанта на сервері немає. WebGPU доступний у нових версіях Chrome, Edge і Firefox та в Safari починаючи з версії 26. На телефоні потрібен Chrome, Edge чи Samsung Internet на Android 12 або новішому або Safari на iOS 26; Firefox для Android поки що його не підтримує.',
      },
      {
        q: 'Чи резюме та відповіді асистента надійні на 100 %?',
        a: 'Ні, і інтерфейс постійно про це нагадує: це невелика модель, що працює на Вашому пристрої, здатна на точне резюме, але не на висновок юриста. Завжди перевіряйте важливі відомості в самому документі, особливо витягнуті суми й дати.',
      },
      {
        q: 'Як асистент обробляє документ, надто довгий, щоб вміститися в один запит?',
        a: 'Текст розбивається за сторінками на частини приблизно по 2 400 токенів. Резюме понад одну частину робиться у два проходи (резюме кожної частини, а потім резюме цих резюме), і інтерфейс про це повідомляє одним реченням. Для запитання модель на Вашому пристрої читає лише дві найдоречніші частини.',
      },
      {
        q: 'Чи можна створити картки для повторення з конспекту?',
        a: 'Так. «Картки для повторення» складають із документа запитання та відповіді до них, до чотирьох частин довгого конспекту. Кожну відповідь порівнюють із текстом: якщо її ключових слів у ньому немає, картка позначається «перевірити за конспектом», бо невелика модель може помилятися. «Завантажити для Anki (.txt)» експортує картки, одна в рядку, для Anki, Quizlet чи Mnemosyne.',
      },
    ],
    ko: [
      {
        q: '어시스턴트가 답하도록 PDF의 내용이 서버로 전송되나요?',
        a: '아니요. 언어 모델은 내려받은 뒤 사용자의 브라우저에서, 기기의 그래픽 카드로 실행됩니다. 각 답변 아래에 표시되는 네트워크 표시기가 이를 입증합니다. 어시스턴트가 답하는 동안 전송된 데이터는 0바이트입니다. 클릭하기 전에 안내되는 모델의 최초 내려받기만 다른 곳(huggingface.co와 raw.githubusercontent.com)에서 옵니다.',
      },
      {
        q: '시작하기 전에 무언가를 내려받아야 하는 이유는 무엇인가요?',
        a: '언어 모델 자체(기본값은 약 850 MB, 「더 정확함」 옵션은 2.2 GB)는 VellumPDF에 포함되어 있지 않습니다. 사용자의 클릭으로 한 번 내려받은 뒤 브라우저 캐시에 보관됩니다. 「이 기기에서 모델 삭제」 버튼으로 원할 때 지울 수 있습니다.',
      },
      {
        q: '브라우저가 WebGPU를 지원하지 않으면 어떻게 되나요?',
        a: '패널이 이를 설명하며 불러오기 버튼을 제공하지 않습니다. 서버로 대신 처리하는 방법은 없습니다. WebGPU는 최신 버전의 Chrome, Edge, Firefox와 Safari 26부터 사용할 수 있습니다. 휴대폰에서는 Android 12 이상의 Chrome, Edge 또는 Samsung Internet, 또는 iOS 26의 Safari가 필요하며, Android용 Firefox는 아직 지원하지 않습니다.',
      },
      {
        q: '어시스턴트의 요약과 답변은 100 % 믿을 수 있나요?',
        a: '아니요, 인터페이스도 계속 이를 상기시킵니다. 기기에서 실행되는 소형 모델이며, 충실한 요약은 할 수 있지만 법률 의견은 낼 수 없습니다. 중요한 내용, 특히 추출된 금액과 날짜는 항상 문서 자체에서 확인하세요.',
      },
      {
        q: '어시스턴트는 한 번의 요청으로 처리하기에 너무 긴 문서를 어떻게 다루나요?',
        a: '텍스트는 페이지 단위로 약 2400토큰의 구간으로 나뉩니다. 한 구간을 넘는 요약은 두 번에 걸쳐 이루어집니다. 각 부분을 요약한 다음 그 요약들을 다시 요약하며, 인터페이스가 이를 한 문장으로 알려 줍니다. 질문의 경우 기기의 모델은 가장 관련 있는 두 구간만 읽습니다.',
      },
      {
        q: '강의 자료로 복습 카드를 만들 수 있나요?',
        a: '네. 「복습 카드」는 긴 강의의 최대 네 부분에서 문서의 질문과 답을 뽑습니다. 각 답은 텍스트와 대조되며, 핵심 단어가 텍스트에 없으면 소형 모델이 틀릴 수 있으므로 카드에 「교재에서 확인 필요」가 표시됩니다. 「Anki용으로 내려받기(.txt)」는 카드를 한 줄에 하나씩 Anki, Quizlet, Mnemosyne용으로 내보냅니다.',
      },
    ],
    ru: [
      {
        q: 'Уходит ли содержимое моего PDF на сервер, чтобы помощник мог отвечать?',
        a: 'Нет. Языковая модель работает в вашем браузере, на видеокарте вашего устройства, после того как будет загружена. Сетевой индикатор, показываемый под каждым ответом, это показывает: 0 байт отправлено, пока помощник отвечает. Только первоначальная загрузка модели, объявленная до вашего щелчка, идёт с другого сайта (huggingface.co и raw.githubusercontent.com).',
      },
      {
        q: 'Почему перед началом нужно что-то загружать?',
        a: 'Сама языковая модель (около 850 МБ по умолчанию или 2,2 ГБ для варианта «более точная») не входит в VellumPDF: она загружается один раз по вашему щелчку, а затем остаётся в кэше вашего браузера. Кнопка «Удалить модель с этого устройства» стирает её, когда вы захотите.',
      },
      {
        q: 'Что будет, если мой браузер не поддерживает WebGPU?',
        a: 'Панель объясняет это и не предлагает кнопки загрузки: запасного варианта через сервер нет. WebGPU доступен в свежих версиях Chrome, Edge и Firefox, а также в Safari начиная с версии 26. На телефоне нужен Chrome, Edge или Samsung Internet на Android 12 или новее либо Safari на iOS 26; Firefox для Android его пока не поддерживает.',
      },
      {
        q: 'Надёжны ли краткие содержания и ответы помощника на 100 %?',
        a: 'Нет, и интерфейс постоянно об этом напоминает: это небольшая модель, которая работает на вашем устройстве, способная на точный пересказ, но не на заключение юриста. Всегда проверяйте важные сведения в самом документе, особенно извлечённые суммы и даты.',
      },
      {
        q: 'Как помощник обрабатывает документ, слишком длинный для одного запроса?',
        a: 'Текст разбивается по страницам на части примерно по 2400 токенов. Краткое содержание, выходящее за одну часть, составляется в два прохода — краткое содержание каждой части, а затем краткое содержание этих кратких содержаний, — и интерфейс сообщает об этом одной фразой. Для вопроса модель на вашем устройстве читает только две самые подходящие части.',
      },
      {
        q: 'Можно ли создать карточки для повторения по конспекту?',
        a: 'Да. «Карточки для повторения» берёт из документа вопросы и ответы — до четырёх частей длинного курса. Каждый ответ сверяется с текстом: если его опорных слов там нет, карточка помечается «проверьте по конспекту», потому что небольшая модель может ошибаться. «Скачать для Anki (.txt)» экспортирует карточки по одной на строку — для Anki, Quizlet или Mnemosyne.',
      },
    ],
    zh: [
      {
        q: '为了让助手作答，我的 PDF 内容会被发送到服务器吗？',
        a: '不会。语言模型下载之后，会在您的浏览器中、在您设备的显卡上运行。每条回答下方显示的网络监测可以证明这一点：助手作答期间，发送了 0 字节。只有模型最初的下载，在您点击之前会事先说明，来自另一个网站（huggingface.co 和 raw.githubusercontent.com）。',
      },
      {
        q: '为什么开始之前，需要先下载东西？',
        a: '语言模型本身（默认约 850 MB，“更精确”选项约 2.2 GB）并不包含在 VellumPDF 中：它在您点击时下载一次，之后保留在您浏览器的缓存里。有一个“从此设备上删除模型”按钮，可以在您希望的时候把它清除。',
      },
      {
        q: '如果我的浏览器不支持 WebGPU，会怎样？',
        a: '面板会说明这一点，并且不提供任何加载按钮：没有通过服务器的备用方案。较新版本的 Chrome、Edge 和 Firefox，以及 26 及以上版本的 Safari，都支持 WebGPU。在手机上，需要 Android 12 或更高版本上的 Chrome、Edge 或三星浏览器（Samsung Internet），或 iOS 26 上的 Safari；Android 版 Firefox 目前还不支持。',
      },
      {
        q: '助手的总结和回答，百分之百可靠吗？',
        a: '不是，界面也一直在提醒这一点：这是一个运行在您设备上的小型模型，能给出忠实的摘要，但给不出律师的意见。请务必在文档本身中核实重要的内容，尤其是提取出的金额和日期。',
      },
      {
        q: '助手如何处理长到无法放进一次请求的文档？',
        a: '文字会按页，切分为每段约 2400 个词元的片段。超过一个片段的摘要，会分两遍完成——先总结每一部分，再总结这些摘要——界面会用一句话说明这一点。对于提问，您设备上的模型，只会阅读最相关的两个片段。',
      },
      {
        q: '可以根据一门课程的内容，制作复习卡片吗？',
        a: '可以。“复习卡片”会从文档中提取问题及其答案，对于长篇课程，最多取四个部分。每个答案都会与文字进行比对：如果其中的关键词没有出现在文中，这张卡片就会被标为“请对照教材核实”，因为小型模型可能会出错。“下载为 Anki 文件（.txt）”会导出这些卡片，每行一张，供 Anki、Quizlet 或 Mnemosyne 使用。',
      },
    ],
    pl: [
      {
        q: 'Czy treść mojego pliku PDF jest wysyłana na serwer, aby asystent mógł odpowiedzieć?',
        a: 'Nie. Model językowy działa w Twojej przeglądarce, na karcie graficznej Twojego urządzenia, po pobraniu. Wskaźnik sieci wyświetlany pod każdą odpowiedzią to potwierdza: 0 bajtów wysłanych, podczas gdy asystent odpowiada. Tylko początkowe pobranie modelu, zapowiedziane przed Twoim kliknięciem, pochodzi skądinąd (huggingface.co i raw.githubusercontent.com).',
      },
      {
        q: 'Dlaczego trzeba coś pobrać, zanim się zacznie?',
        a: 'Sam model językowy (około 850 MB domyślnie, albo 2,2 GB dla opcji „Dokładniejszy”) nie jest wbudowany w VellumPDF: jest pobierany raz, po Twoim kliknięciu, a następnie pozostaje w pamięci podręcznej Twojej przeglądarki. Przycisk „Usuń model z tego urządzenia” usuwa go, kiedy zechcesz.',
      },
      {
        q: 'Co się dzieje, jeśli moja przeglądarka nie obsługuje WebGPU?',
        a: 'Panel to wyjaśnia i nie oferuje żadnego przycisku wczytywania: nie ma odwołania do serwera. WebGPU jest dostępne w najnowszych wersjach Chrome, Edge i Firefox, a w Safari od wersji 26. Na telefonie potrzebny jest Chrome, Edge lub Samsung Internet na Androidzie 12 lub nowszym, albo Safari na iOS 26; Firefox na Androida jeszcze go nie oferuje.',
      },
      {
        q: 'Czy streszczenia i odpowiedzi asystenta są w 100% wiarygodne?',
        a: 'Nie, i interfejs przypomina o tym cały czas: to mały model działający na Twoim urządzeniu, zdolny do wiernego streszczenia, ale nie do opinii prawnej. Zawsze sprawdzaj ważne elementy w samym dokumencie, zwłaszcza wyodrębnione wartości i daty.',
      },
      {
        q: 'Jak asystent radzi sobie z dokumentem zbyt długim na jedno zapytanie?',
        a: 'Tekst jest dzielony według stron na fragmenty liczące około 2400 tokenów. Streszczenie obejmujące więcej niż jeden fragment jest wykonywane w dwóch przebiegach — streszczenie każdej części, a potem streszczenie tych streszczeń — a interfejs wskazuje to w jednym zdaniu. Przy pytaniu model, na Twoim urządzeniu, odczytuje tylko dwa najbardziej trafne fragmenty.',
      },
      {
        q: 'Czy można tworzyć fiszki powtórkowe na podstawie kursu?',
        a: 'Tak. „Fiszki powtórkowe” wyciąga z dokumentu pytania i odpowiedzi, z maksymalnie czterech części długiego kursu. Każda odpowiedź jest porównywana z tekstem: jeśli jej słowa kluczowe się w nim nie znajdują, fiszka jest oznaczona „do sprawdzenia w kursie”, ponieważ mały model może się mylić. „Pobierz do Anki (.txt)” eksportuje fiszki, jedną na linię, do Anki, Quizlet lub Mnemosyne.',
      },
    ],
    tr: [
      {
        q: 'Asistanın yanıt verebilmesi için PDF’imin içeriği bir sunucuya mı gönderiliyor?',
        a: 'Hayır. Dil modeli, indirildikten sonra tarayıcınızda, cihazınızın ekran kartında çalışır. Her yanıtın altında gösterilen ağ göstergesi bunu kanıtlar: asistan yanıt verirken 0 bayt gönderilir. Yalnızca, tıklamanızdan önce duyurulan ilk model indirmesi başka bir siteden gelir (huggingface.co ve raw.githubusercontent.com).',
      },
      {
        q: 'Başlamadan önce neden bir şey indirmem gerekiyor?',
        a: 'Dil modelinin kendisi (varsayılan olarak yaklaşık 850 MB, veya «daha kesin» seçeneği için 2,2 GB) VellumPDF’e dahil değildir: tıklamanızla bir kez indirilir ve ardından tarayıcınızın önbelleğinde kalır. Bir «Modeli bu cihazdan sil» düğmesi, istediğinizde onu siler.',
      },
      {
        q: 'Tarayıcım WebGPU’yu desteklemiyorsa ne olur?',
        a: 'Panel bunu açıklar ve hiçbir yükleme düğmesi sunmaz: bir sunucuya geri dönüş yoktur. WebGPU, Chrome, Edge ve Firefox’un güncel sürümlerinde ve 26. sürümden itibaren Safari’de mevcuttur. Telefonda Android 12 veya üzerinde Chrome, Edge ya da Samsung Internet, veya iOS 26’da Safari gerekir; Android için Firefox henüz bunu sunmuyor.',
      },
      {
        q: 'Asistanın özetleri ve yanıtları %100 güvenilir mi?',
        a: 'Hayır, ve arayüz bunu her adımda hatırlatır: cihazınızda çalışan, sadık bir özet çıkarabilen ama hukuki bir görüş veremeyen küçük bir modeldir. Önemli ayrıntıları her zaman belgenin kendisinde kontrol edin, özellikle çıkarılan tutarları ve tarihleri.',
      },
      {
        q: 'Asistan, tek bir istekte sığmayacak kadar uzun bir belgeyi nasıl işler?',
        a: 'Metin, sayfa sayfa yaklaşık 2400 jetonluk parçalara bölünür. Bir parçadan fazlasını kapsayan bir özet iki aşamada yapılır — her parçanın özeti, ardından bu özetlerin özeti — ve arayüz bunu tek bir cümleyle belirtir. Bir soru için model, cihazınızda, yalnızca en ilgili iki parçayı okur.',
      },
      {
        q: 'Ders notlarımdan tekrar kartları oluşturabilir miyim?',
        a: 'Evet. «Tekrar kartları», uzun bir dersin en fazla dört bölümünden belgeden sorular ve yanıtlarını çıkarır. Her yanıt metinle karşılaştırılır: anahtar kelimeleri metinde yoksa, kart «notlarınızda kontrol edin» olarak işaretlenir, çünkü küçük bir model yanılabilir. «Anki için indir (.txt)», kartları Anki, Quizlet veya Mnemosyne için satır başına bir kart olarak dışa aktarır.',
      },
    ],
    id: [
      {
        q: 'Apakah isi PDF saya dikirim ke server agar asisten dapat menjawab?',
        a: 'Tidak. Model bahasa berjalan di peramban Anda, pada kartu grafis perangkat Anda, setelah diunduh. Indikator jaringan yang ditampilkan di bawah setiap jawaban menunjukkannya: 0 byte terkirim saat asisten menjawab. Hanya unduhan awal model, yang diumumkan sebelum Anda mengklik, berasal dari situs lain (huggingface.co dan raw.githubusercontent.com).',
      },
      {
        q: 'Mengapa perlu mengunduh sesuatu sebelum memulai?',
        a: 'Model bahasa itu sendiri (sekitar 850 MB secara baku, atau 2,2 GB untuk opsi «lebih akurat») tidak disertakan dalam VellumPDF: model itu diunduh sekali, saat Anda mengklik, dan kemudian tetap berada di tembolok peramban Anda. Tombol «Hapus model dari perangkat ini» menghapusnya kapan pun Anda inginkan.',
      },
      {
        q: 'Apa yang terjadi jika peramban saya tidak mendukung WebGPU?',
        a: 'Panel menjelaskannya dan tidak menawarkan tombol pemuatan apa pun: tidak ada penggantian ke server. WebGPU tersedia pada versi terbaru Chrome, Edge, dan Firefox, serta Safari mulai versi 26. Di ponsel, diperlukan Chrome, Edge, atau Samsung Internet di Android 12 atau lebih baru, atau Safari di iOS 26; Firefox untuk Android belum mendukungnya.',
      },
      {
        q: 'Apakah ringkasan dan jawaban asisten 100% dapat diandalkan?',
        a: 'Tidak, dan antarmuka selalu mengingatkannya: ini adalah model kecil yang berjalan di perangkat Anda, mampu membuat ringkasan yang setia tetapi bukan pendapat ahli hukum. Selalu periksa hal-hal penting langsung di dokumennya, terutama jumlah dan tanggal yang diekstrak.',
      },
      {
        q: 'Bagaimana asisten memproses dokumen yang terlalu panjang untuk satu permintaan?',
        a: 'Teks dipotong per halaman menjadi bagian sekitar 2.400 token. Ringkasan yang melebihi satu bagian dilakukan dalam dua tahap — ringkasan setiap bagian, lalu ringkasan dari ringkasan-ringkasan itu — dan antarmuka menyatakannya dalam satu kalimat. Untuk sebuah pertanyaan, model, di perangkat Anda, hanya membaca dua bagian yang paling relevan.',
      },
      {
        q: 'Bisakah kartu belajar dibuat dari sebuah materi kuliah?',
        a: 'Bisa. «Kartu belajar» mengambil pertanyaan dan jawabannya dari dokumen, hingga empat bagian dari materi yang panjang. Setiap jawaban dibandingkan dengan teksnya: jika kata-kata kuncinya tidak ditemukan di sana, kartu itu ditandai «perlu diperiksa dalam materi», karena model kecil bisa saja keliru. «Unduh untuk Anki (.txt)» mengekspor kartu-kartu itu, satu per baris, untuk Anki, Quizlet, atau Mnemosyne.',
      },
    ],
    nl: [
      {
        q: 'Wordt de inhoud van mijn PDF naar een server gestuurd zodat de assistent kan antwoorden?',
        a: 'Nee. Het taalmodel draait in uw browser, op de videokaart van uw apparaat, nadat het is gedownload. De netwerkindicator die onder elk antwoord wordt getoond, bewijst dit: 0 byte verzonden terwijl de assistent antwoordt. Alleen de eerste download van het model, aangekondigd vóór uw klik, komt van elders (huggingface.co en raw.githubusercontent.com).',
      },
      {
        q: 'Waarom moet er iets worden gedownload voordat u kunt beginnen?',
        a: 'Het taalmodel zelf (standaard ongeveer 850 MB, of 2,2 GB voor de optie “Nauwkeuriger”) zit niet in VellumPDF: het wordt één keer gedownload, met uw klik, en blijft daarna in de cache van uw browser staan. Een knop “Model van dit apparaat verwijderen” wist het wanneer u dat wilt.',
      },
      {
        q: 'Wat gebeurt er als mijn browser geen ondersteuning biedt voor WebGPU?',
        a: 'Het paneel legt dit uit en biedt geen enkele laadknop: er wordt niet uitgeweken naar een server. WebGPU is beschikbaar in recente versies van Chrome, Edge en Firefox, en in Safari vanaf versie 26. Op de telefoon hebt u Chrome, Edge of Samsung Internet op Android 12 of nieuwer nodig, of Safari op iOS 26; Firefox voor Android biedt dit nog niet.',
      },
      {
        q: 'Zijn de samenvattingen en antwoorden van de assistent 100% betrouwbaar?',
        a: 'Nee, en de interface herinnert u daar voortdurend aan: het gaat om een klein model dat op uw apparaat draait, in staat tot een getrouwe samenvatting, maar niet tot een juridisch advies. Controleer belangrijke elementen altijd in het document zelf, vooral geëxtraheerde bedragen en datums.',
      },
      {
        q: 'Hoe gaat de assistent om met een document dat te lang is voor één verzoek?',
        a: 'De tekst wordt per pagina opgesplitst in stukken van ongeveer 2400 tokens. Een samenvatting die meer dan één stuk omvat, gebeurt in twee stappen — samenvatting van elk deel, daarna samenvatting van die samenvattingen — en de interface geeft dit aan in een zin. Bij een vraag leest het model, op uw apparaat, alleen de twee meest relevante stukken.',
      },
      {
        q: 'Is het mogelijk om studiekaarten te maken op basis van een cursus?',
        a: 'Ja. “Studiekaarten” haalt vragen en antwoorden uit het document, tot vier delen van een lange cursus. Elk antwoord wordt vergeleken met de tekst: staan uw kernwoorden er niet in, dan wordt de kaart gemarkeerd als “te controleren in de cursus”, want een klein model kan zich vergissen. “Downloaden voor Anki (.txt)” exporteert de kaarten, één per regel, voor Anki, Quizlet of Mnemosyne.',
      },
    ],
    vi: [
      {
        q: 'Nội dung tệp PDF của tôi có được gửi lên máy chủ để trợ lý trả lời không?',
        a: 'Không. Mô hình ngôn ngữ chạy ngay trong trình duyệt của bạn, trên card đồ họa của thiết bị, sau khi đã tải xuống. Chỉ báo mạng hiển thị dưới mỗi câu trả lời chứng minh điều đó: 0 byte được gửi đi trong khi trợ lý đang trả lời. Chỉ có lần tải mô hình ban đầu, được thông báo trước khi bạn nhấp, là đến từ một trang khác (huggingface.co và raw.githubusercontent.com).',
      },
      {
        q: 'Vì sao phải tải một thứ gì đó trước khi bắt đầu?',
        a: 'Bản thân mô hình ngôn ngữ (khoảng 850 MB theo mặc định, hoặc 2,2 GB cho tùy chọn «chính xác hơn») không được đóng gói sẵn trong VellumPDF: nó chỉ tải xuống một lần, khi bạn nhấp, rồi ở lại trong bộ nhớ đệm của trình duyệt. Một nút «Xóa mô hình khỏi thiết bị này» sẽ xóa nó bất cứ khi nào bạn muốn.',
      },
      {
        q: 'Điều gì xảy ra nếu trình duyệt của tôi không hỗ trợ WebGPU?',
        a: 'Bảng thông báo sẽ giải thích điều đó và không đưa ra nút tải nào cả: không có phương án dự phòng bằng máy chủ. WebGPU khả dụng trên các phiên bản gần đây của Chrome, Edge và Firefox, cũng như trên Safari từ phiên bản 26 trở đi. Trên điện thoại, cần có Chrome, Edge hoặc Samsung Internet trên Android 12 trở lên, hoặc Safari trên iOS 26; Firefox cho Android chưa hỗ trợ tính năng này.',
      },
      {
        q: 'Các bản tóm tắt và câu trả lời của trợ lý có đáng tin cậy 100% không?',
        a: 'Không, và giao diện luôn nhắc điều đó: đây là một mô hình nhỏ chạy trên thiết bị của bạn, có khả năng tóm tắt trung thực nhưng không đưa ra được ý kiến pháp lý. Hãy luôn kiểm tra lại các thông tin quan trọng ngay trong tài liệu gốc, đặc biệt là số tiền và ngày tháng được trích xuất.',
      },
      {
        q: 'Trợ lý xử lý thế nào với một tài liệu quá dài cho một yêu cầu duy nhất?',
        a: 'Văn bản được chia theo trang thành các đoạn khoảng 2400 token. Việc tóm tắt vượt quá một đoạn được thực hiện qua hai bước — tóm tắt từng phần, rồi tóm tắt các bản tóm tắt đó — và giao diện nêu rõ điều này trong một câu. Với một câu hỏi, mô hình, ngay trên thiết bị của bạn, chỉ đọc hai đoạn liên quan nhất.',
      },
      {
        q: 'Có thể tạo thẻ ghi nhớ ôn tập từ một bài giảng không?',
        a: 'Có. «Thẻ ghi nhớ» rút ra từ tài liệu các câu hỏi và câu trả lời tương ứng, từ tối đa bốn phần của một bài giảng dài. Mỗi câu trả lời được đối chiếu với văn bản gốc: nếu các từ khóa của nó không xuất hiện trong đó, thẻ sẽ được đánh dấu «cần kiểm tra lại trong bài giảng», vì một mô hình nhỏ có thể sai. «Tải xuống cho Anki (.txt)» xuất các thẻ, mỗi thẻ một dòng, dùng cho Anki, Quizlet hoặc Mnemosyne.',
      },
    ],
  },
  'transfert-appareils': {
    fr: [
      {
        q: 'Le fichier envoyé passe-t-il par un serveur VellumPDF ?',
        a: 'Non. Une fois les deux appareils connectés, le fichier circule directement entre eux par une connexion WebRTC ; il ne transite jamais par vellumpdf.ch. Seuls deux petits messages de mise en relation (l’offre et la réponse de connexion, quelques kilo-octets) passent par notre relais, le temps de faire se trouver les deux appareils.',
      },
      {
        q: 'Que voit le serveur de mise en relation ?',
        a: 'Rien de lisible. Les deux messages sont chiffrés en AES-GCM dans votre navigateur avant d’être déposés, avec une clé qui voyage uniquement dans le code QR, après le `#` de l’adresse — une partie qu’un navigateur n’envoie jamais à un serveur. Le relais ne garde ces octets illisibles que cinq minutes, sans base de données ni journal.',
      },
      {
        q: 'Pourquoi le transfert échoue-t-il sur certains réseaux ?',
        a: 'Chaque appareil demande son adresse publique à un serveur STUN de Cloudflare pour tenter une connexion directe. Sans serveur relais de trafic (TURN), certains réseaux d’entreprise ou mobiles bloquent quand même cette connexion directe. Le message d’erreur le précise et conseille de mettre les deux appareils sur le même réseau Wi-Fi.',
      },
      {
        q: 'Y a-t-il une limite de taille ou de type de fichier ?',
        a: 'Aucun type de fichier n’est refusé. La limite pratique est la mémoire de l’appareil : le fichier est lu entièrement en mémoire avant l’envoi, donc un fichier volumineux peut échouer sur un appareil peu puissant, en particulier un téléphone.',
      },
      {
        q: 'Comment savoir que le fichier reçu est intact ?',
        a: 'L’appareil qui envoie calcule l’empreinte SHA-256 du fichier et l’annonce à la fin du transfert ; l’appareil qui reçoit recalcule la même empreinte et compare. Une empreinte différente ou un fichier incomplet est signalé comme tel, jamais présenté comme reçu.',
      },
    ],
    de: [
      {
        q: 'Läuft die gesendete Datei über einen VellumPDF-Server?',
        a: 'Nein. Sobald die beiden Geräte verbunden sind, fliesst die Datei direkt zwischen ihnen über eine WebRTC-Verbindung; sie läuft nie über vellumpdf.ch. Nur zwei kleine Nachrichten für den Verbindungsaufbau (Angebot und Antwort, wenige Kilobyte) laufen über unser Relais, nur so lange, bis sich die beiden Geräte gefunden haben.',
      },
      {
        q: 'Was sieht der Server für den Verbindungsaufbau?',
        a: 'Nichts Lesbares. Beide Nachrichten werden in Ihrem Browser mit AES-GCM verschlüsselt, bevor sie abgelegt werden, mit einem Schlüssel, der nur im QR-Code reist, nach dem `#` der Adresse — ein Teil, den ein Browser nie an einen Server sendet. Das Relais bewahrt diese unlesbaren Bytes nur fünf Minuten auf, ohne Datenbank oder Protokoll.',
      },
      {
        q: 'Warum schlägt die Übertragung in manchen Netzen fehl?',
        a: 'Jedes Gerät fragt einen STUN-Server von Cloudflare nach seiner öffentlichen Adresse, um eine direkte Verbindung zu versuchen. Ohne Relais-Server für den Datenverkehr (TURN) blockieren manche Firmen- oder Mobilfunknetze diese direkte Verbindung trotzdem. Die Fehlermeldung nennt dies und empfiehlt, beide Geräte ins gleiche WLAN zu bringen.',
      },
      {
        q: 'Gibt es eine Grössen- oder Dateitypbeschränkung?',
        a: 'Kein Dateityp wird abgelehnt. Die praktische Grenze ist der Arbeitsspeicher des Geräts: Die Datei wird vor dem Senden vollständig in den Speicher geladen, sodass eine grosse Datei auf einem leistungsschwachen Gerät, insbesondere einem Handy, scheitern kann.',
      },
      {
        q: 'Wie erkennt man, dass die empfangene Datei unversehrt ist?',
        a: 'Das sendende Gerät berechnet die SHA-256-Prüfsumme der Datei und teilt sie am Ende der Übertragung mit; das empfangende Gerät berechnet dieselbe Prüfsumme neu und vergleicht sie. Eine abweichende Prüfsumme oder eine unvollständige Datei wird als solche gemeldet, nie als erfolgreich empfangen dargestellt.',
      },
    ],
    it: [
      {
        q: 'Il file inviato passa da un server VellumPDF?',
        a: 'No. Una volta collegati i due dispositivi, il file circola direttamente tra loro tramite una connessione WebRTC; non transita mai da vellumpdf.ch. Solo due piccoli messaggi di messa in contatto (l’offerta e la risposta di connessione, pochi kilobyte) passano dal nostro relè, il tempo necessario ai due dispositivi per trovarsi.',
      },
      {
        q: 'Cosa vede il server di messa in contatto?',
        a: 'Nulla di leggibile. I due messaggi sono cifrati in AES-GCM nel Suo browser prima di essere depositati, con una chiave che viaggia solo nel codice QR, dopo il `#` dell’indirizzo — una parte che un browser non invia mai a un server. Il relè conserva questi byte illeggibili solo per cinque minuti, senza database né registro.',
      },
      {
        q: 'Perché il trasferimento fallisce su alcune reti?',
        a: 'Ogni dispositivo chiede il proprio indirizzo pubblico a un server STUN di Cloudflare per tentare una connessione diretta. Senza un server relè per il traffico (TURN), alcune reti aziendali o mobili bloccano comunque questa connessione diretta. Il messaggio di errore lo segnala e consiglia di mettere i due dispositivi sulla stessa rete Wi-Fi.',
      },
      {
        q: 'C’è un limite di dimensione o di tipo di file?',
        a: 'Nessun tipo di file viene rifiutato. Il limite pratico è la memoria del dispositivo: il file viene letto interamente in memoria prima dell’invio, quindi un file voluminoso può non riuscire su un dispositivo poco potente, in particolare un telefono.',
      },
      {
        q: 'Come si fa a sapere che il file ricevuto è integro?',
        a: 'Il dispositivo che invia calcola l’impronta SHA-256 del file e la comunica alla fine del trasferimento; il dispositivo che riceve ricalcola la stessa impronta e la confronta. Un’impronta diversa o un file incompleto viene segnalato come tale, mai presentato come ricevuto correttamente.',
      },
    ],
    en: [
      {
        q: 'Does the sent file pass through a VellumPDF server?',
        a: 'No. Once the two devices are connected, the file flows directly between them over a WebRTC connection; it never goes through vellumpdf.ch. Only two small pairing messages (the connection offer and answer, a few kilobytes) pass through our relay, just long enough for the two devices to find each other.',
      },
      {
        q: 'What does the pairing server see?',
        a: 'Nothing readable. Both messages are encrypted with AES-GCM in your browser before being deposited, with a key that travels only in the QR code, after the `#` in the address — a part a browser never sends to a server. The relay keeps these unreadable bytes for five minutes at most, with no database and no log.',
      },
      {
        q: 'Why does the transfer fail on some networks?',
        a: 'Each device asks a Cloudflare STUN server for its public address to attempt a direct connection. Without a traffic relay server (TURN), some company or mobile networks still block that direct connection. The error message says so and suggests putting both devices on the same Wi-Fi network.',
      },
      {
        q: 'Is there a size or file-type limit?',
        a: 'No file type is refused. The practical limit is the device’s memory: the file is read entirely into memory before sending, so a large file can fail on a less powerful device, especially a phone.',
      },
      {
        q: 'How can I tell the received file is intact?',
        a: 'The sending device computes the file’s SHA-256 checksum and announces it at the end of the transfer; the receiving device recomputes the same checksum and compares it. A mismatched checksum or an incomplete file is flagged as such, never shown as successfully received.',
      },
    ],
    es: [
      {
        q: '¿El archivo enviado pasa por un servidor de VellumPDF?',
        a: 'No. Una vez conectados los dos dispositivos, el archivo circula directamente entre ellos mediante una conexión WebRTC; nunca transita por vellumpdf.ch. Solo dos pequeños mensajes de emparejamiento (la oferta y la respuesta de conexión, unos pocos kilobytes) pasan por nuestro relé, el tiempo necesario para que los dos dispositivos se encuentren.',
      },
      {
        q: '¿Qué ve el servidor de emparejamiento?',
        a: 'Nada legible. Ambos mensajes se cifran con AES-GCM en su navegador antes de depositarse, con una clave que viaja únicamente en el código QR, después del `#` de la dirección — una parte que un navegador nunca envía a un servidor. El relé conserva estos bytes ilegibles solo durante cinco minutos, sin base de datos ni registro.',
      },
      {
        q: '¿Por qué falla la transferencia en algunas redes?',
        a: 'Cada dispositivo solicita su dirección pública a un servidor STUN de Cloudflare para intentar una conexión directa. Sin un servidor de retransmisión de tráfico (TURN), algunas redes corporativas o móviles bloquean igualmente esa conexión directa. El mensaje de error lo indica y aconseja poner ambos dispositivos en la misma red Wi-Fi.',
      },
      {
        q: '¿Hay un límite de tamaño o de tipo de archivo?',
        a: 'No se rechaza ningún tipo de archivo. El límite práctico es la memoria del dispositivo: el archivo se lee por completo en memoria antes del envío, por lo que un archivo voluminoso puede fallar en un dispositivo poco potente, en particular un teléfono.',
      },
      {
        q: '¿Cómo se sabe que el archivo recibido está íntegro?',
        a: 'El dispositivo que envía calcula la huella SHA-256 del archivo y la anuncia al final de la transferencia; el dispositivo que recibe recalcula la misma huella y la compara. Una huella distinta o un archivo incompleto se señala como tal, nunca se presenta como recibido correctamente.',
      },
    ],
    pt: [
      {
        q: 'O arquivo enviado passa por um servidor do VellumPDF?',
        a: 'Não. Depois que os dois dispositivos se conectam, o arquivo circula diretamente entre eles por uma conexão WebRTC; ele nunca passa por vellumpdf.ch. Só duas pequenas mensagens de pareamento (a oferta e a resposta de conexão, alguns kilobytes) passam pelo nosso retransmissor, pelo tempo necessário para que os dois dispositivos se encontrem.',
      },
      {
        q: 'O que o servidor de pareamento vê?',
        a: 'Nada legível. As duas mensagens são criptografadas com AES-GCM no seu navegador antes de serem depositadas, com uma chave que viaja apenas no código QR, depois do `#` do endereço — uma parte que um navegador nunca envia a um servidor. O retransmissor guarda esses bytes ilegíveis por apenas cinco minutos, sem banco de dados nem registro.',
      },
      {
        q: 'Por que a transferência falha em algumas redes?',
        a: 'Cada dispositivo pede o seu endereço público a um servidor STUN da Cloudflare para tentar uma conexão direta. Sem um servidor de retransmissão de tráfego (TURN), algumas redes corporativas ou móveis bloqueiam mesmo assim essa conexão direta. A mensagem de erro indica isso e aconselha colocar os dois dispositivos na mesma rede Wi-Fi.',
      },
      {
        q: 'Há um limite de tamanho ou de tipo de arquivo?',
        a: 'Nenhum tipo de arquivo é recusado. O limite prático é a memória do dispositivo: o arquivo é lido inteiro na memória antes do envio, então um arquivo volumoso pode falhar em um dispositivo pouco potente, em especial um celular.',
      },
      {
        q: 'Como saber se o arquivo recebido está íntegro?',
        a: 'O dispositivo que envia calcula a impressão digital SHA-256 do arquivo e a anuncia no fim da transferência; o dispositivo que recebe recalcula a mesma impressão e a compara. Uma impressão diferente ou um arquivo incompleto é sinalizado como tal, nunca apresentado como recebido corretamente.',
      },
    ],
    hi: [
      {
        q: 'क्या भेजी गई फ़ाइल किसी VellumPDF सर्वर से होकर गुज़रती है?',
        a: 'नहीं। दोनों डिवाइस जुड़ जाने के बाद, फ़ाइल WebRTC कनेक्शन से सीधे उनके बीच चलती है; वह vellumpdf.ch से कभी नहीं गुज़रती। सिर्फ़ मिलाने वाले दो छोटे संदेश (कनेक्शन का प्रस्ताव और उसका उत्तर, कुछ किलोबाइट) हमारे रिले से होकर जाते हैं, दोनों डिवाइसों को एक-दूसरे को खोजने भर के समय के लिए।',
      },
      {
        q: 'मिलाने वाला सर्वर क्या देखता है?',
        a: 'कुछ भी पढ़ने योग्य नहीं। दोनों संदेश रखे जाने से पहले आपके ब्राउज़र में AES-GCM में एन्क्रिप्ट होते हैं, एक ऐसी कुंजी से जो सिर्फ़ QR कोड में, पते के `#` के बाद चलती है — वह हिस्सा जिसे ब्राउज़र कभी किसी सर्वर को नहीं भेजता। रिले इन अपठनीय बाइटों को सिर्फ़ पाँच मिनट रखता है, बिना डेटाबेस और बिना लॉग के।',
      },
      {
        q: 'कुछ नेटवर्क पर ट्रांसफ़र विफल क्यों होता है?',
        a: 'हर डिवाइस सीधा कनेक्शन आज़माने के लिए Cloudflare के STUN सर्वर से अपना सार्वजनिक पता पूछता है। ट्रैफ़िक रिले सर्वर (TURN) के बिना, कुछ कंपनी या मोबाइल नेटवर्क फिर भी इस सीधे कनेक्शन को रोक देते हैं। त्रुटि संदेश यह बताता है और दोनों डिवाइसों को एक ही Wi-Fi नेटवर्क पर रखने की सलाह देता है।',
      },
      {
        q: 'क्या फ़ाइल के आकार या प्रकार की कोई सीमा है?',
        a: 'किसी भी प्रकार की फ़ाइल अस्वीकार नहीं की जाती। व्यावहारिक सीमा डिवाइस की मेमोरी है: फ़ाइल भेजने से पहले पूरी की पूरी मेमोरी में पढ़ी जाती है, इसलिए कम शक्तिशाली डिवाइस पर, ख़ासकर फ़ोन पर, बड़ी फ़ाइल विफल हो सकती है।',
      },
      {
        q: 'कैसे पता चले कि मिली हुई फ़ाइल सही-सलामत है?',
        a: 'भेजने वाला डिवाइस फ़ाइल का SHA-256 फ़िंगरप्रिंट निकालता है और ट्रांसफ़र के अंत में उसकी घोषणा करता है; पाने वाला डिवाइस वही फ़िंगरप्रिंट दोबारा निकालकर मिलान करता है। अलग फ़िंगरप्रिंट या अधूरी फ़ाइल को वैसा ही बताया जाता है, उसे कभी प्राप्त हुई फ़ाइल की तरह नहीं दिखाया जाता।',
      },
    ],
    ar: [
      {
        q: 'هل يمر الملف المُرسَل عبر خادم VellumPDF؟',
        a: 'لا. بعد اتصال الجهازين، ينتقل الملف مباشرة بينهما عبر اتصال WebRTC؛ ولا يمر أبدًا عبر vellumpdf.ch. ولا يمر عبر وسيطنا سوى رسالتين صغيرتين للربط (عرض الاتصال والرد عليه، بضعة كيلوبايتات)، لوقت ما يلزم ليجد الجهازان بعضهما.',
      },
      {
        q: 'ماذا يرى خادم الربط؟',
        a: 'لا شيء مقروءًا. فالرسالتان مشفّرتان بـAES-GCM داخل متصفحك قبل إيداعهما، بمفتاح لا ينتقل إلا في رمز QR، بعد `#` في العنوان — وهو جزء لا يرسله متصفح إلى خادم أبدًا. ولا يحتفظ الوسيط بهذه البايتات غير المقروءة إلا خمس دقائق، دون قاعدة بيانات ودون سجل.',
      },
      {
        q: 'لماذا يفشل النقل على بعض الشبكات؟',
        a: 'يطلب كل جهاز عنوانه العام من خادم STUN لدى Cloudflare لمحاولة اتصال مباشر. ومن دون خادم لترحيل الحركة (TURN)، تحجب بعض شبكات الشركات أو الهاتف المحمول مع ذلك هذا الاتصال المباشر. وتوضح رسالة الخطأ ذلك وتنصح بوضع الجهازين على شبكة Wi-Fi نفسها.',
      },
      {
        q: 'هل هناك حد لحجم الملف أو نوعه؟',
        a: 'لا يُرفض أي نوع من الملفات. والحد العملي هو ذاكرة الجهاز: فيُقرأ الملف كاملًا في الذاكرة قبل الإرسال، وقد يفشل ملف ضخم على جهاز ضعيف، خصوصًا هاتف.',
      },
      {
        q: 'كيف أعرف أن الملف المستلَم سليم؟',
        a: 'يحسب الجهاز المرسِل بصمة SHA-256 للملف ويعلنها في نهاية النقل؛ ويعيد الجهاز المستقبِل حساب البصمة نفسها ويقارن. وتُشار البصمة المختلفة أو الملف غير المكتمل بوصفها كذلك، ولا تُعرض أبدًا على أنها مستلَمة.',
      },
    ],
    th: [
      {
        q: 'ไฟล์ที่ส่งผ่านเซิร์ฟเวอร์ของ VellumPDF หรือไม่',
        a: 'ไม่ เมื่ออุปกรณ์ทั้งสองเชื่อมต่อกันแล้ว ไฟล์ไหลระหว่างกันโดยตรงผ่านการเชื่อมต่อ WebRTC ไม่เคยผ่าน vellumpdf.ch มีเพียงข้อความเชื่อมต่อขนาดเล็กสองข้อความ (ข้อเสนอและคำตอบของการเชื่อมต่อ ขนาดไม่กี่กิโลไบต์) ที่ผ่านตัวส่งต่อของเรา ในช่วงที่ทำให้อุปกรณ์ทั้งสองหากันเจอ',
      },
      {
        q: 'เซิร์ฟเวอร์เชื่อมต่อเห็นอะไร',
        a: 'ไม่เห็นอะไรที่อ่านได้ ทั้งสองข้อความถูกเข้ารหัสด้วย AES-GCM ในเบราว์เซอร์ของคุณก่อนวาง ด้วยกุญแจที่เดินทางเฉพาะในคิวอาร์โค้ด หลังเครื่องหมาย `#` ของที่อยู่ ซึ่งเป็นส่วนที่เบราว์เซอร์ไม่เคยส่งให้เซิร์ฟเวอร์ ตัวส่งต่อเก็บไบต์ที่อ่านไม่ได้เหล่านี้ไว้เพียงห้านาที โดยไม่มีฐานข้อมูลและไม่มีบันทึก',
      },
      {
        q: 'ทำไมการถ่ายโอนจึงล้มเหลวบนบางเครือข่าย',
        a: 'แต่ละอุปกรณ์ขอที่อยู่สาธารณะของตนจากเซิร์ฟเวอร์ STUN ของ Cloudflare เพื่อพยายามเชื่อมต่อโดยตรง เมื่อไม่มีเซิร์ฟเวอร์ส่งต่อทราฟฟิก (TURN) เครือข่ายขององค์กรหรือมือถือบางแห่งก็ยังบล็อกการเชื่อมต่อโดยตรงนี้ ข้อความผิดพลาดระบุเรื่องนี้และแนะนำให้ใช้อุปกรณ์ทั้งสองบนเครือข่าย Wi-Fi เดียวกัน',
      },
      {
        q: 'มีขีดจำกัดขนาดหรือประเภทของไฟล์หรือไม่',
        a: 'ไม่ปฏิเสธไฟล์ประเภทใด ขีดจำกัดที่แท้จริงคือหน่วยความจำของอุปกรณ์ ไฟล์ถูกอ่านทั้งไฟล์เข้าหน่วยความจำก่อนส่ง ไฟล์ที่ใหญ่จึงอาจล้มเหลวบนอุปกรณ์ที่ไม่แรง โดยเฉพาะโทรศัพท์',
      },
      {
        q: 'รู้ได้อย่างไรว่าไฟล์ที่ได้รับสมบูรณ์',
        a: 'อุปกรณ์ที่ส่งคำนวณค่าแฮช SHA-256 ของไฟล์และประกาศเมื่อการถ่ายโอนเสร็จ อุปกรณ์ที่รับคำนวณค่าแฮชเดียวกันใหม่แล้วเทียบ หากค่าต่างกันหรือไฟล์ไม่สมบูรณ์ จะแจ้งเช่นนั้น ไม่เคยแสดงว่าได้รับแล้ว',
      },
    ],
    ja: [
      {
        q: '送信されたファイルは、VellumPDFのサーバーを通りますか？',
        a: 'いいえ。2つのデバイスが接続されたあと、ファイルは、WebRTC接続を通じて、デバイス間を直接行き来します。vellumpdf.chを通ることは、決してありません。ペアリング用の小さな2通のメッセージ（接続の提案と応答、数キロバイト）だけが、2つのデバイスが出会うのに必要な間、当社の中継を通ります。',
      },
      {
        q: 'ペアリングのサーバーには、何が見えますか？',
        a: '読めるものは、何もありません。2通のメッセージは、預けられる前に、お使いのブラウザーでAES-GCMにより暗号化されます。その鍵は、QRコードの中の、アドレスの`#`のあとにだけあり、ブラウザーがサーバーに送ることのない部分です。中継は、その読めないバイト列を、わずか5分間だけ保管します。データベースも、ログもありません。',
      },
      {
        q: '一部のネットワークで、転送が失敗するのは、なぜですか？',
        a: '各デバイスは、直接接続を試みるため、自分の公開アドレスを、CloudflareのSTUNサーバーに尋ねます。通信を中継するサーバー（TURN）がないので、一部の企業ネットワークや携帯回線は、それでもこの直接接続をブロックします。エラーメッセージがそれを示し、2つのデバイスを同じWi-Fiネットワークにつなぐよう助言します。',
      },
      {
        q: 'ファイルのサイズや種類に、制限はありますか？',
        a: '拒否されるファイルの種類は、ありません。現実的な限界は、デバイスのメモリです。ファイルは、送信の前に、全体がメモリに読み込まれるので、処理能力の低いデバイス、特にスマートフォンでは、大きなファイルは失敗することがあります。',
      },
      {
        q: '受信したファイルが無傷かどうかは、どうやってわかりますか？',
        a: '送信するデバイスが、ファイルのSHA-256フィンガープリントを計算し、転送の終わりに告知します。受信するデバイスは、同じフィンガープリントを再計算して、比べます。フィンガープリントが違う、またはファイルが不完全な場合は、そのように示され、正しく受信したものとして示されることは、決してありません。',
      },
    ],
    uk: [
      {
        q: 'Чи надісланий файл проходить через сервер VellumPDF?',
        a: 'Ні. Щойно обидва пристрої зʼєднано, файл ходить безпосередньо між ними через зʼєднання WebRTC; він ніколи не проходить через vellumpdf.ch. Лише два невеликі повідомлення зіставлення (пропозиція й відповідь зʼєднання, кілька кілобайтів) проходять через наш ретранслятор, доки обидва пристрої знаходять один одного.',
      },
      {
        q: 'Що бачить сервер зіставлення?',
        a: 'Нічого читабельного. Обидва повідомлення шифруються в AES-GCM у Вашому браузері, перш ніж їх розмістять, ключем, що подорожує лише в QR-коді, після `#` в адресі: цю частину браузер ніколи не надсилає на сервер. Ретранслятор зберігає ці нечитабельні байти лише пʼять хвилин, без бази даних і журналу.',
      },
      {
        q: 'Чому передавання не вдається в деяких мережах?',
        a: 'Кожен пристрій запитує свою публічну адресу в сервера STUN від Cloudflare, щоб спробувати пряме зʼєднання. Без сервера ретрансляції трафіку (TURN) деякі корпоративні чи мобільні мережі все одно блокують це пряме зʼєднання. Повідомлення про помилку це уточнює й радить підключити обидва пристрої до тієї самої мережі Wi-Fi.',
      },
      {
        q: 'Чи є обмеження розміру чи типу файлу?',
        a: 'Жоден тип файлу не відхиляється. Практичне обмеження — памʼять пристрою: файл повністю читається в памʼять перед надсиланням, тож великий файл може не пройти на слабкому пристрої, особливо на телефоні.',
      },
      {
        q: 'Як дізнатися, що отриманий файл цілий?',
        a: 'Пристрій, що надсилає, обчислює відбиток SHA-256 файлу й повідомляє його наприкінці передавання; пристрій, що отримує, повторно обчислює той самий відбиток і порівнює. Інший відбиток чи неповний файл позначається як такий, ніколи не подається як отриманий.',
      },
    ],
    ko: [
      {
        q: '전송한 파일이 VellumPDF 서버를 거치나요?',
        a: '아니요. 두 기기가 연결된 뒤에는 파일이 WebRTC 연결로 두 기기 사이를 직접 오가며, vellumpdf.ch를 거치지 않습니다. 작은 페어링 메시지 두 개(연결 제안과 응답, 몇 킬로바이트)만 두 기기가 서로를 찾는 데 필요한 시간 동안 저희 중계 서버를 거칩니다.',
      },
      {
        q: '페어링 서버는 무엇을 볼 수 있나요?',
        a: '읽을 수 있는 것은 아무것도 없습니다. 두 메시지는 맡기기 전에 브라우저에서 AES-GCM으로 암호화되며, 키는 QR 코드 속 주소의 `#` 뒤에만 담겨 이동합니다. 브라우저가 서버로 보내지 않는 부분입니다. 중계 서버는 읽을 수 없는 이 바이트를 단 5분 동안만 보관하며, 데이터베이스도 로그도 없습니다.',
      },
      {
        q: '일부 네트워크에서 전송이 실패하는 이유는 무엇인가요?',
        a: '각 기기는 직접 연결을 시도하기 위해 Cloudflare의 STUN 서버에 공인 주소를 묻습니다. 트래픽 중계 서버(TURN)가 없으면 일부 회사망이나 모바일망은 그래도 이 직접 연결을 차단합니다. 오류 메시지가 이를 알려 주고 두 기기를 같은 Wi-Fi 네트워크에 연결하라고 안내합니다.',
      },
      {
        q: '파일 크기나 형식에 제한이 있나요?',
        a: '거부되는 파일 형식은 없습니다. 현실적인 제한은 기기의 메모리입니다. 파일은 전송하기 전에 메모리에 통째로 읽히므로, 용량이 큰 파일은 사양이 낮은 기기, 특히 휴대폰에서 실패할 수 있습니다.',
      },
      {
        q: '받은 파일이 온전한지 어떻게 알 수 있나요?',
        a: '보내는 기기가 파일의 SHA-256 지문을 계산하여 전송이 끝날 때 알리고, 받는 기기가 같은 지문을 다시 계산하여 비교합니다. 지문이 다르거나 파일이 불완전하면 그대로 표시되며, 올바르게 받은 것처럼 보여 주는 일은 없습니다.',
      },
    ],
    ru: [
      {
        q: 'Проходит ли отправленный файл через сервер VellumPDF?',
        a: 'Нет. Когда два устройства соединены, файл идёт напрямую между ними по соединению WebRTC; он никогда не проходит через vellumpdf.ch. Через наш ретранслятор проходят только два небольших служебных сообщения для установления связи (предложение и ответ соединения, несколько килобайт), пока два устройства находят друг друга.',
      },
      {
        q: 'Что видит сервер для установления связи?',
        a: 'Ничего читаемого. Оба сообщения шифруются в AES-GCM в вашем браузере до помещения на сервер, ключом, который путешествует только в QR-коде, после `#` в адресе, — части, которую браузер никогда не отправляет на сервер. Ретранслятор хранит эти нечитаемые байты всего пять минут, без базы данных и без журнала.',
      },
      {
        q: 'Почему передача не удаётся в некоторых сетях?',
        a: 'Каждое устройство запрашивает свой публичный адрес у сервера STUN компании Cloudflare, чтобы попытаться установить прямое соединение. Без сервера-ретранслятора трафика (TURN) некоторые корпоративные и мобильные сети всё равно блокируют это прямое соединение. Сообщение об ошибке это уточняет и советует подключить оба устройства к одной сети Wi-Fi.',
      },
      {
        q: 'Есть ли ограничение по размеру или типу файла?',
        a: 'Ни один тип файла не отклоняется. Практический предел — память устройства: файл целиком читается в память перед отправкой, поэтому большой файл может не пройти на маломощном устройстве, особенно на телефоне.',
      },
      {
        q: 'Как узнать, что полученный файл не изменён?',
        a: 'Отправляющее устройство вычисляет хэш SHA-256 файла и объявляет его в конце передачи; принимающее устройство заново вычисляет тот же хэш и сравнивает. Отличающийся хэш или неполный файл отмечается как таковой и никогда не выдаётся за полученный.',
      },
    ],
    zh: [
      {
        q: '发送的文件，会经过 VellumPDF 的服务器吗？',
        a: '不会。两台设备连接之后，文件会通过 WebRTC 连接，直接在它们之间传输；它从不经过 vellumpdf.ch。只有两条用于建立连接的小消息（连接的提议和应答，几千字节），会在让两台设备找到彼此的这段时间里，经过我们的中继。',
      },
      {
        q: '用于建立连接的服务器，能看到什么？',
        a: '没有任何可读的内容。这两条消息在放上去之前，会先在您的浏览器中用 AES-GCM 加密，所用的密钥只存在于二维码中，位于地址的“#”之后——浏览器从不会把这一部分发送给服务器。中继只会把这些不可读的字节保留五分钟，没有数据库，也没有日志。',
      },
      {
        q: '为什么传输在某些网络上会失败？',
        a: '每台设备都会向 Cloudflare 的 STUN 服务器查询自己的公网地址，来尝试直接连接。由于没有流量中继服务器（TURN），有些企业网络或移动网络，仍然会阻止这种直接连接。错误消息会说明这一点，并建议把两台设备放在同一个 Wi-Fi 网络上。',
      },
      {
        q: '文件有大小或类型的限制吗？',
        a: '不会拒绝任何文件类型。实际的限制是设备的内存：文件在发送之前，会被完整读入内存，因此，对于性能不强的设备，尤其是手机，较大的文件可能会失败。',
      },
      {
        q: '如何知道收到的文件是完好的？',
        a: '发送方的设备会计算文件的 SHA-256 指纹，并在传输结束时宣布；接收方的设备会重新计算同样的指纹并比较。指纹不同，或者文件不完整，都会如实标出，绝不会被当作已收到。',
      },
    ],
    pl: [
      {
        q: 'Czy wysyłany plik przechodzi przez serwer VellumPDF?',
        a: 'Nie. Po połączeniu obu urządzeń plik krąży bezpośrednio między nimi przez połączenie WebRTC; nigdy nie przechodzi przez vellumpdf.ch. Tylko dwie małe wiadomości parowania (oferta i odpowiedź połączenia, kilka kilobajtów) przechodzą przez nasz przekaźnik, na czas potrzebny, aby oba urządzenia się odnalazły.',
      },
      {
        q: 'Co widzi serwer parowania?',
        a: 'Nic czytelnego. Obie wiadomości są szyfrowane AES-GCM w Twojej przeglądarce przed wysłaniem, kluczem, który podróżuje wyłącznie w kodzie QR, po `#` adresu — część, której przeglądarka nigdy nie wysyła na serwer. Przekaźnik przechowuje te nieczytelne bajty tylko przez pięć minut, bez bazy danych ani dziennika.',
      },
      {
        q: 'Dlaczego przesyłanie zawodzi w niektórych sieciach?',
        a: 'Każde urządzenie prosi o swój publiczny adres serwer STUN Cloudflare, aby spróbować bezpośredniego połączenia. Bez serwera przekazywania ruchu (TURN) niektóre sieci firmowe lub komórkowe mimo to blokują to bezpośrednie połączenie. Komunikat błędu to wskazuje i radzi umieścić oba urządzenia w tej samej sieci Wi-Fi.',
      },
      {
        q: 'Czy istnieje limit rozmiaru albo typu pliku?',
        a: 'Żaden typ pliku nie jest odrzucany. Praktycznym limitem jest pamięć urządzenia: plik jest wczytywany w całości do pamięci przed wysłaniem, więc duży plik może zawieść na mało wydajnym urządzeniu, zwłaszcza telefonie.',
      },
      {
        q: 'Jak sprawdzić, czy odebrany plik jest nienaruszony?',
        a: 'Urządzenie wysyłające oblicza odcisk SHA-256 pliku i ogłasza go na końcu transferu; urządzenie odbierające ponownie oblicza ten sam odcisk i porównuje. Inny odcisk albo niekompletny plik jest odpowiednio sygnalizowany, nigdy przedstawiany jako poprawnie odebrany.',
      },
    ],
    tr: [
      {
        q: 'Gönderilen dosya bir VellumPDF sunucusundan mı geçiyor?',
        a: 'Hayır. İki cihaz bağlandıktan sonra, dosya doğrudan bir WebRTC bağlantısı üzerinden aralarında dolaşır; asla vellumpdf.ch’den geçmez. Yalnızca iki küçük eşleştirme mesajı (bağlantı teklifi ve yanıtı, birkaç kilobayt), iki cihazın birbirini bulması için gereken süre boyunca rölemizden geçer.',
      },
      {
        q: 'Eşleştirme sunucusu ne görüyor?',
        a: 'Okunabilir hiçbir şey. Her iki mesaj da bırakılmadan önce tarayıcınızda AES-GCM ile şifrelenir, yalnızca QR kodunda, adresin `#` işaretinden sonra seyahat eden bir anahtarla — bir tarayıcının bir sunucuya asla göndermediği bir bölüm. Röle bu okunamaz baytları en fazla beş dakika tutar, veritabanı veya günlük olmadan.',
      },
      {
        q: 'Aktarım bazı ağlarda neden başarısız oluyor?',
        a: 'Her cihaz, doğrudan bir bağlantı denemek için genel adresini bir Cloudflare STUN sunucusundan ister. Bir trafik röle sunucusu (TURN) olmadan, bazı kurumsal veya mobil ağlar yine de bu doğrudan bağlantıyı engeller. Hata mesajı bunu belirtir ve iki cihazı da aynı Wi-Fi ağına bağlamayı önerir.',
      },
      {
        q: 'Bir boyut veya dosya türü sınırı var mı?',
        a: 'Hiçbir dosya türü reddedilmez. Pratik sınır cihazın belleğidir: dosya, göndermeden önce tamamen belleğe okunur, bu yüzden büyük bir dosya, özellikle bir telefon olmak üzere daha az güçlü bir cihazda başarısız olabilir.',
      },
      {
        q: 'Alınan dosyanın bozulmadığını nasıl anlarım?',
        a: 'Gönderen cihaz, dosyanın SHA-256 parmak izini hesaplar ve aktarımın sonunda duyurur; alan cihaz aynı parmak izini yeniden hesaplar ve karşılaştırır. Farklı bir parmak izi veya eksik bir dosya, hiçbir zaman başarıyla alınmış gibi gösterilmeden, olduğu gibi işaretlenir.',
      },
    ],
    id: [
      {
        q: 'Apakah berkas yang dikirim melewati server VellumPDF?',
        a: 'Tidak. Setelah kedua perangkat terhubung, berkas mengalir langsung di antara keduanya melalui koneksi WebRTC; berkas itu tidak pernah melewati vellumpdf.ch. Hanya dua pesan kecil untuk menghubungkan (penawaran dan jawaban koneksi, beberapa kilobyte) yang melewati relai kami, sekadar untuk mempertemukan kedua perangkat.',
      },
      {
        q: 'Apa yang dilihat server penghubung?',
        a: 'Tidak ada yang dapat dibaca. Kedua pesan dienkripsi dengan AES-GCM di peramban Anda sebelum dikirim, dengan kunci yang hanya berjalan dalam kode QR, setelah tanda `#` pada alamat — bagian yang tidak pernah dikirim peramban ke server. Relai hanya menyimpan byte yang tidak dapat dibaca ini selama lima menit, tanpa basis data maupun log.',
      },
      {
        q: 'Mengapa transfer gagal pada beberapa jaringan?',
        a: 'Setiap perangkat meminta alamat publiknya ke server STUN milik Cloudflare untuk mencoba koneksi langsung. Tanpa server relai lalu lintas (TURN), beberapa jaringan perusahaan atau seluler tetap memblokir koneksi langsung ini. Pesan kesalahan menjelaskannya dan menyarankan menempatkan kedua perangkat pada jaringan Wi-Fi yang sama.',
      },
      {
        q: 'Apakah ada batas ukuran atau jenis berkas?',
        a: 'Tidak ada jenis berkas yang ditolak. Batas praktisnya adalah memori perangkat: berkas dibaca sepenuhnya ke dalam memori sebelum dikirim, sehingga berkas berukuran besar bisa gagal pada perangkat yang kurang bertenaga, terutama ponsel.',
      },
      {
        q: 'Bagaimana cara mengetahui bahwa berkas yang diterima utuh?',
        a: 'Perangkat pengirim menghitung sidik jari SHA-256 berkas dan mengumumkannya di akhir transfer; perangkat penerima menghitung ulang sidik jari yang sama dan membandingkannya. Sidik jari yang berbeda atau berkas yang tidak lengkap akan ditandai sebagai itu, tidak pernah ditampilkan seolah-olah diterima.',
      },
    ],
    nl: [
      {
        q: 'Gaat het verzonden bestand via een server van VellumPDF?',
        a: 'Nee. Zodra de twee apparaten verbonden zijn, gaat het bestand rechtstreeks tussen hen heen en weer via een WebRTC-verbinding; het passeert nooit vellumpdf.ch. Alleen twee kleine koppelingsberichten (het verbindingsaanbod en -antwoord, enkele kilobytes) gaan via onze relay, alleen zolang nodig is om de twee apparaten elkaar te laten vinden.',
      },
      {
        q: 'Wat ziet de koppelingsserver?',
        a: 'Niets leesbaars. Beide berichten worden in uw browser met AES-GCM versleuteld voordat ze worden geplaatst, met een sleutel die alleen in de QR-code meereist, na het `#`-teken van het adres — een deel dat een browser nooit naar een server stuurt. De relay bewaart deze onleesbare bytes slechts vijf minuten, zonder database en zonder logboek.',
      },
      {
        q: 'Waarom mislukt de overdracht op sommige netwerken?',
        a: 'Elk apparaat vraagt zijn openbare adres op bij een STUN-server van Cloudflare om een directe verbinding te proberen. Zonder relayserver voor het verkeer (TURN) blokkeren sommige bedrijfs- of mobiele netwerken die directe verbinding toch. De foutmelding geeft dit aan en adviseert beide apparaten op hetzelfde wifi-netwerk te zetten.',
      },
      {
        q: 'Is er een limiet voor de grootte of het type bestand?',
        a: 'Geen enkel bestandstype wordt geweigerd. De praktische grens is het geheugen van het apparaat: het bestand wordt volledig in het geheugen geladen vóór verzending, dus een groot bestand kan mislukken op een minder krachtig apparaat, vooral op een telefoon.',
      },
      {
        q: 'Hoe weet u dat het ontvangen bestand intact is?',
        a: 'Het verzendende apparaat berekent de SHA-256-vingerafdruk van het bestand en kondigt die aan het einde van de overdracht aan; het ontvangende apparaat berekent dezelfde vingerafdruk opnieuw en vergelijkt ze. Een afwijkende vingerafdruk of een onvolledig bestand wordt als zodanig gemeld, nooit voorgesteld als correct ontvangen.',
      },
    ],
    vi: [
      {
        q: 'Tệp được gửi có đi qua máy chủ của VellumPDF không?',
        a: 'Không. Khi hai thiết bị đã kết nối, tệp truyền trực tiếp giữa chúng qua một kết nối WebRTC; nó không bao giờ đi qua vellumpdf.ch. Chỉ có hai thông điệp ghép nối nhỏ (lời mời kết nối và câu trả lời, vài kilobyte) đi qua máy chủ trung gian của chúng tôi, trong khoảng thời gian đủ để hai thiết bị tìm thấy nhau.',
      },
      {
        q: 'Máy chủ ghép nối nhìn thấy gì?',
        a: 'Không có gì đọc được. Cả hai thông điệp đều được mã hóa bằng AES-GCM ngay trong trình duyệt của bạn trước khi được gửi đi, với một khóa chỉ di chuyển trong mã QR, nằm sau dấu `#` của địa chỉ — một phần mà trình duyệt không bao giờ gửi đến máy chủ. Máy chủ trung gian chỉ giữ các byte không đọc được này trong năm phút, không có cơ sở dữ liệu cũng không có nhật ký.',
      },
      {
        q: 'Vì sao việc truyền tệp thất bại trên một số mạng?',
        a: 'Mỗi thiết bị hỏi địa chỉ công khai của mình từ một máy chủ STUN của Cloudflare để thử thiết lập kết nối trực tiếp. Vì không có máy chủ chuyển tiếp lưu lượng (TURN), một số mạng công ty hoặc mạng di động vẫn chặn kết nối trực tiếp này. Thông báo lỗi nêu rõ điều đó và khuyên bạn đặt cả hai thiết bị vào cùng một mạng Wi-Fi.',
      },
      {
        q: 'Có giới hạn về dung lượng hay loại tệp không?',
        a: 'Không có loại tệp nào bị từ chối. Giới hạn thực tế nằm ở bộ nhớ của thiết bị: tệp được đọc toàn bộ vào bộ nhớ trước khi gửi, vì vậy một tệp lớn có thể thất bại trên một thiết bị kém mạnh, đặc biệt là điện thoại.',
      },
      {
        q: 'Làm sao biết tệp nhận được còn nguyên vẹn?',
        a: 'Thiết bị gửi tính mã băm SHA-256 của tệp và công bố nó khi kết thúc quá trình truyền; thiết bị nhận tính lại cùng mã băm đó và so sánh. Một mã băm khác biệt hoặc một tệp không đầy đủ sẽ được báo đúng như vậy, không bao giờ được hiển thị như đã nhận thành công.',
      },
    ],
  },
}
