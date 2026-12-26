import { Suspense } from 'react'
import { useLocation } from 'react-router-dom'
import { Check, Gauge, Lock, Sparkles, X } from 'lucide-react'
import { tools } from '../lib/tools'
import { ToolCard } from '../components/ToolCard'
import { LinkButton, SectionEyebrow, SectionTitle } from '../components/ui'
import { HERO_SIZES, heroSrc, heroSrcSet } from '../lib/hero'
import { SoutienEncart } from '../components/SoutienEncart'
import { langFromPath, withLang, type Lang } from '../lib/i18n'
import { blocDiffere } from '../lib/page-differee'

// Three.js ne doit jamais alourdir le bundle d'entrée : composant et
// bibliothèque sont tous deux chargés à l'exécution (voir HeroScene.tsx).
// HeroArt, monté juste avant, sert de repli tant que ce chunk n'a pas fini de
// charger — et reste seul visible si WebGL manque ou si l'utilisateur préfère
// un mouvement réduit.
const HeroScene = blocDiffere(() => import('../components/HeroScene'))

interface PillarContent {
  title: string
  body: string
}

interface ComparisonRow {
  label: string
  vellum: string | boolean
  others: string | boolean
}

interface HomeContent {
  badge: string
  /** Titre h1 : la recherche que vise la page (« pdf gratuit »). */
  h1Mots: string
  /** Phrase de marque, sous le h1. */
  h1Line1: string
  h1Line2: string
  subtitle: string
  ctaExplore: string
  ctaHow: string
  stats: {
    tools: string
    noUpload: string
    noAccount: string
  }
  toolsSection: {
    eyebrow: string
    title: string
    seeAll: string
  }
  pillarsSection: {
    eyebrow: string
    title: string
  }
  pillars: [PillarContent, PillarContent, PillarContent]
  comparisonSection: {
    eyebrow: string
    title: string
    /** En-tête de la colonne des critères, lu par les lecteurs d'écran seulement. */
    criteriaHeader: string
    vellumHeader: string
    othersHeader: string
  }
  comparisonRows: ComparisonRow[]
  finalCta: {
    title: string
    body: string
    button: string
  }
}

