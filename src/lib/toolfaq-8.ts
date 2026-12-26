import type { Lang } from './i18n'

export interface ToolFaqEntry {
  q: string
  a: string
}

/**
 * FAQ des outils de signature électronique — signature par certificat
 * (.p12/.pfx) et vérification d'une signature existante — et de la conversion
 * PDF/A, qui n'en avait aucune jusqu'au 11.09.2026 : sa page ne faisait que
 * 132 mots, moitié moins que la plus maigre des autres. Même forme que
 * toolfaq-4.ts ; fusionné dans toolfaq.ts par l'orchestrateur.
 */
export const toolFaq8: Record<string, Partial<Record<Lang, ToolFaqEntry[]>>> = {
  'pdf-a': {
    fr: [
      {
        q: 'Qu’est-ce que le PDF/A, et pourquoi une administration l’exige-t-elle ?',
        a: 'Le PDF/A est une version normalisée du PDF (ISO 19005) pensée pour l’archivage à long terme : tout ce qu’il faut pour réafficher le document dans dix ans doit être contenu dans le fichier lui-même — polices embarquées, couleurs définies indépendamment de l’écran, aucun contenu dynamique. C’est ce qui permet à une administration, un tribunal ou une bibliothèque d’exiger ce format : un PDF ordinaire peut dépendre d’une police installée sur votre machine, et s’afficher autrement ailleurs. VellumPDF produit du PDF/A-2B.',
      },
      {
        q: 'Quelle différence entre le mode « conforme » et le mode « fidèle » ?',
        a: 'Le mode conforme reconstruit le document à partir de pages rendues en images : aucune police, aucun contenu dynamique, donc rien qui puisse rompre la norme. C’est le seul mode dont la conformité est prouvée, validée avec veraPDF sur un corpus varié. Le mode fidèle, lui, préserve le texte et sa sélectionnabilité, et améliore le fichier au mieux — mais le résultat dépend du document de départ.',
      },
      {
        q: 'Pourquoi le mode conforme supprime-t-il le texte sélectionnable ?',
        a: 'Parce que la conformité se joue en grande partie sur les polices : PDF/A exige qu’elles soient toutes embarquées, et un outil qui tourne dans le navigateur ne peut pas embarquer après coup une police qu’il n’a pas. Rendre les pages en images supprime la question. C’est un compromis assumé : une conformité vérifiable plutôt qu’espérée. Si vous avez besoin d’un archivage cherchable, passez ensuite le fichier à la reconnaissance de caractères.',
      },
      {
        q: 'Pourquoi l’outil me signale-t-il des polices non embarquées ?',
        a: 'Parce que le mode fidèle vérifie chaque police utilisée par le document et vous nomme celles qui manquent, au lieu de produire en silence un fichier qui échouera à la validation. Une police non embarquée est le motif de rejet le plus courant. Dans ce cas, deux voies : régénérer le PDF d’origine en demandant l’embarquement des polices, ou passer par le mode conforme.',
      },
      {
        q: 'La conformité est-elle garantie ?',
        a: 'Pour le mode conforme, elle est vérifiée : le harnais de test du projet valide les fichiers produits avec veraPDF, y compris un fichier réellement fabriqué par le navigateur. Pour le mode fidèle, non, et nous préférons l’écrire : il ajoute l’Output Intent sRGB, un identifiant de fichier et des métadonnées cohérentes, il retire le JavaScript et les actions à l’ouverture, mais il ne convertit pas les couleurs CMJN, n’aplatit pas la transparence et n’embarque pas les polices manquantes. Le fichier est amélioré, pas certifié.',
      },
    ],
    de: [
      {
        q: 'Was ist PDF/A, und warum verlangt es eine Behörde?',
        a: 'PDF/A ist eine genormte Fassung des PDF (ISO 19005) für die Langzeitarchivierung: Alles, was zum Wiederanzeigen in zehn Jahren nötig ist, muss in der Datei selbst stecken — eingebettete Schriften, geräteunabhängig definierte Farben, keine dynamischen Inhalte. Deshalb können Behörden, Gerichte oder Bibliotheken dieses Format verlangen: Ein gewöhnliches PDF kann von einer auf Ihrem Rechner installierten Schrift abhängen und anderswo anders aussehen. VellumPDF erzeugt PDF/A-2B.',
      },
      {
        q: 'Worin unterscheiden sich der Modus «konform» und der Modus «originalgetreu»?',
        a: 'Der konforme Modus baut das Dokument aus als Bild gerenderten Seiten neu auf: keine Schriften, keine dynamischen Inhalte, also nichts, was die Norm brechen kann. Nur bei diesem Modus ist die Konformität nachgewiesen, geprüft mit veraPDF auf einem gemischten Korpus. Der originalgetreue Modus erhält den Text und seine Markierbarkeit und verbessert die Datei nach bestem Vermögen — das Ergebnis hängt aber vom Ausgangsdokument ab.',
      },
      {
        q: 'Warum entfernt der konforme Modus den markierbaren Text?',
        a: 'Weil die Konformität wesentlich an den Schriften hängt: PDF/A verlangt, dass alle eingebettet sind, und ein Werkzeug im Browser kann eine Schrift, die es nicht hat, nicht nachträglich einbetten. Seiten als Bild zu rendern beseitigt die Frage. Der Preis ist bewusst gewählt: nachweisbare statt erhoffte Konformität. Brauchen Sie ein durchsuchbares Archiv, lassen Sie die Datei danach durch die Texterkennung laufen.',
      },
      {
        q: 'Warum meldet das Werkzeug nicht eingebettete Schriften?',
        a: 'Weil der originalgetreue Modus jede verwendete Schrift prüft und die fehlenden beim Namen nennt, statt stillschweigend eine Datei zu erzeugen, die bei der Validierung durchfällt. Eine nicht eingebettete Schrift ist der häufigste Ablehnungsgrund. Dann gibt es zwei Wege: das Ursprungs-PDF neu erzeugen und dabei das Einbetten der Schriften verlangen, oder den konformen Modus nehmen.',
      },
      {
        q: 'Ist die Konformität garantiert?',
        a: 'Beim konformen Modus ist sie geprüft: Die Testumgebung des Projekts validiert die erzeugten Dateien mit veraPDF, darunter eine tatsächlich im Browser hergestellte Datei. Beim originalgetreuen Modus nicht, und wir schreiben das lieber hin: Er ergänzt den sRGB-Output-Intent, eine Datei-Kennung und stimmige Metadaten, er entfernt JavaScript und Aktionen beim Öffnen, aber er wandelt keine CMYK-Farben um, reduziert keine Transparenz und bettet fehlende Schriften nicht ein. Die Datei wird verbessert, nicht zertifiziert.',
      },
    ],
    it: [
      {
        q: 'Che cos’è il PDF/A, e perché un’amministrazione lo richiede?',
        a: 'Il PDF/A è una versione normata del PDF (ISO 19005) pensata per l’archiviazione a lungo termine: tutto ciò che serve a rivisualizzare il documento fra dieci anni deve trovarsi nel file stesso — caratteri incorporati, colori definiti indipendentemente dallo schermo, nessun contenuto dinamico. È per questo che un’amministrazione, un tribunale o una biblioteca può esigere questo formato: un PDF ordinario può dipendere da un carattere installato sulla Sua macchina e apparire diverso altrove. VellumPDF produce PDF/A-2B.',
      },
      {
        q: 'Qual è la differenza tra la modalità «conforme» e la modalità «fedele»?',
        a: 'La modalità conforme ricostruisce il documento a partire da pagine rese come immagini: nessun carattere, nessun contenuto dinamico, quindi nulla che possa rompere la norma. È l’unica modalità la cui conformità è dimostrata, validata con veraPDF su un corpus variato. La modalità fedele conserva il testo e la sua selezionabilità e migliora il file al meglio — ma il risultato dipende dal documento di partenza.',
      },
      {
        q: 'Perché la modalità conforme elimina il testo selezionabile?',
        a: 'Perché la conformità si gioca in gran parte sui caratteri: il PDF/A esige che siano tutti incorporati, e uno strumento che gira nel browser non può incorporare a posteriori un carattere che non possiede. Rendere le pagine come immagini elimina la questione. È un compromesso assunto: una conformità verificabile invece che sperata. Se Le serve un archivio ricercabile, passi poi il file al riconoscimento del testo.',
      },
      {
        q: 'Perché lo strumento segnala caratteri non incorporati?',
        a: 'Perché la modalità fedele verifica ogni carattere usato dal documento e nomina quelli mancanti, invece di produrre in silenzio un file che fallirà la validazione. Un carattere non incorporato è il motivo di rifiuto più frequente. Restano due vie: rigenerare il PDF d’origine chiedendo l’incorporamento dei caratteri, oppure usare la modalità conforme.',
      },
      {
        q: 'La conformità è garantita?',
        a: 'Per la modalità conforme è verificata: il banco di prova del progetto valida i file prodotti con veraPDF, compreso un file realmente fabbricato dal browser. Per la modalità fedele no, e preferiamo scriverlo: aggiunge l’Output Intent sRGB, un identificativo di file e metadati coerenti, toglie il JavaScript e le azioni all’apertura, ma non converte i colori CMYK, non appiattisce la trasparenza e non incorpora i caratteri mancanti. Il file è migliorato, non certificato.',
      },
    ],
    en: [
      {
        q: 'What is PDF/A, and why does an administration require it?',
        a: 'PDF/A is a standardised form of PDF (ISO 19005) meant for long-term archiving: everything needed to display the document again in ten years has to be inside the file itself — embedded fonts, colours defined independently of the screen, no dynamic content. That is why an administration, a court or a library can require it: an ordinary PDF may depend on a font installed on your machine and look different elsewhere. VellumPDF produces PDF/A-2B.',
      },
      {
        q: 'What is the difference between “Conforming” and “Faithful” mode?',
        a: 'Conforming mode rebuilds the document from pages rendered as images: no fonts, no dynamic content, so nothing that can break the standard. It is the only mode whose conformance is proven, validated with veraPDF across a varied corpus. Faithful mode keeps the text and its selectability and improves the file as best it can — but the result depends on the source document.',
      },
      {
        q: 'Why does Conforming mode remove selectable text?',
        a: 'Because conformance largely comes down to fonts: PDF/A requires them all to be embedded, and a tool running in the browser cannot retroactively embed a font it does not have. Rendering the pages as images removes the question. The trade-off is deliberate: verifiable conformance rather than hoped-for conformance. If you need a searchable archive, run the file through text recognition afterwards.',
      },
      {
        q: 'Why does the tool report fonts that are not embedded?',
        a: 'Because faithful mode checks every font the document uses and names the missing ones, instead of quietly producing a file that will fail validation. A font that is not embedded is the most common reason for rejection. Two ways out: regenerate the source PDF with font embedding turned on, or use Conforming mode.',
      },
      {
        q: 'Is conformance guaranteed?',
        a: 'For Conforming mode it is verified: the project’s test harness validates the files produced with veraPDF, including a file actually built by the browser. For faithful mode it is not, and we would rather say so: it adds the sRGB output intent, a file identifier and consistent metadata, and strips JavaScript and open actions, but it does not convert CMYK colours, does not flatten transparency and does not embed missing fonts. The file is improved, not certified.',
      },
    ],
    es: [
      {
        q: '¿Qué es el PDF/A y por qué lo exige una administración?',
        a: 'El PDF/A es una versión normalizada del PDF (ISO 19005) pensada para el archivo a largo plazo: todo lo necesario para volver a mostrar el documento dentro de diez años debe estar contenido en el propio archivo —fuentes incrustadas, colores definidos con independencia de la pantalla, ningún contenido dinámico—. Eso es lo que permite a una administración, un tribunal o una biblioteca exigir este formato: un PDF corriente puede depender de una fuente instalada en su equipo y mostrarse de otra manera en otro lugar. VellumPDF genera PDF/A-2B.',
      },
      {
        q: '¿Qué diferencia hay entre el modo «conforme» y el modo «fiel»?',
        a: 'El modo conforme reconstruye el documento a partir de páginas convertidas en imágenes: ninguna fuente, ningún contenido dinámico, y por lo tanto nada que pueda romper la norma. Es el único modo cuya conformidad está demostrada, validada con veraPDF sobre un corpus variado. El modo fiel, en cambio, conserva el texto y la posibilidad de seleccionarlo, y mejora el archivo en la medida de lo posible, pero el resultado depende del documento de partida.',
      },
      {
        q: '¿Por qué el modo conforme elimina el texto seleccionable?',
        a: 'Porque la conformidad depende en gran parte de las fuentes: PDF/A exige que todas estén incrustadas, y una herramienta que funciona en el navegador no puede incrustar a posteriori una fuente que no tiene. Convertir las páginas en imágenes elimina el problema. Es un compromiso asumido: una conformidad verificable en lugar de esperada. Si necesita un archivo en el que se pueda buscar, pase después el archivo por el reconocimiento de caracteres (OCR).',
      },
      {
        q: '¿Por qué la herramienta me indica fuentes no incrustadas?',
        a: 'Porque el modo fiel comprueba cada fuente utilizada por el documento y le indica las que faltan, en lugar de generar en silencio un archivo que no superará la validación. Una fuente no incrustada es el motivo de rechazo más frecuente. En ese caso hay dos vías: volver a generar el PDF original pidiendo que se incrusten las fuentes, o utilizar el modo conforme.',
      },
      {
        q: '¿Está garantizada la conformidad?',
        a: 'En el modo conforme, está verificada: el banco de pruebas del proyecto valida los archivos generados con veraPDF, incluido un archivo realmente fabricado por el navegador. En el modo fiel, no, y preferimos decirlo: añade el Output Intent sRGB, un identificador de archivo y metadatos coherentes, elimina el JavaScript y las acciones al abrir, pero no convierte los colores CMYK, no aplana la transparencia ni incrusta las fuentes que faltan. El archivo queda mejorado, no certificado.',
      },
    ],
    pt: [
      {
        q: 'O que é o PDF/A e por que uma administração o exige?',
        a: 'O PDF/A é uma versão padronizada do PDF (ISO 19005) pensada para o arquivamento de longo prazo: tudo o que é necessário para exibir de novo o documento daqui a dez anos precisa estar contido no próprio arquivo — fontes incorporadas, cores definidas independentemente da tela, nenhum conteúdo dinâmico. É isso que permite a uma administração, a um tribunal ou a uma biblioteca exigir esse formato: um PDF comum pode depender de uma fonte instalada no seu computador e ser exibido de outra forma em outro lugar. O VellumPDF gera PDF/A-2B.',
      },
      {
        q: 'Qual a diferença entre o modo «conforme» e o modo «fiel»?',
        a: 'O modo conforme reconstrói o documento a partir de páginas convertidas em imagens: nenhuma fonte, nenhum conteúdo dinâmico, portanto nada que possa quebrar a norma. É o único modo cuja conformidade é comprovada, validada com o veraPDF em um corpus variado. O modo fiel, por outro lado, mantém o texto e a possibilidade de selecioná-lo, e melhora o arquivo na medida do possível, mas o resultado depende do documento de partida.',
      },
      {
        q: 'Por que o modo conforme remove o texto selecionável?',
        a: 'Porque a conformidade depende em grande parte das fontes: o PDF/A exige que todas estejam incorporadas, e uma ferramenta que funciona no navegador não consegue incorporar depois uma fonte que não tem. Converter as páginas em imagens elimina o problema. É um meio-termo assumido: uma conformidade verificável em vez de esperada. Se você precisar de um arquivo pesquisável, passe depois o arquivo pelo reconhecimento de caracteres (OCR).',
      },
      {
        q: 'Por que a ferramenta me aponta fontes não incorporadas?',
        a: 'Porque o modo fiel verifica cada fonte usada pelo documento e aponta as que faltam, em vez de gerar em silêncio um arquivo que não vai passar na validação. Uma fonte não incorporada é o motivo de recusa mais frequente. Nesse caso há dois caminhos: gerar de novo o PDF original pedindo a incorporação das fontes, ou usar o modo conforme.',
      },
      {
        q: 'A conformidade é garantida?',
        a: 'No modo conforme, ela é verificada: o banco de testes do projeto valida os arquivos gerados com o veraPDF, incluindo um arquivo realmente fabricado pelo navegador. No modo fiel, não, e preferimos dizer isso: ele acrescenta o Output Intent sRGB, um identificador de arquivo e metadados coerentes, remove o JavaScript e as ações ao abrir, mas não converte as cores CMYK, não achata a transparência nem incorpora as fontes que faltam. O arquivo sai melhorado, não certificado.',
      },
    ],
    hi: [
      {
        q: 'PDF/A क्या है, और कोई प्रशासनिक संस्था इसे क्यों माँगती है?',
        a: 'PDF/A, PDF का एक मानकीकृत संस्करण (ISO 19005) है, जो लंबे समय के संग्रह के लिए बना है: दस साल बाद दस्तावेज़ को दोबारा दिखाने के लिए जो कुछ चाहिए, वह सब फ़ाइल के भीतर ही होना चाहिए — एम्बेड किए गए फ़ॉन्ट, स्क्रीन से स्वतंत्र रूप से तय किए गए रंग, कोई गतिशील सामग्री नहीं। इसी वजह से कोई प्रशासनिक संस्था, अदालत या पुस्तकालय इस फ़ॉर्मेट की माँग कर सकती है: सामान्य PDF आपकी मशीन पर इंस्टॉल किसी फ़ॉन्ट पर निर्भर हो सकती है, और कहीं और अलग दिख सकती है। VellumPDF PDF/A-2B बनाता है।',
      },
      {
        q: '“अनुरूप” मोड और “मूल-जैसे” मोड में क्या फ़र्क है?',
        a: 'अनुरूप मोड दस्तावेज़ को इमेज के रूप में बनाए गए पृष्ठों से दोबारा बनाता है: कोई फ़ॉन्ट नहीं, कोई गतिशील सामग्री नहीं, इसलिए ऐसा कुछ नहीं जो मानक को तोड़ सके। यही एकमात्र मोड है जिसकी अनुरूपता साबित है, जो विविध नमूनों पर veraPDF से सत्यापित है। मूल-जैसा मोड टेक्स्ट और उसके चुने जा सकने को बचाता है, और फ़ाइल को यथासंभव बेहतर बनाता है — पर नतीजा शुरुआती दस्तावेज़ पर निर्भर करता है।',
      },
      {
        q: 'अनुरूप मोड चुनने योग्य टेक्स्ट क्यों हटा देता है?',
        a: 'क्योंकि अनुरूपता का बड़ा हिस्सा फ़ॉन्ट पर टिका है: PDF/A माँगता है कि वे सब एम्बेड हों, और ब्राउज़र में चलने वाला टूल किसी ऐसे फ़ॉन्ट को बाद में एम्बेड नहीं कर सकता जो उसके पास है ही नहीं। पृष्ठों को इमेज बनाने से यह सवाल ही ख़त्म हो जाता है। यह जानबूझकर किया गया समझौता है: उम्मीद के बजाय जाँची जा सकने वाली अनुरूपता। अगर आपको खोजने योग्य संग्रह चाहिए, तो फ़ाइल को बाद में अक्षर पहचान से गुज़ारें।',
      },
      {
        q: 'टूल मुझे एम्बेड न किए गए फ़ॉन्ट के बारे में क्यों बताता है?',
        a: 'क्योंकि मूल-जैसा मोड दस्तावेज़ में इस्तेमाल हुए हर फ़ॉन्ट को जाँचता है और जो गायब हैं उनके नाम बताता है, चुपचाप ऐसी फ़ाइल बनाने के बजाय जो सत्यापन में विफल होगी। एम्बेड न किया गया फ़ॉन्ट अस्वीकृति का सबसे आम कारण है। ऐसे में दो रास्ते हैं: मूल PDF को फ़ॉन्ट एम्बेड करने की माँग के साथ दोबारा बनाएँ, या अनुरूप मोड से जाएँ।',
      },
      {
        q: 'क्या अनुरूपता की गारंटी है?',
        a: 'अनुरूप मोड के लिए वह जाँची हुई है: परियोजना का परीक्षण ढाँचा बनी हुई फ़ाइलों को veraPDF से सत्यापित करता है, ब्राउज़र द्वारा सचमुच बनाई गई एक फ़ाइल सहित। मूल-जैसे मोड के लिए नहीं, और हम इसे लिखना पसंद करते हैं: वह sRGB Output Intent, एक फ़ाइल पहचानकर्ता और संगत मेटाडेटा जोड़ता है, JavaScript और खुलते समय की क्रियाएँ हटाता है, पर CMYK रंगों को नहीं बदलता, पारदर्शिता को फ़्लैटन नहीं करता और गायब फ़ॉन्ट को एम्बेड नहीं करता। फ़ाइल बेहतर बनाई गई है, प्रमाणित नहीं।',
      },
    ],
    ar: [
      {
        q: 'ما PDF/A، ولماذا تشترطه إدارة؟',
        a: 'PDF/A صيغة قياسية من PDF (ISO 19005) صُمّمت للأرشفة طويلة الأمد: فكل ما يلزم لإعادة عرض المستند بعد عشر سنوات يجب أن يكون محتوى في الملف نفسه — خطوط مضمّنة، وألوان معرَّفة بمعزل عن الشاشة، وغياب أي محتوى ديناميكي. وهذا ما يتيح لإدارة أو محكمة أو مكتبة أن تشترط هذه الصيغة: فقد يعتمد ملف PDF عادي على خط مثبَّت على جهازك، فيُعرض بشكل مختلف في مكان آخر. وينتج VellumPDF صيغة PDF/A-2B.',
      },
      {
        q: 'ما الفرق بين الوضع «مطابق» والوضع «وفيّ»؟',
        a: 'يعيد الوضع المطابق بناء المستند انطلاقًا من صفحات معروضة كصور: فلا خطوط ولا محتوى ديناميكيًا، فلا شيء قد يخرق المعيار. وهو الوضع الوحيد الذي تثبت مطابقته، وقد تُحقق بأداة veraPDF على مجموعة متنوعة. أما الوضع الوفيّ فيحفظ النص وقابليته للتحديد، ويحسّن الملف بأقصى جهد — لكن النتيجة تتوقف على المستند الأصلي.',
      },
      {
        q: 'لماذا يزيل الوضع المطابق النص القابل للتحديد؟',
        a: 'لأن المطابقة تتوقف إلى حد بعيد على الخطوط: فيشترط PDF/A تضمينها كلها، ولا تستطيع أداة تعمل في المتصفح أن تضمّن بعد ذلك خطًا لا تملكه. وعرض الصفحات كصور يلغي المسألة. وهذا مقابل معلن: مطابقة يمكن التحقق منها بدل مطابقة مأمولة. وإذا احتجت إلى أرشفة قابلة للبحث، فمرّر الملف بعد ذلك على التعرّف على الحروف.',
      },
      {
        q: 'لماذا تنبّهني الأداة إلى خطوط غير مضمّنة؟',
        a: 'لأن الوضع الوفيّ يفحص كل خط يستخدمه المستند ويسمّي لك الخطوط الناقصة، بدل إنتاج ملف بصمت سيفشل في التحقق. فالخط غير المضمّن هو أكثر أسباب الرفض شيوعًا. وفي هذه الحالة، طريقان: إعادة توليد ملف PDF الأصلي مع طلب تضمين الخطوط، أو المرور بالوضع المطابق.',
      },
      {
        q: 'هل المطابقة مضمونة؟',
        a: 'في الوضع المطابق، هي متحقَّق منها: إذ تتحقق أداة اختبار المشروع من الملفات المنتَجة بـveraPDF، بما فيها ملف صُنع فعلًا بواسطة المتصفح. أما في الوضع الوفيّ فلا، ونفضّل أن نكتب ذلك: فهو يضيف Output Intent بنمط sRGB ومعرّف ملف وبيانات وصفية متسقة، ويزيل JavaScript والإجراءات عند الفتح، لكنه لا يحوّل ألوان CMYK، ولا يسطّح الشفافية، ولا يضمّن الخطوط الناقصة. فالملف يُحسَّن ولا يُعتمَد.',
      },
    ],
    th: [
      {
        q: 'PDF/A คืออะไร และทำไมหน่วยงานราชการจึงต้องการ',
        a: 'PDF/A คือ PDF เวอร์ชันมาตรฐาน (ISO 19005) ที่ออกแบบมาเพื่อการเก็บถาวรระยะยาว ทุกอย่างที่จำเป็นต้องใช้เพื่อแสดงเอกสารอีกครั้งในอีกสิบปีต้องอยู่ในไฟล์เอง ทั้งแบบอักษรที่ฝังไว้ สีที่กำหนดโดยไม่ขึ้นกับหน้าจอ และไม่มีเนื้อหาแบบไดนามิก นี่คือเหตุผลที่หน่วยงานราชการ ศาล หรือห้องสมุดจึงเรียกร้องรูปแบบนี้ PDF ทั่วไปอาจพึ่งพาแบบอักษรที่ติดตั้งบนเครื่องของคุณ และแสดงผลต่างออกไปที่อื่น VellumPDF สร้าง PDF/A-2B',
      },
      {
        q: 'โหมด “สอดคล้องตามมาตรฐาน” ต่างจากโหมด “คงต้นฉบับ” อย่างไร',
        a: 'โหมดสอดคล้องตามมาตรฐานสร้างเอกสารใหม่จากหน้าที่เรนเดอร์เป็นรูปภาพ ไม่มีแบบอักษร ไม่มีเนื้อหาแบบไดนามิก จึงไม่มีสิ่งใดที่ทำให้ผิดมาตรฐานได้ เป็นโหมดเดียวที่พิสูจน์ความสอดคล้องได้ โดยตรวจสอบกับ veraPDF บนชุดตัวอย่างที่หลากหลาย ส่วนโหมดคงต้นฉบับรักษาข้อความและความสามารถในการเลือกข้อความไว้ และปรับปรุงไฟล์เท่าที่ทำได้ แต่ผลลัพธ์ขึ้นอยู่กับเอกสารตั้งต้น',
      },
      {
        q: 'ทำไมโหมดสอดคล้องตามมาตรฐานจึงลบข้อความที่เลือกได้',
        a: 'เพราะความสอดคล้องส่วนใหญ่ขึ้นอยู่กับแบบอักษร PDF/A กำหนดให้ฝังแบบอักษรทั้งหมด และเครื่องมือที่ทำงานในเบราว์เซอร์ฝังแบบอักษรที่ตนไม่มีภายหลังไม่ได้ การเรนเดอร์หน้าเป็นรูปภาพทำให้ปัญหานี้หมดไป เป็นข้อแลกเปลี่ยนที่ยอมรับ คือความสอดคล้องที่ตรวจสอบได้แทนที่จะแค่หวังไว้ หากคุณต้องการการเก็บถาวรที่ค้นหาได้ ให้นำไฟล์ไปผ่านการรู้จำอักขระต่อ',
      },
      {
        q: 'ทำไมเครื่องมือจึงแจ้งแบบอักษรที่ไม่ได้ฝัง',
        a: 'เพราะโหมดคงต้นฉบับตรวจสอบทุกแบบอักษรที่เอกสารใช้ และระบุชื่อตัวที่ขาดไป แทนที่จะสร้างไฟล์ที่จะไม่ผ่านการตรวจสอบอย่างเงียบ ๆ แบบอักษรที่ไม่ได้ฝังเป็นเหตุผลของการถูกปฏิเสธที่พบบ่อยที่สุด ในกรณีนี้มีสองทาง คือสร้าง PDF ต้นฉบับใหม่โดยสั่งให้ฝังแบบอักษร หรือใช้โหมดสอดคล้องตามมาตรฐาน',
      },
      {
        q: 'รับประกันความสอดคล้องหรือไม่',
        a: 'สำหรับโหมดสอดคล้องตามมาตรฐาน ตรวจสอบแล้ว ชุดทดสอบของโครงการตรวจไฟล์ที่สร้างขึ้นด้วย veraPDF รวมถึงไฟล์ที่สร้างขึ้นจริงโดยเบราว์เซอร์ สำหรับโหมดคงต้นฉบับ ไม่ และเราเลือกที่จะเขียนบอก โหมดนี้เพิ่ม Output Intent แบบ sRGB ตัวระบุไฟล์ และเมทาดาทาที่สอดคล้องกัน ลบ JavaScript และการดำเนินการเมื่อเปิดไฟล์ แต่ไม่แปลงสี CMYK ไม่แฟลตเทนความโปร่งใส และไม่ฝังแบบอักษรที่ขาดหายไป ไฟล์ได้รับการปรับปรุง ไม่ได้รับการรับรอง',
      },
    ],
    ja: [
      {
        q: 'PDF/Aとは何ですか？ なぜ行政機関は、それを求めるのですか？',
        a: 'PDF/Aは、長期保存のために考えられた、PDFの標準化された版（ISO 19005）です。10年後にドキュメントを再び表示するために必要なものは、すべて、ファイル自体に含まれていなければなりません。フォントは埋め込まれ、色は画面に依存せずに定義され、動的なコンテンツはありません。だからこそ、行政機関、裁判所、図書館が、この形式を求められるのです。ふつうのPDFは、お使いのパソコンにインストールされたフォントに依存し、別の場所では違う見え方をすることがあります。VellumPDFは、PDF/A-2Bを作成します。',
      },
      {
        q: '「準拠」モードと「忠実」モードは、何が違いますか？',
        a: '準拠モードは、画像に変換したページから、ドキュメントを再構築します。フォントも、動的なコンテンツもないので、規格を破りうるものがありません。準拠が裏づけられているのは、このモードだけで、さまざまな資料で、veraPDFによって検証されています。一方、忠実モードは、テキストと、それを選択できる状態を保ち、できる範囲でファイルを改善しますが、結果は、元のドキュメントしだいです。',
      },
      {
        q: '準拠モードで、選択できるテキストがなくなるのは、なぜですか？',
        a: '準拠は、大部分がフォントに左右されるからです。PDF/Aは、すべてのフォントが埋め込まれていることを求めますが、ブラウザーで動くツールは、持っていないフォントを、あとから埋め込むことができません。ページを画像に変換すれば、この問題はなくなります。意図した折衷です。期待するのではなく、検証できる準拠を選んでいます。検索できるファイルが必要なら、そのあとで、ファイルを文字認識（OCR）に通してください。',
      },
      {
        q: 'ツールが、埋め込まれていないフォントを指摘するのは、なぜですか？',
        a: '忠実モードは、ドキュメントが使うすべてのフォントを確認し、足りないものを指摘するからです。検証に通らないファイルを、黙って作ることはしません。埋め込まれていないフォントは、不合格の最もよくある理由です。その場合、道は2つあります。フォントの埋め込みを指定して、元のPDFを作り直すか、準拠モードを使うかです。',
      },
      {
        q: '準拠は保証されていますか？',
        a: '準拠モードでは、検証されています。このプロジェクトのテストで、作成したファイルを、ブラウザーで実際に作られたファイルも含めて、veraPDFで検証しています。忠実モードでは、そうではありません。そのことは、はっきり述べておきます。sRGBのOutput Intent、ファイルの識別子、整合したメタデータを加え、JavaScriptと開いたときのアクションを取り除きますが、CMYKの色を変換することも、透明を平坦化することも、足りないフォントを埋め込むこともしません。ファイルは、改善されて出てきますが、認証されたものではありません。',
      },
    ],
    uk: [
      {
        q: 'Що таке PDF/A і чому адміністрація його вимагає?',
        a: 'PDF/A — це стандартизована версія PDF (ISO 19005), створена для довготривалого архівування: усе, що потрібно, щоб знову показати документ через десять років, має міститися в самому файлі: вбудовані шрифти, кольори, визначені незалежно від екрана, жодного динамічного вмісту. Саме це дає змогу адміністрації, суду чи бібліотеці вимагати цей формат: звичайний PDF може залежати від шрифту, встановленого на Вашій машині, і виглядати інакше деінде. VellumPDF створює PDF/A-2B.',
      },
      {
        q: 'Яка різниця між «відповідним» і «вірним» режимом?',
        a: 'Відповідний режим перебудовує документ зі сторінок, відтворених як зображення: жодного шрифту, жодного динамічного вмісту, отже, нічого, що могло б порушити стандарт. Це єдиний режим, відповідність якого доведена, перевірена за допомогою veraPDF на різноманітному корпусі. Вірний режим зберігає текст і його придатність для виділення та покращує файл, наскільки можливо, але результат залежить від вихідного документа.',
      },
      {
        q: 'Чому відповідний режим прибирає текст, придатний для виділення?',
        a: 'Тому що відповідність значною мірою залежить від шрифтів: PDF/A вимагає, щоб усі вони були вбудовані, а інструмент, що працює в браузері, не може згодом вбудувати шрифт, якого він не має. Відтворення сторінок як зображень знімає це питання. Це свідомий компроміс: перевірювана відповідність, а не сподівана. Якщо Вам потрібен архів, придатний для пошуку, пропустіть файл потім через розпізнавання символів.',
      },
      {
        q: 'Чому інструмент повідомляє мені про невбудовані шрифти?',
        a: 'Тому що вірний режим перевіряє кожен шрифт, використаний документом, і називає ті, яких бракує, замість того щоб мовчки створити файл, який не пройде перевірку. Невбудований шрифт — найпоширеніша причина відхилення. У такому разі є два шляхи: заново створити початковий PDF із вимогою вбудувати шрифти або скористатися відповідним режимом.',
      },
      {
        q: 'Чи відповідність гарантується?',
        a: 'Для відповідного режиму вона перевіряється: тестовий стенд проєкту перевіряє створені файли за допомогою veraPDF, зокрема файл, справді виготовлений браузером. Для вірного режиму ні, і ми воліємо це написати: він додає Output Intent sRGB, ідентифікатор файлу та узгоджені метадані, прибирає JavaScript і дії під час відкриття, але не конвертує кольори CMYK, не зводить прозорість і не вбудовує відсутні шрифти. Файл покращено, а не сертифіковано.',
      },
    ],
    ko: [
      {
        q: 'PDF/A란 무엇이며 행정 기관이 왜 이를 요구하나요?',
        a: 'PDF/A는 장기 보관을 위해 만들어진 PDF의 표준화된 버전(ISO 19005)입니다. 10년 뒤에 문서를 다시 표시하는 데 필요한 모든 것이 파일 안에 들어 있어야 합니다. 포함된 글꼴, 화면에 의존하지 않고 정의된 색상, 동적 콘텐츠 없음이 그것입니다. 그래서 행정 기관, 법원, 도서관이 이 형식을 요구할 수 있습니다. 일반 PDF는 사용자의 컴퓨터에 설치된 글꼴에 의존할 수 있어 다른 곳에서는 다르게 표시될 수 있기 때문입니다. VellumPDF는 PDF/A-2B를 만듭니다.',
      },
      {
        q: '「준수」 모드와 「충실」 모드는 무엇이 다른가요?',
        a: '준수 모드는 이미지로 변환한 페이지에서 문서를 다시 만듭니다. 글꼴도, 동적 콘텐츠도 없으므로 표준을 깨뜨릴 것이 없습니다. 다양한 문서 모음에서 veraPDF로 검증하여 준수가 입증된 유일한 모드입니다. 반면 충실 모드는 텍스트와 이를 선택할 수 있는 기능을 유지하고 가능한 한 파일을 개선하지만, 결과는 원본 문서에 따라 달라집니다.',
      },
      {
        q: '준수 모드에서 선택할 수 있는 텍스트가 사라지는 이유는 무엇인가요?',
        a: '준수는 대부분 글꼴에 달려 있기 때문입니다. PDF/A는 모든 글꼴이 포함되어 있을 것을 요구하는데, 브라우저에서 작동하는 도구는 가지고 있지 않은 글꼴을 나중에 포함시킬 수 없습니다. 페이지를 이미지로 변환하면 이 문제가 사라집니다. 기대하는 것이 아니라 확인할 수 있는 준수를 택한 분명한 절충입니다. 검색할 수 있는 파일이 필요하다면 이후에 파일을 문자 인식(OCR)으로 처리하세요.',
      },
      {
        q: '도구가 포함되지 않은 글꼴을 알려 주는 이유는 무엇인가요?',
        a: '충실 모드는 문서가 사용하는 모든 글꼴을 확인하고, 검증을 통과하지 못할 파일을 조용히 만들어 내는 대신 빠진 글꼴을 알려 주기 때문입니다. 포함되지 않은 글꼴은 거부 사유로 가장 흔합니다. 이 경우 두 가지 방법이 있습니다. 글꼴을 포함하도록 요청하여 원본 PDF를 다시 만들거나, 준수 모드를 사용하는 것입니다.',
      },
      {
        q: '준수는 보장되나요?',
        a: '준수 모드에서는 확인됩니다. 프로젝트의 테스트 모음이 브라우저에서 실제로 만든 파일을 포함하여 생성된 파일을 veraPDF로 검증합니다. 충실 모드에서는 그렇지 않으며, 이를 분명히 말씀드리는 편이 낫습니다. 이 모드는 sRGB Output Intent, 파일 식별자, 일관된 메타데이터를 추가하고 JavaScript와 열 때의 동작을 제거하지만, CMYK 색상을 변환하거나 투명도를 평면화하거나 빠진 글꼴을 포함시키지는 않습니다. 파일은 개선되어 나오지만 인증된 것은 아닙니다.',
      },
    ],
    ru: [
      {
        q: 'Что такое PDF/A и почему его требует ведомство?',
        a: 'PDF/A — это стандартизованная версия PDF (ISO 19005), рассчитанная на долгосрочное хранение: всё, что нужно, чтобы снова показать документ через десять лет, должно содержаться в самом файле — встроенные шрифты, цвета, определённые независимо от экрана, никакого динамического содержимого. Именно поэтому ведомство, суд или библиотека могут требовать этот формат: обычный PDF может зависеть от шрифта, установленного на вашем компьютере, и выглядеть иначе на другом. VellumPDF создаёт PDF/A-2B.',
      },
      {
        q: 'В чём разница между режимом «соответствующий стандарту» и режимом «точный»?',
        a: 'Режим соответствия собирает документ заново из страниц, отрисованных как изображения: никаких шрифтов, никакого динамического содержимого, а значит, ничего, что могло бы нарушить стандарт. Это единственный режим, соответствие которого доказано, проверено с veraPDF на разнообразном наборе. Точный режим сохраняет текст и его выделяемость и по возможности улучшает файл — но результат зависит от исходного документа.',
      },
      {
        q: 'Почему режим соответствия убирает выделяемый текст?',
        a: 'Потому что соответствие в значительной мере определяется шрифтами: PDF/A требует, чтобы все они были встроены, а инструмент, работающий в браузере, не может задним числом встроить шрифт, которого у него нет. Отрисовка страниц как изображений снимает этот вопрос. Это сознательный компромисс: проверяемое соответствие вместо надеемого. Если вам нужен архив с поиском, затем пропустите файл через распознавание символов.',
      },
      {
        q: 'Почему инструмент указывает мне на невстроенные шрифты?',
        a: 'Потому что точный режим проверяет каждый шрифт, используемый документом, и называет те, которых не хватает, вместо того чтобы молча создать файл, который не пройдёт проверку. Невстроенный шрифт — самая частая причина отклонения. В таком случае есть два пути: заново создать исходный PDF, потребовав встраивания шрифтов, или воспользоваться режимом соответствия.',
      },
      {
        q: 'Гарантировано ли соответствие?',
        a: 'Для режима соответствия оно проверено: тестовый стенд проекта проверяет созданные файлы с помощью veraPDF, включая файл, действительно созданный браузером. Для точного режима — нет, и мы предпочитаем написать это прямо: он добавляет Output Intent sRGB, идентификатор файла и согласованные метаданные, убирает JavaScript и действия при открытии, но не преобразует цвета CMYK, не сводит прозрачность и не встраивает недостающие шрифты. Файл улучшен, но не сертифицирован.',
      },
    ],
    zh: [
      {
        q: '什么是 PDF/A？为什么行政机构会要求它？',
        a: 'PDF/A 是 PDF 的一个标准化版本（ISO 19005），专为长期归档而设计：十年之后重新显示这份文档所需要的一切，都必须包含在文件本身之中——嵌入的字体、独立于屏幕定义的颜色、没有任何动态内容。正因如此，行政机构、法院或图书馆才能要求这种格式：普通的 PDF 可能依赖您机器上安装的字体，在别处显示出来就会不一样。VellumPDF 生成的是 PDF/A-2B。',
      },
      {
        q: '“合规”模式和“保真”模式有什么区别？',
        a: '合规模式根据渲染成图像的页面来重建文档：没有字体，没有动态内容，因此没有任何可能违反标准的东西。这是唯一其合规性经过证明的模式，已在一批多样化的样本上，用 veraPDF 验证过。保真模式则保留文字及其可选中性，并尽力改进文件——但结果取决于起始的文档。',
      },
      {
        q: '为什么合规模式会让文字不能再被选中？',
        a: '因为合规性在很大程度上取决于字体：PDF/A 要求所有字体都嵌入，而一个在浏览器中运行的工具，无法事后嵌入它本来没有的字体。把页面渲染成图像，就从根本上消除了这个问题。这是一种明确的取舍：可验证的合规，而不是寄希望于合规。如果您需要可搜索的归档，之后请把文件交给字符识别处理。',
      },
      {
        q: '为什么工具会提示我有未嵌入的字体？',
        a: '因为保真模式会检查文档所用的每一种字体，并点名指出缺少的那些，而不是悄悄生成一个会通不过验证的文件。字体未嵌入，是最常见的拒收原因。这时有两条路：重新生成原始的 PDF，并要求嵌入字体，或者改用合规模式。',
      },
      {
        q: '合规性有保证吗？',
        a: '对于合规模式，是经过验证的：项目的测试框架，会用 veraPDF 验证所生成的文件，包括一个由浏览器真正制作的文件。对于保真模式，则没有，我们更愿意把这一点写明：它会添加 sRGB 的 Output Intent、文件标识和一致的元数据，会移除 JavaScript 和打开时的操作，但它不会转换 CMYK 颜色，不会拼合透明度，也不会嵌入缺失的字体。文件得到了改进，而不是得到了认证。',
      },
    ],
    pl: [
      {
        q: 'Czym jest PDF/A i dlaczego wymaga go administracja?',
        a: 'PDF/A to znormalizowana wersja pliku PDF (ISO 19005) pomyślana z myślą o długoterminowym archiwizowaniu: wszystko, co jest potrzebne, aby za dziesięć lat ponownie wyświetlić dokument, musi być zawarte w samym pliku — osadzone czcionki, kolory zdefiniowane niezależnie od ekranu, żadnej dynamicznej treści. To właśnie pozwala administracji, sądowi czy bibliotece wymagać tego formatu: zwykły plik PDF może zależeć od czcionki zainstalowanej na Twoim komputerze i wyświetlać się inaczej gdzie indziej. VellumPDF tworzy pliki PDF/A-2B.',
      },
      {
        q: 'Jaka jest różnica między trybem „zgodny” a trybem „wierny”?',
        a: 'Tryb zgodny odbudowuje dokument ze stron przekonwertowanych na obrazy: żadnej czcionki, żadnej dynamicznej treści, więc nic, co mogłoby naruszyć normę. To jedyny tryb, którego zgodność jest potwierdzona, zweryfikowana za pomocą veraPDF na zróżnicowanym zbiorze plików. Tryb wierny natomiast zachowuje tekst i możliwość jego zaznaczenia oraz w miarę możliwości poprawia plik, ale wynik zależy od dokumentu wyjściowego.',
      },
      {
        q: 'Dlaczego tryb zgodny usuwa zaznaczalny tekst?',
        a: 'Ponieważ zgodność w dużej mierze zależy od czcionek: PDF/A wymaga, aby wszystkie były osadzone, a narzędzie działające w przeglądarce nie potrafi potem osadzić czcionki, której nie ma. Przekonwertowanie stron na obrazy eliminuje ten problem. To świadomie przyjęty kompromis: sprawdzalna zgodność zamiast oczekiwanej. Jeśli potrzebujesz przeszukiwalnego pliku, przepuść go potem przez rozpoznawanie znaków (OCR).',
      },
      {
        q: 'Dlaczego narzędzie wskazuje mi nieosadzone czcionki?',
        a: 'Ponieważ tryb wierny sprawdza każdą czcionkę używaną przez dokument i wskazuje te, których brakuje, zamiast po cichu tworzyć plik, który nie przejdzie walidacji. Nieosadzona czcionka to najczęstszy powód odrzucenia. W takim przypadku są dwie drogi: ponownie utworzyć oryginalny plik PDF, prosząc o osadzenie czcionek, albo użyć trybu zgodnego.',
      },
      {
        q: 'Czy zgodność jest gwarantowana?',
        a: 'W trybie zgodnym jest sprawdzana: baza testów projektu weryfikuje utworzone pliki za pomocą veraPDF, w tym plik rzeczywiście wygenerowany przez przeglądarkę. W trybie wiernym nie, i wolimy to powiedzieć wprost: dodaje sRGB Output Intent, identyfikator pliku i spójne metadane, usuwa JavaScript i akcje przy otwarciu, ale nie konwertuje kolorów CMYK, nie spłaszcza przezroczystości ani nie osadza brakujących czcionek. Plik wychodzi ulepszony, nie certyfikowany.',
      },
    ],
    tr: [
      {
        q: 'PDF/A nedir, ve bir kurum neden bunu ister?',
        a: 'PDF/A, uzun vadeli arşivleme için tasarlanmış, standartlaştırılmış bir PDF sürümüdür (ISO 19005): belgeyi on yıl sonra yeniden görüntülemek için gereken her şey dosyanın kendisinde bulunmalıdır — gömülü yazı tipleri, ekrandan bağımsız tanımlanmış renkler, hiçbir dinamik içerik. Bir kurumun, mahkemenin veya kütüphanenin bu biçimi isteyebilmesinin nedeni budur: sıradan bir PDF, bilgisayarınıza kurulu bir yazı tipine bağlı olabilir ve başka bir yerde farklı görünebilir. VellumPDF PDF/A-2B üretir.',
      },
      {
        q: '«Uyumlu» mod ile «sadık» mod arasındaki fark nedir?',
        a: 'Uyumlu mod, belgeyi görüntü olarak oluşturulan sayfalardan yeniden inşa eder: yazı tipi yok, dinamik içerik yok, dolayısıyla standardı bozabilecek hiçbir şey yok. Uygunluğu, çeşitli bir belge kümesinde veraPDF ile doğrulanmış tek modeldir. Sadık mod ise metni ve seçilebilirliğini korur ve dosyayı olabildiğince iyileştirir — ancak sonuç kaynak belgeye bağlıdır.',
      },
      {
        q: 'Uyumlu mod neden seçilebilir metni kaldırır?',
        a: 'Çünkü uygunluk büyük ölçüde yazı tiplerine bağlıdır: PDF/A hepsinin gömülü olmasını gerektirir, ve tarayıcıda çalışan bir araç sahip olmadığı bir yazı tipini sonradan gömemez. Sayfaları görüntü olarak oluşturmak bu sorunu ortadan kaldırır. Bu, bilinçli bir tercihtir: umulan değil, doğrulanabilir bir uygunluk. Aranabilir bir arşive ihtiyacınız varsa, dosyayı ardından karakter tanımadan geçirin.',
      },
      {
        q: 'Araç neden bana gömülü olmayan yazı tiplerini bildiriyor?',
        a: 'Çünkü sadık mod, belgenin kullandığı her yazı tipini kontrol eder ve doğrulamada başarısız olacak bir dosyayı sessizce üretmek yerine, eksik olanları size adlandırır. Gömülü olmayan bir yazı tipi, en yaygın reddedilme nedenidir. Bu durumda iki yol vardır: yazı tiplerinin gömülmesini isteyerek orijinal PDF’i yeniden oluşturmak, veya uyumlu modu kullanmak.',
      },
      {
        q: 'Uygunluk garanti mi?',
        a: 'Uyumlu mod için doğrulanmıştır: projenin test düzeneği, tarayıcı tarafından gerçekten üretilen bir dosya dahil, üretilen dosyaları veraPDF ile doğrular. Sadık mod için değildir, ve bunu belirtmeyi tercih ederiz: sRGB çıkış amacını, bir dosya tanımlayıcısını ve tutarlı meta verileri ekler, JavaScript’i ve açılış eylemlerini kaldırır, ancak CMYK renklerini dönüştürmez, saydamlığı düzleştirmez ve eksik yazı tiplerini gömmez. Dosya iyileştirilir, sertifikalandırılmaz.',
      },
    ],
    id: [
      {
        q: 'Apa itu PDF/A, dan mengapa instansi pemerintah mensyaratkannya?',
        a: 'PDF/A adalah versi PDF yang distandardisasi (ISO 19005) yang dirancang untuk pengarsipan jangka panjang: semua yang diperlukan untuk menampilkan kembali dokumen sepuluh tahun kemudian harus terkandung dalam berkas itu sendiri — font yang disematkan, warna yang ditentukan secara independen dari layar, tanpa isi dinamis. Inilah yang memungkinkan instansi pemerintah, pengadilan, atau perpustakaan mensyaratkan format ini: PDF biasa bisa bergantung pada font yang terpasang di komputer Anda, dan tampil berbeda di tempat lain. VellumPDF menghasilkan PDF/A-2B.',
      },
      {
        q: 'Apa perbedaan antara mode «sesuai» dan mode «setia»?',
        a: 'Mode sesuai membangun ulang dokumen dari halaman yang dirender sebagai gambar: tanpa font, tanpa isi dinamis, sehingga tidak ada yang bisa melanggar standar. Ini satu-satunya mode yang kesesuaiannya terbukti, divalidasi dengan veraPDF pada berbagai contoh dokumen. Mode setia, sebaliknya, mempertahankan teks dan kemampuannya untuk dipilih, dan memperbaiki berkas sebaik mungkin — tetapi hasilnya bergantung pada dokumen asalnya.',
      },
      {
        q: 'Mengapa mode sesuai menghapus teks yang dapat dipilih?',
        a: 'Karena kesesuaian sebagian besar ditentukan oleh font: PDF/A mensyaratkan agar semua font disematkan, dan alat yang berjalan di peramban tidak dapat menyematkan font yang tidak dimilikinya setelahnya. Merender halaman menjadi gambar menghilangkan masalah ini. Ini kompromi yang disadari sepenuhnya: kesesuaian yang dapat diverifikasi, bukan yang hanya diharapkan. Jika Anda memerlukan arsip yang dapat dicari, jalankan berkasnya melalui pengenalan karakter setelahnya.',
      },
      {
        q: 'Mengapa alat ini memberi tahu saya tentang font yang tidak disematkan?',
        a: 'Karena mode setia memeriksa setiap font yang digunakan dokumen dan menyebutkan mana yang hilang, alih-alih diam-diam menghasilkan berkas yang akan gagal validasi. Font yang tidak disematkan adalah alasan penolakan paling umum. Dalam kasus ini, ada dua jalan: hasilkan ulang PDF asli dengan meminta penyematan font, atau gunakan mode sesuai.',
      },
      {
        q: 'Apakah kesesuaian dijamin?',
        a: 'Untuk mode sesuai, ya, diverifikasi: rangkaian pengujian proyek memvalidasi berkas yang dihasilkan dengan veraPDF, termasuk berkas yang benar-benar dibuat oleh peramban. Untuk mode setia, tidak, dan kami memilih untuk menyatakannya: mode ini menambahkan Output Intent sRGB, pengenal berkas, dan metadata yang konsisten, menghapus JavaScript dan tindakan saat dibuka, tetapi tidak mengonversi warna CMYK, tidak meratakan transparansi, dan tidak menyematkan font yang hilang. Berkas ini diperbaiki, bukan disertifikasi.',
      },
    ],
    nl: [
      {
        q: 'Wat is PDF/A, en waarom eist een overheidsinstantie het?',
        a: 'PDF/A is een genormeerde versie van PDF (ISO 19005), bedoeld voor langetermijnarchivering: alles wat nodig is om het document over tien jaar weer te kunnen weergeven, moet in het bestand zelf zitten — ingesloten lettertypen, kleuren die onafhankelijk van het scherm zijn gedefinieerd, geen dynamische inhoud. Daarom kunnen een overheidsinstantie, een rechtbank of een bibliotheek dit formaat eisen: een gewone PDF kan afhankelijk zijn van een op uw computer geïnstalleerd lettertype en er elders anders uitzien. VellumPDF genereert PDF/A-2B.',
      },
      {
        q: 'Wat is het verschil tussen de modus “conform” en de modus “getrouw”?',
        a: 'De conforme modus bouwt het document opnieuw op uit pagina’s die als afbeeldingen zijn gerenderd: geen lettertypen, geen dynamische inhoud, dus niets wat de norm kan schenden. Het is de enige modus waarvan de conformiteit is aangetoond, gevalideerd met veraPDF op een gevarieerd corpus. De getrouwe modus behoudt daarentegen de tekst en de selecteerbaarheid ervan, en verbetert het bestand zo goed mogelijk — maar het resultaat hangt af van het brondocument.',
      },
      {
        q: 'Waarom verwijdert de conforme modus de selecteerbare tekst?',
        a: 'Omdat de conformiteit grotendeels om de lettertypen draait: PDF/A eist dat ze allemaal zijn ingesloten, en een tool die in de browser draait, kan een lettertype dat ze niet heeft niet achteraf insluiten. Door de pagina’s als afbeelding te renderen, vervalt die vraag. Dit is een bewuste afweging: aantoonbare conformiteit in plaats van gehoopte conformiteit. Hebt u een doorzoekbaar archief nodig, laat het bestand dan daarna door de tekstherkenning gaan.',
      },
      {
        q: 'Waarom meldt de tool niet-ingesloten lettertypen?',
        a: 'Omdat de getrouwe modus elk door het document gebruikte lettertype controleert en de ontbrekende bij naam noemt, in plaats van stilzwijgend een bestand te produceren dat bij validatie zal falen. Een niet-ingesloten lettertype is de meest voorkomende reden voor afwijzing. In dat geval zijn er twee wegen: het oorspronkelijke PDF-bestand opnieuw genereren met insluiting van de lettertypen aangevraagd, of de conforme modus gebruiken.',
      },
      {
        q: 'Is de conformiteit gegarandeerd?',
        a: 'Voor de conforme modus is ze geverifieerd: de testomgeving van het project valideert de geproduceerde bestanden met veraPDF, waaronder een bestand dat daadwerkelijk door de browser is gemaakt. Voor de getrouwe modus niet, en dat schrijven we liever ronduit: hij voegt de sRGB Output Intent toe, een bestandsidentificatie en consistente metadata, hij verwijdert JavaScript en openingsacties, maar hij zet geen CMYK-kleuren om, vlakt de transparantie niet af en sluit ontbrekende lettertypen niet in. Het bestand wordt verbeterd, niet gecertificeerd.',
      },
    ],
    vi: [
      {
        q: 'PDF/A là gì, và vì sao một cơ quan hành chính lại yêu cầu định dạng này?',
        a: 'PDF/A là một phiên bản chuẩn hóa của PDF (ISO 19005) được thiết kế để lưu trữ lâu dài: mọi thứ cần thiết để hiển thị lại tài liệu sau mười năm nữa phải nằm ngay trong tệp — phông chữ được nhúng sẵn, màu sắc được định nghĩa độc lập với màn hình, không có nội dung động nào. Đó là lý do một cơ quan hành chính, tòa án hay thư viện có thể yêu cầu định dạng này: một tệp PDF thông thường có thể phụ thuộc vào một phông chữ được cài trên máy của bạn, và hiển thị khác đi ở nơi khác. VellumPDF tạo ra tệp PDF/A-2B.',
      },
      {
        q: 'Khác biệt giữa chế độ «tuân chuẩn» và chế độ «trung thực» là gì?',
        a: 'Chế độ tuân chuẩn dựng lại tài liệu từ các trang được kết xuất thành hình ảnh: không có phông chữ, không có nội dung động, nên không có gì có thể phá vỡ chuẩn. Đây là chế độ duy nhất có sự tuân chuẩn được chứng minh, đã được kiểm định bằng veraPDF trên một tập dữ liệu đa dạng. Chế độ trung thực thì giữ lại văn bản và khả năng chọn văn bản, đồng thời cải thiện tệp ở mức tốt nhất có thể — nhưng kết quả phụ thuộc vào tài liệu gốc ban đầu.',
      },
      {
        q: 'Vì sao chế độ tuân chuẩn lại xóa bỏ khả năng chọn văn bản?',
        a: 'Vì sự tuân chuẩn phần lớn phụ thuộc vào phông chữ: PDF/A yêu cầu tất cả phông chữ phải được nhúng sẵn, mà một công cụ chạy trong trình duyệt không thể nhúng thêm sau đó một phông chữ mà nó không có. Việc kết xuất các trang thành hình ảnh loại bỏ hoàn toàn vấn đề này. Đây là một sự đánh đổi có chủ đích: sự tuân chuẩn có thể kiểm chứng được, thay vì chỉ hy vọng là tuân chuẩn. Nếu bạn cần một kho lưu trữ có thể tìm kiếm được, hãy chạy tệp qua tính năng nhận dạng ký tự sau đó.',
      },
      {
        q: 'Vì sao công cụ lại báo cho tôi biết các phông chữ chưa được nhúng?',
        a: 'Vì chế độ trung thực kiểm tra từng phông chữ mà tài liệu sử dụng và nêu tên những phông chữ còn thiếu, thay vì âm thầm tạo ra một tệp sẽ thất bại khi kiểm định. Một phông chữ chưa được nhúng là lý do bị từ chối phổ biến nhất. Trong trường hợp đó có hai hướng giải quyết: tạo lại tệp PDF gốc và yêu cầu nhúng phông chữ, hoặc dùng chế độ tuân chuẩn.',
      },
      {
        q: 'Sự tuân chuẩn có được đảm bảo không?',
        a: 'Với chế độ tuân chuẩn thì có, và đã được kiểm chứng: bộ kiểm thử của dự án xác nhận các tệp được tạo ra bằng veraPDF, kể cả một tệp thực sự được tạo bởi trình duyệt. Với chế độ trung thực thì không, và chúng tôi muốn nói rõ điều đó: chế độ này thêm Output Intent sRGB, một mã định danh tệp và siêu dữ liệu nhất quán, loại bỏ JavaScript và các hành động khi mở tệp, nhưng không chuyển đổi màu CMYK, không làm phẳng độ trong suốt và không nhúng các phông chữ còn thiếu. Tệp được cải thiện, chứ không được chứng nhận.',
      },
    ],
  },
  'signer-certificat': {
    fr: [
      {
        q: 'Une signature avec mon propre certificat est-elle une signature électronique qualifiée ?',
        a: 'Non : signer avec votre propre certificat (fichier .p12) produit une signature électronique avancée, pas une signature qualifiée au sens de la loi suisse sur la signature électronique (ZertES) ou du règlement européen eIDAS. Une signature qualifiée exige un certificat qualifié détenu sur un support sécurisé (carte à puce, HSM) ou un service de confiance qualifié, ce qu’un navigateur ne peut pas produire à partir d’un fichier .p12. Cette signature convient pour un document interne, une correspondance ou un contrat sans exigence de forme particulière, mais pas pour un acte soumis à la forme écrite en droit suisse.',
      },
      {
        q: 'Où obtenir un certificat de signature en Suisse ?',
        a: 'Plusieurs prestataires suisses délivrent des certificats : SwissSign, QuoVadis, ou le service Swisscom All-in Signing Service. Une étude d’avocats ou une fiduciaire peut aussi utiliser un certificat émis par sa propre autorité de certification interne, généralement mise en place par son service informatique. Dans tous les cas, un certificat récupéré sous forme de fichier .p12 est par construction un certificat non qualifié.',
      },
      {
        q: 'Mon fichier PDF ou mon certificat sont-ils envoyés à un serveur ?',
        a: 'Non, le PDF, le fichier .p12 et son mot de passe sont traités entièrement sur votre appareil, dans le navigateur, grâce à WebCrypto ; ni la clé privée ni le mot de passe ne quittent la page, et ils sont effacés de la mémoire une fois la signature produite. La seule exception est l’horodatage optionnel, désactivé par défaut : s’il est activé, une empreinte de 32 octets (SHA-256) de la signature — pas du document — est relayée via vellumpdf.ch vers une autorité d’horodatage, qui renvoie une preuve de date signée. Si ce service est injoignable, la signature est tout de même produite, sans horodatage, et vous en êtes informé.',
      },
      {
        q: 'Pourquoi Acrobat affiche-t-il « la validité de la signature est inconnue » ?',
        a: 'Parce qu’Acrobat ne fait confiance qu’aux autorités figurant sur sa propre liste (l’Adobe Approved Trust List), et que votre certificat — auto-signé, émis par votre entreprise ou par une autorité absente de cette liste — n’y figure pas. Cela ne signifie pas que la signature est invalide : la cryptographie est vérifiée, seule l’identité de l’émetteur n’est pas automatiquement reconnue. Le destinataire peut ajouter votre certificat à sa liste de confiance ; la signature s’affichera alors comme valide.',
      },
      {
        q: 'Puis-je ajouter une deuxième signature à un PDF déjà signé ?',
        a: 'Non, pas dans cette version de l’outil : si un PDF contient déjà une signature, VellumPDF refuse de le signer à nouveau plutôt que de produire un fichier qui invaliderait la première signature. Ajouter une signature supplémentaire à un document déjà signé nécessite une mise à jour incrémentale du fichier, une opération que cette version ne réalise pas.',
      },
      {
        q: 'Comment vérifier ma signature après coup ?',
        a: 'Utilisez l’outil VellumPDF « Vérifier une signature », ou le panneau de signatures d’Acrobat Reader. Si vous avez activé l’horodatage, il apporte une preuve supplémentaire : la date à laquelle la signature existait déjà, indépendante de l’horloge de l’ordinateur qui a signé le document.',
      },
    ],
    de: [
      {
        q: 'Ist eine Signatur mit meinem eigenen Zertifikat eine qualifizierte elektronische Signatur?',
        a: 'Nein: Das Signieren mit Ihrem eigenen Zertifikat (.p12-Datei) erzeugt eine fortgeschrittene elektronische Signatur, keine qualifizierte Signatur im Sinne des Schweizer Bundesgesetzes über die elektronische Signatur (ZertES) oder der EU-Verordnung eIDAS. Eine qualifizierte Signatur setzt ein qualifiziertes Zertifikat auf einem sicheren Trägermedium (Chipkarte, HSM) oder einen qualifizierten Vertrauensdienst voraus — das kann ein Browser aus einer .p12-Datei nicht erzeugen. Diese Signatur eignet sich für interne Dokumente, Korrespondenz oder Verträge ohne besondere Formvorschrift, nicht aber für Rechtsgeschäfte, die nach Schweizer Recht der Schriftform bedürfen.',
      },
      {
        q: 'Wo erhält man in der Schweiz ein Signaturzertifikat?',
        a: 'Mehrere Schweizer Anbieter stellen Zertifikate aus: SwissSign, QuoVadis oder der Dienst Swisscom All-in Signing Service. Eine Anwaltskanzlei oder ein Treuhandbüro kann auch ein Zertifikat der eigenen internen Zertifizierungsstelle verwenden, das meist von der eigenen IT-Abteilung eingerichtet wird. In jedem Fall ist ein als .p12-Datei erhaltenes Zertifikat konstruktionsbedingt nicht qualifiziert.',
      },
      {
        q: 'Werden meine PDF-Datei oder mein Zertifikat an einen Server gesendet?',
        a: 'Nein, die PDF-Datei, die .p12-Datei und ihr Passwort werden vollständig auf Ihrem Gerät im Browser verarbeitet, mithilfe von WebCrypto; weder der private Schlüssel noch das Passwort verlassen die Seite, und beide werden nach dem Signieren aus dem Speicher gelöscht. Die einzige Ausnahme ist der optionale Zeitstempel, standardmässig deaktiviert: Ist er aktiviert, wird ein 32-Byte-Hashwert (SHA-256) der Signatur — nicht des Dokuments — über vellumpdf.ch an eine Zeitstempelstelle weitergeleitet, die einen signierten Datumsnachweis zurückgibt. Ist dieser Dienst nicht erreichbar, wird die Signatur trotzdem erstellt, ohne Zeitstempel, und Sie werden darüber informiert.',
      },
      {
        q: 'Warum zeigt Acrobat „die Gültigkeit der Signatur ist unbekannt“ an?',
        a: 'Weil Acrobat nur Stellen vertraut, die auf seiner eigenen Liste stehen (der Adobe Approved Trust List), und Ihr Zertifikat — selbstsigniert, von Ihrem Unternehmen ausgestellt oder von einer Stelle, die nicht auf dieser Liste steht — dort nicht verzeichnet ist. Das bedeutet nicht, dass die Signatur ungültig ist: Die Kryptografie stimmt, nur die Identität des Ausstellers wird nicht automatisch bestätigt. Der Empfänger kann Ihr Zertifikat seiner eigenen Vertrauensliste hinzufügen, danach wird die Signatur als gültig angezeigt.',
      },
      {
        q: 'Kann ich einem bereits signierten PDF eine zweite Signatur hinzufügen?',
        a: 'Nein, nicht in dieser Version des Werkzeugs: Enthält ein PDF bereits eine Signatur, verweigert VellumPDF eine erneute Signierung, statt eine Datei zu erzeugen, welche die erste Signatur ungültig machen würde. Eine zusätzliche Signatur zu einem bereits signierten Dokument hinzuzufügen, erfordert ein inkrementelles Update der Datei — eine Funktion, die diese Version nicht bietet.',
      },
      {
        q: 'Wie prüfe ich meine Signatur im Nachhinein?',
        a: 'Verwenden Sie das VellumPDF-Werkzeug „Signatur prüfen“ oder das Signaturfeld von Acrobat Reader. Falls Sie den Zeitstempel aktiviert haben, liefert dieser einen zusätzlichen Nachweis: das Datum, an dem die Signatur bereits bestand, unabhängig von der Uhr des signierenden Computers.',
      },
    ],
    it: [
      {
        q: 'Firmare con il proprio certificato produce una firma elettronica qualificata?',
        a: 'No: firmare con il proprio certificato (file .p12) produce una firma elettronica avanzata, non una firma qualificata ai sensi della legge svizzera sulla firma elettronica (ZertES) o del regolamento europeo eIDAS. Una firma qualificata richiede un certificato qualificato conservato su un dispositivo sicuro (smart card, HSM) o un servizio fiduciario qualificato, cosa che un browser non può produrre a partire da un file .p12. Questa firma è adatta a documenti interni, corrispondenza o contratti senza requisiti di forma particolari, non per atti che richiedono la forma scritta secondo il diritto svizzero.',
      },
      {
        q: 'Dove si ottiene un certificato di firma in Svizzera?',
        a: 'Diversi fornitori svizzeri rilasciano certificati: SwissSign, QuoVadis, o il servizio Swisscom All-in Signing Service. Uno studio legale o una fiduciaria può anche utilizzare un certificato emesso dalla propria autorità di certificazione interna, di norma predisposta dal proprio reparto informatico. In ogni caso, un certificato ottenuto come file .p12 non è, per costruzione, un certificato qualificato.',
      },
      {
        q: 'Il mio file PDF o il mio certificato vengono inviati a un server?',
        a: 'No, il PDF, il file .p12 e la relativa password vengono elaborati interamente sul Suo dispositivo, nel browser, tramite WebCrypto; né la chiave privata né la password lasciano la pagina, ed entrambe vengono cancellate dalla memoria dopo la firma. L’unica eccezione è la marca temporale opzionale, disattivata per impostazione predefinita: se attivata, un’impronta di 32 byte (SHA-256) della firma — non del documento — viene inoltrata tramite vellumpdf.ch a un’autorità di marcatura temporale, che restituisce una prova di data firmata. Se questo servizio non è raggiungibile, la firma viene comunque prodotta, senza marca temporale, e Lei ne viene informato.',
      },
      {
        q: 'Perché Acrobat mostra «la validità della firma è sconosciuta»?',
        a: 'Perché Acrobat si fida solo delle autorità presenti nel proprio elenco (l’Adobe Approved Trust List), e il Suo certificato — autofirmato, rilasciato dalla Sua azienda o da un’autorità non presente in tale elenco — non vi figura. Questo non significa che la firma sia invalida: la crittografia risulta corretta, solo l’identità dell’emittente non viene riconosciuta automaticamente. Il destinatario può aggiungere il Suo certificato al proprio elenco di fiducia; la firma verrà quindi mostrata come valida.',
      },
      {
        q: 'Posso aggiungere una seconda firma a un PDF già firmato?',
        a: 'No, non in questa versione dello strumento: se un PDF contiene già una firma, VellumPDF rifiuta di firmarlo nuovamente invece di produrre un file che invaliderebbe la prima firma. Aggiungere una firma supplementare a un documento già firmato richiede un aggiornamento incrementale del file, operazione che questa versione non esegue.',
      },
      {
        q: 'Come posso verificare la mia firma in seguito?',
        a: 'Utilizzi lo strumento VellumPDF «Verificare una firma», oppure il pannello delle firme di Acrobat Reader. Se ha attivato la marca temporale, questa fornisce una prova aggiuntiva: la data in cui la firma esisteva già, indipendente dall’orologio del computer che ha firmato.',
      },
    ],
    en: [
      {
        q: 'Does signing with my own certificate produce a qualified electronic signature?',
        a: 'No: signing with your own certificate (.p12 file) produces an advanced electronic signature, not a qualified signature under the Swiss electronic signature act (ZertES) or the EU eIDAS regulation. A qualified signature requires a qualified certificate held on a secure device (smart card, HSM) or a qualified trust service, which a browser cannot produce from a .p12 file. This signature is suitable for internal documents, correspondence, or contracts with no formal requirement, but not for acts requiring written form under Swiss law.',
      },
      {
        q: 'Where can I get a signing certificate in Switzerland?',
        a: 'Several Swiss providers issue certificates: SwissSign, QuoVadis, or the Swisscom All-in Signing Service. A law firm or trust company can also use a certificate issued by its own internal certification authority, usually set up by its IT department. In every case, a certificate obtained as a .p12 file is, by construction, not a qualified one.',
      },
      {
        q: 'Is my PDF file or my certificate sent to a server?',
        a: 'No, the PDF, the .p12 file and its password are processed entirely on your device, in the browser, using WebCrypto; neither the private key nor the password leave the page, and both are cleared from memory after signing. The one exception is the optional timestamp, off by default: if enabled, a 32-byte hash (SHA-256) of the signature — not the document — is relayed through vellumpdf.ch to a timestamp authority, which returns a signed proof of the date. If that service is unreachable, the signature is still produced, without a timestamp, and you are told.',
      },
      {
        q: 'Why does Acrobat show "the validity of the signature is unknown"?',
        a: 'Because Acrobat only trusts the authorities on its own list (the Adobe Approved Trust List), and your certificate — self-signed, issued by your company, or by an authority not on that list — is not on it. This does not mean the signature is invalid: the cryptography checks out, only the issuer’s identity is not automatically vouched for. The recipient can add your certificate to their own trust list, after which the signature will show as valid.',
      },
      {
        q: 'Can I add a second signature to a PDF that is already signed?',
        a: 'No, not in this version of the tool: if a PDF already contains a signature, VellumPDF refuses to sign it again rather than produce a file that would invalidate the first signature. Adding an extra signature to an already-signed document requires an incremental update of the file, which this version does not perform.',
      },
      {
        q: 'How do I check my signature afterwards?',
        a: 'Use the VellumPDF tool "Check a signature", or Acrobat Reader’s signature panel. If you enabled the timestamp, it provides extra proof: the date on which the signature already existed, independent of the clock of the machine that signed it.',
      },
    ],
    es: [
      {
        q: '¿Una firma con mi propio certificado es una firma electrónica cualificada?',
        a: 'No: firmar con su propio certificado (archivo .p12) produce una firma electrónica avanzada, no una firma cualificada en el sentido de la ley suiza sobre la firma electrónica (ZertES) ni del reglamento europeo eIDAS. Una firma cualificada exige un certificado cualificado almacenado en un soporte seguro (tarjeta inteligente, HSM) o un servicio de confianza cualificado, algo que un navegador no puede producir a partir de un archivo .p12. Esta firma sirve para un documento interno, una correspondencia o un contrato sin requisito de forma particular, pero no para un acto sujeto a la forma escrita en el derecho suizo.',
      },
      {
        q: '¿Dónde obtener un certificado de firma en Suiza?',
        a: 'Varios proveedores suizos emiten certificados: SwissSign, QuoVadis o el servicio Swisscom All-in Signing Service. Un despacho de abogados o una asesoría también puede utilizar un certificado emitido por su propia autoridad de certificación interna, normalmente implantada por su servicio informático. En todos los casos, un certificado obtenido en forma de archivo .p12 es, por construcción, un certificado no cualificado.',
      },
      {
        q: '¿Se envían mi archivo PDF o mi certificado a un servidor?',
        a: 'No: el PDF, el archivo .p12 y su contraseña se procesan íntegramente en su dispositivo, en el navegador, gracias a WebCrypto; ni la clave privada ni la contraseña salen de la página, y se borran de la memoria una vez producida la firma. La única excepción es el sellado de tiempo opcional, desactivado por defecto: si se activa, una huella de 32 bytes (SHA-256) de la firma —no del documento— se transmite a través de vellumpdf.ch a una autoridad de sellado de tiempo, que devuelve una prueba de fecha firmada. Si ese servicio no responde, la firma se produce igualmente, sin sello de tiempo, y usted recibe el aviso.',
      },
      {
        q: '¿Por qué Acrobat muestra «la validez de la firma es desconocida»?',
        a: 'Porque Acrobat solo confía en las autoridades que figuran en su propia lista (la Adobe Approved Trust List), y su certificado —autofirmado, emitido por su empresa o por una autoridad ausente de esa lista— no figura en ella. Eso no significa que la firma no sea válida: la criptografía se verifica; solo la identidad del emisor no se reconoce automáticamente. El destinatario puede añadir su certificado a su lista de confianza; la firma se mostrará entonces como válida.',
      },
      {
        q: '¿Puedo añadir una segunda firma a un PDF ya firmado?',
        a: 'No, no en esta versión de la herramienta: si un PDF ya contiene una firma, VellumPDF se niega a firmarlo de nuevo en lugar de producir un archivo que invalidaría la primera firma. Añadir una firma adicional a un documento ya firmado requiere una actualización incremental del archivo, una operación que esta versión no realiza.',
      },
      {
        q: '¿Cómo verificar mi firma después?',
        a: 'Utilice la herramienta de VellumPDF «Verificar una firma» o el panel de firmas de Acrobat Reader. Si activó el sellado de tiempo, este aporta una prueba adicional: la fecha en la que la firma ya existía, independiente del reloj del equipo que firmó el documento.',
      },
    ],
    pt: [
      {
        q: 'Uma assinatura com o meu próprio certificado é uma assinatura eletrônica qualificada?',
        a: 'Não: assinar com o seu próprio certificado (arquivo .p12) produz uma assinatura eletrônica avançada, não uma assinatura qualificada no sentido da lei suíça sobre a assinatura eletrônica (ZertES) nem do regulamento europeu eIDAS. Uma assinatura qualificada exige um certificado qualificado armazenado em um suporte seguro (cartão inteligente, HSM) ou um serviço de confiança qualificado, algo que um navegador não consegue produzir a partir de um arquivo .p12. Esta assinatura serve para um documento interno, uma correspondência ou um contrato sem exigência de forma específica, mas não para um ato sujeito à forma escrita no direito suíço.',
      },
      {
        q: 'Onde obter um certificado de assinatura na Suíça?',
        a: 'Vários provedores suíços emitem certificados: SwissSign, QuoVadis ou o serviço Swisscom All-in Signing Service. Um escritório de advocacia ou uma fiduciária também pode usar um certificado emitido pela sua própria autoridade de certificação interna, normalmente implantada pelo departamento de TI. Em todos os casos, um certificado obtido em forma de arquivo .p12 é, por construção, um certificado não qualificado.',
      },
      {
        q: 'O meu arquivo PDF ou o meu certificado são enviados a um servidor?',
        a: 'Não: o PDF, o arquivo .p12 e a senha dele são processados inteiramente no seu dispositivo, no navegador, graças ao WebCrypto; nem a chave privada nem a senha saem da página, e elas são apagadas da memória depois que a assinatura é produzida. A única exceção é o carimbo de tempo opcional, desativado por padrão: se ativado, uma impressão digital de 32 bytes (SHA-256) da assinatura — não do documento — é transmitida por vellumpdf.ch a uma autoridade de carimbo de tempo, que devolve uma prova de data assinada. Se esse serviço não responder, a assinatura é produzida mesmo assim, sem carimbo de tempo, e você é avisado.',
      },
      {
        q: 'Por que o Acrobat mostra «a validade da assinatura é desconhecida»?',
        a: 'Porque o Acrobat só confia nas autoridades que constam da sua própria lista (a Adobe Approved Trust List), e o seu certificado — autoassinado, emitido pela sua empresa ou por uma autoridade ausente dessa lista — não consta dela. Isso não significa que a assinatura seja inválida: a criptografia é verificada; só a identidade do emissor não é reconhecida automaticamente. O destinatário pode acrescentar o seu certificado à lista de confiança dele; a assinatura será então exibida como válida.',
      },
      {
        q: 'Posso acrescentar uma segunda assinatura a um PDF já assinado?',
        a: 'Não, não nesta versão da ferramenta: se um PDF já contiver uma assinatura, o VellumPDF se recusa a assiná-lo de novo em vez de produzir um arquivo que invalidaria a primeira assinatura. Acrescentar uma assinatura adicional a um documento já assinado exige uma atualização incremental do arquivo, uma operação que esta versão não faz.',
      },
      {
        q: 'Como verificar a minha assinatura depois?',
        a: 'Use a ferramenta do VellumPDF «Verificar uma assinatura» ou o painel de assinaturas do Acrobat Reader. Se você ativou o carimbo de tempo, ele traz uma prova adicional: a data em que a assinatura já existia, independente do relógio do computador que assinou o documento.',
      },
    ],
    hi: [
      {
        q: 'क्या मेरे अपने प्रमाणपत्र से किया गया हस्ताक्षर योग्य इलेक्ट्रॉनिक हस्ताक्षर है?',
        a: 'नहीं: अपने प्रमाणपत्र (.p12 फ़ाइल) से हस्ताक्षर करना उन्नत इलेक्ट्रॉनिक हस्ताक्षर बनाता है, स्विस इलेक्ट्रॉनिक हस्ताक्षर क़ानून (ZertES) या यूरोपीय eIDAS विनियम के अर्थ में योग्य हस्ताक्षर नहीं। योग्य हस्ताक्षर के लिए किसी सुरक्षित माध्यम (स्मार्ट कार्ड, HSM) पर रखा योग्य प्रमाणपत्र या कोई योग्य विश्वास सेवा चाहिए, जिसे ब्राउज़र .p12 फ़ाइल से नहीं बना सकता। यह हस्ताक्षर किसी आंतरिक दस्तावेज़, पत्राचार या बिना किसी ख़ास रूप की ज़रूरत वाले अनुबंध के लिए ठीक है, पर स्विस क़ानून में लिखित रूप की ज़रूरत वाले कृत्य के लिए नहीं।',
      },
      {
        q: 'स्विट्ज़रलैंड में हस्ताक्षर का प्रमाणपत्र कहाँ से मिलता है?',
        a: 'कई स्विस सेवा-प्रदाता प्रमाणपत्र जारी करते हैं: SwissSign, QuoVadis, या Swisscom All-in Signing Service। कोई वकील फ़र्म या फ़िडुशियरी अपनी ही आंतरिक प्रमाणपत्र प्राधिकरण से जारी प्रमाणपत्र भी इस्तेमाल कर सकती है, जिसे आम तौर पर उसका आईटी विभाग लगाता है। हर हाल में, .p12 फ़ाइल के रूप में मिला प्रमाणपत्र अपनी बनावट से ही अयोग्य प्रमाणपत्र होता है।',
      },
      {
        q: 'क्या मेरी PDF फ़ाइल या मेरा प्रमाणपत्र किसी सर्वर को भेजे जाते हैं?',
        a: 'नहीं, PDF, .p12 फ़ाइल और उसका पासवर्ड पूरी तरह आपके डिवाइस पर, ब्राउज़र में, WebCrypto की मदद से प्रोसेस होते हैं; न निजी कुंजी, न पासवर्ड इस पृष्ठ से बाहर जाते हैं, और हस्ताक्षर बन जाने के बाद वे मेमोरी से मिटा दिए जाते हैं। एकमात्र अपवाद वैकल्पिक टाइमस्टैंप है, जो डिफ़ॉल्ट रूप से बंद है: अगर वह चालू हो, तो हस्ताक्षर का (दस्तावेज़ का नहीं) 32 बाइट का फ़िंगरप्रिंट (SHA-256) vellumpdf.ch से होकर किसी टाइमस्टैंप प्राधिकरण तक पहुँचाया जाता है, जो तारीख़ का हस्ताक्षरित सबूत लौटाता है। अगर वह सेवा पहुँच से बाहर हो, तो हस्ताक्षर फिर भी बन जाता है, बिना टाइमस्टैंप के, और आपको इसकी सूचना दी जाती है।',
      },
      {
        q: 'Acrobat “हस्ताक्षर की वैधता अज्ञात है” क्यों दिखाता है?',
        a: 'क्योंकि Acrobat सिर्फ़ उन्हीं प्राधिकरणों पर भरोसा करता है जो उसकी अपनी सूची (Adobe Approved Trust List) में हैं, और आपका प्रमाणपत्र — स्व-हस्ताक्षरित, आपकी कंपनी द्वारा जारी, या उस सूची में न होने वाले किसी प्राधिकरण का — उसमें नहीं है। इसका मतलब यह नहीं कि हस्ताक्षर अमान्य है: क्रिप्टोग्राफ़ी जाँची जाती है, बस जारीकर्ता की पहचान अपने आप मान्य नहीं मानी जाती। पाने वाला आपका प्रमाणपत्र अपनी भरोसे की सूची में जोड़ सकता है; तब हस्ताक्षर मान्य दिखेगा।',
      },
      {
        q: 'क्या मैं पहले से हस्ताक्षरित PDF में दूसरा हस्ताक्षर जोड़ सकता हूँ?',
        a: 'नहीं, टूल के इस संस्करण में नहीं: अगर PDF में पहले से कोई हस्ताक्षर है, तो VellumPDF उस पर फिर से हस्ताक्षर करने से इनकार कर देता है, ऐसी फ़ाइल बनाने के बजाय जो पहले हस्ताक्षर को अमान्य कर दे। पहले से हस्ताक्षरित दस्तावेज़ में एक और हस्ताक्षर जोड़ने के लिए फ़ाइल का क्रमिक अपडेट चाहिए, जो यह संस्करण नहीं करता।',
      },
      {
        q: 'बाद में अपना हस्ताक्षर कैसे जाँचूँ?',
        a: 'VellumPDF के “हस्ताक्षर सत्यापित करें” टूल का, या Acrobat Reader के हस्ताक्षर पैनल का इस्तेमाल करें। अगर आपने टाइमस्टैंप चालू किया था, तो वह एक अतिरिक्त सबूत देता है: वह तारीख़ जब हस्ताक्षर पहले से मौजूद था, दस्तावेज़ पर हस्ताक्षर करने वाले कंप्यूटर की घड़ी से स्वतंत्र।',
      },
    ],
    ar: [
      {
        q: 'هل التوقيع بشهادتي الخاصة توقيع إلكتروني مؤهَّل؟',
        a: 'لا: فالتوقيع بشهادتك الخاصة (ملف .p12) ينتج توقيعًا إلكترونيًا متقدمًا، لا توقيعًا مؤهَّلًا بمفهوم القانون السويسري للتوقيع الإلكتروني (ZertES) أو اللائحة الأوروبية eIDAS. فالتوقيع المؤهَّل يتطلب شهادة مؤهَّلة محفوظة على وسيط آمن (بطاقة ذكية أو HSM) أو خدمة ثقة مؤهَّلة، وهو ما لا يستطيع متصفح إنتاجه انطلاقًا من ملف .p12. ويناسب هذا التوقيع مستندًا داخليًا أو مراسلات أو عقدًا لا يشترط شكلًا معينًا، لكنه لا يناسب عملًا خاضعًا لشرط الكتابة في القانون السويسري.',
      },
      {
        q: 'من أين أحصل على شهادة توقيع في سويسرا؟',
        a: 'تصدر عدة جهات سويسرية شهادات: SwissSign وQuoVadis، أو خدمة Swisscom All-in Signing Service. ويمكن لمكتب محاماة أو شركة مالية أيضًا استخدام شهادة صادرة عن جهة اعتماد داخلية خاصة بها، تُعدّها عادةً إدارة تقنية المعلومات لديها. وفي كل الأحوال، فإن شهادة تُستحصل بصيغة ملف .p12 هي بحكم بنيتها شهادة غير مؤهَّلة.',
      },
      {
        q: 'هل يُرسل ملف PDF أو شهادتي إلى خادم؟',
        a: 'لا، يُعالَج ملف PDF وملف .p12 وكلمة مروره بالكامل على جهازك، في المتصفح، بفضل WebCrypto؛ فلا المفتاح الخاص ولا كلمة المرور يغادران الصفحة، ويُمحيان من الذاكرة بمجرد إنتاج التوقيع. والاستثناء الوحيد هو الختم الزمني الاختياري، المعطّل افتراضيًا: فإذا فُعّل، تُرحَّل بصمة من 32 بايتًا (SHA-256) للتوقيع — لا للمستند — عبر vellumpdf.ch إلى جهة ختم زمني، التي تعيد إثباتًا موقَّعًا للتاريخ. وإذا تعذّر الوصول إلى هذه الخدمة، يُنتج التوقيع مع ذلك، دون ختم زمني، وتُبلَّغ بذلك.',
      },
      {
        q: 'لماذا يعرض Acrobat «صلاحية التوقيع غير معروفة»؟',
        a: 'لأن Acrobat لا يثق إلا بالجهات الواردة في قائمته الخاصة (Adobe Approved Trust List)، وشهادتك — الموقَّعة ذاتيًا أو الصادرة عن شركتك أو عن جهة غائبة عن هذه القائمة — ليست فيها. ولا يعني ذلك أن التوقيع غير صالح: فالتشفير متحقَّق منه، ولا يُعترف تلقائيًا إلا بهوية الجهة المُصدِرة. ويستطيع المستلم إضافة شهادتك إلى قائمة الثقة لديه؛ فيظهر التوقيع حينئذ صالحًا.',
      },
      {
        q: 'هل يمكنني إضافة توقيع ثانٍ إلى ملف PDF موقَّع بالفعل؟',
        a: 'لا، ليس في هذا الإصدار من الأداة: فإذا كان ملف PDF يحتوي على توقيع بالفعل، يرفض VellumPDF توقيعه من جديد بدل إنتاج ملف يُبطل التوقيع الأول. فإضافة توقيع إضافي إلى مستند موقَّع تتطلب تحديثًا تزايديًا للملف، وهي عملية لا يجريها هذا الإصدار.',
      },
      {
        q: 'كيف أتحقق من توقيعي بعد ذلك؟',
        a: 'استخدم أداة VellumPDF «التحقق من توقيع»، أو لوحة التواقيع في Acrobat Reader. وإذا فعّلت الختم الزمني، فإنه يقدّم دليلًا إضافيًا: التاريخ الذي كان فيه التوقيع موجودًا بالفعل، بمعزل عن ساعة الحاسوب الذي وقّع المستند.',
      },
    ],
    th: [
      {
        q: 'ลายมือชื่อด้วยใบรับรองของฉันเองเป็นลายมือชื่ออิเล็กทรอนิกส์ที่ผ่านการรับรองหรือไม่',
        a: 'ไม่ การลงนามด้วยใบรับรองของคุณเอง (ไฟล์ .p12) สร้างลายมือชื่ออิเล็กทรอนิกส์ขั้นสูง ไม่ใช่ลายมือชื่อที่ผ่านการรับรองตามความหมายของกฎหมายสวิสว่าด้วยลายมือชื่ออิเล็กทรอนิกส์ (ZertES) หรือข้อบังคับ eIDAS ของสหภาพยุโรป ลายมือชื่อที่ผ่านการรับรองต้องใช้ใบรับรองที่ผ่านการรับรองซึ่งเก็บไว้บนสื่อที่ปลอดภัย (สมาร์ตการ์ด HSM) หรือบริการที่เชื่อถือได้ซึ่งผ่านการรับรอง ซึ่งเบราว์เซอร์สร้างจากไฟล์ .p12 ไม่ได้ ลายมือชื่อนี้เหมาะกับเอกสารภายใน จดหมายโต้ตอบ หรือสัญญาที่ไม่มีข้อกำหนดเรื่องแบบเป็นพิเศษ แต่ไม่เหมาะกับนิติกรรมที่ต้องทำเป็นหนังสือตามกฎหมายสวิส',
      },
      {
        q: 'จะขอใบรับรองสำหรับลงนามในสวิตเซอร์แลนด์ได้จากที่ไหน',
        a: 'ผู้ให้บริการสวิสหลายรายออกใบรับรอง ได้แก่ SwissSign, QuoVadis หรือบริการ Swisscom All-in Signing Service สำนักงานทนายความหรือสำนักงานบัญชีอาจใช้ใบรับรองที่ออกโดยหน่วยงานออกใบรับรองภายในของตนเอง ซึ่งโดยทั่วไปฝ่ายไอทีเป็นผู้จัดตั้ง ในทุกกรณี ใบรับรองที่ได้มาเป็นไฟล์ .p12 โดยโครงสร้างแล้วเป็นใบรับรองที่ไม่ผ่านการรับรอง',
      },
      {
        q: 'ไฟล์ PDF หรือใบรับรองของฉันถูกส่งไปยังเซิร์ฟเวอร์หรือไม่',
        a: 'ไม่ PDF ไฟล์ .p12 และรหัสผ่านถูกประมวลผลทั้งหมดบนอุปกรณ์ของคุณ ในเบราว์เซอร์ ด้วย WebCrypto ทั้งกุญแจส่วนตัวและรหัสผ่านไม่ออกจากหน้านี้ และถูกลบออกจากหน่วยความจำเมื่อสร้างลายมือชื่อเสร็จ ข้อยกเว้นเดียวคือการประทับเวลาที่เป็นตัวเลือก ซึ่งปิดไว้ตามค่าเริ่มต้น หากเปิด ค่าสรุปขนาด 32 ไบต์ (SHA-256) ของลายมือชื่อ ไม่ใช่ของเอกสาร จะถูกส่งต่อผ่าน vellumpdf.ch ไปยังหน่วยงานประทับเวลา ซึ่งส่งหลักฐานวันที่ที่ลงนามกลับมา หากติดต่อบริการนี้ไม่ได้ ลายมือชื่อก็ยังถูกสร้างขึ้นโดยไม่มีการประทับเวลา และคุณจะได้รับแจ้ง',
      },
      {
        q: 'ทำไม Acrobat จึงแสดงว่า “ไม่ทราบความถูกต้องของลายมือชื่อ”',
        a: 'เพราะ Acrobat เชื่อถือเฉพาะหน่วยงานที่อยู่ในรายชื่อของตนเอง (Adobe Approved Trust List) และใบรับรองของคุณ ไม่ว่าจะลงนามด้วยตนเอง ออกโดยบริษัทของคุณ หรือออกโดยหน่วยงานที่ไม่อยู่ในรายชื่อนี้ ไม่อยู่ในรายชื่อนั้น ซึ่งไม่ได้หมายความว่าลายมือชื่อไม่ถูกต้อง การเข้ารหัสลับตรวจสอบแล้ว มีเพียงตัวตนของผู้ออกที่ไม่ได้รับการยอมรับโดยอัตโนมัติ ผู้รับเพิ่มใบรับรองของคุณลงในรายชื่อที่เชื่อถือของตนได้ ลายมือชื่อก็จะแสดงว่าถูกต้อง',
      },
      {
        q: 'เพิ่มลายมือชื่อที่สองลงใน PDF ที่ลงนามแล้วได้หรือไม่',
        a: 'ไม่ ไม่ใช่ในเวอร์ชันนี้ของเครื่องมือ หาก PDF มีลายมือชื่ออยู่แล้ว VellumPDF จะปฏิเสธการลงนามอีกครั้ง แทนที่จะสร้างไฟล์ที่ทำให้ลายมือชื่อแรกใช้ไม่ได้ การเพิ่มลายมือชื่อให้เอกสารที่ลงนามแล้วต้องอัปเดตไฟล์แบบเพิ่มเติม ซึ่งเวอร์ชันนี้ทำไม่ได้',
      },
      {
        q: 'ตรวจสอบลายมือชื่อของฉันภายหลังได้อย่างไร',
        a: 'ใช้เครื่องมือ VellumPDF “ตรวจสอบลายมือชื่อ” หรือแผงลายมือชื่อของ Acrobat Reader หากคุณเปิดการประทับเวลา จะมีหลักฐานเพิ่มเติม คือวันที่ที่ลายมือชื่อมีอยู่แล้ว โดยไม่ขึ้นกับนาฬิกาของคอมพิวเตอร์ที่ลงนามเอกสาร',
      },
    ],
    ja: [
      {
        q: 'ご自身の証明書による署名は、適格電子署名ですか？',
        a: 'いいえ。ご自身の証明書（.p12ファイル）で署名すると、高度電子署名ができますが、スイスの電子署名法（ZertES）やEUのeIDAS規則でいう適格電子署名にはなりません。適格署名には、安全な媒体（ICカード、HSM）に保管された適格証明書、または適格なトラストサービスが必要で、ブラウザーが.p12ファイルからそれを作ることはできません。この署名は、社内文書、通信文、特定の方式を求められない契約には使えますが、スイス法で書面が要求される行為には使えません。',
      },
      {
        q: 'スイスでは、署名用の証明書を、どこで入手できますか？',
        a: 'スイスの複数の事業者が、証明書を発行しています。SwissSign、QuoVadis、またはSwisscomのAll-in Signing Serviceです。法律事務所や会計事務所は、自社の内部の認証局が発行した証明書を使うこともでき、たいていはIT部門が導入します。いずれの場合も、.p12ファイルの形で入手した証明書は、仕組みの上、適格ではない証明書です。',
      },
      {
        q: 'PDFファイルや証明書は、サーバーに送られますか？',
        a: 'いいえ。PDF、.p12ファイル、そのパスワードは、WebCryptoを使って、お使いのデバイスのブラウザー内で、すべて処理されます。秘密鍵もパスワードも、ページの外に出ず、署名が作成されたあとは、メモリから消去されます。唯一の例外は、任意で、既定ではオフのタイムスタンプです。有効にすると、署名（ドキュメントではありません）の32バイトのフィンガープリント（SHA-256）が、vellumpdf.ch経由でタイムスタンプ局に送られ、署名付きの日付の証明が返されます。このサービスが応答しなくても、署名はタイムスタンプなしで作成され、そのことが知らされます。',
      },
      {
        q: 'Acrobatに「署名の有効性は不明です」と表示されるのは、なぜですか？',
        a: 'Acrobatが信頼するのは、自身の一覧（Adobe Approved Trust List）にある認証局だけだからです。自己署名の証明書や、貴社が発行した、あるいはこの一覧にない認証局が発行した証明書は、そこにありません。署名が無効だという意味ではありません。暗号は検証されていて、認識されないのは、発行者の身元だけです。受け取る側が、あなたの証明書を、自分の信頼の一覧に加えれば、署名は有効と表示されます。',
      },
      {
        q: 'すでに署名されたPDFに、2つ目の署名を加えられますか？',
        a: 'いいえ。このバージョンのツールでは、できません。PDFにすでに署名がある場合、VellumPDFは、1つ目の署名を無効にしてしまうファイルを作る代わりに、再び署名することを拒みます。署名済みのドキュメントに署名を追加するには、ファイルの増分更新が必要ですが、このバージョンは、その操作を行いません。',
      },
      {
        q: '署名のあとで、どうやって署名を検証しますか？',
        a: 'VellumPDFの「署名を検証」ツール、またはAcrobat Readerの署名パネルを使います。タイムスタンプを有効にしていれば、追加の証明があります。署名したパソコンの時計に左右されない、署名がすでに存在していた日付です。',
      },
    ],
    uk: [
      {
        q: 'Чи підпис моїм власним сертифікатом є кваліфікованим електронним підписом?',
        a: 'Ні: підписання Вашим власним сертифікатом (файл .p12) створює розширений електронний підпис, а не кваліфікований у розумінні швейцарського закону про електронний підпис (ZertES) чи європейського регламенту eIDAS. Кваліфікований підпис вимагає кваліфікованого сертифіката на захищеному носії (чип-картка, HSM) або кваліфікованої довірчої служби, чого браузер не може створити з файлу .p12. Цей підпис підходить для внутрішнього документа, листування чи договору без особливої вимоги до форми, але не для акта, що підпадає під письмову форму за швейцарським правом.',
      },
      {
        q: 'Де отримати сертифікат підпису у Швейцарії?',
        a: 'Сертифікати видають кілька швейцарських постачальників: SwissSign, QuoVadis чи служба Swisscom All-in Signing Service. Адвокатське бюро чи фідуціарна фірма також може використовувати сертифікат, виданий власним внутрішнім центром сертифікації, зазвичай створеним її ІТ-службою. У будь-якому разі сертифікат, отриманий у вигляді файлу .p12, за своєю будовою є некваліфікованим.',
      },
      {
        q: 'Чи мій файл PDF або сертифікат надсилаються на сервер?',
        a: 'Ні, PDF, файл .p12 і його пароль обробляються цілком на Вашому пристрої, у браузері, завдяки WebCrypto; ні приватний ключ, ні пароль не залишають сторінки й стираються з памʼяті, щойно підпис створено. Єдиний виняток — необовʼязкова позначка часу, вимкнена за замовчуванням: якщо її ввімкнено, 32-байтовий відбиток (SHA-256) підпису, а не документа, передається через vellumpdf.ch до органу позначок часу, який повертає підписане підтвердження дати. Якщо ця служба недоступна, підпис усе одно створюється, без позначки часу, і Вас про це повідомляють.',
      },
      {
        q: 'Чому Acrobat показує «чинність підпису невідома»?',
        a: 'Тому що Acrobat довіряє лише центрам зі свого власного списку (Adobe Approved Trust List), а Ваш сертифікат (самопідписаний, виданий Вашим підприємством чи центром, якого немає в цьому списку) там не значиться. Це не означає, що підпис недійсний: криптографію перевірено, лише особа емітента не визнається автоматично. Одержувач може додати Ваш сертифікат до свого списку довіри; тоді підпис відображатиметься як дійсний.',
      },
      {
        q: 'Чи можна додати другий підпис до вже підписаного PDF?',
        a: 'Ні, не в цій версії інструмента: якщо PDF уже містить підпис, VellumPDF відмовляється підписувати його знову, а не створює файл, який зробив би перший підпис недійсним. Додавання ще одного підпису до вже підписаного документа вимагає інкрементного оновлення файлу, чого ця версія не виконує.',
      },
      {
        q: 'Як перевірити мій підпис згодом?',
        a: 'Скористайтеся інструментом VellumPDF «Перевірити підпис» або панеллю підписів Acrobat Reader. Якщо Ви ввімкнули позначку часу, вона дає додатковий доказ: дату, коли підпис уже існував, незалежну від годинника компʼютера, що підписав документ.',
      },
    ],
    ko: [
      {
        q: '내 인증서로 한 서명은 적격 전자서명인가요?',
        a: '아니요. 내 인증서(.p12 파일)로 서명하면 고급 전자서명이 만들어지며, 스위스 전자서명법(ZertES)이나 유럽 eIDAS 규정의 의미에서의 적격 서명은 아닙니다. 적격 서명에는 보안 장치(스마트 카드, HSM)에 저장된 적격 인증서나 적격 신뢰 서비스가 필요하며, 브라우저는 .p12 파일만으로는 이를 만들 수 없습니다. 이 서명은 내부 문서, 서신, 특별한 형식 요건이 없는 계약에는 적합하지만, 스위스 법상 서면 방식이 요구되는 행위에는 적합하지 않습니다.',
      },
      {
        q: '스위스에서 서명용 인증서는 어디서 받을 수 있나요?',
        a: '스위스의 여러 제공업체가 인증서를 발급합니다: SwissSign, QuoVadis, 또는 Swisscom All-in Signing Service입니다. 법률사무소나 회계 법인은 보통 IT 부서가 구축한 자체 내부 인증 기관이 발급한 인증서를 사용할 수도 있습니다. 어느 경우든 .p12 파일 형태로 받은 인증서는 구조상 적격 인증서가 아닙니다.',
      },
      {
        q: 'PDF 파일이나 인증서가 서버로 전송되나요?',
        a: '아니요. PDF, .p12 파일, 그 비밀번호는 WebCrypto를 통해 사용자의 기기, 브라우저에서 전적으로 처리됩니다. 개인 키도 비밀번호도 페이지를 떠나지 않으며, 서명이 만들어진 뒤에는 메모리에서 지워집니다. 유일한 예외는 기본적으로 꺼져 있는 선택적 타임스탬프입니다. 이를 켜면 서명의 32바이트 지문(SHA-256, 문서가 아닌 서명의 지문)이 vellumpdf.ch를 통해 타임스탬프 기관으로 전달되고, 기관은 서명된 날짜 증명을 돌려줍니다. 이 서비스가 응답하지 않으면 서명은 타임스탬프 없이 그대로 만들어지며 사용자에게 알려 드립니다.',
      },
      {
        q: 'Acrobat에 「서명의 유효성을 알 수 없음」이라고 표시되는 이유는 무엇인가요?',
        a: 'Acrobat은 자체 목록(Adobe Approved Trust List)에 있는 기관만 신뢰하는데, 자체 서명했거나 회사에서 발급했거나 이 목록에 없는 기관이 발급한 인증서는 그 목록에 없기 때문입니다. 서명이 유효하지 않다는 뜻은 아닙니다. 암호화는 검증되며, 발급 기관의 신원만 자동으로 인정되지 않을 뿐입니다. 받는 사람은 인증서를 자신의 신뢰 목록에 추가할 수 있으며, 그러면 서명이 유효한 것으로 표시됩니다.',
      },
      {
        q: '이미 서명된 PDF에 두 번째 서명을 추가할 수 있나요?',
        a: '아니요, 이 버전의 도구에서는 할 수 없습니다. PDF에 이미 서명이 있으면 VellumPDF는 첫 번째 서명을 무효로 만들 파일을 만드는 대신 다시 서명하기를 거부합니다. 이미 서명된 문서에 서명을 더 추가하려면 파일의 증분 갱신이 필요한데, 이 버전은 그 작업을 하지 않습니다.',
      },
      {
        q: '나중에 내 서명은 어떻게 확인하나요?',
        a: 'VellumPDF의 「서명 확인」 도구나 Acrobat Reader의 서명 패널을 사용하세요. 타임스탬프를 켰다면 추가 증거가 있습니다. 서명한 컴퓨터의 시계와 무관하게, 서명이 이미 존재했던 날짜입니다.',
      },
    ],
    ru: [
      {
        q: 'Является ли подпись с моим собственным сертификатом квалифицированной электронной подписью?',
        a: 'Нет: подпись с вашим собственным сертификатом (файл .p12) создаёт усовершенствованную электронную подпись, а не квалифицированную в смысле швейцарского закона об электронной подписи (ZertES) или европейского регламента eIDAS. Квалифицированная подпись требует квалифицированного сертификата, хранящегося на защищённом носителе (смарт-карта, HSM), либо квалифицированной доверенной службы, чего браузер не может создать из файла .p12. Эта подпись подходит для внутреннего документа, переписки или договора без особых требований к форме, но не для акта, подчинённого письменной форме по швейцарскому праву.',
      },
      {
        q: 'Где получить сертификат для подписи в Швейцарии?',
        a: 'Сертификаты выдают несколько швейцарских поставщиков: SwissSign, QuoVadis или служба Swisscom All-in Signing Service. Адвокатская контора или бухгалтерская фирма может также использовать сертификат, выданный её собственным внутренним центром сертификации, как правило, организованным её ИТ-отделом. В любом случае сертификат, полученный в виде файла .p12, по своей природе — неквалифицированный сертификат.',
      },
      {
        q: 'Отправляются ли мой PDF или мой сертификат на сервер?',
        a: 'Нет, PDF, файл .p12 и его пароль обрабатываются целиком на вашем устройстве, в браузере, с помощью WebCrypto; ни закрытый ключ, ни пароль не покидают страницу и стираются из памяти после создания подписи. Единственное исключение — необязательная отметка времени, отключённая по умолчанию: если она включена, 32-байтовый хэш (SHA-256) подписи — не документа — передаётся через vellumpdf.ch в службу отметок времени, которая возвращает подписанное доказательство даты. Если эта служба недоступна, подпись всё равно создаётся, без отметки времени, и вас об этом уведомляют.',
      },
      {
        q: 'Почему Acrobat показывает «действительность подписи неизвестна»?',
        a: 'Потому что Acrobat доверяет только центрам, которые есть в его собственном списке (Adobe Approved Trust List), а ваш сертификат — самоподписанный, выданный вашим предприятием или центром, которого нет в этом списке, — в нём отсутствует. Это не значит, что подпись недействительна: криптография проверена, просто личность издателя не распознаётся автоматически. Получатель может добавить ваш сертификат в свой список доверенных; тогда подпись будет показываться как действительная.',
      },
      {
        q: 'Можно ли добавить вторую подпись к уже подписанному PDF?',
        a: 'Нет, не в этой версии инструмента: если в PDF уже есть подпись, VellumPDF отказывается подписывать его снова, а не создаёт файл, который сделал бы недействительной первую подпись. Добавление дополнительной подписи к уже подписанному документу требует инкрементального обновления файла — операции, которой эта версия не выполняет.',
      },
      {
        q: 'Как проверить мою подпись впоследствии?',
        a: 'Воспользуйтесь инструментом VellumPDF «Проверить подпись» или панелью подписей Acrobat Reader. Если вы включили отметку времени, она даёт дополнительное доказательство: дату, к которой подпись уже существовала, независимую от часов компьютера, подписавшего документ.',
      },
    ],
    zh: [
      {
        q: '用我自己的证书签名，是合格电子签名吗？',
        a: '不是：用您自己的证书（.p12 文件）签名，生成的是高级电子签名，而不是瑞士《电子签名法》（ZertES）或欧盟 eIDAS 条例意义上的合格签名。合格签名需要保存在安全介质（智能卡、HSM）上的合格证书，或合格的信任服务，而浏览器无法凭一个 .p12 文件生成。这种签名适用于内部文档、往来信函，或没有特别形式要求的合同，但不适用于瑞士法律规定必须采用书面形式的文书。',
      },
      {
        q: '在瑞士，从哪里可以获得签名证书？',
        a: '有几家瑞士的服务商颁发证书：SwissSign、QuoVadis，或者 Swisscom 的 All-in Signing Service 服务。律师事务所或会计师事务所，也可以使用由自己内部的证书颁发机构（通常由其信息技术部门建立）签发的证书。无论如何，以 .p12 文件形式取得的证书，从构造上讲就是非合格证书。',
      },
      {
        q: '我的 PDF 文件或证书会被发送到服务器吗？',
        a: '不会，PDF、.p12 文件及其密码，完全在您的设备上、在浏览器中，借助 WebCrypto 处理；私钥和密码都不会离开页面，并在签名生成之后从内存中清除。唯一的例外是可选的时间戳，默认关闭：如果启用，则签名（而不是文档）的 32 字节指纹（SHA-256），会经由 vellumpdf.ch 转发给时间戳机构，由其返回一份带签名的日期证明。如果这项服务无法连通，签名仍会生成，只是没有时间戳，并且会通知您。',
      },
      {
        q: '为什么 Acrobat 会显示“签名的有效性未知”？',
        a: '因为 Acrobat 只信任它自己名单（Adobe Approved Trust List）上的机构，而您的证书——自签名的、由您所在公司签发的，或由名单之外的机构签发的——并不在其中。这并不意味着签名无效：密码学部分已经得到验证，只是颁发者的身份没有被自动认可。收件人可以把您的证书添加到他的信任列表中；这样，签名就会显示为有效。',
      },
      {
        q: '我可以给已经签过名的 PDF，再添加第二个签名吗？',
        a: '不可以，这个版本的工具不行：如果 PDF 已经包含签名，VellumPDF 会拒绝再次签名，而不是生成一个会使第一个签名失效的文件。要给已经签名的文档添加额外的签名，需要对文件进行增量更新，而这个版本不支持这项操作。',
      },
      {
        q: '事后如何验证我的签名？',
        a: '请使用 VellumPDF 的“验证签名”工具，或 Acrobat Reader 的签名面板。如果您启用了时间戳，它还会提供额外的证明：签名已经存在的日期，这一日期与签署文档的电脑的时钟无关。',
      },
    ],
    pl: [
      {
        q: 'Czy podpis własnym certyfikatem to kwalifikowany podpis elektroniczny?',
        a: 'Nie: podpisanie własnym certyfikatem (plik .p12) tworzy zaawansowany podpis elektroniczny, a nie podpis kwalifikowany w rozumieniu szwajcarskiej ustawy o podpisie elektronicznym (ZertES) ani europejskiego rozporządzenia eIDAS. Podpis kwalifikowany wymaga kwalifikowanego certyfikatu przechowywanego na bezpiecznym nośniku (karta inteligentna, HSM) albo kwalifikowanej usługi zaufania, czego przeglądarka nie potrafi stworzyć z pliku .p12. Ten podpis nadaje się do dokumentu wewnętrznego, korespondencji albo umowy bez wymogu szczególnej formy, ale nie do czynności wymagającej formy pisemnej w prawie szwajcarskim.',
      },
      {
        q: 'Gdzie zdobyć certyfikat podpisu w Szwajcarii?',
        a: 'Kilku szwajcarskich dostawców wydaje certyfikaty: SwissSign, QuoVadis albo usługa Swisscom All-in Signing Service. Kancelaria prawna albo firma powiernicza może też użyć certyfikatu wydanego przez własny wewnętrzny urząd certyfikacji, zwykle wdrożony przez dział IT. We wszystkich przypadkach certyfikat uzyskany w postaci pliku .p12 jest z założenia certyfikatem niekwalifikowanym.',
      },
      {
        q: 'Czy mój plik PDF albo mój certyfikat są wysyłane na serwer?',
        a: 'Nie: plik PDF, plik .p12 i jego hasło są przetwarzane w całości na Twoim urządzeniu, w przeglądarce, dzięki WebCrypto; ani klucz prywatny, ani hasło nie opuszczają strony, i są usuwane z pamięci po utworzeniu podpisu. Jedynym wyjątkiem jest opcjonalny znacznik czasu, domyślnie wyłączony: jeśli włączony, 32-bajtowy odcisk (SHA-256) podpisu — nie dokumentu — jest przesyłany przez vellumpdf.ch do urzędu znacznika czasu, który zwraca podpisany dowód daty. Jeśli ta usługa nie odpowie, podpis mimo to jest tworzony, bez znacznika czasu, a Ty zostajesz o tym poinformowany.',
      },
      {
        q: 'Dlaczego Acrobat pokazuje „ważność podpisu jest nieznana”?',
        a: 'Ponieważ Acrobat ufa tylko urzędom znajdującym się na jego własnej liście (Adobe Approved Trust List), a Twój certyfikat — samopodpisany, wydany przez Twoją firmę albo przez urząd nieobecny na tej liście — się na niej nie znajduje. Nie oznacza to, że podpis jest nieważny: szyfrowanie jest zweryfikowane; tylko tożsamość wystawcy nie jest automatycznie rozpoznawana. Odbiorca może dodać Twój certyfikat do swojej listy zaufania; podpis będzie wtedy wyświetlany jako ważny.',
      },
      {
        q: 'Czy mogę dodać drugi podpis do już podpisanego pliku PDF?',
        a: 'Nie, nie w tej wersji narzędzia: jeśli plik PDF już zawiera podpis, VellumPDF odmawia ponownego podpisania go zamiast tworzyć plik, który unieważniłby pierwszy podpis. Dodanie kolejnego podpisu do już podpisanego dokumentu wymaga przyrostowej aktualizacji pliku, operacji, której ta wersja nie wykonuje.',
      },
      {
        q: 'Jak później zweryfikować mój podpis?',
        a: 'Użyj narzędzia VellumPDF „Zweryfikuj podpis” albo panelu podpisów Acrobat Reader. Jeśli włączyłeś znacznik czasu, dostarcza on dodatkowy dowód: datę, od której podpis już istniał, niezależną od zegara komputera, który podpisał dokument.',
      },
    ],
    tr: [
      {
        q: 'Kendi sertifikamla bir imza, nitelikli bir elektronik imza mıdır?',
        a: 'Hayır: kendi sertifikanızla (.p12 dosyası) imzalamak, İsviçre elektronik imza yasası (ZertES) veya Avrupa eIDAS yönetmeliği anlamında nitelikli bir imza değil, gelişmiş bir elektronik imza üretir. Nitelikli bir imza, güvenli bir cihazda (çipli kart, HSM) tutulan nitelikli bir sertifika veya nitelikli bir güven hizmeti gerektirir; bir tarayıcı bunu bir .p12 dosyasından üretemez. Bu imza, dahili bir belge, bir yazışma veya belirli bir şekil şartı olmayan bir sözleşme için uygundur, ancak İsviçre hukukunda yazılı şekil şartına tabi bir işlem için değildir.',
      },
      {
        q: 'İsviçre’de bir imza sertifikası nereden alınır?',
        a: 'Birkaç İsviçreli sağlayıcı sertifika verir: SwissSign, QuoVadis veya Swisscom All-in Signing Service hizmeti. Bir avukatlık bürosu veya bir mali müşavirlik, genellikle kendi BT departmanı tarafından kurulan kendi dahili sertifika otoritesi tarafından verilen bir sertifikayı da kullanabilir. Her durumda, .p12 dosyası olarak alınan bir sertifika, yapısı gereği nitelikli değildir.',
      },
      {
        q: 'PDF dosyam veya sertifikam bir sunucuya mı gönderiliyor?',
        a: 'Hayır, PDF, .p12 dosyası ve parolası, WebCrypto sayesinde tamamen cihazınızda, tarayıcıda işlenir; ne özel anahtar ne de parola sayfadan çıkar, ve imza üretildikten sonra ikisi de bellekten silinir. Tek istisna, varsayılan olarak kapalı olan isteğe bağlı zaman damgasıdır: etkinleştirilirse, imzanın — belgenin değil — 32 baytlık bir özeti (SHA-256), vellumpdf.ch üzerinden, imzalı bir tarih kanıtı döndüren bir zaman damgası otoritesine aktarılır. Bu hizmete ulaşılamazsa, imza yine de zaman damgası olmadan üretilir ve size bildirilir.',
      },
      {
        q: 'Acrobat neden «imzanın geçerliliği bilinmiyor» gösteriyor?',
        a: 'Çünkü Acrobat yalnızca kendi listesindeki (Adobe Approved Trust List) otoritelere güvenir, ve sertifikanız — kendinden imzalı, şirketiniz tarafından verilmiş veya bu listede olmayan bir otorite tarafından verilmiş — bu listede yer almaz. Bu, imzanın geçersiz olduğu anlamına gelmez: kriptografi doğrudur, yalnızca verenin kimliği otomatik olarak onaylanmaz. Alıcı, sertifikanızı kendi güven listesine ekleyebilir; imza ardından geçerli olarak gösterilir.',
      },
      {
        q: 'Zaten imzalanmış bir PDF’e ikinci bir imza ekleyebilir miyim?',
        a: 'Hayır, aracın bu sürümünde değil: bir PDF zaten bir imza içeriyorsa, VellumPDF ilk imzayı geçersiz kılacak bir dosya üretmek yerine onu yeniden imzalamayı reddeder. Zaten imzalanmış bir belgeye ek bir imza eklemek, bu sürümün gerçekleştirmediği artımlı bir dosya güncellemesi gerektirir.',
      },
      {
        q: 'İmzamı sonradan nasıl doğrularım?',
        a: 'VellumPDF’in «İmzayı doğrula» aracını veya Acrobat Reader’ın imza panelini kullanın. Zaman damgasını etkinleştirdiyseniz, ek bir kanıt sağlar: belgeyi imzalayan bilgisayarın saatinden bağımsız olarak, imzanın zaten var olduğu tarih.',
      },
    ],
    id: [
      {
        q: 'Apakah tanda tangan dengan sertifikat saya sendiri merupakan tanda tangan elektronik yang memenuhi syarat?',
        a: 'Tidak: menandatangani dengan sertifikat Anda sendiri (berkas .p12) menghasilkan tanda tangan elektronik tingkat lanjut, bukan tanda tangan yang memenuhi syarat sesuai hukum tanda tangan elektronik Swiss (ZertES) atau regulasi Eropa eIDAS. Tanda tangan yang memenuhi syarat memerlukan sertifikat yang memenuhi syarat yang disimpan pada media aman (kartu chip, HSM) atau layanan kepercayaan yang memenuhi syarat, yang tidak dapat dihasilkan peramban dari berkas .p12. Tanda tangan ini cocok untuk dokumen internal, korespondensi, atau kontrak tanpa persyaratan bentuk khusus, tetapi tidak untuk dokumen yang tunduk pada bentuk tertulis dalam hukum Swiss.',
      },
      {
        q: 'Di mana mendapatkan sertifikat tanda tangan di Swiss?',
        a: 'Beberapa penyedia Swiss menerbitkan sertifikat: SwissSign, QuoVadis, atau layanan Swisscom All-in Signing Service. Kantor pengacara atau fiduciaire juga dapat menggunakan sertifikat yang diterbitkan oleh otoritas sertifikasi internalnya sendiri, biasanya disiapkan oleh divisi TI-nya. Dalam semua kasus, sertifikat yang diperoleh sebagai berkas .p12 secara konstruksi adalah sertifikat yang tidak memenuhi syarat.',
      },
      {
        q: 'Apakah berkas PDF atau sertifikat saya dikirim ke server?',
        a: 'Tidak, PDF, berkas .p12, dan kata sandinya diproses sepenuhnya di perangkat Anda, di peramban, berkat WebCrypto; baik kunci privat maupun kata sandi tidak pernah meninggalkan halaman, dan dihapus dari memori setelah tanda tangan dihasilkan. Satu-satunya pengecualian adalah stempel waktu opsional, dinonaktifkan secara baku: jika diaktifkan, sidik jari 32 byte (SHA-256) dari tanda tangan — bukan dari dokumen — diteruskan melalui vellumpdf.ch ke otoritas stempel waktu, yang mengembalikan bukti tanggal yang ditandatangani. Jika layanan ini tidak dapat dihubungi, tanda tangan tetap dihasilkan, tanpa stempel waktu, dan Anda diberi tahu.',
      },
      {
        q: 'Mengapa Acrobat menampilkan «validitas tanda tangan tidak diketahui»?',
        a: 'Karena Acrobat hanya memercayai otoritas yang ada dalam daftarnya sendiri (Adobe Approved Trust List), dan sertifikat Anda — yang ditandatangani sendiri, diterbitkan oleh perusahaan Anda, atau oleh otoritas yang tidak ada dalam daftar itu — tidak termasuk di dalamnya. Ini tidak berarti tanda tangan tidak valid: kriptografinya sudah diverifikasi, hanya identitas penerbitnya yang tidak dikenali secara otomatis. Penerima dapat menambahkan sertifikat Anda ke daftar kepercayaannya; tanda tangan kemudian akan ditampilkan sebagai valid.',
      },
      {
        q: 'Bisakah saya menambahkan tanda tangan kedua ke PDF yang sudah ditandatangani?',
        a: 'Tidak, tidak pada versi alat ini: jika PDF sudah memiliki tanda tangan, VellumPDF menolak menandatanganinya lagi alih-alih menghasilkan berkas yang akan membatalkan tanda tangan pertama. Menambahkan tanda tangan tambahan ke dokumen yang sudah ditandatangani memerlukan pembaruan inkremental pada berkas, operasi yang tidak dilakukan versi ini.',
      },
      {
        q: 'Bagaimana cara memeriksa tanda tangan saya setelahnya?',
        a: 'Gunakan alat VellumPDF «Verifikasi Tanda Tangan», atau panel tanda tangan Acrobat Reader. Jika Anda mengaktifkan stempel waktu, itu memberikan bukti tambahan: tanggal ketika tanda tangan sudah ada, independen dari jam komputer yang menandatangani dokumen.',
      },
    ],
    nl: [
      {
        q: 'Is een ondertekening met mijn eigen certificaat een gekwalificeerde elektronische handtekening?',
        a: 'Nee: ondertekenen met uw eigen certificaat (.p12-bestand) levert een geavanceerde elektronische handtekening op, geen gekwalificeerde handtekening in de zin van de Zwitserse wet op de elektronische handtekening (ZertES) of de Europese eIDAS-verordening. Een gekwalificeerde handtekening vereist een gekwalificeerd certificaat dat is opgeslagen op een veilig medium (smartcard, HSM) of een gekwalificeerde vertrouwensdienst, iets wat een browser niet kan produceren vanuit een .p12-bestand. Deze handtekening is geschikt voor een intern document, correspondentie of een contract zonder specifiek vormvereiste, maar niet voor een handeling waarvoor het Zwitserse recht schriftelijke vorm vereist.',
      },
      {
        q: 'Waar kunt u in Zwitserland een ondertekeningscertificaat verkrijgen?',
        a: 'Verscheidene Zwitserse aanbieders geven certificaten uit: SwissSign, QuoVadis of de dienst Swisscom All-in Signing Service. Een advocatenkantoor of een fiduciaire kan ook een certificaat gebruiken dat is uitgegeven door zijn eigen interne certificeringsinstantie, meestal opgezet door de IT-afdeling. In alle gevallen is een certificaat verkregen als .p12-bestand van nature een niet-gekwalificeerd certificaat.',
      },
      {
        q: 'Worden mijn PDF-bestand of mijn certificaat naar een server verzonden?',
        a: 'Nee: de PDF, het .p12-bestand en het bijbehorende wachtwoord worden volledig op uw apparaat verwerkt, in de browser, dankzij WebCrypto; noch de privésleutel, noch het wachtwoord verlaten de pagina, en ze worden uit het geheugen gewist nadat de handtekening is aangemaakt. De enige uitzondering is de optionele tijdstempel, standaard uitgeschakeld: indien geactiveerd, wordt een vingerafdruk van 32 bytes (SHA-256) van de handtekening — niet van het document — via vellumpdf.ch verzonden naar een tijdstempelautoriteit, die een ondertekend datumbewijs terugstuurt. Reageert die dienst niet, dan wordt de handtekening toch aangemaakt, zonder tijdstempel, en wordt u daarvan op de hoogte gesteld.',
      },
      {
        q: 'Waarom toont Acrobat “de geldigheid van de handtekening is onbekend”?',
        a: 'Omdat Acrobat alleen de autoriteiten vertrouwt die op zijn eigen lijst staan (de Adobe Approved Trust List), en uw certificaat — zelfondertekend, uitgegeven door uw bedrijf of door een autoriteit die niet op die lijst staat — daar niet op voorkomt. Dit betekent niet dat de handtekening ongeldig is: de cryptografie wordt gecontroleerd; alleen de identiteit van de uitgever wordt niet automatisch erkend. De ontvanger kan uw certificaat aan zijn eigen vertrouwenslijst toevoegen; de handtekening wordt dan als geldig weergegeven.',
      },
      {
        q: 'Kan ik een tweede handtekening toevoegen aan een al ondertekende PDF?',
        a: 'Nee, niet in deze versie van de tool: bevat een PDF al een handtekening, dan weigert VellumPDF deze opnieuw te ondertekenen, in plaats van een bestand te produceren dat de eerste handtekening ongeldig zou maken. Een extra handtekening toevoegen aan een al ondertekend document vereist een incrementele update van het bestand, een bewerking die deze versie niet uitvoert.',
      },
      {
        q: 'Hoe kan ik mijn handtekening later controleren?',
        a: 'Gebruik de tool “Handtekening controleren” van VellumPDF of het handtekeningenpaneel van Acrobat Reader. Hebt u de tijdstempel geactiveerd, dan levert die een extra bewijs op: de datum waarop de handtekening al bestond, onafhankelijk van de klok van de computer waarmee het document is ondertekend.',
      },
    ],
    vi: [
      {
        q: 'Ký bằng chứng chỉ của riêng tôi có tạo ra chữ ký điện tử đủ điều kiện (qualified) không?',
        a: 'Không: ký bằng chứng chỉ của riêng bạn (tệp .p12) tạo ra một chữ ký điện tử nâng cao, chứ không phải chữ ký đủ điều kiện theo luật chữ ký điện tử của Thụy Sĩ (ZertES) hay quy định eIDAS của châu Âu. Một chữ ký đủ điều kiện đòi hỏi một chứng chỉ đủ điều kiện được lưu trên một thiết bị bảo mật (thẻ thông minh, HSM) hoặc một dịch vụ tin cậy đủ điều kiện, điều mà một trình duyệt không thể tạo ra từ một tệp .p12. Chữ ký này phù hợp cho tài liệu nội bộ, thư từ hoặc hợp đồng không yêu cầu hình thức đặc biệt, nhưng không phù hợp cho các văn bản pháp lý yêu cầu hình thức viết theo luật Thụy Sĩ.',
      },
      {
        q: 'Lấy chứng chỉ chữ ký ở đâu tại Thụy Sĩ?',
        a: 'Nhiều nhà cung cấp Thụy Sĩ phát hành chứng chỉ: SwissSign, QuoVadis, hoặc dịch vụ Swisscom All-in Signing Service. Một văn phòng luật sư hoặc công ty ủy thác cũng có thể dùng một chứng chỉ do chính cơ quan chứng nhận nội bộ của mình cấp, thường được bộ phận công nghệ thông tin thiết lập. Trong mọi trường hợp, một chứng chỉ lấy dưới dạng tệp .p12 vốn dĩ không phải là chứng chỉ đủ điều kiện.',
      },
      {
        q: 'Tệp PDF hoặc chứng chỉ của tôi có bị gửi đến máy chủ không?',
        a: 'Không: tệp PDF, tệp .p12 và mật khẩu của nó được xử lý hoàn toàn trên thiết bị của bạn, ngay trong trình duyệt, nhờ WebCrypto; khóa riêng tư và mật khẩu đều không rời khỏi trang, và cả hai đều bị xóa khỏi bộ nhớ sau khi tạo chữ ký. Ngoại lệ duy nhất là tính năng đóng dấu thời gian tùy chọn, mặc định tắt: nếu bật lên, một mã băm 32 byte (SHA-256) của chữ ký — không phải của tài liệu — được chuyển tiếp qua vellumpdf.ch đến một cơ quan đóng dấu thời gian, cơ quan này trả về một bằng chứng ngày tháng đã ký. Nếu dịch vụ đó không thể kết nối được, chữ ký vẫn được tạo ra, chỉ là không có dấu thời gian, và bạn sẽ được thông báo về điều đó.',
      },
      {
        q: 'Vì sao Acrobat hiển thị «hiệu lực của chữ ký chưa xác định được»?',
        a: 'Vì Acrobat chỉ tin tưởng các cơ quan có trong danh sách riêng của nó (Adobe Approved Trust List), và chứng chỉ của bạn — tự ký, do công ty bạn cấp, hoặc do một cơ quan không có trong danh sách đó cấp — không nằm trong danh sách này. Điều này không có nghĩa là chữ ký không hợp lệ: phần mật mã học vẫn đúng, chỉ có danh tính của bên cấp chứng chỉ là chưa được tự động công nhận. Người nhận có thể thêm chứng chỉ của bạn vào danh sách tin cậy của họ; khi đó chữ ký sẽ hiển thị là hợp lệ.',
      },
      {
        q: 'Tôi có thể thêm chữ ký thứ hai vào một tệp PDF đã được ký chưa?',
        a: 'Không, chưa được trong phiên bản công cụ này: nếu một tệp PDF đã chứa một chữ ký, VellumPDF từ chối ký lại thay vì tạo ra một tệp sẽ làm mất hiệu lực chữ ký đầu tiên. Việc thêm một chữ ký bổ sung vào một tài liệu đã ký đòi hỏi phải cập nhật gia tăng (incremental update) tệp, một thao tác mà phiên bản này chưa thực hiện được.',
      },
      {
        q: 'Làm sao để kiểm tra lại chữ ký của tôi sau đó?',
        a: 'Hãy dùng công cụ «Kiểm tra chữ ký» của VellumPDF, hoặc bảng chữ ký của Acrobat Reader. Nếu bạn đã bật tính năng đóng dấu thời gian, nó mang lại một bằng chứng bổ sung: ngày mà chữ ký đã tồn tại từ trước, độc lập với đồng hồ của máy tính đã ký tài liệu.',
      },
    ],
  },

  'verifier-signature': {
    fr: [
      {
        q: 'Comment savoir si un PDF signé a été modifié après la signature ?',
        a: 'L’outil recalcule l’empreinte cryptographique de la zone du document couverte par la signature et la compare à celle enregistrée dans la signature elle-même. Si les deux empreintes correspondent, le contenu signé n’a pas changé depuis la signature ; si elles diffèrent, le document ne correspond plus exactement à ce qui a été signé.',
      },
      {
        q: 'Que signifie « Modifié après signature » ?',
        a: 'Un PDF peut être complété sans détruire une signature existante : une deuxième signature, un champ de formulaire rempli, une annotation ajoutée. Cela signifie que le fichier n’est plus, octet pour octet, identique à ce qui a été signé, sans que cela indique en soi un acte malvenu. La signature d’origine reste valable sur la portion de document qu’elle couvrait au départ.',
      },
      {
        q: 'Pourquoi VellumPDF ne peut-il pas me dire si le certificat est fiable ?',
        a: 'Un navigateur ne dispose pas d’un magasin de confiance comparable à celui d’Acrobat ou d’un système d’exploitation. VellumPDF indique donc que la chaîne de certification n’a pas pu être vérifiée par rapport à une liste d’autorités reconnues, sans jamais affirmer que le certificat est invalide. Vous pouvez vérifier vous-même le nom de l’émetteur affiché, ou ouvrir le document dans Acrobat Reader, qui applique sa propre liste de confiance.',
      },
      {
        q: 'Mon document est-il envoyé quelque part pour être vérifié ?',
        a: 'Non, toute la vérification — lecture des signatures, calcul des empreintes, contrôle de la plage signée — s’exécute dans votre navigateur, sur votre appareil. Le fichier n’est jamais transmis à un serveur.',
      },
      {
        q: 'Quelle différence entre une signature PAdES et une ancienne signature PKCS#7, et à quoi sert un horodatage RFC 3161 ?',
        a: 'PAdES (ETSI.CAdES.detached) est le format de signature actuel, standardisé pour les PDF ; adbe.pkcs7.detached est l’ancien format, encore rencontré sur des documents plus anciens mais progressivement abandonné. Un horodatage RFC 3161, lorsqu’il est présent, apporte une preuve indépendante de la date à laquelle la signature existait déjà, délivrée par une autorité d’horodatage tierce plutôt que par l’horloge de l’ordinateur signataire.',
      },
      {
        q: 'Que faire si une signature affiche « Chaîne non vérifiable » ? Quels fichiers peut-on vérifier ?',
        a: '« Chaîne non vérifiable » signifie seulement que VellumPDF ne consulte aucune liste d’autorités de confiance : il ne peut donc pas confirmer l’autorité qui a délivré le certificat, ce qui ne rend pas la signature fausse pour autant. Comparez le nom affiché sous « Délivré par » à celui que vous attendiez, ou ouvrez le fichier dans Acrobat Reader pour un second avis. N’importe quel PDF peut être vérifié, y compris un fichier protégé par mot de passe : VellumPDF lit les signatures sans le déverrouiller, même si certaines mentions peuvent alors ne pas s’afficher.',
      },
    ],
    de: [
      {
        q: 'Wie erkenne ich, ob ein signiertes PDF nach der Signatur verändert wurde?',
        a: 'Das Werkzeug berechnet den kryptografischen Hashwert des von der Signatur abgedeckten Dokumentbereichs neu und vergleicht ihn mit dem in der Signatur selbst gespeicherten Wert. Stimmen beide Werte überein, hat sich der signierte Inhalt seit der Signatur nicht verändert; weichen sie voneinander ab, entspricht das Dokument nicht mehr genau dem, was signiert wurde.',
      },
      {
        q: 'Was bedeutet „Nach der Signatur ergänzt“?',
        a: 'Ein PDF kann ergänzt werden, ohne eine bestehende Signatur zu zerstören: eine zweite Signatur, ein ausgefülltes Formularfeld, eine hinzugefügte Anmerkung. Das bedeutet, dass die Datei nicht mehr byteidentisch mit dem ist, was signiert wurde — nicht, dass dabei etwas Unrechtmässiges geschehen ist. Die ursprüngliche Signatur bleibt für den Teil des Dokuments gültig, den sie ursprünglich abdeckte.',
      },
      {
        q: 'Warum kann VellumPDF mir nicht sagen, ob das Zertifikat vertrauenswürdig ist?',
        a: 'Ein Browser verfügt über keinen Vertrauensspeicher, wie ihn Acrobat oder ein Betriebssystem besitzt. VellumPDF meldet daher, dass die Zertifikatskette nicht anhand einer Liste anerkannter Stellen geprüft werden konnte, ohne jemals zu behaupten, das Zertifikat sei ungültig. Sie können den angezeigten Namen des Ausstellers selbst prüfen oder das Dokument in Acrobat Reader öffnen, das seine eigene Vertrauensliste anwendet.',
      },
      {
        q: 'Wird mein Dokument irgendwohin gesendet, um geprüft zu werden?',
        a: 'Nein, die gesamte Prüfung — Auslesen der Signaturen, Berechnung der Hashwerte, Kontrolle des signierten Bereichs — läuft in Ihrem Browser, auf Ihrem Gerät. Die Datei wird nie an einen Server übertragen.',
      },
      {
        q: 'Was unterscheidet eine PAdES-Signatur von einer älteren PKCS#7-Signatur, und wofür steht ein RFC-3161-Zeitstempel?',
        a: 'PAdES (ETSI.CAdES.detached) ist das aktuelle, für PDF standardisierte Signaturformat; adbe.pkcs7.detached ist das ältere Format, das bei älteren Dokumenten noch vorkommt, aber zunehmend abgelöst wird. Ein RFC-3161-Zeitstempel liefert, wenn vorhanden, einen unabhängigen Nachweis dafür, wann die Signatur bereits bestand, ausgestellt von einer externen Zeitstempelstelle statt von der Uhr des signierenden Computers.',
      },
      {
        q: 'Was tun, wenn eine Signatur „Kette nicht überprüfbar“ anzeigt? Welche Dateien lassen sich prüfen?',
        a: '„Kette nicht überprüfbar“ bedeutet lediglich, dass VellumPDF keine Liste vertrauenswürdiger Stellen abfragt: Es kann die Stelle, die das Zertifikat ausgestellt hat, daher nicht bestätigen, was die Signatur aber nicht falsch macht. Vergleichen Sie den Namen unter „Ausgestellt von“ mit dem erwarteten, oder öffnen Sie die Datei in Acrobat Reader für eine zweite Einschätzung. Jedes PDF lässt sich prüfen, auch eine passwortgeschützte Datei: VellumPDF liest die Signaturen, ohne sie zu entsperren, auch wenn dabei einzelne Angaben fehlen können.',
      },
    ],
    it: [
      {
        q: 'Come posso sapere se un PDF firmato è stato modificato dopo la firma?',
        a: 'Lo strumento ricalcola l’impronta crittografica della porzione di documento coperta dalla firma e la confronta con quella registrata nella firma stessa. Se le due impronte coincidono, il contenuto firmato non è cambiato dalla firma; se differiscono, il documento non corrisponde più esattamente a quanto firmato.',
      },
      {
        q: 'Cosa significa «Modificato dopo la firma»?',
        a: 'Un PDF può essere completato senza distruggere una firma esistente: una seconda firma, un campo modulo compilato, un’annotazione aggiunta. Ciò significa che il file non è più, byte per byte, identico a quanto firmato, senza che questo indichi di per sé un atto scorretto. La firma originale resta valida per la porzione di documento che copriva inizialmente.',
      },
      {
        q: 'Perché VellumPDF non può dirmi se il certificato è affidabile?',
        a: 'Un browser non dispone di un archivio di fiducia paragonabile a quello di Acrobat o di un sistema operativo. VellumPDF segnala quindi che la catena del certificato non ha potuto essere verificata rispetto a un elenco di autorità riconosciute, senza mai affermare che il certificato non sia valido. Può verificare Lei stesso il nome dell’emittente visualizzato, oppure aprire il documento in Acrobat Reader, che applica il proprio elenco di fiducia.',
      },
      {
        q: 'Il mio documento viene inviato da qualche parte per essere verificato?',
        a: 'No, l’intera verifica — lettura delle firme, calcolo delle impronte, controllo della porzione firmata — viene eseguita nel Suo browser, sul Suo dispositivo. Il file non viene mai trasmesso a un server.',
      },
      {
        q: 'Che differenza c’è tra una firma PAdES e una vecchia firma PKCS#7, e a cosa serve una marca temporale RFC 3161?',
        a: 'PAdES (ETSI.CAdES.detached) è il formato di firma attuale, standardizzato per i PDF; adbe.pkcs7.detached è il vecchio formato, ancora presente su documenti più datati ma progressivamente abbandonato. Una marca temporale RFC 3161, quando presente, fornisce una prova indipendente della data in cui la firma esisteva già, rilasciata da un’autorità di marcatura temporale terza anziché dall’orologio del computer firmatario.',
      },
      {
        q: 'Cosa fare se una firma mostra «Catena non verificabile»? Quali file si possono verificare?',
        a: '«Catena non verificabile» significa solo che VellumPDF non consulta alcun elenco di autorità di fiducia: non può quindi confermare l’autorità che ha rilasciato il certificato, il che non rende falsa la firma. Confronti il nome indicato sotto «Rilasciato da» con quello atteso, oppure apra il file in Acrobat Reader per un secondo parere. Qualsiasi PDF può essere verificato, compreso un file protetto da password: VellumPDF legge le firme senza sbloccarlo, anche se in tal caso alcune indicazioni potrebbero non comparire.',
      },
    ],
    en: [
      {
        q: 'How do I know whether a signed PDF has been altered since it was signed?',
        a: 'The tool recomputes the cryptographic hash of the part of the document covered by the signature and compares it with the value stored in the signature itself. If the two hashes match, the signed content has not changed since signing; if they differ, the document no longer corresponds exactly to what was signed.',
      },
      {
        q: 'What does "Modified after signing" mean?',
        a: 'A PDF can be extended without destroying an existing signature: a second signature, a filled-in form field, an added annotation. It means the file is no longer byte-for-byte identical to what was signed, without that by itself indicating anything improper. The original signature stays valid for the part of the document it originally covered.',
      },
      {
        q: 'Why can’t VellumPDF tell me the certificate is trustworthy?',
        a: 'A browser has no trust store comparable to Acrobat’s or an operating system’s. VellumPDF reports that the certificate chain could not be verified against a list of recognised authorities, and never states that the certificate is invalid. You can check the displayed issuer name yourself, or open the document in Acrobat Reader, which applies its own trust list.',
      },
      {
        q: 'Is my document sent anywhere to be checked?',
        a: 'No, the whole verification — reading the signatures, computing the hashes, checking the signed range — runs in your browser, on your device. The file is never sent to a server.',
      },
      {
        q: 'What’s the difference between a PAdES signature and an old PKCS#7 signature, and what does an RFC 3161 timestamp prove?',
        a: 'PAdES (ETSI.CAdES.detached) is the current signature format, standardised for PDF; adbe.pkcs7.detached is the older format, still found on older documents but gradually being phased out. An RFC 3161 timestamp, when present, provides independent proof of the date on which the signature already existed, issued by a third-party timestamp authority rather than the clock of the signing computer.',
      },
      {
        q: 'What should I do if a signature shows "Chain not verifiable"? Which files can be checked?',
        a: '"Chain not verifiable" only means that VellumPDF consults no list of trusted authorities, so it cannot confirm the authority that issued the certificate; that does not make the signature false. Compare the name shown under "Issued by" with the one you expected, or open the file in Acrobat Reader for a second opinion. Any PDF can be checked, including a password-protected one: VellumPDF reads the signatures without unlocking it, though some details may then not appear.',
      },
    ],
    es: [
      {
        q: '¿Cómo saber si un PDF firmado se modificó después de la firma?',
        a: 'La herramienta vuelve a calcular la huella criptográfica de la parte del documento cubierta por la firma y la compara con la registrada en la propia firma. Si ambas huellas coinciden, el contenido firmado no ha cambiado desde la firma; si difieren, el documento ya no corresponde exactamente a lo que se firmó.',
      },
      {
        q: '¿Qué significa «Modificado después de la firma»?',
        a: 'Un PDF puede completarse sin destruir una firma existente: una segunda firma, un campo de formulario rellenado, una anotación añadida. Eso significa que el archivo ya no es, byte a byte, idéntico a lo que se firmó, sin que ello indique por sí mismo una acción indebida. La firma original sigue siendo válida sobre la parte del documento que cubría inicialmente.',
      },
      {
        q: '¿Por qué VellumPDF no puede decirme si el certificado es fiable?',
        a: 'Un navegador no dispone de un almacén de confianza comparable al de Acrobat o al de un sistema operativo. Por eso VellumPDF indica que la cadena de certificación no pudo verificarse frente a una lista de autoridades reconocidas, sin afirmar nunca que el certificado no sea válido. Puede comprobar usted mismo el nombre del emisor mostrado, o abrir el documento en Acrobat Reader, que aplica su propia lista de confianza.',
      },
      {
        q: '¿Se envía mi documento a algún lugar para verificarlo?',
        a: 'No: toda la verificación —lectura de las firmas, cálculo de las huellas, control del rango firmado— se ejecuta en su navegador, en su dispositivo. El archivo nunca se transmite a un servidor.',
      },
      {
        q: '¿Qué diferencia hay entre una firma PAdES y una antigua firma PKCS#7, y para qué sirve un sello de tiempo RFC 3161?',
        a: 'PAdES (ETSI.CAdES.detached) es el formato de firma actual, estandarizado para los PDF; adbe.pkcs7.detached es el formato antiguo, que aún aparece en documentos más antiguos pero se abandona progresivamente. Un sello de tiempo RFC 3161, cuando está presente, aporta una prueba independiente de la fecha en la que la firma ya existía, emitida por una autoridad de sellado de tiempo externa y no por el reloj del equipo firmante.',
      },
      {
        q: '¿Qué hacer si una firma muestra «Cadena no verificable»? ¿Qué archivos se pueden verificar?',
        a: '«Cadena no verificable» solo significa que VellumPDF no consulta ninguna lista de autoridades de confianza: no puede confirmar la autoridad que emitió el certificado, lo que no convierte la firma en falsa. Compare el nombre que figura en «Emitido por» con el que esperaba, o abra el archivo en Acrobat Reader para una segunda opinión. Se puede verificar cualquier PDF, incluso un archivo protegido con contraseña: VellumPDF lee las firmas sin desbloquearlo, aunque algunas indicaciones pueden no mostrarse en ese caso.',
      },
    ],
    pt: [
      {
        q: 'Como saber se um PDF assinado foi alterado depois da assinatura?',
        a: 'A ferramenta recalcula a impressão digital criptográfica da parte do documento coberta pela assinatura e a compara com a registrada na própria assinatura. Se as duas impressões coincidirem, o conteúdo assinado não mudou desde a assinatura; se forem diferentes, o documento já não corresponde exatamente ao que foi assinado.',
      },
      {
        q: 'O que significa «Modificado após a assinatura»?',
        a: 'Um PDF pode ser completado sem destruir uma assinatura existente: uma segunda assinatura, um campo de formulário preenchido, uma anotação acrescentada. Isso significa que o arquivo já não é, byte a byte, idêntico ao que foi assinado, sem que isso indique por si só uma ação indevida. A assinatura original continua válida sobre a parte do documento que cobria inicialmente.',
      },
      {
        q: 'Por que o VellumPDF não consegue me dizer se o certificado é confiável?',
        a: 'Um navegador não dispõe de um repositório de confiança comparável ao do Acrobat ou ao de um sistema operacional. Por isso o VellumPDF indica que a cadeia de certificação não pôde ser verificada em relação a uma lista de autoridades reconhecidas, sem nunca afirmar que o certificado seja inválido. Você pode conferir por conta própria o nome do emissor exibido, ou abrir o documento no Acrobat Reader, que aplica a sua própria lista de confiança.',
      },
      {
        q: 'O meu documento é enviado a algum lugar para ser verificado?',
        a: 'Não: toda a verificação — leitura das assinaturas, cálculo das impressões digitais, controle do intervalo assinado — é executada no seu navegador, no seu dispositivo. O arquivo nunca é transmitido a um servidor.',
      },
      {
        q: 'Qual a diferença entre uma assinatura PAdES e uma antiga assinatura PKCS#7, e para que serve um carimbo de tempo RFC 3161?',
        a: 'PAdES (ETSI.CAdES.detached) é o formato de assinatura atual, padronizado para os PDF; adbe.pkcs7.detached é o formato antigo, que ainda aparece em documentos mais antigos, mas está sendo abandonado aos poucos. Um carimbo de tempo RFC 3161, quando presente, traz uma prova independente da data em que a assinatura já existia, emitida por uma autoridade de carimbo de tempo externa e não pelo relógio do computador que assinou.',
      },
      {
        q: 'O que fazer se uma assinatura mostrar «Cadeia não verificável»? Que arquivos podem ser verificados?',
        a: '«Cadeia não verificável» significa apenas que o VellumPDF não consulta nenhuma lista de autoridades de confiança: ele não pode confirmar a autoridade que emitiu o certificado, o que não torna a assinatura falsa. Compare o nome indicado em «Emitido por» com o que você esperava, ou abra o arquivo no Acrobat Reader para uma segunda opinião. Qualquer PDF pode ser verificado, mesmo um arquivo protegido por senha: o VellumPDF lê as assinaturas sem desbloqueá-lo, embora algumas indicações possam não aparecer nesse caso.',
      },
    ],
    hi: [
      {
        q: 'कैसे पता चले कि हस्ताक्षरित PDF हस्ताक्षर के बाद बदली गई है?',
        a: 'टूल हस्ताक्षर के दायरे में आने वाले दस्तावेज़-क्षेत्र का क्रिप्टोग्राफ़िक फ़िंगरप्रिंट दोबारा निकालता है और उसकी तुलना हस्ताक्षर में ही दर्ज फ़िंगरप्रिंट से करता है। अगर दोनों मेल खाते हैं, तो हस्ताक्षरित सामग्री हस्ताक्षर के बाद नहीं बदली; अगर अलग हैं, तो दस्तावेज़ अब ठीक वैसा नहीं है जैसा हस्ताक्षरित हुआ था।',
      },
      {
        q: '“हस्ताक्षर के बाद बदला गया” का क्या मतलब है?',
        a: 'किसी मौजूदा हस्ताक्षर को नष्ट किए बिना PDF को पूरा किया जा सकता है: दूसरा हस्ताक्षर, भरा गया फ़ॉर्म फ़ील्ड, जोड़ा गया एनोटेशन। इसका मतलब है कि फ़ाइल अब बाइट-दर-बाइट वैसी नहीं है जैसी हस्ताक्षरित हुई थी, बिना इसके कि अपने आप में यह किसी अनुचित कृत्य का संकेत हो। मूल हस्ताक्षर दस्तावेज़ के उस हिस्से पर मान्य रहता है जो शुरू में उसके दायरे में था।',
      },
      {
        q: 'VellumPDF क्यों नहीं बता सकता कि प्रमाणपत्र भरोसेमंद है या नहीं?',
        a: 'ब्राउज़र के पास Acrobat या ऑपरेटिंग सिस्टम जैसा कोई भरोसे का भंडार नहीं होता। इसलिए VellumPDF बताता है कि प्रमाणन की श्रृंखला को मान्यता-प्राप्त प्राधिकरणों की किसी सूची से मिलाकर जाँचा नहीं जा सका, कभी यह दावा किए बिना कि प्रमाणपत्र अमान्य है। आप दिखाए गए जारीकर्ता का नाम खुद जाँच सकते हैं, या दस्तावेज़ को Acrobat Reader में खोल सकते हैं, जो अपनी भरोसे की सूची लगाता है।',
      },
      {
        q: 'क्या मेरा दस्तावेज़ जाँच के लिए कहीं भेजा जाता है?',
        a: 'नहीं, सारी जाँच — हस्ताक्षर पढ़ना, फ़िंगरप्रिंट निकालना, हस्ताक्षरित दायरे की जाँच — आपके ब्राउज़र में, आपके डिवाइस पर चलती है। फ़ाइल कभी किसी सर्वर को नहीं भेजी जाती।',
      },
      {
        q: 'PAdES हस्ताक्षर और पुराने PKCS#7 हस्ताक्षर में क्या फ़र्क है, और RFC 3161 टाइमस्टैंप किस काम का है?',
        a: 'PAdES (ETSI.CAdES.detached) हस्ताक्षर का मौजूदा फ़ॉर्मेट है, जो PDF के लिए मानकीकृत है; adbe.pkcs7.detached पुराना फ़ॉर्मेट है, जो अब भी पुराने दस्तावेज़ों में मिलता है पर धीरे-धीरे छोड़ा जा रहा है। RFC 3161 टाइमस्टैंप, जब मौजूद हो, उस तारीख़ का स्वतंत्र सबूत देता है जब हस्ताक्षर पहले से मौजूद था, जो हस्ताक्षर करने वाले कंप्यूटर की घड़ी के बजाय किसी तीसरे टाइमस्टैंप प्राधिकरण द्वारा दिया जाता है।',
      },
      {
        q: 'अगर किसी हस्ताक्षर पर “श्रृंखला सत्यापित नहीं हो सकती” दिखे तो क्या करें? कौन-सी फ़ाइलें जाँची जा सकती हैं?',
        a: '“श्रृंखला सत्यापित नहीं हो सकती” का मतलब बस इतना है कि VellumPDF भरोसेमंद प्राधिकरणों की कोई सूची नहीं देखता: इसलिए वह यह पुष्टि नहीं कर सकता कि प्रमाणपत्र किस प्राधिकरण ने जारी किया, जिससे हस्ताक्षर झूठा नहीं हो जाता। “जारीकर्ता” के नीचे दिखाए गए नाम की तुलना उस नाम से करें जिसकी आपको उम्मीद थी, या दूसरी राय के लिए फ़ाइल को Acrobat Reader में खोलें। कोई भी PDF जाँची जा सकती है, पासवर्ड से सुरक्षित फ़ाइल भी: VellumPDF उसे अनलॉक किए बिना हस्ताक्षर पढ़ता है, भले ही तब कुछ विवरण दिखाई न दें।',
      },
    ],
    ar: [
      {
        q: 'كيف أعرف هل عُدّل ملف PDF موقَّع بعد التوقيع؟',
        a: 'تعيد الأداة حساب البصمة التشفيرية للمنطقة من المستند التي يغطيها التوقيع وتقارنها بالبصمة المسجَّلة في التوقيع نفسه. فإذا تطابقت البصمتان، فإن المحتوى الموقَّع لم يتغير منذ التوقيع؛ وإذا اختلفتا، فلم يعد المستند يطابق بالضبط ما وُقِّع.',
      },
      {
        q: 'ماذا تعني «عُدّل بعد التوقيع»؟',
        a: 'يمكن استكمال ملف PDF دون إبطال توقيع موجود: توقيع ثانٍ، أو حقل نموذج معبّأ، أو تعليق مضاف. وهذا يعني أن الملف لم يعد، بايتًا ببايت، مطابقًا لما وُقِّع، دون أن يدل ذلك بذاته على فعل غير مرغوب. ويبقى التوقيع الأصلي صالحًا على الجزء من المستند الذي كان يغطيه في البداية.',
      },
      {
        q: 'لماذا لا يستطيع VellumPDF أن يقول لي هل الشهادة موثوقة؟',
        a: 'لا يملك المتصفح مخزن ثقة مماثلًا لمخزن Acrobat أو نظام التشغيل. لذلك يبيّن VellumPDF أن سلسلة التصديق تعذّر التحقق منها قياسًا إلى قائمة جهات معترف بها، دون أن يجزم أبدًا بأن الشهادة غير صالحة. ويمكنك أن تتحقق بنفسك من اسم الجهة المُصدِرة المعروض، أو أن تفتح المستند في Acrobat Reader، الذي يطبّق قائمة الثقة الخاصة به.',
      },
      {
        q: 'هل يُرسل مستندي إلى مكان ما للتحقق منه؟',
        a: 'لا، يُنفَّذ التحقق كله — قراءة التواقيع، وحساب البصمات، وفحص النطاق الموقَّع — داخل متصفحك، على جهازك. ولا يُرسل الملف إلى أي خادم أبدًا.',
      },
      {
        q: 'ما الفرق بين توقيع PAdES وتوقيع PKCS#7 قديم، وما فائدة ختم زمني RFC 3161؟',
        a: 'PAdES (ETSI.CAdES.detached) هي صيغة التوقيع الحالية، المقنَّنة لملفات PDF؛ أما adbe.pkcs7.detached فهي الصيغة القديمة، التي ما زالت تُصادَف في مستندات أقدم لكنها تُهجَر تدريجيًا. أما الختم الزمني RFC 3161، حين يوجد، فيقدّم دليلًا مستقلًا على التاريخ الذي كان فيه التوقيع موجودًا بالفعل، تصدره جهة ختم زمني تابعة لطرف ثالث بدل ساعة حاسوب الموقِّع.',
      },
      {
        q: 'ماذا أفعل إذا عرض توقيع «تعذّر التحقق من السلسلة»؟ وأي الملفات يمكن التحقق منها؟',
        a: '«تعذّر التحقق من السلسلة» تعني فقط أن VellumPDF لا يرجع إلى أي قائمة جهات ثقة: فلا يستطيع إذن تأكيد الجهة التي أصدرت الشهادة، وهذا لا يجعل التوقيع مزيفًا بالضرورة. قارن الاسم المعروض تحت «صادرة عن» بالذي كنت تتوقعه، أو افتح الملف في Acrobat Reader لرأي ثانٍ. ويمكن التحقق من أي ملف PDF، بما فيه ملف محمي بكلمة مرور: فيقرأ VellumPDF التواقيع دون إزالة قفله، وإن لم تظهر حينئذ بعض البيانات.',
      },
    ],
    th: [
      {
        q: 'จะรู้ได้อย่างไรว่า PDF ที่ลงนามแล้วถูกแก้ไขหลังลงนาม',
        a: 'เครื่องมือคำนวณค่าแฮชเข้ารหัสลับของส่วนของเอกสารที่ลายมือชื่อครอบคลุมใหม่ แล้วเทียบกับค่าที่บันทึกไว้ในลายมือชื่อเอง หากค่าทั้งสองตรงกัน เนื้อหาที่ลงนามไม่เปลี่ยนไปตั้งแต่ลงนาม หากต่างกัน เอกสารก็ไม่ตรงกับสิ่งที่ลงนามไว้อีกต่อไป',
      },
      {
        q: '“แก้ไขหลังลงนาม” หมายความว่าอะไร',
        a: 'PDF เติมเนื้อหาได้โดยไม่ทำลายลายมือชื่อที่มีอยู่ เช่น ลายมือชื่อที่สอง ช่องแบบฟอร์มที่กรอก คำอธิบายประกอบที่เพิ่ม ซึ่งหมายความว่าไฟล์ไม่เหมือนกับที่ลงนามไว้ทุกไบต์อีกต่อไป โดยไม่ได้บ่งชี้ว่ามีการกระทำที่ไม่เหมาะสมในตัวเอง ลายมือชื่อเดิมยังใช้ได้กับส่วนของเอกสารที่ครอบคลุมตั้งแต่ต้น',
      },
      {
        q: 'ทำไม VellumPDF จึงบอกไม่ได้ว่าใบรับรองน่าเชื่อถือหรือไม่',
        a: 'เบราว์เซอร์ไม่มีที่เก็บความเชื่อถือเหมือนของ Acrobat หรือระบบปฏิบัติการ VellumPDF จึงแจ้งว่าตรวจสอบสายใบรับรองเทียบกับรายชื่อหน่วยงานที่ยอมรับไม่ได้ โดยไม่เคยยืนยันว่าใบรับรองไม่ถูกต้อง คุณตรวจสอบชื่อผู้ออกที่แสดงด้วยตนเองได้ หรือเปิดเอกสารใน Acrobat Reader ซึ่งใช้รายชื่อความเชื่อถือของตนเอง',
      },
      {
        q: 'เอกสารของฉันถูกส่งไปที่ไหนเพื่อตรวจสอบหรือไม่',
        a: 'ไม่ การตรวจสอบทั้งหมด ทั้งการอ่านลายมือชื่อ การคำนวณค่าแฮช และการตรวจช่วงที่ลงนาม ทำงานในเบราว์เซอร์ของคุณ บนอุปกรณ์ของคุณ ไฟล์ไม่เคยถูกส่งไปยังเซิร์ฟเวอร์',
      },
      {
        q: 'ลายมือชื่อ PAdES ต่างจากลายมือชื่อ PKCS#7 แบบเก่าอย่างไร และการประทับเวลา RFC 3161 มีไว้ทำอะไร',
        a: 'PAdES (ETSI.CAdES.detached) คือรูปแบบลายมือชื่อปัจจุบัน ซึ่งเป็นมาตรฐานสำหรับ PDF ส่วน adbe.pkcs7.detached เป็นรูปแบบเก่า ที่ยังพบในเอกสารที่เก่ากว่าแต่ค่อย ๆ เลิกใช้ การประทับเวลา RFC 3161 เมื่อมี ให้หลักฐานอิสระของวันที่ที่ลายมือชื่อมีอยู่แล้ว ออกโดยหน่วยงานประทับเวลาของบุคคลที่สาม ไม่ใช่โดยนาฬิกาของคอมพิวเตอร์ผู้ลงนาม',
      },
      {
        q: 'ควรทำอย่างไรหากลายมือชื่อแสดง “ตรวจสอบสายใบรับรองไม่ได้” ตรวจสอบไฟล์ใดได้บ้าง',
        a: '“ตรวจสอบสายใบรับรองไม่ได้” หมายความเพียงว่า VellumPDF ไม่ได้ตรวจกับรายชื่อหน่วยงานที่เชื่อถือใด จึงยืนยันหน่วยงานที่ออกใบรับรองไม่ได้ ซึ่งไม่ได้ทำให้ลายมือชื่อเป็นของปลอม เปรียบเทียบชื่อที่แสดงใต้ “ออกโดย” กับชื่อที่คุณคาดไว้ หรือเปิดไฟล์ใน Acrobat Reader เพื่อความเห็นที่สอง ตรวจสอบ PDF ใดก็ได้ รวมถึงไฟล์ที่ป้องกันด้วยรหัสผ่าน VellumPDF อ่านลายมือชื่อโดยไม่ปลดล็อก แม้ข้อมูลบางอย่างอาจไม่แสดง',
      },
    ],
    ja: [
      {
        q: '署名されたPDFが、署名のあとで変更されたかどうかは、どうすればわかりますか？',
        a: 'ツールは、署名の対象となっているドキュメントの部分について、暗号のフィンガープリントを再計算し、署名自体に記録されているものと比べます。2つが一致すれば、署名された内容は、署名以降、変わっていません。異なっていれば、ドキュメントは、署名されたものと、もう正確には一致していません。',
      },
      {
        q: '「署名後に変更されています」とは、何を意味しますか？',
        a: 'PDFは、既存の署名を壊さずに、あとから補うことができます。2つ目の署名、入力済みのフォーム項目、追加された注釈などです。これは、ファイルが、署名されたものとバイト単位で同一ではなくなったことを意味しますが、それだけで不正な操作を示すものではありません。元の署名は、最初に対象としていたドキュメントの部分については、有効なままです。',
      },
      {
        q: 'VellumPDFは、証明書が信頼できるかどうかを、なぜ教えてくれないのですか？',
        a: 'ブラウザーには、Acrobatやオペレーティングシステムのような、信頼のストアがないからです。そのため、VellumPDFは、証明書のチェーンを、認められた認証局の一覧に照らして検証できなかったことを示しますが、証明書が無効だとは、決して断言しません。表示された発行者の名前をご自身で確認するか、独自の信頼の一覧を適用するAcrobat Readerで、ドキュメントを開いてください。',
      },
      {
        q: 'ドキュメントは、検証のために、どこかに送られますか？',
        a: 'いいえ。署名の読み取り、フィンガープリントの計算、署名された範囲の確認といった検証のすべては、お使いのデバイスのブラウザー内で実行されます。ファイルがサーバーに送信されることは、決してありません。',
      },
      {
        q: 'PAdES署名と古いPKCS#7署名は何が違いますか？ RFC 3161のタイムスタンプは、何のためにありますか？',
        a: 'PAdES（ETSI.CAdES.detached）は、PDF向けに標準化された、現在の署名形式です。adbe.pkcs7.detachedは、古い形式で、古いドキュメントにはまだ現れますが、少しずつ使われなくなっています。RFC 3161のタイムスタンプは、ある場合には、署名がすでに存在していた日付の、独立した証明を与えます。署名したパソコンの時計ではなく、外部のタイムスタンプ局が発行したものです。',
      },
      {
        q: '署名に「チェーンを検証できません」と表示されたら、どうすればよいですか？ どんなファイルを検証できますか？',
        a: '「チェーンを検証できません」は、VellumPDFが、信頼できる認証局の一覧を参照しないことを意味するだけです。証明書を発行した認証局を確認できませんが、署名が偽物になるわけではありません。「発行者」に表示された名前を、期待していたものと照らし合わせるか、セカンドオピニオンとして、Acrobat Readerでファイルを開いてください。どのPDFも検証できます。パスワードで保護されたファイルでも、VellumPDFは、ロックを解除せずに署名を読み取ります。ただし、その場合、一部の表示が出ないことがあります。',
      },
    ],
    uk: [
      {
        q: 'Як дізнатися, чи підписаний PDF змінювали після підписання?',
        a: 'Інструмент повторно обчислює криптографічний відбиток ділянки документа, яку охоплює підпис, і порівнює його з відбитком, записаним у самому підписі. Якщо обидва відбитки збігаються, підписаний вміст не змінювався від підписання; якщо відрізняються, документ більше не відповідає точно тому, що було підписано.',
      },
      {
        q: 'Що означає «Змінено після підписання»?',
        a: 'PDF можна доповнювати, не знищуючи наявного підпису: другий підпис, заповнене поле форми, додана анотація. Це означає, що файл уже не байт у байт ідентичний підписаному, що саме по собі не свідчить про недоброзичливу дію. Початковий підпис залишається чинним для тієї частини документа, яку він охоплював спочатку.',
      },
      {
        q: 'Чому VellumPDF не може сказати мені, чи сертифікат надійний?',
        a: 'Браузер не має сховища довіри, подібного до Acrobat чи операційної системи. Тому VellumPDF вказує, що ланцюг сертифікації не вдалося перевірити за списком визнаних центрів, ніколи не стверджуючи, що сертифікат недійсний. Ви можете самі перевірити показане імʼя емітента або відкрити документ в Acrobat Reader, який застосовує власний список довіри.',
      },
      {
        q: 'Чи мій документ кудись надсилається для перевірки?',
        a: 'Ні, уся перевірка (читання підписів, обчислення відбитків, контроль підписаного діапазону) виконується у Вашому браузері, на Вашому пристрої. Файл ніколи не передається на сервер.',
      },
      {
        q: 'Яка різниця між підписом PAdES і старим підписом PKCS#7 і навіщо потрібна позначка часу RFC 3161?',
        a: 'PAdES (ETSI.CAdES.detached) — це чинний формат підпису, стандартизований для PDF; adbe.pkcs7.detached — старий формат, який ще трапляється в давніх документах, але поступово виходить із ужитку. Позначка часу RFC 3161, коли вона є, дає незалежний доказ дати, коли підпис уже існував, виданий сторонім органом позначок часу, а не годинником компʼютера підписанта.',
      },
      {
        q: 'Що робити, якщо підпис показує «Ланцюг не можна перевірити»? Які файли можна перевіряти?',
        a: '«Ланцюг не можна перевірити» означає лише те, що VellumPDF не звертається до жодного списку довірених центрів: тож він не може підтвердити центр, який видав сертифікат, а це ще не робить підпис хибним. Порівняйте імʼя, показане під «Видав», з тим, якого Ви очікували, або відкрийте файл в Acrobat Reader для другої думки. Можна перевіряти будь-який PDF, зокрема файл, захищений паролем: VellumPDF читає підписи, не розблоковуючи його, хоча деякі відомості тоді можуть не показатися.',
      },
    ],
    ko: [
      {
        q: '서명된 PDF가 서명 후에 변경되었는지 어떻게 알 수 있나요?',
        a: '도구는 서명이 다루는 문서 부분의 암호화 지문을 다시 계산하여 서명 자체에 기록된 지문과 비교합니다. 두 지문이 일치하면 서명된 내용은 서명 이후 바뀌지 않았고, 다르면 문서는 더 이상 서명된 것과 정확히 같지 않습니다.',
      },
      {
        q: '「서명 후 수정되었습니다」는 무슨 뜻인가요?',
        a: 'PDF는 기존 서명을 파괴하지 않고도 보완될 수 있습니다. 두 번째 서명, 입력된 양식 필드, 추가된 주석이 그런 예입니다. 이는 파일이 바이트 단위로 서명된 것과 더 이상 같지 않다는 뜻이지만, 그 자체가 부정한 행위를 나타내는 것은 아닙니다. 원래의 서명은 처음에 다루었던 문서 부분에 대해서는 계속 유효합니다.',
      },
      {
        q: 'VellumPDF가 인증서를 신뢰할 수 있는지 알려 주지 못하는 이유는 무엇인가요?',
        a: '브라우저에는 Acrobat이나 운영 체제에 견줄 만한 신뢰 저장소가 없기 때문입니다. 그래서 VellumPDF는 인증서가 유효하지 않다고 단정하지 않으면서, 인증 체인을 공인된 기관의 목록에 대조하여 확인할 수 없었다고 알려 줍니다. 표시된 발급 기관의 이름을 직접 확인하거나, 자체 신뢰 목록을 적용하는 Acrobat Reader에서 문서를 열어 보세요.',
      },
      {
        q: '확인하기 위해 문서가 어딘가로 전송되나요?',
        a: '아니요. 서명 읽기, 지문 계산, 서명된 범위 확인 등 모든 확인은 사용자의 브라우저, 사용자의 기기에서 실행됩니다. 파일은 서버로 전송되지 않습니다.',
      },
      {
        q: 'PAdES 서명과 구형 PKCS#7 서명은 무엇이 다르며, RFC 3161 타임스탬프는 무엇에 쓰나요?',
        a: 'PAdES(ETSI.CAdES.detached)는 PDF용으로 표준화된 현재의 서명 형식이고, adbe.pkcs7.detached는 오래된 문서에 아직 나타나지만 점차 쓰이지 않게 되는 구형 형식입니다. RFC 3161 타임스탬프는 있을 경우, 서명한 컴퓨터의 시계가 아니라 외부 타임스탬프 기관이 발급한, 서명이 이미 존재했던 날짜에 대한 독립적인 증거를 제공합니다.',
      },
      {
        q: '서명에 「체인을 확인할 수 없음」이라고 표시되면 어떻게 해야 하나요? 어떤 파일을 확인할 수 있나요?',
        a: '「체인을 확인할 수 없음」은 VellumPDF가 신뢰할 수 있는 기관의 목록을 조회하지 않는다는 뜻일 뿐입니다. 인증서를 발급한 기관을 확인할 수 없다는 것이며, 그렇다고 서명이 가짜가 되는 것은 아닙니다. 「발급 기관」에 표시된 이름을 예상한 것과 비교해 보거나, 두 번째 의견을 위해 Acrobat Reader에서 파일을 열어 보세요. 어떤 PDF든 확인할 수 있으며, 비밀번호로 보호된 파일도 가능합니다. VellumPDF는 잠금을 해제하지 않고 서명을 읽지만, 이 경우 일부 표시가 나타나지 않을 수 있습니다.',
      },
    ],
    ru: [
      {
        q: 'Как узнать, был ли подписанный PDF изменён после подписания?',
        a: 'Инструмент заново вычисляет криптографический хэш области документа, охваченной подписью, и сравнивает его с хэшем, записанным в самой подписи. Если оба хэша совпадают, подписанное содержимое не менялось с момента подписания; если они различаются, документ больше не в точности совпадает с тем, что было подписано.',
      },
      {
        q: 'Что означает «Изменён после подписания»?',
        a: 'PDF можно дополнить, не уничтожая существующую подпись: вторая подпись, заполненное поле формы, добавленная аннотация. Это значит, что файл больше не совпадает байт в байт с тем, что было подписано, что само по себе не указывает на недопустимое действие. Исходная подпись остаётся действительной для той части документа, которую она охватывала с самого начала.',
      },
      {
        q: 'Почему VellumPDF не может сказать мне, надёжен ли сертификат?',
        a: 'В браузере нет хранилища доверия, сопоставимого с хранилищем Acrobat или операционной системы. Поэтому VellumPDF указывает, что цепочку сертификации не удалось проверить по списку признанных центров, не утверждая никогда, что сертификат недействителен. Вы можете сами проверить показанное имя издателя или открыть документ в Acrobat Reader, который применяет собственный список доверия.',
      },
      {
        q: 'Отправляется ли мой документ куда-либо для проверки?',
        a: 'Нет, вся проверка — чтение подписей, вычисление хэшей, контроль подписанного диапазона — выполняется в вашем браузере, на вашем устройстве. Файл никогда не передаётся на сервер.',
      },
      {
        q: 'В чём разница между подписью PAdES и старой подписью PKCS#7 и для чего нужна отметка времени RFC 3161?',
        a: 'PAdES (ETSI.CAdES.detached) — современный формат подписи, стандартизованный для PDF; adbe.pkcs7.detached — старый формат, который ещё встречается на более старых документах, но постепенно выходит из употребления. Отметка времени RFC 3161, когда она есть, даёт независимое доказательство даты, к которой подпись уже существовала, выданное сторонней службой отметок времени, а не часами компьютера подписанта.',
      },
      {
        q: 'Что делать, если у подписи показано «Цепочку проверить невозможно»? Какие файлы можно проверять?',
        a: '«Цепочку проверить невозможно» означает лишь то, что VellumPDF не обращается ни к какому списку доверенных центров: поэтому он не может подтвердить центр, выдавший сертификат, что не делает подпись ложной. Сравните имя, показанное в «Выдан», с тем, которое вы ожидали, или откройте файл в Acrobat Reader для второго мнения. Проверить можно любой PDF, в том числе файл, защищённый паролем: VellumPDF читает подписи, не снимая защиту, хотя некоторые сведения тогда могут не отображаться.',
      },
    ],
    zh: [
      {
        q: '如何知道已签名的 PDF 在签名之后是否被修改过？',
        a: '工具会重新计算签名所覆盖的那部分文档的密码学指纹，并与签名本身所记录的指纹相比较。如果两个指纹相符，说明已签名的内容自签名以来没有变化；如果不同，说明文档已不再与所签署的内容完全一致。',
      },
      {
        q: '“签名后被修改”是什么意思？',
        a: 'PDF 可以在不破坏已有签名的情况下被补充：第二个签名、一个填好的表单字段、一条新增的批注。这意味着文件在字节层面，已不再与所签署的内容完全相同，但这本身并不说明有什么不当的行为。原始的签名，对其当初所覆盖的那部分文档，依然有效。',
      },
      {
        q: '为什么 VellumPDF 不能告诉我证书是否可靠？',
        a: '浏览器没有可以与 Acrobat 或操作系统相比的信任库。因此，VellumPDF 会指出，证书链无法依据一份被认可的机构清单来验证，但绝不会断言证书无效。您可以自己核对所显示的颁发者名称，或者在 Acrobat Reader 中打开文档，它使用自己的信任列表。',
      },
      {
        q: '我的文档会被发送到什么地方去验证吗？',
        a: '不会，全部验证——读取签名、计算指纹、检查所签名的范围——都在您的浏览器中、在您的设备上执行。文件绝不会被传输到服务器。',
      },
      {
        q: 'PAdES 签名与旧的 PKCS#7 签名有什么区别？RFC 3161 时间戳有什么用？',
        a: 'PAdES（ETSI.CAdES.detached）是当前的签名格式，是针对 PDF 标准化的；adbe.pkcs7.detached 是旧格式，在较旧的文档上仍会遇到，但正在被逐步淘汰。RFC 3161 时间戳，如果存在，会提供一份独立的证明，说明签名已经存在的日期，由第三方时间戳机构出具，而不是由签署方电脑的时钟出具。',
      },
      {
        q: '如果签名显示“证书链无法验证”，该怎么办？可以验证哪些文件？',
        a: '“证书链无法验证”只是说明，VellumPDF 不会查阅任何受信任机构的名单：因此它无法确认颁发证书的机构，但这并不会使签名因此而变成假的。请把“颁发者”下方显示的名称，与您所期望的名称相比较，或者在 Acrobat Reader 中打开文件，征求第二种意见。任何 PDF 都可以验证，包括受密码保护的文件：VellumPDF 无需解除密码，就能读取签名，尽管有些信息这时可能无法显示。',
      },
    ],
    pl: [
      {
        q: 'Jak sprawdzić, czy podpisany plik PDF został zmieniony po podpisaniu?',
        a: 'Narzędzie ponownie oblicza kryptograficzny odcisk części dokumentu objętej podpisem i porównuje go z tym zapisanym w samym podpisie. Jeśli oba odciski się zgadzają, podpisana treść nie zmieniła się od podpisania; jeśli są różne, dokument nie odpowiada już dokładnie temu, co zostało podpisane.',
      },
      {
        q: 'Co oznacza „Zmodyfikowany po podpisaniu”?',
        a: 'Plik PDF może zostać uzupełniony bez zniszczenia istniejącego podpisu: drugi podpis, wypełnione pole formularza, dodana adnotacja. Oznacza to, że plik nie jest już bajt w bajt identyczny z tym, co zostało podpisane, choć samo w sobie nie wskazuje to na niewłaściwe działanie. Oryginalny podpis pozostaje ważny w odniesieniu do części dokumentu, którą pierwotnie obejmował.',
      },
      {
        q: 'Dlaczego VellumPDF nie potrafi powiedzieć, czy certyfikat jest zaufany?',
        a: 'Przeglądarka nie dysponuje repozytorium zaufania porównywalnym z tym w Acrobacie czy w systemie operacyjnym. Dlatego VellumPDF wskazuje, że łańcucha certyfikacji nie udało się zweryfikować względem listy uznanych urzędów, nigdy nie twierdząc, że certyfikat jest nieważny. Możesz sam sprawdzić wyświetloną nazwę wystawcy albo otworzyć dokument w Acrobat Reader, który stosuje własną listę zaufania.',
      },
      {
        q: 'Czy mój dokument jest gdzieś wysyłany do weryfikacji?',
        a: 'Nie: cała weryfikacja — odczyt podpisów, obliczanie odcisków, kontrola podpisanego zakresu — jest wykonywana w Twojej przeglądarce, na Twoim urządzeniu. Plik nigdy nie jest przekazywany na serwer.',
      },
      {
        q: 'Jaka jest różnica między podpisem PAdES a starym podpisem PKCS#7, i do czego służy znacznik czasu RFC 3161?',
        a: 'PAdES (ETSI.CAdES.detached) to obecny, znormalizowany format podpisu dla plików PDF; adbe.pkcs7.detached to stary format, który wciąż pojawia się w starszych dokumentach, ale jest stopniowo wycofywany. Znacznik czasu RFC 3161, jeśli obecny, dostarcza niezależny dowód daty, od której podpis już istniał, wydany przez zewnętrzny urząd znacznika czasu, a nie przez zegar komputera, który podpisał.',
      },
      {
        q: 'Co zrobić, jeśli podpis pokazuje „Łańcuch niemożliwy do zweryfikowania”? Jakie pliki można zweryfikować?',
        a: '„Łańcuch niemożliwy do zweryfikowania” oznacza jedynie, że VellumPDF nie sprawdza żadnej listy zaufanych urzędów: nie może potwierdzić urzędu, który wydał certyfikat, co nie czyni podpisu fałszywym. Porównaj nazwę wskazaną w „Wystawiony przez” z tą, której się spodziewałeś, albo otwórz plik w Acrobat Reader dla drugiej opinii. Każdy plik PDF można zweryfikować, nawet zabezpieczony hasłem: VellumPDF odczytuje podpisy bez odblokowywania go, choć w takim przypadku niektóre wskazania mogą się nie pojawić.',
      },
    ],
    tr: [
      {
        q: 'İmzalanmış bir PDF’in imzadan sonra değiştirilip değiştirilmediğini nasıl bilebilirim?',
        a: 'Araç, imzanın kapsadığı belge bölümünün kriptografik özetini yeniden hesaplar ve bunu imzanın kendisinde kayıtlı değerle karşılaştırır. İki özet eşleşirse, imzalanan içerik imzadan beri değişmemiştir; farklıysa, belge artık imzalanan şeye tam olarak karşılık gelmez.',
      },
      {
        q: '«İmzadan sonra değiştirilmiş» ne anlama gelir?',
        a: 'Bir PDF, mevcut bir imzayı yok etmeden tamamlanabilir: ikinci bir imza, doldurulmuş bir form alanı, eklenen bir not. Bu, dosyanın artık bayt bayt imzalanan şeyle aynı olmadığı anlamına gelir, bu da tek başına uygunsuz bir eylemi göstermez. Orijinal imza, başlangıçta kapsadığı belge bölümü için geçerli kalır.',
      },
      {
        q: 'VellumPDF bana sertifikanın güvenilir olduğunu neden söyleyemiyor?',
        a: 'Bir tarayıcının, Acrobat’ınki veya bir işletim sisteminkiyle karşılaştırılabilir bir güven deposu yoktur. VellumPDF bu nedenle, sertifikanın geçersiz olduğunu asla iddia etmeden, sertifika zincirinin tanınan bir otoriteler listesine göre doğrulanamadığını bildirir. Görüntülenen veren adını kendiniz kontrol edebilir veya belgeyi kendi güven listesini uygulayan Acrobat Reader’da açabilirsiniz.',
      },
      {
        q: 'Belgem kontrol edilmek için bir yere mi gönderiliyor?',
        a: 'Hayır, tüm doğrulama — imzaların okunması, özetlerin hesaplanması, imzalanan aralığın kontrolü — tarayıcınızda, cihazınızda çalışır. Dosya hiçbir zaman bir sunucuya gönderilmez.',
      },
      {
        q: 'Bir PAdES imzası ile eski bir PKCS#7 imzası arasındaki fark nedir, ve bir RFC 3161 zaman damgası ne işe yarar?',
        a: 'PAdES (ETSI.CAdES.detached), PDF için standartlaştırılmış güncel imza biçimidir; adbe.pkcs7.detached, hâlâ daha eski belgelerde bulunan ancak giderek terk edilen eski biçimdir. Bir RFC 3161 zaman damgası, mevcutsa, imzalayan bilgisayarın saati yerine üçüncü bir zaman damgası otoritesi tarafından verilen, imzanın zaten var olduğu tarihin bağımsız bir kanıtını sağlar.',
      },
      {
        q: 'Bir imza «Zincir doğrulanamıyor» gösterirse ne yapmalı? Hangi dosyalar doğrulanabilir?',
        a: '«Zincir doğrulanamıyor», yalnızca VellumPDF’in hiçbir güvenilir otoriteler listesine başvurmadığı anlamına gelir: bu yüzden sertifikayı veren otoriteyi doğrulayamaz, bu da imzayı yanlış yapmaz. «Veren» altında gösterilen adı beklediğinizle karşılaştırın veya ikinci bir görüş için dosyayı Acrobat Reader’da açın. Parola korumalı bir dosya dahil, herhangi bir PDF doğrulanabilir: VellumPDF, kilidini açmadan imzaları okur, ancak bu durumda bazı bilgiler görünmeyebilir.',
      },
    ],
    id: [
      {
        q: 'Bagaimana cara mengetahui apakah PDF yang ditandatangani telah diubah setelah ditandatangani?',
        a: 'Alat ini menghitung ulang sidik jari kriptografis dari area dokumen yang tercakup oleh tanda tangan dan membandingkannya dengan yang tersimpan dalam tanda tangan itu sendiri. Jika kedua sidik jari cocok, isi yang ditandatangani belum berubah sejak ditandatangani; jika berbeda, dokumen tidak lagi persis sama dengan yang ditandatangani.',
      },
      {
        q: 'Apa arti «Diubah setelah ditandatangani»?',
        a: 'PDF dapat dilengkapi tanpa merusak tanda tangan yang sudah ada: tanda tangan kedua, kolom formulir yang diisi, anotasi yang ditambahkan. Ini berarti berkas tidak lagi, byte demi byte, identik dengan yang ditandatangani, tanpa hal itu sendiri menandakan tindakan yang tidak diinginkan. Tanda tangan asli tetap berlaku pada bagian dokumen yang dicakupnya sejak awal.',
      },
      {
        q: 'Mengapa VellumPDF tidak dapat memberi tahu saya apakah sertifikat itu dapat dipercaya?',
        a: 'Peramban tidak memiliki penyimpanan kepercayaan yang setara dengan milik Acrobat atau sistem operasi. VellumPDF karenanya menyatakan bahwa rantai sertifikasi tidak dapat diverifikasi terhadap daftar otoritas yang diakui, tanpa pernah menyatakan bahwa sertifikat itu tidak valid. Anda dapat memeriksa sendiri nama penerbit yang ditampilkan, atau membuka dokumen di Acrobat Reader, yang menerapkan daftar kepercayaannya sendiri.',
      },
      {
        q: 'Apakah dokumen saya dikirim ke suatu tempat untuk diverifikasi?',
        a: 'Tidak, seluruh verifikasi — pembacaan tanda tangan, perhitungan sidik jari, pemeriksaan rentang yang ditandatangani — berjalan di peramban Anda, di perangkat Anda. Berkas tidak pernah dikirim ke server.',
      },
      {
        q: 'Apa perbedaan antara tanda tangan PAdES dan tanda tangan lama PKCS#7, dan apa gunanya stempel waktu RFC 3161?',
        a: 'PAdES (ETSI.CAdES.detached) adalah format tanda tangan terkini, distandardisasi untuk PDF; adbe.pkcs7.detached adalah format lama, masih ditemukan pada dokumen yang lebih tua tetapi berangsur ditinggalkan. Stempel waktu RFC 3161, jika ada, memberikan bukti independen tentang tanggal ketika tanda tangan sudah ada, diterbitkan oleh otoritas stempel waktu pihak ketiga alih-alih jam komputer penandatangan.',
      },
      {
        q: 'Apa yang harus dilakukan jika tanda tangan menampilkan «Rantai tidak dapat diverifikasi»? Berkas apa saja yang dapat diverifikasi?',
        a: '«Rantai tidak dapat diverifikasi» hanya berarti bahwa VellumPDF tidak memeriksa daftar otoritas kepercayaan apa pun: alat ini karenanya tidak dapat mengonfirmasi otoritas yang menerbitkan sertifikat, yang tidak membuat tanda tangan itu palsu. Bandingkan nama yang ditampilkan di bawah «Diterbitkan oleh» dengan yang Anda harapkan, atau buka berkas di Acrobat Reader untuk pendapat kedua. PDF apa pun dapat diverifikasi, termasuk berkas yang dilindungi kata sandi: VellumPDF membaca tanda tangan tanpa membukanya, meskipun beberapa keterangan mungkin tidak ditampilkan dalam kasus itu.',
      },
    ],
    nl: [
      {
        q: 'Hoe weet u of een ondertekende PDF na de ondertekening is gewijzigd?',
        a: 'De tool berekent de cryptografische vingerafdruk opnieuw van het deel van het document dat door de handtekening wordt gedekt, en vergelijkt die met de vingerafdruk die in de handtekening zelf is vastgelegd. Komen de twee vingerafdrukken overeen, dan is de ondertekende inhoud sinds de ondertekening niet gewijzigd; verschillen ze, dan komt het document niet meer exact overeen met wat er destijds is ondertekend.',
      },
      {
        q: 'Wat betekent “Gewijzigd na de ondertekening”?',
        a: 'Een PDF kan worden aangevuld zonder een bestaande handtekening te vernietigen: een tweede handtekening, een ingevuld formulierveld, een toegevoegde aantekening. Dit betekent dat het bestand byte voor byte niet meer identiek is aan wat er is ondertekend, zonder dat dit op zichzelf op iets onrechtmatigs wijst. De oorspronkelijke handtekening blijft geldig voor het deel van het document dat ze aanvankelijk dekte.',
      },
      {
        q: 'Waarom kan VellumPDF mij niet vertellen of het certificaat betrouwbaar is?',
        a: 'Een browser beschikt niet over een vertrouwensopslag die vergelijkbaar is met die van Acrobat of van een besturingssysteem. Daarom geeft VellumPDF aan dat de certificeringsketen niet kon worden geverifieerd tegen een lijst van erkende autoriteiten, zonder ooit te beweren dat het certificaat ongeldig is. U kunt zelf de weergegeven naam van de uitgever controleren, of het document openen in Acrobat Reader, dat zijn eigen vertrouwenslijst toepast.',
      },
      {
        q: 'Wordt mijn document ergens naartoe gestuurd om te worden gecontroleerd?',
        a: 'Nee: de volledige controle — het lezen van de handtekeningen, het berekenen van de vingerafdrukken, de controle van het ondertekende bereik — wordt uitgevoerd in uw browser, op uw apparaat. Het bestand wordt nooit naar een server verzonden.',
      },
      {
        q: 'Wat is het verschil tussen een PAdES-handtekening en een oude PKCS#7-handtekening, en waarvoor dient een RFC 3161-tijdstempel?',
        a: 'PAdES (ETSI.CAdES.detached) is het huidige, voor PDF genormaliseerde handtekeningformaat; adbe.pkcs7.detached is het oude formaat, dat nog voorkomt in oudere documenten, maar geleidelijk wordt uitgefaseerd. Een RFC 3161-tijdstempel biedt, indien aanwezig, een onafhankelijk bewijs van de datum waarop de handtekening al bestond, afgegeven door een externe tijdstempelautoriteit en niet door de klok van de computer waarmee is ondertekend.',
      },
      {
        q: 'Wat te doen als een handtekening “Keten niet verifieerbaar” toont? Welke bestanden kunnen worden gecontroleerd?',
        a: '“Keten niet verifieerbaar” betekent alleen dat VellumPDF geen enkele lijst van vertrouwde autoriteiten raadpleegt: hij kan de autoriteit die het certificaat heeft uitgegeven niet bevestigen, wat de handtekening niet vals maakt. Vergelijk de naam bij “Uitgegeven door” met wat u verwachtte, of open het bestand in Acrobat Reader voor een tweede mening. Elke PDF kan worden gecontroleerd, ook een met wachtwoord beveiligd bestand: VellumPDF leest de handtekeningen zonder het te ontgrendelen, al kunnen sommige gegevens in dat geval ontbreken.',
      },
    ],
    vi: [
      {
        q: 'Làm sao biết được một tệp PDF đã ký có bị thay đổi sau khi ký hay không?',
        a: 'Công cụ tính lại mã băm mật mã học của phần tài liệu được chữ ký bao phủ và so sánh với mã đã lưu trong chính chữ ký đó. Nếu hai mã băm khớp nhau, nội dung đã ký chưa thay đổi kể từ khi ký; nếu khác nhau, tài liệu không còn khớp chính xác với những gì đã được ký.',
      },
      {
        q: '«Đã sửa đổi sau khi ký» có nghĩa là gì?',
        a: 'Một tệp PDF có thể được bổ sung thêm mà không phá hủy chữ ký đã có: một chữ ký thứ hai, một ô biểu mẫu đã điền, một chú thích được thêm vào. Điều đó có nghĩa là tệp không còn giống hệt từng byte với những gì đã được ký, nhưng bản thân điều này không cho thấy có hành vi sai trái nào. Chữ ký gốc vẫn có hiệu lực với phần tài liệu mà nó đã bao phủ ban đầu.',
      },
      {
        q: 'Vì sao VellumPDF không thể cho tôi biết chứng chỉ có đáng tin cậy hay không?',
        a: 'Một trình duyệt không có kho lưu trữ tin cậy giống như của Acrobat hay của một hệ điều hành. Vì vậy VellumPDF chỉ báo rằng chuỗi chứng chỉ không thể được xác minh so với một danh sách các cơ quan được công nhận, mà không bao giờ khẳng định chứng chỉ đó không hợp lệ. Bạn có thể tự kiểm tra tên bên cấp chứng chỉ được hiển thị, hoặc mở tài liệu trong Acrobat Reader, vốn áp dụng danh sách tin cậy riêng của nó.',
      },
      {
        q: 'Tài liệu của tôi có được gửi đi đâu để kiểm tra không?',
        a: 'Không, toàn bộ quá trình kiểm tra — đọc chữ ký, tính mã băm, kiểm tra phạm vi đã ký — đều diễn ra trong trình duyệt của bạn, trên thiết bị của bạn. Tệp không bao giờ được gửi đến máy chủ nào.',
      },
      {
        q: 'Khác biệt giữa chữ ký PAdES và chữ ký PKCS#7 cũ là gì, và dấu thời gian RFC 3161 dùng để làm gì?',
        a: 'PAdES (ETSI.CAdES.detached) là định dạng chữ ký hiện hành, được chuẩn hóa cho PDF; adbe.pkcs7.detached là định dạng cũ, vẫn còn gặp ở các tài liệu cũ hơn nhưng đang dần bị loại bỏ. Dấu thời gian RFC 3161, khi có mặt, mang lại một bằng chứng độc lập về ngày mà chữ ký đã tồn tại từ trước, do một cơ quan đóng dấu thời gian bên thứ ba cấp, chứ không phải theo đồng hồ của máy tính đã ký.',
      },
      {
        q: 'Phải làm gì nếu một chữ ký hiển thị «Không thể xác minh chuỗi chứng chỉ»? Những tệp nào có thể kiểm tra được?',
        a: '«Không thể xác minh chuỗi chứng chỉ» chỉ có nghĩa là VellumPDF không tham chiếu bất kỳ danh sách cơ quan tin cậy nào: do đó nó không thể xác nhận cơ quan đã cấp chứng chỉ, điều này không khiến chữ ký trở nên giả mạo. Hãy so sánh tên hiển thị dưới mục «Cấp bởi» với tên bạn mong đợi, hoặc mở tệp trong Acrobat Reader để có thêm một ý kiến khác. Bất kỳ tệp PDF nào cũng có thể được kiểm tra, kể cả một tệp được bảo vệ bằng mật khẩu: VellumPDF đọc chữ ký mà không cần mở khóa tệp, dù trong trường hợp đó một số thông tin có thể không hiển thị.',
      },
    ],
  },
}