const content: Record<Lang, HomeContent> = {
  fr: {
    badge: '100 % local — vos fichiers ne quittent jamais votre appareil',
    h1Mots: 'Outils PDF gratuits',
    h1Line1: 'Vos PDF méritent',
    h1Line2: 'des gants blancs.',
    subtitle:
      'Fusionnez, signez, compressez et convertissez vos documents directement dans votre navigateur. Aucun envoi sur un serveur, aucune attente, aucune trace.',
    ctaExplore: 'Explorer les outils',
    ctaHow: 'Comment c’est possible ?',
    stats: {
      tools: 'outils PDF',
      noUpload: 'fichier envoyé en ligne',
      noAccount: 'compte requis',
    },
    toolsSection: {
      eyebrow: 'La suite complète',
      title: 'Un atelier, tous les outils.',
      seeAll: 'Tout voir',
    },
    pillarsSection: {
      eyebrow: 'Pourquoi VellumPDF',
      title: 'Le premium, ce n’est pas une option payante. C’est une exigence.',
    },
    pillars: [
      {
        title: 'Confidentialité absolue',
        body: 'Vos fichiers ne quittent jamais votre appareil. Le traitement se fait dans votre navigateur — il n’existe aucun serveur où vos documents pourraient traîner.',
      },
      {
        title: 'Vitesse instantanée',
        body: 'Pas d’upload, pas de file d’attente, pas de « votre fichier est en cours de traitement ». Un PDF de 50 Mo se fusionne à la vitesse de votre machine.',
      },
      {
        title: 'Sans distraction',
        body: 'Aucune publicité, aucune bannière de cookies, aucun compte requis. Un outil, une tâche, un résultat — dans une interface dessinée avec soin.',
      },
    ],
    comparisonSection: {
      eyebrow: 'VellumPDF face aux suites PDF en ligne',
      title: 'La différence se voit vite.',
      criteriaHeader: 'Critère',
      vellumHeader: 'VellumPDF',
      othersHeader: 'Suites en ligne classiques',
    },
    comparisonRows: [
      { label: 'Vos fichiers restent sur votre appareil', vellum: true, others: false },
      { label: 'Fonctionne sans compte', vellum: true, others: false },
      { label: 'Sans publicité ni traqueurs', vellum: true, others: false },
      { label: 'Temps d’upload', vellum: 'Aucun', others: 'Selon votre connexion' },
      {
        label: 'Limite de taille',
        vellum: 'La mémoire de votre machine',
        others: 'souvent ≈ 20 Mo en gratuit',
      },
    ],
    finalCta: {
      title: 'Votre prochain PDF mérite mieux.',
      body: 'Ouvrez un outil et constatez : c’est immédiat, c’est privé, et c’est gratuit pour l’essentiel.',
      button: 'Commencer maintenant',
    },
  },
  de: {
    badge: '100 % lokal — Ihre Dateien verlassen nie Ihr Gerät',
    h1Mots: 'Kostenlose PDF-Werkzeuge',
    h1Line1: 'Ihre PDF verdienen',
    h1Line2: 'Samthandschuhe.',
    subtitle:
      'Verbinden, signieren, komprimieren und konvertieren Sie Ihre Dokumente direkt im Browser. Kein Versand an einen Server, keine Wartezeit, keine Spuren.',
    ctaExplore: 'Werkzeuge entdecken',
    ctaHow: 'Wie ist das möglich?',
    stats: {
      tools: 'PDF-Werkzeuge',
      noUpload: 'online versendete Datei',
      noAccount: 'erforderliches Konto',
    },
    toolsSection: {
      eyebrow: 'Die komplette Suite',
      title: 'Eine Werkstatt, alle Werkzeuge.',
      seeAll: 'Alle anzeigen',
    },
    pillarsSection: {
      eyebrow: 'Warum VellumPDF',
      title: 'Premium ist keine kostenpflichtige Option. Es ist ein Anspruch.',
    },
    pillars: [
      {
        title: 'Absolute Vertraulichkeit',
        body: 'Ihre Dateien verlassen nie Ihr Gerät. Die Verarbeitung erfolgt in Ihrem Browser — es gibt keinen Server, auf dem Ihre Dokumente liegen bleiben könnten.',
      },
      {
        title: 'Sofortige Geschwindigkeit',
        body: 'Kein Upload, keine Warteschlange, kein «Ihre Datei wird verarbeitet». Ein 50-MB-PDF wird so schnell zusammengefügt, wie es Ihr Gerät zulässt.',
      },
      {
        title: 'Ohne Ablenkung',
        body: 'Keine Werbung, kein Cookie-Banner, kein Konto erforderlich. Ein Werkzeug, eine Aufgabe, ein Ergebnis — in einer sorgfältig gestalteten Oberfläche.',
      },
    ],
    comparisonSection: {
      eyebrow: 'VellumPDF im Vergleich zu Online-PDF-Suiten',
      title: 'Der Unterschied zeigt sich sofort.',
      criteriaHeader: 'Kriterium',
      vellumHeader: 'VellumPDF',
      othersHeader: 'Klassische Online-Suiten',
    },
    comparisonRows: [
      { label: 'Ihre Dateien bleiben auf Ihrem Gerät', vellum: true, others: false },
      { label: 'Funktioniert ohne Konto', vellum: true, others: false },
      { label: 'Ohne Werbung und Tracker', vellum: true, others: false },
      { label: 'Upload-Zeit', vellum: 'Keine', others: 'Abhängig von Ihrer Verbindung' },
      {
        label: 'Grössenlimite',
        vellum: 'Der Arbeitsspeicher Ihres Geräts',
        others: 'oft ≈ 20 MB in der Gratisversion',
      },
    ],
    finalCta: {
      title: 'Ihr nächstes PDF verdient mehr.',
      body: 'Öffnen Sie ein Werkzeug und überzeugen Sie sich selbst: sofort, privat und für das Wesentliche kostenlos.',
      button: 'Jetzt beginnen',
    },
  },
  it: {
    badge: '100% locale — i Suoi file non lasciano mai il Suo dispositivo',
    h1Mots: 'Strumenti PDF gratuiti',
    h1Line1: 'I Suoi PDF meritano',
    h1Line2: 'i guanti di velluto.',
    subtitle:
      'Unisca, firmi, comprima e converta i Suoi documenti direttamente nel Suo browser. Nessun invio a un server, nessuna attesa, nessuna traccia.',
    ctaExplore: 'Scopra gli strumenti',
    ctaHow: 'Come è possibile?',
    stats: {
      tools: 'strumenti PDF',
      noUpload: 'file inviato online',
      noAccount: 'account richiesto',
    },
    toolsSection: {
      eyebrow: 'La suite completa',
      title: 'Un’officina, tutti gli strumenti.',
      seeAll: 'Vedere tutto',
    },
    pillarsSection: {
      eyebrow: 'Perché VellumPDF',
      title: 'Il premium non è un’opzione a pagamento. È un’esigenza.',
    },
    pillars: [
      {
        title: 'Riservatezza assoluta',
        body: 'I Suoi file non lasciano mai il Suo dispositivo. L’elaborazione avviene nel Suo browser — non esiste alcun server dove i Suoi documenti potrebbero restare.',
      },
      {
        title: 'Velocità immediata',
        body: 'Nessun caricamento, nessuna coda d’attesa, nessun «file in elaborazione». Un PDF da 50 MB viene unito alla velocità del Suo dispositivo.',
      },
      {
        title: 'Senza distrazioni',
        body: 'Nessuna pubblicità, nessun banner sui cookie, nessun account richiesto. Uno strumento, un compito, un risultato — in un’interfaccia curata nei minimi dettagli.',
      },
    ],
    comparisonSection: {
      eyebrow: 'VellumPDF a confronto con le suite PDF online',
      title: 'La differenza si vede subito.',
      criteriaHeader: 'Criterio',
      vellumHeader: 'VellumPDF',
      othersHeader: 'Suite online classiche',
    },
    comparisonRows: [
      { label: 'I Suoi file restano sul Suo dispositivo', vellum: true, others: false },
      { label: 'Funziona senza account', vellum: true, others: false },
      { label: 'Senza pubblicità né tracker', vellum: true, others: false },
      { label: 'Tempo di caricamento', vellum: 'Nessuno', others: 'Secondo la Sua connessione' },
      {
        label: 'Limite di dimensione',
        vellum: 'La memoria del Suo dispositivo',
        others: 'spesso ≈ 20 MB nella versione gratuita',
      },
    ],
    finalCta: {
      title: 'Il Suo prossimo PDF merita di meglio.',
      body: 'Apra uno strumento e lo constati: è immediato, è riservato ed è gratuito per l’essenziale.',
      button: 'Iniziare ora',
    },
  },
  en: {
    badge: '100% local — your files never leave your device',
    h1Mots: 'Free PDF tools',
    h1Line1: 'Your PDFs deserve',
    h1Line2: 'the white-glove treatment.',
    subtitle:
      'Merge, sign, compress, and convert your documents right in your browser. No server uploads, no waiting, no trace.',
    ctaExplore: 'Explore the tools',
    ctaHow: 'How is that possible?',
    stats: {
      tools: 'PDF tools',
      noUpload: 'files uploaded online',
      noAccount: 'accounts required',
    },
    toolsSection: {
      eyebrow: 'The complete suite',
      title: 'One workshop, all the tools.',
      seeAll: 'See all',
    },
    pillarsSection: {
      eyebrow: 'Why VellumPDF',
      title: 'Premium isn’t a paid option. It’s the standard.',
    },
    pillars: [
      {
        title: 'Absolute privacy',
        body: 'Your files never leave your device. Processing happens right in your browser — there’s no server where your documents could linger.',
      },
      {
        title: 'Instant speed',
        body: 'No upload, no queue, no “your file is processing.” A 50 MB PDF merges as fast as your machine can go.',
      },
      {
        title: 'No distractions',
        body: 'No ads, no cookie banners, no account required. One tool, one task, one result — in an interface designed with care.',
      },
    ],
    comparisonSection: {
      eyebrow: 'VellumPDF vs. online PDF suites',
      title: 'The difference shows fast.',
      criteriaHeader: 'Criterion',
      vellumHeader: 'VellumPDF',
      othersHeader: 'Typical online suites',
    },
    comparisonRows: [
      { label: 'Your files stay on your device', vellum: true, others: false },
      { label: 'Works without an account', vellum: true, others: false },
      { label: 'No ads or trackers', vellum: true, others: false },
      { label: 'Upload time', vellum: 'None', others: 'Depends on your connection' },
      {
        label: 'Size limit',
        vellum: 'Your machine’s memory',
        others: 'often ≈ 20 MB on free plans',
      },
    ],
    finalCta: {
      title: 'Your next PDF deserves better.',
      body: 'Open a tool and see for yourself: it’s instant, it’s private, and it’s free where it counts.',
      button: 'Get started now',
    },
  },
  es: {
    badge: '100 % local — sus archivos nunca salen de su dispositivo',
    h1Mots: 'Herramientas PDF gratis',
    h1Line1: 'Sus PDF merecen',
    h1Line2: 'guantes de seda.',
    subtitle:
      'Una, firme, comprima y convierta sus documentos directamente en su navegador. Sin envíos a un servidor, sin esperas, sin rastro.',
    ctaExplore: 'Explorar las herramientas',
    ctaHow: '¿Cómo es posible?',
    stats: {
      tools: 'herramientas PDF',
      noUpload: 'archivo enviado en línea',
      noAccount: 'cuenta necesaria',
    },
    toolsSection: {
      eyebrow: 'La suite completa',
      title: 'Un taller, todas las herramientas.',
      seeAll: 'Ver todo',
    },
    pillarsSection: {
      eyebrow: 'Por qué VellumPDF',
      title: 'Lo premium no es una opción de pago. Es una exigencia.',
    },
    pillars: [
      {
        title: 'Confidencialidad absoluta',
        body: 'Sus archivos nunca salen de su dispositivo. El procesamiento se realiza en su navegador: no existe ningún servidor donde sus documentos pudieran quedar.',
      },
      {
        title: 'Velocidad instantánea',
        body: 'Sin subida, sin cola de espera, sin «su archivo se está procesando». Un PDF de 50 MB se une a la velocidad de su equipo.',
      },
      {
        title: 'Sin distracciones',
        body: 'Sin publicidad, sin aviso de cookies, sin necesidad de cuenta. Una herramienta, una tarea, un resultado, en una interfaz cuidada al detalle.',
      },
    ],
    comparisonSection: {
      eyebrow: 'VellumPDF frente a las suites PDF en línea',
      title: 'La diferencia se nota enseguida.',
      criteriaHeader: 'Criterio',
      vellumHeader: 'VellumPDF',
      othersHeader: 'Suites en línea habituales',
    },
    comparisonRows: [
      { label: 'Sus archivos permanecen en su dispositivo', vellum: true, others: false },
      { label: 'Funciona sin cuenta', vellum: true, others: false },
      { label: 'Sin publicidad ni rastreadores', vellum: true, others: false },
      { label: 'Tiempo de subida', vellum: 'Ninguno', others: 'Según su conexión' },
      {
        label: 'Límite de tamaño',
        vellum: 'La memoria de su equipo',
        others: 'a menudo ≈ 20 MB en el plan gratuito',
      },
    ],
    finalCta: {
      title: 'Su próximo PDF merece algo mejor.',
      body: 'Abra una herramienta y compruébelo: es inmediato, es privado y es gratuito en lo esencial.',
      button: 'Empezar ahora',
    },
  },
  pt: {
    badge: '100 % local — os seus arquivos nunca saem do seu dispositivo',
    h1Mots: 'Ferramentas PDF grátis',
    h1Line1: 'Os seus PDF merecem',
    h1Line2: 'luvas de pelica.',
    subtitle:
      'Junte, assine, comprima e converta os seus documentos direto no navegador. Sem envio a um servidor, sem espera, sem rastro.',
    ctaExplore: 'Explorar as ferramentas',
    ctaHow: 'Como isso é possível?',
    stats: {
      tools: 'ferramentas PDF',
      noUpload: 'arquivo enviado on-line',
      noAccount: 'conta necessária',
    },
    toolsSection: {
      eyebrow: 'A suíte completa',
      title: 'Uma oficina, todas as ferramentas.',
      seeAll: 'Ver tudo',
    },
    pillarsSection: {
      eyebrow: 'Por que o VellumPDF',
      title: 'O premium não é uma opção paga. É uma exigência.',
    },
    pillars: [
      {
        title: 'Confidencialidade absoluta',
        body: 'Os seus arquivos nunca saem do seu dispositivo. O processamento acontece no seu navegador: não existe nenhum servidor onde os seus documentos poderiam ficar.',
      },
      {
        title: 'Velocidade instantânea',
        body: 'Sem upload, sem fila de espera, sem «o seu arquivo está sendo processado». Um PDF de 50 MB é juntado na velocidade do seu computador.',
      },
      {
        title: 'Sem distrações',
        body: 'Sem publicidade, sem aviso de cookies, sem conta obrigatória. Uma ferramenta, uma tarefa, um resultado, em uma interface cuidada nos detalhes.',
      },
    ],
    comparisonSection: {
      eyebrow: 'VellumPDF frente às suítes de PDF on-line',
      title: 'A diferença salta aos olhos.',
      criteriaHeader: 'Critério',
      vellumHeader: 'VellumPDF',
      othersHeader: 'Suítes on-line comuns',
    },
    comparisonRows: [
      { label: 'Os seus arquivos ficam no seu dispositivo', vellum: true, others: false },
      { label: 'Funciona sem conta', vellum: true, others: false },
      { label: 'Sem publicidade nem rastreadores', vellum: true, others: false },
      { label: 'Tempo de upload', vellum: 'Nenhum', others: 'Depende da sua conexão' },
      {
        label: 'Limite de tamanho',
        vellum: 'A memória do seu computador',
        others: 'muitas vezes ≈ 20 MB no plano gratuito',
      },
    ],
    finalCta: {
      title: 'O seu próximo PDF merece algo melhor.',
      body: 'Abra uma ferramenta e confira: é imediato, é privado e é gratuito no essencial.',
      button: 'Começar agora',
    },
  },
  hi: {
    badge: '100% स्थानीय — आपकी फ़ाइलें आपके डिवाइस से कभी बाहर नहीं जातीं',
    h1Mots: 'मुफ़्त PDF टूल',
    h1Line1: 'आपकी PDF को चाहिए',
    h1Line2: 'सबसे नज़ाकत भरी देखभाल।',
    subtitle:
      'अपने दस्तावेज़ सीधे अपने ब्राउज़र में मर्ज करें, हस्ताक्षर करें, कंप्रेस करें और बदलें। किसी सर्वर पर कोई अपलोड नहीं, कोई इंतज़ार नहीं, कोई निशान नहीं।',
    ctaExplore: 'टूल देखें',
    ctaHow: 'यह कैसे संभव है?',
    stats: {
      tools: 'PDF टूल्स',
      noUpload: 'फ़ाइल ऑनलाइन भेजी गई',
      noAccount: 'खाते की ज़रूरत',
    },
    toolsSection: {
      eyebrow: 'पूरा सेट',
      title: 'एक कार्यशाला, सारे टूल।',
      seeAll: 'सब देखें',
    },
    pillarsSection: {
      eyebrow: 'VellumPDF क्यों',
      title: 'प्रीमियम कोई पैसे वाला विकल्प नहीं है। यह एक शर्त है।',
    },
    pillars: [
      {
        title: 'पूर्ण गोपनीयता',
        body: 'आपकी फ़ाइलें आपके डिवाइस से कभी बाहर नहीं जातीं। प्रोसेसिंग आपके ब्राउज़र में होती है — ऐसा कोई सर्वर है ही नहीं जहाँ आपके दस्तावेज़ पड़े रह सकें।',
      },
      {
        title: 'तुरंत रफ़्तार',
        body: 'न अपलोड, न कतार, न “आपकी फ़ाइल प्रोसेस हो रही है”। 50 MB की PDF आपकी मशीन की रफ़्तार से मर्ज हो जाती है।',
      },
      {
        title: 'बिना किसी भटकाव के',
        body: 'न कोई विज्ञापन, न कुकी बैनर, न खाता। एक टूल, एक काम, एक नतीजा — सावधानी से बने इंटरफ़ेस में।',
      },
    ],
    comparisonSection: {
      eyebrow: 'ऑनलाइन PDF सूट के मुक़ाबले VellumPDF',
      title: 'फ़र्क जल्दी दिख जाता है।',
      criteriaHeader: 'मापदंड',
      vellumHeader: 'VellumPDF',
      othersHeader: 'सामान्य ऑनलाइन सूट',
    },
    comparisonRows: [
      { label: 'आपकी फ़ाइलें आपके डिवाइस पर रहती हैं', vellum: true, others: false },
      { label: 'बिना खाते के चलता है', vellum: true, others: false },
      { label: 'बिना विज्ञापन और ट्रैकर के', vellum: true, others: false },
      { label: 'अपलोड का समय', vellum: 'कोई नहीं', others: 'आपके कनेक्शन पर निर्भर' },
      {
        label: 'आकार की सीमा',
        vellum: 'आपकी मशीन की मेमोरी',
        others: 'मुफ़्त में अक्सर ≈ 20 MB',
      },
    ],
    finalCta: {
      title: 'आपकी अगली PDF इससे बेहतर की हक़दार है।',
      body: 'कोई टूल खोलें और खुद देखें: यह तुरंत है, निजी है, और ज़रूरी कामों के लिए मुफ़्त है।',
      button: 'अभी शुरू करें',
    },
  },
  ar: {
    badge: '100% محلي — لا تغادر ملفاتك جهازك أبدًا',
    h1Mots: 'أدوات PDF مجانية',
    h1Line1: 'ملفات PDF الخاصة بك تستحق',
    h1Line2: 'معاملة بأقصى العناية.',
    subtitle:
      'ادمج مستنداتك ووقّعها واضغطها وحوّلها مباشرة داخل متصفحك. بلا إرسال إلى خادم، وبلا انتظار، وبلا أثر.',
    ctaExplore: 'استكشف الأدوات',
    ctaHow: 'كيف يكون ذلك ممكنًا؟',
    stats: {
      tools: 'أدوات PDF',
      noUpload: 'ملف يُرسل عبر الإنترنت',
      noAccount: 'حساب مطلوب',
    },
    toolsSection: {
      eyebrow: 'المجموعة الكاملة',
      title: 'ورشة واحدة، وكل الأدوات.',
      seeAll: 'عرض الكل',
    },
    pillarsSection: {
      eyebrow: 'لماذا VellumPDF',
      title: 'الجودة الرفيعة ليست خيارًا مدفوعًا. إنها معيار.',
    },
    pillars: [
      {
        title: 'خصوصية مطلقة',
        body: 'لا تغادر ملفاتك جهازك أبدًا. تجري المعالجة داخل متصفحك — ولا يوجد أي خادم قد تبقى فيه مستنداتك.',
      },
      {
        title: 'سرعة فورية',
        body: 'لا رفع، ولا طابور انتظار، ولا عبارة «ملفك قيد المعالجة». يُدمج ملف PDF حجمه 50 م.ب بسرعة جهازك.',
      },
      {
        title: 'بلا مشتتات',
        body: 'لا إعلانات، ولا شريط ملفات تعريف الارتباط، ولا حساب مطلوب. أداة واحدة، ومهمة واحدة، ونتيجة واحدة — في واجهة صُمّمت بعناية.',
      },
    ],
    comparisonSection: {
      eyebrow: 'VellumPDF في مواجهة حزم PDF عبر الإنترنت',
      title: 'الفرق يُرى سريعًا.',
      criteriaHeader: 'المعيار',
      vellumHeader: 'VellumPDF',
      othersHeader: 'الحزم التقليدية عبر الإنترنت',
    },
    comparisonRows: [
      { label: 'تبقى ملفاتك على جهازك', vellum: true, others: false },
      { label: 'يعمل بلا حساب', vellum: true, others: false },
      { label: 'بلا إعلانات ولا متتبعات', vellum: true, others: false },
      { label: 'مدة الرفع', vellum: 'لا شيء', others: 'بحسب اتصالك' },
      {
        label: 'حد الحجم',
        vellum: 'ذاكرة جهازك',
        others: 'غالبًا نحو 20 م.ب في النسخة المجانية',
      },
    ],
    finalCta: {
      title: 'ملفك التالي من نوع PDF يستحق الأفضل.',
      body: 'افتح أداة وسترى بنفسك: إنها فورية، وخاصة، ومجانية في الأساس.',
      button: 'ابدأ الآن',
    },
  },
  th: {
    badge: 'ประมวลผลในเครื่อง 100% ไฟล์ของคุณไม่เคยออกจากอุปกรณ์',
    h1Mots: 'เครื่องมือ PDF ฟรี',
    h1Line1: 'PDF ของคุณสมควรได้รับ',
    h1Line2: 'การดูแลอย่างทะนุถนอม',
    subtitle:
      'รวม ลงนาม บีบอัด และแปลงเอกสารของคุณได้โดยตรงในเบราว์เซอร์ ไม่ต้องส่งไปยังเซิร์ฟเวอร์ ไม่ต้องรอ ไม่ทิ้งร่องรอย',
    ctaExplore: 'ดูเครื่องมือทั้งหมด',
    ctaHow: 'ทำได้อย่างไร',
    stats: {
      tools: 'เครื่องมือ PDF',
      noUpload: 'ไฟล์ที่ส่งออนไลน์',
      noAccount: 'บัญชีที่ต้องมี',
    },
    toolsSection: {
      eyebrow: 'ชุดเครื่องมือครบครัน',
      title: 'หนึ่งโรงงาน ครบทุกเครื่องมือ',
      seeAll: 'ดูทั้งหมด',
    },
    pillarsSection: {
      eyebrow: 'ทำไมต้อง VellumPDF',
      title: 'ความพรีเมียมไม่ใช่ตัวเลือกที่ต้องจ่ายเงิน แต่เป็นมาตรฐานที่เรายึดถือ',
    },
    pillars: [
      {
        title: 'ความเป็นส่วนตัวสูงสุด',
        body: 'ไฟล์ของคุณไม่เคยออกจากอุปกรณ์ การประมวลผลเกิดขึ้นในเบราว์เซอร์ของคุณ ไม่มีเซิร์ฟเวอร์ที่เอกสารของคุณจะไปตกค้างอยู่',
      },
      {
        title: 'เร็วทันใจ',
        body: 'ไม่มีการอัปโหลด ไม่มีคิว ไม่มีข้อความ “ไฟล์ของคุณกำลังถูกประมวลผล” PDF ขนาด 50 MB รวมกันได้ด้วยความเร็วของเครื่องคุณ',
      },
      {
        title: 'ไม่มีสิ่งรบกวน',
        body: 'ไม่มีโฆษณา ไม่มีแบนเนอร์คุกกี้ ไม่ต้องมีบัญชี หนึ่งเครื่องมือ หนึ่งงาน หนึ่งผลลัพธ์ ในหน้าตาที่ออกแบบมาอย่างประณีต',
      },
    ],
    comparisonSection: {
      eyebrow: 'VellumPDF เทียบกับชุดเครื่องมือ PDF ออนไลน์',
      title: 'ความต่างเห็นได้ทันที',
      criteriaHeader: 'เกณฑ์',
      vellumHeader: 'VellumPDF',
      othersHeader: 'ชุดเครื่องมือออนไลน์ทั่วไป',
    },
    comparisonRows: [
      { label: 'ไฟล์ของคุณอยู่บนอุปกรณ์ของคุณ', vellum: true, others: false },
      { label: 'ใช้งานได้โดยไม่ต้องมีบัญชี', vellum: true, others: false },
      { label: 'ไม่มีโฆษณาและตัวติดตาม', vellum: true, others: false },
      { label: 'เวลาอัปโหลด', vellum: 'ไม่มี', others: 'ขึ้นอยู่กับการเชื่อมต่อของคุณ' },
      {
        label: 'ขีดจำกัดขนาด',
        vellum: 'หน่วยความจำของเครื่องคุณ',
        others: 'มักประมาณ 20 MB ในแบบฟรี',
      },
    ],
    finalCta: {
      title: 'PDF ฉบับต่อไปของคุณสมควรได้รับสิ่งที่ดีกว่า',
      body: 'เปิดเครื่องมือแล้วลองดู ทันที เป็นส่วนตัว และส่วนใหญ่ใช้ฟรี',
      button: 'เริ่มเลย',
    },
  },
  ja: {
    badge: '100％ローカル — ファイルがお使いのデバイスの外に出ることはありません',
    h1Mots: '無料のPDFツール',
    h1Line1: 'あなたのPDFには、',
    h1Line2: '上質な扱いを。',
    subtitle:
      'ドキュメントの結合、署名、圧縮、変換を、ブラウザー上でそのまま行えます。サーバーへの送信も、待ち時間も、痕跡もありません。',
    ctaExplore: 'ツールを見る',
    ctaHow: 'どうして可能なのですか？',
    stats: {
      tools: 'PDFツール',
      noUpload: 'オンラインにアップロードされたファイル',
      noAccount: '必要なアカウント',
    },
    toolsSection: {
      eyebrow: 'フルセット',
      title: '1つの工房に、すべての道具。',
      seeAll: 'すべて見る',
    },
    pillarsSection: {
      eyebrow: 'VellumPDFを選ぶ理由',
      title: '上質さは、有料のオプションではありません。当たり前の基準です。',
    },
    pillars: [
      {
        title: '徹底した機密保持',
        body: 'ファイルがお使いのデバイスの外に出ることはありません。処理はブラウザー内で行われます。ドキュメントが残りうるサーバーは、存在しません。',
      },
      {
        title: '待たせない速さ',
        body: 'アップロードも、順番待ちも、「ファイルを処理しています」の表示もありません。50 MBのPDFも、お使いのパソコンの速さで結合されます。',
      },
      {
        title: '邪魔のない画面',
        body: '広告も、Cookieの通知も、必須のアカウントもありません。1つのツールで、1つの作業、1つの結果。細部まで丁寧に作られた画面です。',
      },
    ],
    comparisonSection: {
      eyebrow: 'VellumPDFとオンラインのPDFサービスの比較',
      title: '違いは、ひと目でわかります。',
      criteriaHeader: '項目',
      vellumHeader: 'VellumPDF',
      othersHeader: '一般的なオンラインサービス',
    },
    comparisonRows: [
      { label: 'ファイルがお使いのデバイスに残る', vellum: true, others: false },
      { label: 'アカウントなしで使える', vellum: true, others: false },
      { label: '広告もトラッカーもない', vellum: true, others: false },
      { label: 'アップロード時間', vellum: 'なし', others: 'お使いの回線しだい' },
      {
        label: 'サイズの上限',
        vellum: 'お使いのパソコンのメモリ',
        others: '無料プランでは約20 MBであることが多い',
      },
    ],
    finalCta: {
      title: 'あなたの次のPDFには、もっと良いものを。',
      body: 'ツールを1つ開いて、確かめてください。すぐに使えて、プライベートで、基本の機能は無料です。',
      button: '今すぐ始める',
    },
  },
  uk: {
    badge: '100 % локально: Ваші файли ніколи не залишають Вашого пристрою',
    h1Mots: 'Безкоштовні інструменти PDF',
    h1Line1: 'Ваші PDF заслуговують',
    h1Line2: 'на білі рукавички.',
    subtitle:
      'Обʼєднуйте, підписуйте, стискайте та конвертуйте документи прямо в браузері. Без надсилання на сервер, без очікування, без слідів.',
    ctaExplore: 'Переглянути інструменти',
    ctaHow: 'Як це можливо?',
    stats: {
      tools: 'PDF-інструментів',
      noUpload: 'файлів надіслано в інтернет',
      noAccount: 'облікових записів потрібно',
    },
    toolsSection: {
      eyebrow: 'Повний набір',
      title: 'Одна майстерня, усі інструменти.',
      seeAll: 'Переглянути все',
    },
    pillarsSection: {
      eyebrow: 'Чому VellumPDF',
      title: 'Преміум — це не платна опція. Це вимога.',
    },
    pillars: [
      {
        title: 'Абсолютна конфіденційність',
        body: 'Ваші файли ніколи не залишають Вашого пристрою. Обробка відбувається у Вашому браузері: немає жодного сервера, на якому могли б залишитися Ваші документи.',
      },
      {
        title: 'Миттєва швидкість',
        body: 'Без завантаження, без черги, без «Ваш файл обробляється». PDF на 50 МБ обʼєднується зі швидкістю Вашого компʼютера.',
      },
      {
        title: 'Без відволікань',
        body: 'Без реклами, без повідомлень про cookie, без обовʼязкового облікового запису. Один інструмент, одне завдання, один результат, в інтерфейсі, продуманому до дрібниць.',
      },
    ],
    comparisonSection: {
      eyebrow: 'VellumPDF у порівнянні з онлайн-наборами PDF-інструментів',
      title: 'Різниця впадає в око.',
      criteriaHeader: 'Критерій',
      vellumHeader: 'VellumPDF',
      othersHeader: 'Звичайні онлайн-набори',
    },
    comparisonRows: [
      { label: 'Ваші файли залишаються на Вашому пристрої', vellum: true, others: false },
      { label: 'Працює без облікового запису', vellum: true, others: false },
      { label: 'Без реклами та трекерів', vellum: true, others: false },
      { label: 'Час завантаження', vellum: 'Жодного', others: 'Залежить від Вашого зʼєднання' },
      {
        label: 'Обмеження розміру',
        vellum: 'Памʼять Вашого компʼютера',
        others: 'часто ≈ 20 МБ у безкоштовному плані',
      },
    ],
    finalCta: {
      title: 'Ваш наступний PDF заслуговує на краще.',
      body: 'Відкрийте інструмент і переконайтеся: це миттєво, приватно й безкоштовно в головному.',
      button: 'Почати зараз',
    },
  },
  ko: {
    badge: '100 % 로컬 — 파일은 기기 밖으로 나가지 않습니다',
    h1Mots: '무료 PDF 도구',
    h1Line1: 'PDF를 다루는 손길에는',
    h1Line2: '흰 장갑이 어울립니다.',
    subtitle:
      '문서를 브라우저에서 바로 병합하고, 서명하고, 압축하고, 변환하세요. 서버로 전송하지 않고, 기다림도, 흔적도 없습니다.',
    ctaExplore: '도구 둘러보기',
    ctaHow: '어떻게 가능한가요?',
    stats: {
      tools: 'PDF 도구',
      noUpload: '온라인으로 전송된 파일',
      noAccount: '필요한 계정',
    },
    toolsSection: {
      eyebrow: '완전한 도구 모음',
      title: '하나의 작업실, 모든 도구.',
      seeAll: '모두 보기',
    },
    pillarsSection: {
      eyebrow: 'VellumPDF를 쓰는 이유',
      title: '프리미엄은 유료 옵션이 아닙니다. 기본 요건입니다.',
    },
    pillars: [
      {
        title: '완전한 기밀성',
        body: '파일은 기기 밖으로 나가지 않습니다. 처리는 브라우저에서 이루어지므로 문서가 머무를 수 있는 서버가 아예 없습니다.',
      },
      {
        title: '즉각적인 속도',
        body: '업로드도, 대기열도, 「파일을 처리하는 중입니다」라는 안내도 없습니다. 50 MB짜리 PDF도 컴퓨터의 속도로 병합됩니다.',
      },
      {
        title: '방해 요소 없음',
        body: '광고도, 쿠키 안내도, 필수 계정도 없습니다. 도구 하나, 작업 하나, 결과 하나를 세부까지 다듬은 인터페이스에서 제공합니다.',
      },
    ],
    comparisonSection: {
      eyebrow: '온라인 PDF 도구 모음과 비교한 VellumPDF',
      title: '차이가 한눈에 보입니다.',
      criteriaHeader: '기준',
      vellumHeader: 'VellumPDF',
      othersHeader: '일반적인 온라인 도구',
    },
    comparisonRows: [
      { label: '파일이 기기에 머무름', vellum: true, others: false },
      { label: '계정 없이 작동', vellum: true, others: false },
      { label: '광고와 추적기 없음', vellum: true, others: false },
      { label: '업로드 시간', vellum: '없음', others: '연결 상태에 따라 다름' },
      {
        label: '크기 제한',
        vellum: '컴퓨터의 메모리',
        others: '무료 플랜에서는 약 20 MB인 경우가 많음',
      },
    ],
    finalCta: {
      title: '다음 PDF에는 더 나은 도구가 어울립니다.',
      body: '도구를 열어 직접 확인해 보세요. 즉시 실행되고, 비공개이며, 핵심 기능은 무료입니다.',
      button: '지금 시작하기',
    },
  },
  ru: {
    badge: '100 % локально — ваши файлы никогда не покидают ваше устройство',
    h1Mots: 'Бесплатные инструменты PDF',
    h1Line1: 'ваши PDF достойны',
    h1Line2: 'белых перчаток.',
    subtitle:
      'Объединяйте, подписывайте, сжимайте и преобразуйте документы прямо в браузере. Никакой отправки на сервер, никакого ожидания, никаких следов.',
    ctaExplore: 'Посмотреть инструменты',
    ctaHow: 'Как это возможно?',
    stats: {
      tools: 'инструментов для PDF',
      noUpload: 'файлов отправлено в сеть',
      noAccount: 'аккаунтов для создания',
    },
    toolsSection: {
      eyebrow: 'Полный набор',
      title: 'Одна мастерская, все инструменты.',
      seeAll: 'Показать все',
    },
    pillarsSection: {
      eyebrow: 'Почему VellumPDF',
      title: 'Высокое качество — не платная опция. Это требование.',
    },
    pillars: [
      {
        title: 'Абсолютная конфиденциальность',
        body: 'ваши файлы никогда не покидают ваше устройство. Обработка идёт в вашем браузере — нет ни одного сервера, на котором могли бы оказаться ваши документы.',
      },
      {
        title: 'Мгновенная скорость',
        body: 'Без загрузки, без очереди, без «ваш файл обрабатывается». PDF размером 50 МБ объединяется со скоростью вашего компьютера.',
      },
      {
        title: 'Ничего лишнего',
        body: 'Никакой рекламы, никаких баннеров с cookie, никаких аккаунтов. Один инструмент, одна задача, один результат — в аккуратно продуманном интерфейсе.',
      },
    ],
    comparisonSection: {
      eyebrow: 'VellumPDF в сравнении с онлайн-сервисами для PDF',
      title: 'Разница заметна сразу.',
      criteriaHeader: 'Критерий',
      vellumHeader: 'VellumPDF',
      othersHeader: 'Обычные онлайн-сервисы',
    },
    comparisonRows: [
      { label: 'ваши файлы остаются на вашем устройстве', vellum: true, others: false },
      { label: 'Работает без аккаунта', vellum: true, others: false },
      { label: 'Без рекламы и трекеров', vellum: true, others: false },
      { label: 'Время загрузки на сервер', vellum: 'Нет', others: 'Зависит от вашего соединения' },
      {
        label: 'Ограничение размера',
        vellum: 'Память вашего компьютера',
        others: 'часто ≈ 20 МБ в бесплатной версии',
      },
    ],
    finalCta: {
      title: 'ваш следующий PDF заслуживает лучшего.',
      body: 'Откройте инструмент и убедитесь сами: это мгновенно, это приватно, и в основном это бесплатно.',
      button: 'Начать сейчас',
    },
  },
  zh: {
    badge: '100% 本地——您的文件始终不会离开您的设备',
    h1Mots: '免费 PDF 工具',
    h1Line1: '您的 PDF 值得',
    h1Line2: '戴上白手套来对待。',
    subtitle:
      '直接在浏览器中合并、签名、压缩和转换您的文档。不上传到服务器，无需等待，不留任何痕迹。',
    ctaExplore: '浏览工具',
    ctaHow: '这是如何做到的？',
    stats: {
      tools: '个 PDF 工具',
      noUpload: '个文件上传到网上',
      noAccount: '个需要创建的账号',
    },
    toolsSection: {
      eyebrow: '完整套件',
      title: '一个工坊，全部工具。',
      seeAll: '查看全部',
    },
    pillarsSection: {
      eyebrow: '为什么选择 VellumPDF',
      title: '高品质不是付费的选项，而是一项要求。',
    },
    pillars: [
      {
        title: '绝对的隐私',
        body: '您的文件始终不会离开您的设备。处理在您的浏览器中进行——不存在任何会让您的文档滞留的服务器。',
      },
      {
        title: '即时的速度',
        body: '没有上传，没有排队，也没有“您的文件正在处理中”。一个 50 MB 的 PDF，合并的速度取决于您自己的电脑。',
      },
      {
        title: '没有干扰',
        body: '没有广告，没有 Cookie 横幅，无需账号。一个工具，一项任务，一个结果——在一个精心设计的界面中完成。',
      },
    ],
    comparisonSection: {
      eyebrow: 'VellumPDF 与在线 PDF 套件的对比',
      title: '差别一目了然。',
      criteriaHeader: '对比项',
      vellumHeader: 'VellumPDF',
      othersHeader: '传统在线套件',
    },
    comparisonRows: [
      { label: '您的文件留在您的设备上', vellum: true, others: false },
      { label: '无需账号即可使用', vellum: true, others: false },
      { label: '没有广告和追踪器', vellum: true, others: false },
      { label: '上传时间', vellum: '无', others: '取决于您的网络' },
      {
        label: '大小限制',
        vellum: '取决于您电脑的内存',
        others: '免费版通常约 20 MB',
      },
    ],
    finalCta: {
      title: '您的下一个 PDF，值得更好的对待。',
      body: '打开一个工具，亲自体验：即时、私密，而且大部分功能免费。',
      button: '立即开始',
    },
  },
  pl: {
    badge: '100% lokalnie — Twoje pliki nigdy nie opuszczają Twojego urządzenia',
    h1Mots: 'Darmowe narzędzia PDF',
    h1Line1: 'Twoje pliki PDF zasługują na',
    h1Line2: 'białe rękawiczki.',
    subtitle:
      'Łącz, podpisuj, kompresuj i konwertuj swoje dokumenty bezpośrednio w przeglądarce. Bez wysyłania na serwer, bez czekania, bez śladu.',
    ctaExplore: 'Poznaj narzędzia',
    ctaHow: 'Jak to możliwe?',
    stats: {
      tools: 'narzędzi PDF',
      noUpload: 'plików wysłanych do sieci',
      noAccount: 'kont do założenia',
    },
    toolsSection: {
      eyebrow: 'Kompletny pakiet',
      title: 'Jeden warsztat, wszystkie narzędzia.',
      seeAll: 'Zobacz wszystko',
    },
    pillarsSection: {
      eyebrow: 'Dlaczego VellumPDF',
      title: 'Jakość premium to nie płatna opcja. To wymóg.',
    },
    pillars: [
      {
        title: 'Absolutna poufność',
        body: 'Twoje pliki nigdy nie opuszczają Twojego urządzenia. Przetwarzanie odbywa się w Twojej przeglądarce: nie istnieje żaden serwer, na którym Twoje dokumenty mogłyby zostać.',
      },
      {
        title: 'Natychmiastowa szybkość',
        body: 'Bez przesyłania, bez kolejki, bez „Twój plik jest przetwarzany”. Plik PDF o wadze 50 MB zostaje połączony z prędkością Twojego komputera.',
      },
      {
        title: 'Bez rozpraszaczy',
        body: 'Bez reklam, bez baneru o ciasteczkach, bez obowiązkowego konta. Jedno narzędzie, jedno zadanie, jeden wynik, w interfejsie dopracowanym w szczegółach.',
      },
    ],
    comparisonSection: {
      eyebrow: 'VellumPDF kontra zwykłe pakiety PDF online',
      title: 'Różnica rzuca się w oczy.',
      criteriaHeader: 'Kryterium',
      vellumHeader: 'VellumPDF',
      othersHeader: 'Zwykłe pakiety online',
    },
    comparisonRows: [
      { label: 'Twoje pliki zostają na Twoim urządzeniu', vellum: true, others: false },
      { label: 'Działa bez konta', vellum: true, others: false },
      { label: 'Bez reklam i trackerów', vellum: true, others: false },
      { label: 'Czas przesyłania', vellum: 'Brak', others: 'Zależy od Twojego łącza' },
      {
        label: 'Limit rozmiaru',
        vellum: 'Pamięć Twojego komputera',
        others: 'często ≈ 20 MB w planie darmowym',
      },
    ],
    finalCta: {
      title: 'Twój następny plik PDF zasługuje na coś lepszego.',
      body: 'Otwórz narzędzie i przekonaj się: to natychmiastowe, prywatne i darmowe w zakresie podstawowym.',
      button: 'Zacznij teraz',
    },
  },
  tr: {
    badge: '%100 yerel — dosyalarınız cihazınızdan asla çıkmaz',
    h1Mots: 'Ücretsiz PDF araçları',
    h1Line1: 'PDF’leriniz',
    h1Line2: 'en özenli eli hak eder.',
    subtitle:
      'Belgelerinizi doğrudan tarayıcınızda birleştirin, imzalayın, sıkıştırın ve dönüştürün. Sunucuya gönderim yok, bekleme yok, iz yok.',
    ctaExplore: 'Araçları keşfet',
    ctaHow: 'Bu nasıl mümkün?',
    stats: {
      tools: 'PDF aracı',
      noUpload: 'çevrimiçi gönderilen dosya',
      noAccount: 'gereken hesap',
    },
    toolsSection: {
      eyebrow: 'Eksiksiz paket',
      title: 'Bir atölye, bütün araçlar.',
      seeAll: 'Hepsini gör',
    },
    pillarsSection: {
      eyebrow: 'VellumPDF neden',
      title: 'Premium ücretli bir seçenek değil. Bir gerekliliktir.',
    },
    pillars: [
      {
        title: 'Mutlak gizlilik',
        body: 'Dosyalarınız cihazınızdan asla çıkmaz. İşlem tarayıcınızda gerçekleşir: belgelerinizin kalabileceği hiçbir sunucu yoktur.',
      },
      {
        title: 'Anlık hız',
        body: 'Yükleme yok, sıra bekleme yok, «dosyanız işleniyor» yok. 50 MB’lık bir PDF, bilgisayarınızın hızında birleştirilir.',
      },
      {
        title: 'Dikkat dağıtan hiçbir şey yok',
        body: 'Reklam yok, çerez uyarısı yok, zorunlu hesap yok. Bir araç, bir görev, bir sonuç, her ayrıntısı düşünülmüş bir arayüzde.',
      },
    ],
    comparisonSection: {
      eyebrow: 'VellumPDF ile çevrimiçi PDF paketleri karşı karşıya',
      title: 'Fark gözle görülür.',
      criteriaHeader: 'Kriter',
      vellumHeader: 'VellumPDF',
      othersHeader: 'Yaygın çevrimiçi paketler',
    },
    comparisonRows: [
      { label: 'Dosyalarınız cihazınızda kalır', vellum: true, others: false },
      { label: 'Hesap olmadan çalışır', vellum: true, others: false },
      { label: 'Reklam veya izleyici yok', vellum: true, others: false },
      { label: 'Yükleme süresi', vellum: 'Yok', others: 'Bağlantınıza bağlı' },
      {
        label: 'Boyut sınırı',
        vellum: 'Bilgisayarınızın belleği',
        others: 'ücretsiz planda genellikle ≈ 20 MB',
      },
    ],
    finalCta: {
      title: 'Bir sonraki PDF’iniz daha iyisini hak ediyor.',
      body: 'Bir aracı açın ve görün: anında, gizli ve temelde ücretsiz.',
      button: 'Şimdi başla',
    },
  },
  id: {
    badge: '100 % lokal — berkas Anda tidak pernah meninggalkan perangkat Anda',
    h1Mots: 'Alat PDF gratis',
    h1Line1: 'PDF Anda layak mendapatkan',
    h1Line2: 'perlakuan istimewa.',
    subtitle:
      'Gabungkan, tandatangani, kompres, dan konversi dokumen Anda langsung di peramban. Tanpa mengirim ke server, tanpa menunggu, tanpa jejak.',
    ctaExplore: 'Jelajahi alat-alatnya',
    ctaHow: 'Bagaimana ini bisa terjadi?',
    stats: {
      tools: 'alat PDF',
      noUpload: 'berkas dikirim daring',
      noAccount: 'akun diperlukan',
    },
    toolsSection: {
      eyebrow: 'Paket lengkap',
      title: 'Satu bengkel, semua alat.',
      seeAll: 'Lihat semua',
    },
    pillarsSection: {
      eyebrow: 'Mengapa VellumPDF',
      title: 'Premium bukan pilihan berbayar. Ini sebuah keharusan.',
    },
    pillars: [
      {
        title: 'Kerahasiaan mutlak',
        body: 'Berkas Anda tidak pernah meninggalkan perangkat Anda. Pemrosesan terjadi di peramban Anda: tidak ada server tempat dokumen Anda bisa tertinggal.',
      },
      {
        title: 'Kecepatan instan',
        body: 'Tanpa unggah, tanpa antrean, tanpa «berkas Anda sedang diproses». PDF 50 MB digabungkan secepat komputer Anda.',
      },
      {
        title: 'Tanpa gangguan',
        body: 'Tanpa iklan, tanpa peringatan cookie, tanpa akun wajib. Satu alat, satu tugas, satu hasil, dalam antarmuka yang diperhatikan hingga detail.',
      },
    ],
    comparisonSection: {
      eyebrow: 'VellumPDF dibandingkan paket PDF daring',
      title: 'Perbedaannya langsung terlihat.',
      criteriaHeader: 'Kriteria',
      vellumHeader: 'VellumPDF',
      othersHeader: 'Paket daring umum',
    },
    comparisonRows: [
      { label: 'Berkas Anda tetap di perangkat Anda', vellum: true, others: false },
      { label: 'Berfungsi tanpa akun', vellum: true, others: false },
      { label: 'Tanpa iklan maupun pelacak', vellum: true, others: false },
      { label: 'Waktu unggah', vellum: 'Tidak ada', others: 'Tergantung koneksi Anda' },
      {
        label: 'Batas ukuran',
        vellum: 'Memori komputer Anda',
        others: 'seringkali ≈ 20 MB pada paket gratis',
      },
    ],
    finalCta: {
      title: 'PDF Anda berikutnya layak mendapatkan sesuatu yang lebih baik.',
      body: 'Buka sebuah alat dan buktikan sendiri: instan, privat, dan gratis untuk fungsi utamanya.',
      button: 'Mulai sekarang',
    },
  },
  nl: {
    badge: '100% lokaal — uw bestanden verlaten nooit uw apparaat',
    h1Mots: 'Gratis PDF-tools',
    h1Line1: 'Uw PDF’s verdienen',
    h1Line2: 'fluwelen handschoenen.',
    subtitle:
      'Voeg samen, onderteken, comprimeer en converteer uw documenten rechtstreeks in uw browser. Geen server-upload, geen wachttijd, geen sporen.',
    ctaExplore: 'Ontdek de tools',
    ctaHow: 'Hoe kan dat?',
    stats: {
      tools: 'PDF-tools',
      noUpload: 'bestanden online verzonden',
      noAccount: 'accounts vereist',
    },
    toolsSection: {
      eyebrow: 'De volledige suite',
      title: 'Eén werkplaats, alle tools.',
      seeAll: 'Alles bekijken',
    },
    pillarsSection: {
      eyebrow: 'Waarom VellumPDF',
      title: 'Premium is geen betaalde optie. Het is een vereiste.',
    },
    pillars: [
      {
        title: 'Absolute vertrouwelijkheid',
        body: 'Uw bestanden verlaten nooit uw apparaat. De verwerking gebeurt in uw browser — er is geen server waar uw documenten zouden kunnen blijven hangen.',
      },
      {
        title: 'Onmiddellijke snelheid',
        body: 'Geen upload, geen wachtrij, geen «uw bestand wordt verwerkt». Een PDF van 50 MB wordt samengevoegd op de snelheid van uw eigen apparaat.',
      },
      {
        title: 'Zonder afleiding',
        body: 'Geen advertenties, geen cookiebanner, geen account vereist. Eén tool, één taak, één resultaat — in een interface die met zorg is ontworpen.',
      },
    ],
    comparisonSection: {
      eyebrow: 'VellumPDF versus online PDF-suites',
      title: 'Het verschil is meteen zichtbaar.',
      criteriaHeader: 'Criterium',
      vellumHeader: 'VellumPDF',
      othersHeader: 'Klassieke online suites',
    },
    comparisonRows: [
      { label: 'Uw bestanden blijven op uw apparaat', vellum: true, others: false },
      { label: 'Werkt zonder account', vellum: true, others: false },
      { label: 'Zonder advertenties of trackers', vellum: true, others: false },
      { label: 'Uploadtijd', vellum: 'Geen', others: 'Afhankelijk van uw verbinding' },
      {
        label: 'Groottelimiet',
        vellum: 'Het geheugen van uw apparaat',
        others: 'vaak ≈ 20 MB in de gratis versie',
      },
    ],
    finalCta: {
      title: 'Uw volgende PDF verdient beter.',
      body: 'Open een tool en zie het zelf: het is meteen, het is privé, en het is gratis waar het telt.',
      button: 'Nu beginnen',
    },
  },
  vi: {
    badge: '100% cục bộ — tệp của bạn không bao giờ rời khỏi thiết bị',
    h1Mots: 'Công cụ PDF miễn phí',
    h1Line1: 'PDF của bạn xứng đáng',
    h1Line2: 'được nâng niu tối đa.',
    subtitle:
      'Gộp, ký, nén và chuyển đổi tài liệu ngay trong trình duyệt của bạn. Không gửi lên máy chủ, không chờ đợi, không để lại dấu vết.',
    ctaExplore: 'Khám phá các công cụ',
    ctaHow: 'Làm sao có thể làm được điều đó?',
    stats: {
      tools: 'công cụ PDF',
      noUpload: 'tệp được gửi lên mạng',
      noAccount: 'tài khoản cần thiết',
    },
    toolsSection: {
      eyebrow: 'Bộ công cụ đầy đủ',
      title: 'Một xưởng làm việc, đầy đủ công cụ.',
      seeAll: 'Xem tất cả',
    },
    pillarsSection: {
      eyebrow: 'Vì sao chọn VellumPDF',
      title: 'Cao cấp không phải là một lựa chọn trả phí. Đó là một yêu cầu bắt buộc.',
    },
    pillars: [
      {
        title: 'Bảo mật tuyệt đối',
        body: 'Tệp của bạn không bao giờ rời khỏi thiết bị. Việc xử lý diễn ra ngay trong trình duyệt của bạn — không có máy chủ nào mà tài liệu của bạn có thể lưu lại.',
      },
      {
        title: 'Tốc độ tức thì',
        body: 'Không tải lên, không xếp hàng chờ, không có thông báo « tệp đang được xử lý ». Một tệp PDF 50 MB được gộp nhanh như tốc độ của máy bạn.',
      },
      {
        title: 'Không phân tâm',
        body: 'Không quảng cáo, không thông báo cookie, không cần tài khoản. Một công cụ, một tác vụ, một kết quả — trong một giao diện được thiết kế tỉ mỉ.',
      },
    ],
    comparisonSection: {
      eyebrow: 'VellumPDF so với các bộ công cụ PDF trực tuyến',
      title: 'Sự khác biệt hiện rõ ngay lập tức.',
      criteriaHeader: 'Tiêu chí',
      vellumHeader: 'VellumPDF',
      othersHeader: 'Các bộ công cụ trực tuyến thông thường',
    },
    comparisonRows: [
      { label: 'Tệp của bạn ở lại trên thiết bị của bạn', vellum: true, others: false },
      { label: 'Hoạt động không cần tài khoản', vellum: true, others: false },
      { label: 'Không quảng cáo, không theo dõi', vellum: true, others: false },
      { label: 'Thời gian tải lên', vellum: 'Không có', others: 'Tùy theo kết nối của bạn' },
      {
        label: 'Giới hạn dung lượng',
        vellum: 'Bộ nhớ của máy bạn',
        others: 'thường ≈ 20 MB ở gói miễn phí',
      },
    ],
    finalCta: {
      title: 'PDF tiếp theo của bạn xứng đáng nhận được điều tốt hơn.',
      body: 'Hãy mở một công cụ và tự kiểm chứng: tức thì, riêng tư, và miễn phí cho những gì cốt yếu.',
      button: 'Bắt đầu ngay',
    },
  },
}

const pillarIcons = [Lock, Gauge, Sparkles]

export default function Home() {
  const { pathname } = useLocation()
  const lang = langFromPath(pathname)
  const t = content[lang]

  return (
    <>
      {/* Héro */}
      <section className="ink-texture relative overflow-hidden bg-ink-900">
        {/* Décor du bandeau : l'illustration vectorielle (HeroArt.tsx) rendue
            en image WebP au build (scripts/hero-raster.mjs). Le SVG en ligne
            coûtait plus d'une seconde de rastérisation aux machines sans GPU
            (dégradés et ombre floue à 2,6× de densité), et retardait d'autant
            la première peinture ; l'image pèse 5 à 22 Ko selon l'écran et se
            décode en quelques millisecondes. Le canvas 3D se pose par-dessus
            dès qu'il est prêt, comme avant. */}
        {/* Le décor est composé pour un texte à gauche (feuillets à droite,
            voile sombre à gauche). En arabe le texte passe à droite : la
            classe hero-decor retourne tout le bloc en miroir (index.css),
            sinon les feuillets recouvrent le titre et les chiffres. */}
        <div aria-hidden="true" className="hero-decor pointer-events-none absolute inset-0">
        <img
          src={heroSrc}
          srcSet={heroSrcSet}
          sizes={HERO_SIZES}
          width={1440}
          height={720}
          alt=""
          aria-hidden="true"
          decoding="async"
          fetchPriority="high"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
        />
        <Suspense fallback={null}>
          <HeroScene />
        </Suspense>
        {/* Le canvas 3D est opaque et se pose par-dessus le voile dessiné dans
            HeroArt : ce second voile, peint après lui, garde le texte lisible
            que la scène 3D soit chargée ou non. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full"
          style={{
            background:
              'linear-gradient(to right, rgba(13,36,26,0.97) 0%, rgba(13,36,26,0.82) 42%, rgba(13,36,26,0.18) 70%, rgba(13,36,26,0.05) 100%)',
          }}
        />
        </div>
        <div className="relative mx-auto w-full max-w-6xl px-4 py-20 md:py-28">
          {/* data-hero-texte : HeroScene mesure cette colonne pour garder les
              feuillets 3D à sa droite. */}
          <div data-hero-texte className="max-w-3xl">
            <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-gold-300/30 bg-gold-300/10 px-4 py-1.5 text-xs font-medium text-gold-300">
              <Lock className="size-3.5" />
              {t.badge}
            </p>
            {/* Le h1 porte la recherche visée (« Outils PDF gratuits », validé
                par Edem le 20.10.2026) ; la phrase de marque reste juste
                dessous, à la même place dans la hiérarchie visuelle. */}
            <h1 className="font-display text-4xl font-semibold leading-tight text-vellum-50 md:text-6xl">
              {t.h1Mots}
            </h1>
            {/* Deux lignes, comme avant le 20.10.2026 : sur une seule, la phrase
                s'étendait jusque sous les feuillets du décor. */}
            <p className="mt-3 font-display text-2xl font-semibold leading-snug text-gold-300 md:text-4xl">
              {t.h1Line1}
              <br className="max-md:hidden" /> {t.h1Line2}
            </p>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-vellum-300">
              {t.subtitle}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <LinkButton to={withLang('/outils', lang)} variant="gold">
                {t.ctaExplore}
              </LinkButton>
              <LinkButton
                to={withLang('/confidentialite', lang)}
                variant="ghost"
                className="!border-vellum-50/20 !text-vellum-50 hover:!bg-vellum-50/10"
              >
                {t.ctaHow}
              </LinkButton>
            </div>
            <div className="mt-12 flex flex-wrap gap-x-10 gap-y-4 text-sm text-vellum-400">
              <span>
                {/* Compté depuis la source, jamais écrit en dur : c'est ce
                    chiffre-là qui traînait à 23 alors que la suite en comptait
                    déjà 33. */}
                <strong className="font-display text-2xl font-semibold text-vellum-50">
                  {tools.length}
                </strong>
                &nbsp;{t.stats.tools}
              </span>
              <span>
                <strong className="font-display text-2xl font-semibold text-vellum-50">0</strong>
                &nbsp;{t.stats.noUpload}
              </span>
              <span>
                <strong className="font-display text-2xl font-semibold text-vellum-50">0</strong>
                &nbsp;{t.stats.noAccount}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Outils */}
      <section className="mx-auto w-full max-w-6xl px-4 py-16 md:py-24">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <SectionEyebrow>{t.toolsSection.eyebrow}</SectionEyebrow>
            <SectionTitle>{t.toolsSection.title}</SectionTitle>
          </div>
          <LinkButton to={withLang('/outils', lang)} variant="ghost">
            {t.toolsSection.seeAll}
          </LinkButton>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {tools.slice(0, 8).map((tool) => (
            <ToolCard key={tool.slug} tool={tool} lang={lang} />
          ))}
        </div>
      </section>

      {/* Piliers */}
      <section className="border-y border-ink-900/8 bg-vellum-100/60">
        <div className="mx-auto w-full max-w-6xl px-4 py-16 md:py-24">
          <div className="mb-12 max-w-2xl">
            <SectionEyebrow>{t.pillarsSection.eyebrow}</SectionEyebrow>
            <SectionTitle>{t.pillarsSection.title}</SectionTitle>
          </div>
          <div className="grid gap-8 md:grid-cols-3">
            {t.pillars.map((p, i) => {
              const Icon = pillarIcons[i]
              return (
                <div key={p.title}>
                  <span className="mb-4 flex size-12 items-center justify-center rounded-2xl bg-ink-900 text-gold-300 shadow-card">
                    <Icon className="size-5" />
                  </span>
                  <h3 className="font-display text-xl font-semibold text-ink-900">
                    {p.title}
                  </h3>
                  <p className="mt-2 leading-relaxed text-ink-500">{p.body}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Comparaison */}
      <section className="mx-auto w-full max-w-4xl px-4 py-16 md:py-24">
        <div className="mb-10 text-center">
          <SectionEyebrow>{t.comparisonSection.eyebrow}</SectionEyebrow>
          <SectionTitle>{t.comparisonSection.title}</SectionTitle>
        </div>
        <div className="overflow-x-auto rounded-3xl bg-white shadow-card">
          <table className="w-full min-w-[520px] text-sm">
            <thead>
              <tr className="border-b border-ink-900/8 text-left">
                <th className="px-6 py-4 font-medium text-ink-500">
                  <span className="sr-only">{t.comparisonSection.criteriaHeader}</span>
                </th>
                <th className="px-6 py-4 font-display text-base font-semibold text-ink-900">
                  {t.comparisonSection.vellumHeader}
                </th>
                <th className="px-6 py-4 font-medium text-ink-500">
                  {t.comparisonSection.othersHeader}
                </th>
              </tr>
            </thead>
            <tbody>
              {t.comparisonRows.map((row) => (
                <tr key={row.label} className="border-b border-ink-900/5 last:border-b-0">
                  <td className="px-6 py-4 font-medium text-ink-800">{row.label}</td>
                  <td className="px-6 py-4">
                    {row.vellum === true ? (
                      <Check className="size-5 text-gold-500" />
                    ) : (
                      <span className="font-semibold text-ink-900">{row.vellum}</span>
                    )}
                  </td>
                  <td className="px-6 py-4 text-ink-500">
                    {row.others === false ? <X className="size-5 text-ink-900/25" /> : row.others}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <SoutienEncart />

      {/* CTA final */}
      <section className="ink-texture bg-ink-900">
        <div className="mx-auto w-full max-w-6xl px-4 py-16 text-center md:py-20">
          <h2 className="font-display text-3xl font-semibold text-vellum-50 md:text-4xl">
            {t.finalCta.title}
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-vellum-300">
            {t.finalCta.body}
          </p>
          <div className="mt-8">
            <LinkButton to={withLang('/outils', lang)} variant="gold">
              {t.finalCta.button}
            </LinkButton>
          </div>
        </div>
      </section>
    </>
  )
}
