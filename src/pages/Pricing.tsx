import { useLocation } from 'react-router-dom'
import { Building2, Check, Lock, ShieldCheck } from 'lucide-react'
import { LinkButton, SectionEyebrow, SectionTitle } from '../components/ui'
import { langFromPath, withLang, type Lang } from '../lib/i18n'
import { EMAIL_CONTACT, OFFRES_CABINET, type OffreCabinet } from '../lib/commerce'

interface PricingFaq {
  q: string
  a: string
}

interface CabinetTierCopy {
  id: OffreCabinet['id']
  label: string
  button: string
}

interface PricingContent {
  eyebrow: string
  title: string
  intro: string
  free: {
    badge: string
    price: string
    subtitle: string
    features: string[]
    button: string
  }
  cabinet: {
    badge: string
    subtitle: string
    features: string[]
    priceUnit: string
    tiers: [CabinetTierCopy, CabinetTierCopy, CabinetTierCopy]
    fallbackButton: string
    emailSubjectPrefix: string
    stripeNote: string
  }
  forWhom: {
    title: string
    subtitle: string
    metiers: string[]
  }
  faqEyebrow: string
  faqs: PricingFaq[]
}

/** Locale utilisée pour le séparateur de milliers des prix (1 200 / 1'200 / 1200). */
const PRICE_LOCALE: Record<Lang, string> = {
  fr: 'fr-CH',
  de: 'de-CH',
  it: 'it-CH',
  en: 'en-US',
  es: 'es-ES',
  pt: 'pt-BR',
  hi: 'hi-IN',
  ar: 'ar-u-nu-latn',
  th: 'th-TH',
  ja: 'ja-JP',
  uk: 'uk-UA',
  ko: 'ko-KR',
  ru: 'ru-RU',
  zh: 'zh-CN',
  pl: 'pl-PL',
  tr: 'tr-TR',
  id: 'id-ID',
  nl: 'nl-NL',
  vi: 'vi-VN',
}

const content: Record<Lang, PricingContent> = {
  fr: {
    eyebrow: 'Tarifs',
    title: 'Gratuit pour vous. Payant pour ceux qui doivent le prouver.',
    intro:
      'Les outils sont gratuits et sans limite, parce qu’ils tournent sur votre appareil et ne nous coûtent rien. Ce que nous facturons, c’est ce dont une organisation tenue au secret professionnel a besoin autour de l’outil.',
    free: {
      badge: 'Pour tout le monde',
      price: 'Gratuit',
      subtitle: 'Sans limite, sans compte, pour toujours.',
      features: [
        'Les outils PDF de la suite, sans exception',
        'Fichiers illimités, aucun quota, aucune file d’attente',
        'OCR, caviardage définitif et modification de texte inclus',
        'Aucun compte à créer, aucune publicité, aucun traqueur',
        'Traitement 100 % local, dans votre navigateur',
      ],
      button: 'Ouvrir un outil',
    },
    cabinet: {
      badge: 'VellumPDF Cabinet',
      subtitle: 'Licence annuelle. Le même contenu à chaque palier — seule la taille de votre structure change le prix.',
      features: [
        'Attestation écrite de traitement local, pour votre registre nLPD / RGPD',
        'Version préparée pour votre réseau interne, sans accès internet, avec aide écrite à l’installation',
        'Vos couleurs et votre logo sur l’outil',
        'Support par écrit, réponse sous un jour ouvré',
        'Mises à jour et nouveaux outils inclus — livrés chaque trimestre pour la version réseau interne',
      ],
      priceUnit: 'CHF par an',
      tiers: [
        { id: 'petit', label: 'Étude ou cabinet jusqu’à 5 personnes', button: 'S’abonner' },
        { id: 'moyen', label: 'De 6 à 20 personnes', button: 'S’abonner' },
        { id: 'grand', label: 'Plus de 20 personnes, ou plusieurs sites', button: 'S’abonner' },
      ],
      fallbackButton: 'Nous contacter par e-mail',
      emailSubjectPrefix: 'Licence VellumPDF Cabinet',
      stripeNote:
        'Prix par an, hors TVA. La vente est opérée par Stripe, qui ajoute la TVA suisse de 8,1 % au moment du paiement et la reverse ; l’éditeur n’est lui-même pas assujetti à la TVA. La licence se renouvelle automatiquement chaque année ; vous pouvez l’annuler à tout moment avant l’échéance, sans frais. Le paiement est traité par Stripe : la facture est envoyée automatiquement, et l’attestation est établie au nom de l’étude indiqué lors du paiement.',
    },
    forWhom: {
      title: 'Conçu pour les documents qui ne doivent pas circuler',
      subtitle: 'Contrats, fiches de paie, dossiers clients, pièces médicales.',
      metiers: [
        'Études d’avocats et de notaires',
        'Fiduciaires et cabinets comptables',
        'Services RH et paie',
        'Cabinets médicaux et assurances',
      ],
    },
    faqEyebrow: 'Questions fréquentes sur les tarifs',
    faqs: [
      {
        q: 'Pourquoi tout est-il gratuit, sans limite ?',
        a: 'Parce que le traitement se fait entièrement sur votre appareil : nous n’avons aucun serveur à louer pour convertir, fusionner ou reconnaître vos documents. Le coût qui justifie habituellement un abonnement — le calcul côté serveur — n’existe pas chez nous. Brider la version gratuite serait donc un choix purement commercial, et nous préférons nous en passer.',
      },
      {
        q: 'Alors que vend exactement la licence Cabinet ?',
        a: 'Elle ne débloque aucune fonction : les outils sont déjà tous ouverts. Elle vend ce dont une organisation soumise au secret professionnel a besoin autour de l’outil — une attestation écrite qu’elle peut verser à son registre de traitement, une version qui tourne sur son propre réseau sans dépendre d’internet, sa charte graphique, et un interlocuteur qui répond par écrit.',
      },
      {
        q: 'Puis-je installer VellumPDF moi-même, sans licence Cabinet ?',
        a: 'Oui. Le code est publié sous la licence GNU AGPL, version 3 : vous pouvez l’installer et l’adapter gratuitement, en respectant cette licence. La licence Cabinet vous épargne ce travail et y ajoute l’attestation signée et le support par écrit. Pour intégrer VellumPDF à un produit dont le code reste fermé, écrivez-nous : une licence commerciale est possible.',
      },
      {
        q: 'Pourquoi une attestation a-t-elle de la valeur ?',
        a: 'Parce qu’une étude ou une fiduciaire doit pouvoir démontrer où passent les documents de ses clients. Avec une suite PDF en ligne classique, la réponse est « sur les serveurs d’un prestataire », ce qui suppose un contrat de sous-traitance et une analyse de risque. Avec VellumPDF, la réponse est « nulle part » — encore faut-il pouvoir le prouver sur papier.',
      },
      {
        q: 'Comment souscrire à une licence Cabinet ?',
        a: 'Choisissez le palier qui correspond à la taille de votre structure, puis cliquez sur le bouton correspondant : le paiement se fait en ligne via Stripe, en quelques instants. La facture vous est envoyée automatiquement, et nous établissons l’attestation au nom de l’étude indiquée lors du paiement. Une question avant de vous décider ? Écrivez-nous, nous répondons par écrit.',
      },
      {
        q: 'J’ai reçu ma clé de licence : comment l’activer ?',
        a: 'Votre clé (elle commence par VLC1) vous parvient par e-mail après le paiement. Ouvrez la page Attestation du site, collez-la dans le bloc « Vous avez déjà votre clé ? » en bas de page, et cliquez sur Activer : l’attestation nominative et l’application installable sont immédiatement disponibles sur ce poste. La clé reste dans votre navigateur et n’est envoyée nulle part.',
      },
    ],
  },
  de: {
    eyebrow: 'Preise',
    title: 'Kostenlos für Sie. Kostenpflichtig für alle, die es beweisen müssen.',
    intro:
      'Alle Werkzeuge sind kostenlos und ohne Limite, weil sie auf Ihrem eigenen Gerät laufen und uns nichts kosten. Was wir in Rechnung stellen, ist das, was eine Organisation mit Berufsgeheimnis rund um das Werkzeug benötigt.',
    free: {
      badge: 'Für alle',
      price: 'Kostenlos',
      subtitle: 'Ohne Limite, ohne Konto, für immer.',
      features: [
        'Alle PDF-Werkzeuge der Suite, ausnahmslos',
        'Unbegrenzt viele Dateien, keine Quote, keine Warteschlange',
        'OCR, endgültiges Schwärzen und Textbearbeitung inklusive',
        'Kein Konto nötig, keine Werbung, kein Tracker',
        '100 % lokale Verarbeitung, direkt in Ihrem Browser',
      ],
      button: 'Werkzeug öffnen',
    },
    cabinet: {
      badge: 'VellumPDF Cabinet',
      subtitle: 'Jahreslizenz. Derselbe Inhalt auf jeder Stufe — nur die Grösse Ihres Unternehmens ändert den Preis.',
      features: [
        'Schriftliche Bestätigung der lokalen Verarbeitung, für Ihr Verarbeitungsverzeichnis nach revDSG / DSGVO',
        'Für Ihr internes Netzwerk vorbereitete Version, ganz ohne Internetzugang, mit schriftlicher Installationshilfe',
        'Ihre Farben und Ihr Logo auf dem Werkzeug',
        'Support schriftlich, Antwort innerhalb eines Werktags',
        'Updates und neue Werkzeuge inklusive — für die interne Installation vierteljährlich geliefert',
      ],
      priceUnit: 'CHF pro Jahr',
      tiers: [
        { id: 'petit', label: 'Kanzlei oder Unternehmen bis 5 Personen', button: 'Lizenz abonnieren' },
        { id: 'moyen', label: '6 bis 20 Personen', button: 'Lizenz abonnieren' },
        { id: 'grand', label: 'Mehr als 20 Personen oder mehrere Standorte', button: 'Lizenz abonnieren' },
      ],
      fallbackButton: 'Uns per E-Mail kontaktieren',
      emailSubjectPrefix: 'VellumPDF-Cabinet-Lizenz',
      stripeNote:
        'Preise pro Jahr, exkl. MWST. Der Verkauf wird von Stripe abgewickelt, das beim Bezahlvorgang die Schweizer MWST von 8,1 % hinzurechnet und abführt; der Herausgeber selbst ist nicht mehrwertsteuerpflichtig. Die Lizenz verlängert sich automatisch um ein weiteres Jahr; Sie können sie jederzeit vor Ablauf kostenlos kündigen. Die Zahlung wird über Stripe abgewickelt: Die Rechnung wird automatisch versendet, und die Bestätigung wird auf den beim Bezahlvorgang angegebenen Namen Ihres Unternehmens ausgestellt.',
    },
    forWhom: {
      title: 'Entwickelt für Dokumente, die nirgendwohin gelangen dürfen',
      subtitle: 'Verträge, Lohnabrechnungen, Klientendossiers, medizinische Unterlagen.',
      metiers: [
        'Anwaltskanzleien und Notariate',
        'Treuhand- und Buchhaltungsbüros',
        'Personalwesen und Lohnbuchhaltung',
        'Arztpraxen und Versicherungen',
      ],
    },
    faqEyebrow: 'Häufige Fragen zu den Preisen',
    faqs: [
      {
        q: 'Warum ist alles kostenlos, ganz ohne Limite?',
        a: 'Weil die Verarbeitung vollständig auf Ihrem eigenen Gerät stattfindet: Wir müssen keinen Server mieten, um Ihre Dokumente zu konvertieren, zusammenzuführen oder zu erkennen. Die Kosten, die ein Abonnement sonst rechtfertigen — die serverseitige Berechnung —, fallen bei uns schlicht nicht an. Die kostenlose Version künstlich zu beschränken, wäre also eine rein kommerzielle Entscheidung, auf die wir bewusst verzichten.',
      },
      {
        q: 'Was genau verkauft die Cabinet-Lizenz dann?',
        a: 'Sie schaltet keine einzige Funktion frei: Alle Werkzeuge stehen bereits offen zur Verfügung. Sie deckt vielmehr das ab, was eine dem Berufsgeheimnis unterstellte Organisation rund um das Werkzeug benötigt — eine schriftliche Bestätigung für Ihr Verarbeitungsverzeichnis, eine Version für den Betrieb im eigenen internen Netzwerk ohne Internetzugang, Ihre eigene Optik mit Logo sowie eine feste Ansprechperson, die schriftlich antwortet.',
      },
      {
        q: 'Kann ich VellumPDF ohne Cabinet-Lizenz selbst installieren?',
        a: 'Ja. Der Code ist unter der Lizenz GNU AGPL, Version 3, veröffentlicht: Sie können ihn kostenlos installieren und anpassen, sofern Sie diese Lizenz einhalten. Die Cabinet-Lizenz nimmt Ihnen diese Arbeit ab und umfasst zusätzlich die unterzeichnete Bestätigung und den schriftlichen Support. Möchten Sie VellumPDF in ein Produkt einbauen, dessen Code geschlossen bleibt, schreiben Sie uns: Eine kommerzielle Lizenz ist möglich.',
      },
      {
        q: 'Wieso hat eine solche Bestätigung überhaupt einen Wert?',
        a: 'Weil eine Anwaltskanzlei oder ein Treuhandbüro nachweisen können muss, wohin die Dokumente ihrer Klientinnen und Klienten gelangen. Bei einer gewöhnlichen Online-PDF-Suite lautet die Antwort «auf den Servern eines Anbieters» — was einen Auftragsverarbeitungsvertrag und eine Risikoanalyse voraussetzt. Bei VellumPDF lautet die Antwort «nirgendwohin» — nur muss sich das auch schriftlich belegen lassen.',
      },
      {
        q: 'Wie schliesse ich eine Cabinet-Lizenz ab?',
        a: 'Wählen Sie die Stufe, die zur Grösse Ihres Unternehmens passt, und klicken Sie auf die entsprechende Schaltfläche: Die Zahlung erfolgt online über Stripe, in wenigen Augenblicken. Die Rechnung wird Ihnen automatisch zugestellt, und wir stellen die Bestätigung auf den beim Bezahlvorgang angegebenen Namen Ihres Unternehmens aus. Haben Sie vorher noch eine Frage? Schreiben Sie uns, wir antworten schriftlich.',
      },
      {
        q: 'Ich habe meinen Lizenzschlüssel erhalten: Wie aktiviere ich ihn?',
        a: 'Ihr Schlüssel (er beginnt mit VLC1) erreicht Sie nach der Zahlung per E-Mail. Öffnen Sie die Seite Bestätigung der Website, fügen Sie ihn unten im Block «Haben Sie Ihren Schlüssel bereits?» ein und klicken Sie auf Aktivieren: Die auf Ihre Organisation ausgestellte Bestätigung und die installierbare Anwendung stehen auf diesem Gerät sofort zur Verfügung. Der Schlüssel bleibt in Ihrem Browser und wird nirgendwohin gesendet.',
      },
    ],
  },
  it: {
    eyebrow: 'Prezzi',
    title: 'Gratuito per Lei. A pagamento per chi deve dimostrarlo.',
    intro:
      'Gli strumenti sono gratuiti e senza limiti, perché funzionano sul Suo dispositivo e non ci costano nulla. Ciò che fatturiamo è quanto un’organizzazione soggetta al segreto professionale necessita attorno allo strumento.',
    free: {
      badge: 'Per tutti',
      price: 'Gratuito',
      subtitle: 'Senza limiti, senza account, per sempre.',
      features: [
        'Gli strumenti PDF della suite, senza eccezioni',
        'File illimitati, nessuna quota, nessuna coda d’attesa',
        'OCR, oscuramento definitivo e modifica del testo inclusi',
        'Nessun account da creare, nessuna pubblicità, nessun tracciante',
        'Trattamento 100% locale, nel Suo browser',
      ],
      button: 'Apra uno strumento',
    },
    cabinet: {
      badge: 'VellumPDF Cabinet',
      subtitle: 'Licenza annuale. Lo stesso contenuto per ogni livello — a cambiare è solo la dimensione della Sua struttura.',
      features: [
        'Attestazione scritta di trattamento locale, per il Suo registro nLPD / GDPR',
        'Versione preparata per la Sua rete interna, senza accesso a internet, con assistenza scritta per l’installazione',
        'I Suoi colori e il Suo logo sullo strumento',
        'Supporto per iscritto, risposta entro un giorno lavorativo',
        'Aggiornamenti e nuovi strumenti inclusi — consegnati ogni trimestre per la versione su rete interna',
      ],
      priceUnit: 'CHF all’anno',
      tiers: [
        { id: 'petit', label: 'Studio o azienda fino a 5 persone', button: 'Si abboni' },
        { id: 'moyen', label: 'Da 6 a 20 persone', button: 'Si abboni' },
        { id: 'grand', label: 'Oltre 20 persone, o più sedi', button: 'Si abboni' },
      ],
      fallbackButton: 'Ci contatti via e-mail',
      emailSubjectPrefix: 'Licenza VellumPDF Cabinet',
      stripeNote:
        'Prezzi annuali, IVA esclusa. La vendita è effettuata da Stripe, che aggiunge l’IVA svizzera dell’8,1 % al momento del pagamento e la versa; l’editore non è a sua volta soggetto all’IVA. La licenza si rinnova automaticamente ogni anno; può disdirla in qualsiasi momento prima della scadenza, senza costi. Il pagamento è gestito da Stripe: la fattura Le viene inviata automaticamente, e l’attestazione è redatta a nome dello studio indicato al momento del pagamento.',
    },
    forWhom: {
      title: 'Pensato per i documenti che non devono circolare',
      subtitle: 'Contratti, buste paga, fascicoli clienti, documenti medici.',
      metiers: [
        'Studi legali e notarili',
        'Fiduciarie e studi contabili',
        'Risorse umane e gestione salari',
        'Studi medici e assicurazioni',
      ],
    },
    faqEyebrow: 'Domande frequenti sui prezzi',
    faqs: [
      {
        q: 'Perché tutto è gratuito, senza alcun limite?',
        a: 'Perché il trattamento avviene interamente sul Suo dispositivo: non abbiamo alcun server da affittare per convertire, unire o riconoscere i Suoi documenti. Il costo che di norma giustifica un abbonamento — il calcolo lato server — semplicemente non esiste per noi. Limitare la versione gratuita sarebbe quindi una scelta puramente commerciale, a cui preferiamo rinunciare.',
      },
      {
        q: 'Cosa vende esattamente allora la licenza Cabinet?',
        a: 'Non sblocca alcuna funzione: gli strumenti sono già tutti disponibili. Vende ciò di cui un’organizzazione soggetta al segreto professionale ha bisogno attorno allo strumento — un’attestazione scritta da inserire nel Suo registro dei trattamenti, una versione installabile sulla Sua rete interna senza bisogno di internet, la Sua immagine grafica con logo, e un referente che risponde per iscritto.',
      },
      {
        q: 'Posso installare VellumPDF da solo, senza licenza Cabinet?',
        a: 'Sì. Il codice è pubblicato con licenza GNU AGPL, versione 3: può installarlo e adattarlo gratuitamente, nel rispetto di tale licenza. La licenza Cabinet Le evita questo lavoro e aggiunge l’attestazione firmata e l’assistenza scritta. Per integrare VellumPDF in un prodotto il cui codice resta chiuso, ci scriva: è possibile una licenza commerciale.',
      },
      {
        q: 'Perché un’attestazione ha valore?',
        a: 'Perché uno studio legale o una fiduciaria deve poter dimostrare dove finiscono i documenti dei propri clienti. Con una suite PDF online tradizionale, la risposta è «sui server di un fornitore», il che presuppone un contratto di trattamento dati e un’analisi dei rischi. Con VellumPDF, la risposta è «da nessuna parte» — resta però da poterlo provare per iscritto.',
      },
      {
        q: 'Come posso sottoscrivere una licenza Cabinet?',
        a: 'Scelga il livello corrispondente alle dimensioni della Sua struttura e clicchi sul pulsante corrispondente: il pagamento avviene online tramite Stripe, in pochi istanti. La fattura Le viene inviata automaticamente, e redigiamo l’attestazione a nome dello studio indicato al momento del pagamento. Ha ancora un dubbio prima di decidere? Ci scriva, rispondiamo per iscritto.',
      },
      {
        q: 'Ho ricevuto la mia chiave di licenza: come attivarla?',
        a: 'La Sua chiave (inizia con VLC1) Le arriva per e-mail dopo il pagamento. Apra la pagina Attestazione del sito, la incolli nel blocco «Ha già la Sua chiave?» in fondo alla pagina e clicchi su Attivare: l’attestazione a nome della Sua organizzazione e l’applicazione installabile sono subito disponibili su questa postazione. La chiave resta nel Suo browser e non viene inviata da nessuna parte.',
      },
    ],
  },
  en: {
    eyebrow: 'Pricing',
    title: 'Free for you. Paid for those who have to prove it.',
    intro:
      'All tools are free and unlimited, because they run on your device and cost us nothing. What we charge for is what an organization bound by professional confidentiality needs around the tool.',
    free: {
      badge: 'For everyone',
      price: 'Free',
      subtitle: 'No limits, no account, forever.',
      features: [
        'All PDF tools in the suite, no exceptions',
        'Unlimited files, no quotas, no queues',
        'OCR, permanent redaction, and text editing included',
        'No account to create, no ads, no trackers',
        '100% local processing, right in your browser',
      ],
      button: 'Open a tool',
    },
    cabinet: {
      badge: 'VellumPDF Cabinet',
      subtitle: 'Annual license. Same content at every tier — only the size of your organization changes the price.',
      features: [
        'Written GDPR / Swiss FADP processing record, confirming local processing',
        'Version prepared for your internal network, no internet access required, with written installation help',
        'Your colors and your logo on the tool',
        'Written support, with replies within one business day',
        'Updates and new tools included — delivered quarterly for the internal-network version',
      ],
      priceUnit: 'CHF per year',
      tiers: [
        { id: 'petit', label: 'Firm or practice, up to 5 people', button: 'Subscribe' },
        { id: 'moyen', label: '6 to 20 people', button: 'Subscribe' },
        { id: 'grand', label: 'More than 20 people, or multiple locations', button: 'Subscribe' },
      ],
      fallbackButton: 'Contact us by email',
      emailSubjectPrefix: 'VellumPDF Cabinet License',
      stripeNote:
        'Annual pricing, excluding VAT. The sale is carried out by Stripe, which adds and remits Swiss VAT of 8.1% at checkout; the publisher itself is not liable for VAT. The license renews automatically each year; you can cancel at any time before the renewal date, at no charge. Payment is processed via Stripe: the invoice is sent automatically, and the processing record is issued in the name of the firm given at checkout.',
    },
    forWhom: {
      title: 'Designed for documents that shouldn’t travel',
      subtitle: 'Contracts, pay slips, client files, medical records.',
      metiers: [
        'Law and notary firms',
        'Trustees and accounting firms',
        'HR and payroll departments',
        'Medical practices and insurers',
      ],
    },
    faqEyebrow: 'Pricing FAQ',
    faqs: [
      {
        q: 'Why is everything free, with no limits?',
        a: 'Because processing happens entirely on your device: we have no server to rent for converting, merging, or recognizing your documents. The cost that usually justifies a subscription — server-side computing — simply doesn’t exist for us. Limiting the free version would be a purely commercial choice, and we’d rather not make it.',
      },
      {
        q: 'So what does the VellumPDF Cabinet license actually sell?',
        a: 'It doesn’t unlock any feature — every tool is already open to everyone. It sells what an organization bound by professional confidentiality needs around the tool: a written processing record it can add to its compliance register, a version that runs on its own network without depending on the internet, its own branding, and a point of contact who replies in writing.',
      },
      {
        q: 'Can I install VellumPDF myself, without a Cabinet license?',
        a: 'Yes. The code is released under the GNU AGPL, version 3: you can install and adapt it for free, as long as you comply with that license. The Cabinet license saves you that work and adds the signed confirmation and written support. To build VellumPDF into a product whose code stays closed, write to us: a commercial license is possible.',
      },
      {
        q: 'Why does a processing record matter?',
        a: 'Because a firm or a trustee needs to be able to show where its clients’ documents actually go. With a typical online PDF suite, the answer is “on a provider’s servers” — which means a data processing agreement and a risk assessment. With VellumPDF, the answer is “nowhere” — but you still need to prove that on paper.',
      },
      {
        q: 'How do I sign up for a VellumPDF Cabinet license?',
        a: 'Pick the tier that matches the size of your organization, then click the matching button: payment happens online via Stripe, in a few moments. The invoice is sent to you automatically, and we issue the processing record in the name of the firm provided at checkout. Have a question before deciding? Write to us — we reply in writing.',
      },
      {
        q: 'I received my licence key — how do I activate it?',
        a: 'Your key (it starts with VLC1) reaches you by e-mail after payment. Open the site’s Attestation page, paste it into the “Already have your key?” block at the bottom of the page, and click Activate: the confirmation issued in your organization’s name and the installable application are immediately available on that device. The key stays in your browser and is never sent anywhere.',
      },
    ],
  },
  es: {
    eyebrow: 'Precios',
    title: 'Gratis para usted. De pago para quienes deben demostrarlo.',
    intro:
      'Las herramientas son gratuitas y sin límite, porque funcionan en su dispositivo y no nos cuestan nada. Lo que facturamos es lo que una organización sujeta al secreto profesional necesita alrededor de la herramienta.',
    free: {
      badge: 'Para todos',
      price: 'Gratis',
      subtitle: 'Sin límite, sin cuenta, para siempre.',
      features: [
        'Las herramientas PDF de la suite, sin excepción',
        'Archivos ilimitados, sin cuota, sin cola de espera',
        'OCR, censura definitiva y edición de texto incluidos',
        'Ninguna cuenta que crear, ninguna publicidad, ningún rastreador',
        'Procesamiento 100 % local, en su navegador',
      ],
      button: 'Abrir una herramienta',
    },
    cabinet: {
      badge: 'VellumPDF Cabinet',
      subtitle: 'Licencia anual. El mismo contenido en cada nivel — solo el tamaño de su estructura cambia el precio.',
      features: [
        'Certificación escrita de procesamiento local, para su registro nLPD / RGPD',
        'Versión preparada para su red interna, sin acceso a internet, con ayuda por escrito para la instalación',
        'Sus colores y su logotipo en la herramienta',
        'Soporte por escrito, respuesta en un día laborable',
        'Actualizaciones y nuevas herramientas incluidas — entregadas cada trimestre para la versión de red interna',
      ],
      priceUnit: 'CHF al año',
      tiers: [
        { id: 'petit', label: 'Despacho o asesoría de hasta 5 personas', button: 'Suscribirse' },
        { id: 'moyen', label: 'De 6 a 20 personas', button: 'Suscribirse' },
        { id: 'grand', label: 'Más de 20 personas, o varias sedes', button: 'Suscribirse' },
      ],
      fallbackButton: 'Contáctenos por correo electrónico',
      emailSubjectPrefix: 'Licencia VellumPDF Cabinet',
      stripeNote:
        'Precio por año, sin IVA. La venta la efectúa Stripe, que añade el IVA suizo del 8,1 % en el momento del pago y lo remite; el editor no está a su vez sujeto al IVA. La licencia se renueva automáticamente cada año; puede cancelarla en cualquier momento antes del vencimiento, sin coste. El pago se procesa mediante Stripe: la factura se envía automáticamente, y la certificación se emite a nombre del despacho indicado en el momento del pago.',
    },
    forWhom: {
      title: 'Pensado para los documentos que no deben circular',
      subtitle: 'Contratos, nóminas, expedientes de clientes, documentos médicos.',
      metiers: [
        'Despachos de abogados y notarías',
        'Asesorías y despachos contables',
        'Departamentos de RR. HH. y nóminas',
        'Consultas médicas y aseguradoras',
      ],
    },
    faqEyebrow: 'Preguntas frecuentes sobre los precios',
    faqs: [
      {
        q: '¿Por qué es todo gratuito, sin ningún límite?',
        a: 'Porque el procesamiento se realiza íntegramente en su dispositivo: no tenemos ningún servidor que alquilar para convertir, unir o reconocer sus documentos. El coste que habitualmente justifica una suscripción — el cálculo en el servidor — simplemente no existe en nuestro caso. Limitar la versión gratuita sería, por tanto, una decisión puramente comercial, y preferimos prescindir de ella.',
      },
      {
        q: 'Entonces, ¿qué vende exactamente la licencia Cabinet?',
        a: 'No desbloquea ninguna función: todas las herramientas ya están abiertas. Vende lo que una organización sujeta al secreto profesional necesita alrededor de la herramienta — una certificación escrita que puede incorporar a su registro de tratamiento, una versión que funciona en su propia red sin depender de internet, su identidad gráfica, y un interlocutor que responde por escrito.',
      },
      {
        q: '¿Puedo instalar VellumPDF por mi cuenta, sin licencia Cabinet?',
        a: 'Sí. El código está publicado bajo la licencia GNU AGPL, versión 3: puede instalarlo y adaptarlo gratis, respetando esa licencia. La licencia Cabinet le ahorra ese trabajo y añade la certificación firmada y el soporte por escrito. Para integrar VellumPDF en un producto cuyo código siga cerrado, escríbanos: es posible una licencia comercial.',
      },
      {
        q: '¿Por qué tiene valor una certificación?',
        a: 'Porque un despacho o una asesoría debe poder demostrar por dónde pasan los documentos de sus clientes. Con una suite de PDF en línea habitual, la respuesta es «por los servidores de un proveedor», lo que supone un contrato de subtratamiento y un análisis de riesgo. Con VellumPDF, la respuesta es «por ningún sitio» — aunque hay que poder demostrarlo por escrito.',
      },
      {
        q: '¿Cómo se suscribe una licencia Cabinet?',
        a: 'Elija el nivel que corresponda al tamaño de su estructura y haga clic en el botón correspondiente: el pago se realiza en línea a través de Stripe, en unos instantes. La factura se le envía automáticamente, y emitimos la certificación a nombre del despacho indicado en el momento del pago. ¿Tiene alguna duda antes de decidirse? Escríbanos, respondemos por escrito.',
      },
      {
        q: 'He recibido mi clave de licencia: ¿cómo la activo?',
        a: 'Su clave (empieza por VLC1) le llega por correo electrónico tras el pago. Abra la página Certificación del sitio, péguela en el bloque «¿Ya tiene su clave?» al final de la página, y haga clic en Activar: la certificación nominativa y la aplicación instalable estarán disponibles de inmediato en ese equipo. La clave permanece en su navegador y no se envía a ningún sitio.',
      },
    ],
  },
  pt: {
    eyebrow: 'Preços',
    title: 'Gratuito para você. Pago para quem precisa comprovar.',
    intro:
      'As ferramentas são gratuitas e sem limite, porque funcionam no seu dispositivo e não nos custam nada. O que cobramos é o que uma organização sujeita ao sigilo profissional precisa em torno da ferramenta.',
    free: {
      badge: 'Para todos',
      price: 'Gratuito',
      subtitle: 'Sem limite, sem conta, para sempre.',
      features: [
        'As ferramentas de PDF da suíte, sem exceção',
        'Arquivos ilimitados, sem cota, sem fila de espera',
        'OCR, ocultação definitiva e edição de texto incluídos',
        'Nenhuma conta a criar, nenhuma publicidade, nenhum rastreador',
        'Processamento 100 % local, no seu navegador',
      ],
      button: 'Abrir uma ferramenta',
    },
    cabinet: {
      badge: 'VellumPDF Cabinet',
      subtitle: 'Licença anual. O mesmo conteúdo em cada nível — só o tamanho da sua estrutura muda o preço.',
      features: [
        'Declaração escrita de processamento local, para o seu registro nLPD / RGPD',
        'Versão preparada para a sua rede interna, sem acesso à internet, com ajuda por escrito na instalação',
        'As suas cores e o seu logotipo na ferramenta',
        'Suporte por escrito, resposta em um dia útil',
        'Atualizações e novas ferramentas incluídas — entregues a cada trimestre para a versão de rede interna',
      ],
      priceUnit: 'CHF por ano',
      tiers: [
        { id: 'petit', label: 'Escritório ou fiduciária de até 5 pessoas', button: 'Assinar' },
        { id: 'moyen', label: 'De 6 a 20 pessoas', button: 'Assinar' },
        { id: 'grand', label: 'Mais de 20 pessoas, ou várias sedes', button: 'Assinar' },
      ],
      fallbackButton: 'Fale conosco por e-mail',
      emailSubjectPrefix: 'Licença VellumPDF Cabinet',
      stripeNote:
        'Preço por ano, sem IVA. A venda é feita pela Stripe, que acrescenta o IVA suíço de 8,1 % no momento do pagamento e o repassa; o editor, por sua vez, não está sujeito ao IVA. A licença é renovada automaticamente a cada ano; você pode cancelá-la a qualquer momento antes do vencimento, sem custo. O pagamento é processado pela Stripe: a fatura é enviada automaticamente, e a declaração é emitida em nome do escritório indicado no momento do pagamento.',
    },
    forWhom: {
      title: 'Pensado para os documentos que não devem circular',
      subtitle: 'Contratos, holerites, dossiês de clientes, documentos médicos.',
      metiers: [
        'Escritórios de advocacia e cartórios',
        'Fiduciárias e escritórios de contabilidade',
        'Departamentos de RH e folha de pagamento',
        'Consultórios médicos e seguradoras',
      ],
    },
    faqEyebrow: 'Perguntas frequentes sobre os preços',
    faqs: [
      {
        q: 'Por que tudo é gratuito, sem nenhum limite?',
        a: 'Porque o processamento acontece inteiramente no seu dispositivo: não temos nenhum servidor a alugar para converter, juntar ou reconhecer os seus documentos. O custo que normalmente justifica uma assinatura — o cálculo no servidor — simplesmente não existe no nosso caso. Limitar a versão gratuita seria, portanto, uma decisão puramente comercial, e preferimos abrir mão dela.',
      },
      {
        q: 'Então, o que exatamente a licença Cabinet vende?',
        a: 'Ela não desbloqueia nenhuma função: todas as ferramentas já estão abertas. Ela vende o que uma organização sujeita ao sigilo profissional precisa em torno da ferramenta — uma declaração escrita que pode ser incluída no seu registro de tratamentos, uma versão que funciona na sua própria rede sem depender da internet, a sua identidade visual e um interlocutor que responde por escrito.',
      },
      {
        q: 'Posso instalar o VellumPDF por conta própria, sem licença Cabinet?',
        a: 'Sim. O código é publicado sob a licença GNU AGPL, versão 3: você pode instalá-lo e adaptá-lo gratuitamente, respeitando essa licença. A licença Cabinet poupa esse trabalho e acrescenta a declaração assinada e o suporte por escrito. Para integrar o VellumPDF a um produto cujo código permaneça fechado, escreva para nós: uma licença comercial é possível.',
      },
      {
        q: 'Por que uma declaração tem valor?',
        a: 'Porque um escritório ou uma fiduciária precisa poder demonstrar por onde passam os documentos dos seus clientes. Com uma suíte de PDF on-line comum, a resposta é «pelos servidores de um fornecedor», o que supõe um contrato de suboperação e uma análise de risco. Com o VellumPDF, a resposta é «por lugar nenhum» — mas é preciso poder demonstrar isso por escrito.',
      },
      {
        q: 'Como se contrata uma licença Cabinet?',
        a: 'Escolha o nível que corresponde ao tamanho da sua estrutura e clique no botão correspondente: o pagamento é feito on-line pela Stripe, em poucos instantes. A fatura é enviada automaticamente, e emitimos a declaração em nome do escritório indicado no momento do pagamento. Tem alguma dúvida antes de decidir? Escreva para nós, respondemos por escrito.',
      },
      {
        q: 'Recebi a minha chave de licença: como ativá-la?',
        a: 'A sua chave (começa por VLC1) chega por e-mail após o pagamento. Abra a página Declaração do site, cole-a no bloco «Já tem a sua chave?» no fim da página e clique em Ativar: a declaração nominativa e o aplicativo instalável ficam disponíveis imediatamente nesse computador. A chave permanece no seu navegador e não é enviada a lugar nenhum.',
      },
    ],
  },
  hi: {
    eyebrow: 'कीमतें',
    title: 'आपके लिए मुफ़्त। उनके लिए सशुल्क जिन्हें इसे साबित करना है।',
    intro:
      'टूल मुफ़्त और बिना सीमा के हैं, क्योंकि वे आपके डिवाइस पर चलते हैं और हमें कुछ खर्च नहीं कराते। हम जिसका शुल्क लेते हैं, वह वही है जिसकी टूल के इर्द-गिर्द किसी पेशेवर गोपनीयता से बंधे संगठन को ज़रूरत होती है।',
    free: {
      badge: 'सबके लिए',
      price: 'मुफ़्त',
      subtitle: 'बिना सीमा, बिना खाते, हमेशा के लिए।',
      features: [
        'सूट के सभी PDF टूल, बिना किसी अपवाद के',
        'असीमित फ़ाइलें, कोई कोटा नहीं, कोई कतार नहीं',
        'OCR, स्थायी रिडैक्शन और टेक्स्ट संपादन शामिल',
        'कोई खाता नहीं बनाना, कोई विज्ञापन नहीं, कोई ट्रैकर नहीं',
        '100% स्थानीय प्रोसेसिंग, आपके ब्राउज़र में',
      ],
      button: 'कोई टूल खोलें',
    },
    cabinet: {
      badge: 'VellumPDF Cabinet',
      subtitle: 'वार्षिक लाइसेंस। हर स्तर पर वही सामग्री — सिर्फ़ आपकी संस्था का आकार कीमत बदलता है।',
      features: [
        'आपके nLPD / GDPR रजिस्टर के लिए स्थानीय प्रोसेसिंग का लिखित सत्यापन पत्र',
        'आपके आंतरिक नेटवर्क के लिए तैयार किया गया संस्करण, इंटरनेट पहुँच के बिना, इंस्टॉल करने में लिखित सहायता के साथ',
        'टूल पर आपके रंग और आपका लोगो',
        'लिखित सहायता, एक कार्य-दिवस के भीतर उत्तर',
        'अपडेट और नए टूल शामिल — आंतरिक नेटवर्क संस्करण के लिए हर तिमाही भेजे जाते हैं',
      ],
      priceUnit: 'CHF प्रति वर्ष',
      tiers: [
        { id: 'petit', label: 'फ़र्म या कार्यालय, 5 व्यक्तियों तक', button: 'सदस्यता लें' },
        { id: 'moyen', label: '6 से 20 व्यक्ति', button: 'सदस्यता लें' },
        { id: 'grand', label: '20 से अधिक व्यक्ति, या कई स्थान', button: 'सदस्यता लें' },
      ],
      fallbackButton: 'हमें ईमेल से लिखें',
      emailSubjectPrefix: 'VellumPDF Cabinet लाइसेंस',
      stripeNote:
        'प्रति वर्ष कीमत, TVA के बिना। बिक्री Stripe द्वारा की जाती है, जो भुगतान के समय 8.1% स्विस TVA जोड़ता है और उसे आगे जमा करता है; प्रकाशक खुद TVA के अधीन नहीं है। लाइसेंस हर साल अपने आप नवीनीकृत होता है; आप उसे देय तिथि से पहले कभी भी, बिना शुल्क के रद्द कर सकते हैं। भुगतान Stripe प्रोसेस करता है: बिल अपने आप भेजा जाता है, और सत्यापन पत्र भुगतान के समय बताई गई फ़र्म के नाम से बनाया जाता है।',
    },
    forWhom: {
      title: 'उन दस्तावेज़ों के लिए बना जिन्हें घूमना नहीं चाहिए',
      subtitle: 'अनुबंध, वेतन पर्चियाँ, ग्राहक फ़ाइलें, चिकित्सा कागज़ात।',
      metiers: [
        'वकीलों और नोटरी की फ़र्में',
        'फ़िडुशियरी और लेखा फ़र्में',
        'एचआर और पेरोल विभाग',
        'चिकित्सा क्लिनिक और बीमा',
      ],
    },
    faqEyebrow: 'कीमतों पर अक्सर पूछे जाने वाले प्रश्न',
    faqs: [
      {
        q: 'सब कुछ मुफ़्त और बिना सीमा के क्यों है?',
        a: 'क्योंकि प्रोसेसिंग पूरी तरह आपके डिवाइस पर होती है: आपके दस्तावेज़ बदलने, मर्ज करने या पहचानने के लिए हमें कोई सर्वर किराए पर नहीं लेना पड़ता। जो लागत आम तौर पर सब्सक्रिप्शन को सही ठहराती है — सर्वर-पक्ष की गणना — हमारे यहाँ है ही नहीं। इसलिए मुफ़्त संस्करण को सीमित करना विशुद्ध व्यावसायिक चुनाव होता, और हम उसके बिना रहना पसंद करते हैं।',
      },
      {
        q: 'तो Cabinet लाइसेंस असल में क्या बेचता है?',
        a: 'वह कोई फ़ीचर नहीं खोलता: टूल पहले से सब खुले हैं। वह वह बेचता है जिसकी पेशेवर गोपनीयता से बंधे संगठन को टूल के इर्द-गिर्द ज़रूरत है — एक लिखित सत्यापन पत्र जिसे वह अपने प्रोसेसिंग रजिस्टर में जोड़ सके, एक संस्करण जो इंटरनेट पर निर्भर हुए बिना उसके अपने नेटवर्क पर चले, उसकी ग्राफ़िक पहचान, और एक संपर्क जो लिखित में जवाब दे।',
      },
      {
        q: 'क्या मैं Cabinet लाइसेंस के बिना VellumPDF खुद इंस्टॉल कर सकता हूँ?',
        a: 'हाँ। कोड GNU AGPL लाइसेंस, संस्करण 3 के तहत प्रकाशित है: इस लाइसेंस का पालन करते हुए आप इसे मुफ़्त में इंस्टॉल और अनुकूलित कर सकते हैं। Cabinet लाइसेंस आपको इस काम से बचाता है और हस्ताक्षरित सत्यापन पत्र तथा लिखित सहायता जोड़ता है। VellumPDF को किसी ऐसे उत्पाद में जोड़ने के लिए जिसका कोड बंद रहे, हमें लिखें: व्यावसायिक लाइसेंस संभव है।',
      },
      {
        q: 'सत्यापन पत्र का मूल्य क्यों है?',
        a: 'क्योंकि किसी फ़र्म या फ़िडुशियरी को यह दिखा पाना चाहिए कि उसके ग्राहकों के दस्तावेज़ कहाँ से गुज़रते हैं। सामान्य ऑनलाइन PDF सूट के साथ जवाब है “किसी सेवा-प्रदाता के सर्वरों पर”, जिसके लिए उप-ठेके का अनुबंध और जोखिम-विश्लेषण चाहिए। VellumPDF के साथ जवाब है “कहीं नहीं” — बस उसे काग़ज़ पर साबित कर पाना चाहिए।',
      },
      {
        q: 'Cabinet लाइसेंस की सदस्यता कैसे लें?',
        a: 'अपनी संस्था के आकार के अनुसार स्तर चुनें, फिर संबंधित बटन पर क्लिक करें: भुगतान Stripe के ज़रिए ऑनलाइन, कुछ ही पलों में होता है। बिल आपको अपने आप भेजा जाता है, और हम सत्यापन पत्र भुगतान के समय बताई गई फ़र्म के नाम से बनाते हैं। फ़ैसला करने से पहले कोई सवाल है? हमें लिखें, हम लिखित में जवाब देते हैं।',
      },
      {
        q: 'मुझे अपनी लाइसेंस कुंजी मिल गई: उसे कैसे सक्रिय करूँ?',
        a: 'आपकी कुंजी (जो VLC1 से शुरू होती है) भुगतान के बाद आपको ईमेल से मिलती है। साइट का सत्यापन पत्र पृष्ठ खोलें, उसे पृष्ठ के नीचे “क्या आपके पास पहले से कुंजी है?” वाले खंड में पेस्ट करें, और सक्रिय करें पर क्लिक करें: नामधारी सत्यापन पत्र और इंस्टॉल होने वाला ऐप तुरंत इस कंप्यूटर पर उपलब्ध हो जाते हैं। कुंजी आपके ब्राउज़र में ही रहती है और कहीं नहीं भेजी जाती।',
      },
    ],
  },
  ar: {
    eyebrow: 'الأسعار',
    title: 'مجاني لك. ومدفوع لمن يجب عليهم إثبات ذلك.',
    intro:
      'الأدوات مجانية وبلا حدود، لأنها تعمل على جهازك ولا تكلّفنا شيئًا. وما نفوتره هو ما تحتاجه جهة ملزمة بالسر المهني حول الأداة.',
    free: {
      badge: 'للجميع',
      price: 'مجاني',
      subtitle: 'بلا حدود، وبلا حساب، إلى الأبد.',
      features: [
        'أدوات PDF في المجموعة، بلا استثناء',
        'ملفات غير محدودة، بلا حصص ولا طابور انتظار',
        'يشمل OCR والتسويد النهائي وتعديل النص',
        'لا حساب يجب إنشاؤه، ولا إعلانات، ولا متتبعات',
        'معالجة محلية 100%، داخل متصفحك',
      ],
      button: 'افتح أداة',
    },
    cabinet: {
      badge: 'VellumPDF Cabinet',
      subtitle: 'ترخيص سنوي. المحتوى نفسه في كل شريحة — وحجم جهتك وحده يغيّر السعر.',
      features: [
        'شهادة مكتوبة بالمعالجة المحلية، لسجلك وفق nLPD / GDPR',
        'نسخة مُعدّة لشبكتك الداخلية، دون وصول إلى الإنترنت، مع مساعدة مكتوبة في التثبيت',
        'ألوانك وشعارك على الأداة',
        'دعم مكتوب، مع رد خلال يوم عمل',
        'التحديثات والأدوات الجديدة مشمولة — وتُسلَّم كل فصل لنسخة الشبكة الداخلية',
      ],
      priceUnit: 'CHF في السنة',
      tiers: [
        { id: 'petit', label: 'مكتب أو مؤسسة حتى 5 أشخاص', button: 'اشترك' },
        { id: 'moyen', label: 'من 6 إلى 20 شخصًا', button: 'اشترك' },
        { id: 'grand', label: 'أكثر من 20 شخصًا، أو عدة مواقع', button: 'اشترك' },
      ],
      fallbackButton: 'راسلنا بالبريد الإلكتروني',
      emailSubjectPrefix: 'ترخيص VellumPDF Cabinet',
      stripeNote:
        'السعر سنويًا، دون ضريبة القيمة المضافة. يجري البيع عبر Stripe، التي تضيف ضريبة القيمة المضافة السويسرية البالغة 8.1% عند الدفع وتحوّلها؛ والناشر نفسه غير خاضع لضريبة القيمة المضافة. يتجدد الترخيص تلقائيًا كل سنة؛ ويمكنك إلغاؤه في أي وقت قبل موعد الاستحقاق، دون رسوم. وتعالج Stripe الدفع: تُرسل الفاتورة تلقائيًا، وتصدر الشهادة باسم المكتب المذكور عند الدفع.',
    },
    forWhom: {
      title: 'مصمَّم للمستندات التي ينبغي ألا تتداول',
      subtitle: 'عقود، وكشوف رواتب، وملفات عملاء، ومستندات طبية.',
      metiers: [
        'مكاتب المحاماة وكتّاب العدل',
        'شركات الإدارة المالية ومكاتب المحاسبة',
        'أقسام الموارد البشرية والرواتب',
        'العيادات الطبية وشركات التأمين',
      ],
    },
    faqEyebrow: 'أسئلة شائعة عن الأسعار',
    faqs: [
      {
        q: 'لماذا كل شيء مجاني وبلا حدود؟',
        a: 'لأن المعالجة تجري بالكامل على جهازك: فليس لدينا أي خادم نستأجره لتحويل مستنداتك أو دمجها أو التعرّف عليها. والتكلفة التي تبرر عادةً الاشتراك — الحساب على جانب الخادم — غير موجودة لدينا. وبالتالي فإن تقييد النسخة المجانية سيكون اختيارًا تجاريًا بحتًا، ونفضّل الاستغناء عنه.',
      },
      {
        q: 'فماذا تبيع رخصة Cabinet بالضبط؟',
        a: 'لا تفتح أي ميزة: فالأدوات كلها مفتوحة بالفعل. إنها تبيع ما تحتاجه جهة خاضعة للسر المهني حول الأداة — شهادة مكتوبة يمكنها أن تضيفها إلى سجل معالجاتها، ونسخة تعمل على شبكتها الخاصة دون الاعتماد على الإنترنت، وهويتها البصرية، ومحاورًا يردّ كتابةً.',
      },
      {
        q: 'هل يمكنني تثبيت VellumPDF بنفسي دون رخصة Cabinet؟',
        a: 'نعم. الشيفرة منشورة بموجب رخصة GNU AGPL، الإصدار 3: يمكنك تثبيتها وتكييفها مجانًا مع الالتزام بهذه الرخصة. توفّر عليك رخصة Cabinet هذا العمل، وتضيف الشهادة الموقّعة والدعم المكتوب. ولدمج VellumPDF في منتج تبقى شيفرته مغلقة، راسلنا: يمكن منح رخصة تجارية.',
      },
      {
        q: 'لماذا تكون للشهادة قيمة؟',
        a: 'لأن على مكتب محاماة أو شركة مالية أن تستطيع إثبات أين تمر مستندات عملائها. ومع حزمة PDF تقليدية عبر الإنترنت، يكون الجواب «على خوادم مزوّد خدمة»، وهذا يفترض عقد معالجة من الباطن وتحليلًا للمخاطر. ومع VellumPDF يكون الجواب «لا مكان» — ويبقى أن يُثبَت ذلك على الورق.',
      },
      {
        q: 'كيف أشترك في رخصة Cabinet؟',
        a: 'اختر الشريحة التي تناسب حجم جهتك، ثم انقر على الزر المقابل: يتم الدفع عبر الإنترنت من خلال Stripe، في لحظات. وتُرسل إليك الفاتورة تلقائيًا، ونصدر الشهادة باسم المكتب المذكور عند الدفع. هل لديك سؤال قبل أن تقرر؟ راسلنا، ونردّ كتابةً.',
      },
      {
        q: 'وصلني مفتاح الترخيص: كيف أفعّله؟',
        a: 'يصلك مفتاحك (يبدأ بـ VLC1) بالبريد الإلكتروني بعد الدفع. افتح صفحة الشهادة في الموقع، والصقه في الكتلة «هل لديك مفتاحك بالفعل؟» أسفل الصفحة، وانقر على «تفعيل»: تتوفر فورًا على هذا الجهاز الشهادة الاسمية والتطبيق القابل للتثبيت. ويبقى المفتاح داخل متصفحك ولا يُرسل إلى أي جهة.',
      },
    ],
  },
  th: {
    eyebrow: 'ราคา',
    title: 'ฟรีสำหรับคุณ มีค่าใช้จ่ายสำหรับผู้ที่ต้องพิสูจน์ได้',
    intro:
      'เครื่องมือใช้ฟรีและไม่จำกัด เพราะทำงานบนอุปกรณ์ของคุณและไม่ก่อให้เกิดต้นทุนแก่เรา สิ่งที่เราเรียกเก็บเงินคือสิ่งที่องค์กรซึ่งต้องรักษาความลับทางวิชาชีพต้องการรอบ ๆ เครื่องมือ',
    free: {
      badge: 'สำหรับทุกคน',
      price: 'ฟรี',
      subtitle: 'ไม่จำกัด ไม่ต้องมีบัญชี ตลอดไป',
      features: [
        'เครื่องมือ PDF ทั้งหมดในชุด ไม่มีข้อยกเว้น',
        'ไฟล์ไม่จำกัด ไม่มีโควตา ไม่มีคิว',
        'รวม OCR การปกปิดข้อมูลแบบถาวร และการแก้ไขข้อความ',
        'ไม่ต้องสร้างบัญชี ไม่มีโฆษณา ไม่มีตัวติดตาม',
        'ประมวลผลในเครื่อง 100% ในเบราว์เซอร์ของคุณ',
      ],
      button: 'เปิดเครื่องมือ',
    },
    cabinet: {
      badge: 'VellumPDF Cabinet',
      subtitle: 'ใบอนุญาตรายปี เนื้อหาเดียวกันในทุกระดับ มีเพียงขนาดขององค์กรที่เปลี่ยนราคา',
      features: [
        'ใบรับรองเป็นลายลักษณ์อักษรว่าประมวลผลในเครื่อง สำหรับทะเบียน nLPD / GDPR ของคุณ',
        'เวอร์ชันที่จัดเตรียมไว้สำหรับเครือข่ายภายในของคุณ โดยไม่ต้องเข้าถึงอินเทอร์เน็ต พร้อมความช่วยเหลือในการติดตั้งเป็นลายลักษณ์อักษร',
        'สีและโลโก้ของคุณบนเครื่องมือ',
        'การสนับสนุนเป็นลายลักษณ์อักษร ตอบภายในหนึ่งวันทำการ',
        'รวมการอัปเดตและเครื่องมือใหม่ ส่งมอบทุกไตรมาสสำหรับเวอร์ชันเครือข่ายภายใน',
      ],
      priceUnit: 'CHF ต่อปี',
      tiers: [
        { id: 'petit', label: 'สำนักงานหรือสำนักงานเล็กไม่เกิน 5 คน', button: 'สมัครใช้งาน' },
        { id: 'moyen', label: 'ตั้งแต่ 6 ถึง 20 คน', button: 'สมัครใช้งาน' },
        { id: 'grand', label: 'มากกว่า 20 คน หรือหลายสถานที่', button: 'สมัครใช้งาน' },
      ],
      fallbackButton: 'ติดต่อเราทางอีเมล',
      emailSubjectPrefix: 'ใบอนุญาต VellumPDF Cabinet',
      stripeNote:
        'ราคาต่อปี ไม่รวมภาษีมูลค่าเพิ่ม การขายดำเนินการโดย Stripe ซึ่งเพิ่มภาษีมูลค่าเพิ่มของสวิตเซอร์แลนด์ 8.1% เมื่อชำระเงินแล้วนำส่งเอง ส่วนผู้จัดทำไม่อยู่ภายใต้ภาษีมูลค่าเพิ่ม ใบอนุญาตต่ออายุอัตโนมัติทุกปี คุณยกเลิกได้ทุกเมื่อก่อนวันครบกำหนดโดยไม่มีค่าใช้จ่าย การชำระเงินดำเนินการโดย Stripe ใบแจ้งหนี้ถูกส่งโดยอัตโนมัติ และใบรับรองออกในนามของสำนักงานที่ระบุขณะชำระเงิน',
    },
    forWhom: {
      title: 'ออกแบบมาสำหรับเอกสารที่ไม่ควรเผยแพร่ต่อ',
      subtitle: 'สัญญา สลิปเงินเดือน แฟ้มลูกค้า เอกสารทางการแพทย์',
      metiers: [
        'สำนักงานทนายความและโนตารี',
        'สำนักงานบัญชีและที่ปรึกษาการเงิน',
        'ฝ่ายบุคคลและเงินเดือน',
        'คลินิกและบริษัทประกัน',
      ],
    },
    faqEyebrow: 'คำถามที่พบบ่อยเกี่ยวกับราคา',
    faqs: [
      {
        q: 'ทำไมทุกอย่างจึงฟรีและไม่จำกัด',
        a: 'เพราะการประมวลผลเกิดขึ้นทั้งหมดบนอุปกรณ์ของคุณ เราไม่มีเซิร์ฟเวอร์ที่ต้องเช่าเพื่อแปลง รวม หรือรู้จำข้อความในเอกสารของคุณ ต้นทุนที่มักเป็นเหตุผลของการเก็บค่าสมาชิก คือการคำนวณฝั่งเซิร์ฟเวอร์ ไม่มีอยู่ที่เรา การจำกัดเวอร์ชันฟรีจึงเป็นการตัดสินใจเชิงพาณิชย์ล้วน ๆ และเราเลือกที่จะไม่ทำ',
      },
      {
        q: 'แล้วใบอนุญาต Cabinet ขายอะไรกันแน่',
        a: 'ไม่ได้ปลดล็อกฟังก์ชันใด เพราะเครื่องมือเปิดให้ใช้ทั้งหมดอยู่แล้ว สิ่งที่ขายคือสิ่งที่องค์กรซึ่งต้องรักษาความลับทางวิชาชีพต้องการรอบ ๆ เครื่องมือ ได้แก่ ใบรับรองเป็นลายลักษณ์อักษรที่นำไปเก็บในทะเบียนการประมวลผลได้ เวอร์ชันที่ทำงานบนเครือข่ายของตนเองโดยไม่ต้องพึ่งอินเทอร์เน็ต อัตลักษณ์ภาพขององค์กร และผู้ติดต่อที่ตอบเป็นลายลักษณ์อักษร',
      },
      {
        q: 'ฉันติดตั้ง VellumPDF เองโดยไม่มีใบอนุญาต Cabinet ได้หรือไม่',
        a: 'ได้ โค้ดเผยแพร่ภายใต้ใบอนุญาต GNU AGPL เวอร์ชัน 3 คุณติดตั้งและปรับแต่งได้ฟรีโดยปฏิบัติตามใบอนุญาตนี้ ใบอนุญาต Cabinet ช่วยให้คุณไม่ต้องทำงานส่วนนี้เอง และเพิ่มใบรับรองที่ลงนามแล้วกับการสนับสนุนเป็นลายลักษณ์อักษร หากต้องการนำ VellumPDF ไปรวมในผลิตภัณฑ์ที่ไม่เปิดเผยโค้ด โปรดเขียนถึงเรา เราสามารถให้ใบอนุญาตเชิงพาณิชย์ได้',
      },
      {
        q: 'ทำไมใบรับรองจึงมีคุณค่า',
        a: 'เพราะสำนักงานหรือสำนักงานบัญชีต้องสามารถแสดงให้เห็นว่าเอกสารของลูกค้าไปที่ไหน กับชุดเครื่องมือ PDF ออนไลน์แบบทั่วไป คำตอบคือ “บนเซิร์ฟเวอร์ของผู้ให้บริการ” ซึ่งต้องมีสัญญาจ้างช่วงและการวิเคราะห์ความเสี่ยง กับ VellumPDF คำตอบคือ “ไม่ไปที่ไหนเลย” แต่ยังต้องพิสูจน์ได้บนกระดาษ',
      },
      {
        q: 'สมัครใบอนุญาต Cabinet ได้อย่างไร',
        a: 'เลือกระดับที่ตรงกับขนาดขององค์กรของคุณ แล้วคลิกปุ่มที่เกี่ยวข้อง การชำระเงินทำออนไลน์ผ่าน Stripe ภายในไม่กี่ขณะ ใบแจ้งหนี้จะถูกส่งให้คุณโดยอัตโนมัติ และเราออกใบรับรองในนามของสำนักงานที่ระบุขณะชำระเงิน มีคำถามก่อนตัดสินใจหรือไม่ เขียนมาหาเรา เราตอบเป็นลายลักษณ์อักษร',
      },
      {
        q: 'ฉันได้รับคีย์ใบอนุญาตแล้ว เปิดใช้งานอย่างไร',
        a: 'คีย์ของคุณ (ขึ้นต้นด้วย VLC1) จะส่งถึงคุณทางอีเมลหลังชำระเงิน เปิดหน้าเอกสารรับรองของเว็บไซต์ วางคีย์ในกล่อง “มีคีย์อยู่แล้วใช่ไหม” ที่ท้ายหน้า แล้วคลิกเปิดใช้งาน เอกสารรับรองที่ระบุชื่อและแอปพลิเคชันที่ติดตั้งได้จะพร้อมใช้ทันทีบนเครื่องนี้ คีย์อยู่ในเบราว์เซอร์ของคุณและไม่ถูกส่งไปที่ไหน',
      },
    ],
  },
  ja: {
    eyebrow: '料金',
    title: 'ご自身には無料。証明が必要な方には有料。',
    intro:
      'ツールは、お使いのデバイスで動き、当社に費用がかからないため、無料で、利用制限もありません。当社が料金をいただくのは、守秘義務を負う組織が、ツールの周りに必要とするものです。',
    free: {
      badge: 'どなたでも',
      price: '無料',
      subtitle: '制限もアカウントもなく、これからもずっと。',
      features: [
        'ツール群のPDFツールすべて。例外はありません',
        'ファイル数は無制限で、割り当ても順番待ちもありません',
        'OCR、取り消せない墨消し、テキスト編集も含まれます',
        'アカウントの作成も、広告も、トラッカーもありません',
        '100％ローカル処理で、お使いのブラウザー内で完結します',
      ],
      button: 'ツールを開く',
    },
    cabinet: {
      badge: 'VellumPDF Cabinet',
      subtitle: '年間ライセンスです。どの段階でも内容は同じで、組織の規模によってだけ、料金が変わります。',
      features: [
        'ローカル処理の書面による宣言書。スイス連邦データ保護法（nLPD）／GDPRの処理記録に使えます',
        '社内ネットワーク向けに準備した版。インターネットへのアクセスは不要で、書面での導入支援が付きます',
        '貴社の色とロゴを、ツールに反映できます',
        '書面でのサポート。営業日1日以内にお返事します',
        'アップデートと新しいツールを含みます。社内ネットワーク版には、四半期ごとにお届けします',
      ],
      priceUnit: 'CHF／年',
      tiers: [
        { id: 'petit', label: '5人までの事務所または会計事務所', button: '申し込む' },
        { id: 'moyen', label: '6〜20人', button: '申し込む' },
        { id: 'grand', label: '21人以上、または複数の拠点', button: '申し込む' },
      ],
      fallbackButton: 'メールでお問い合わせ',
      emailSubjectPrefix: 'VellumPDF Cabinet ライセンス',
      stripeNote:
        '年額で、付加価値税（VAT）別の価格です。販売はStripeが行い、お支払いの際に、スイスのVAT 8.1％を加えて納付します。発行者自身は、VATの課税対象ではありません。ライセンスは、毎年自動的に更新されます。期限の前なら、いつでも、費用なしで解約できます。お支払いはStripeが処理し、請求書は自動的に送られ、宣言書は、お支払いの際に指定された事務所の名義で発行されます。',
    },
    forWhom: {
      title: '外に出してはいけない書類のために',
      subtitle: '契約書、給与明細、顧客の書類、医療関係の書類。',
      metiers: [
        '法律事務所と公証人事務所',
        '会計事務所と税理士事務所',
        '人事部門と給与計算部門',
        '医療機関と保険会社',
      ],
    },
    faqEyebrow: '料金についてのよくある質問',
    faqs: [
      {
        q: 'なぜすべてが無料で、制限がまったくないのですか？',
        a: '処理が、すべてお使いのデバイス上で行われるためです。ドキュメントの変換、結合、文字認識のために借りるサーバーが、当社にはありません。ふつうなら、有料の購読を正当化する費用、つまりサーバー上の計算が、当社にはそもそも存在しないのです。無料版に制限を設けるのは、純粋に商業上の判断になります。当社は、それをやめる方を選びました。',
      },
      {
        q: 'では、Cabinetライセンスは、具体的に何を売っているのですか？',
        a: '機能は何も解除しません。すべてのツールは、すでに開かれています。販売しているのは、守秘義務を負う組織が、ツールの周りに必要とするものです。処理記録に添付できる書面の宣言書、インターネットに依存せず、ご自身のネットワーク内で動く版、貴社のビジュアルアイデンティティ、そして書面で答えてくれる窓口です。',
      },
      {
        q: 'Cabinetライセンスなしで、自分でVellumPDFをインストールできますか？',
        a: 'はい。コードはGNU AGPLバージョン3で公開されており、このライセンスを守れば、無料でインストールし、調整できます。Cabinetライセンスは、その手間を省き、署名入りの宣言書と書面でのサポートを加えるものです。コードを公開しない製品にVellumPDFを組み込む場合は、ご連絡ください。商用ライセンスをご用意できます。',
      },
      {
        q: 'なぜ、宣言書に価値があるのですか？',
        a: '事務所や会計事務所は、顧客の書類がどこを通るかを、示せなければならないからです。一般的なオンラインのPDFサービスでは、答えは「提供元のサーバーを通ります」となり、再委託の契約とリスク分析が必要になります。VellumPDFなら、答えは「どこも通りません」です。ただし、それを書面で示せなければなりません。',
      },
      {
        q: 'Cabinetライセンスは、どうやって申し込みますか？',
        a: '組織の規模に合った段階を選び、そのボタンをクリックしてください。お支払いは、Stripeによるオンライン決済で、ほんの数分で済みます。請求書は自動的に送られ、宣言書は、お支払いの際に指定された事務所の名義で発行します。決める前にご不明な点がありましたら、メールでお問い合わせください。書面でお答えします。',
      },
      {
        q: 'ライセンスキーを受け取りました。どうやって有効にしますか？',
        a: 'キー（VLC1で始まります）は、お支払いのあと、メールで届きます。サイトの「宣言書」ページを開き、ページ末尾の「ライセンスキーをお持ちですか？」の欄に貼り付けて、「有効化」をクリックしてください。そのパソコンで、名義入りの宣言書とインストール版アプリが、すぐに使えるようになります。キーはお使いのブラウザー内にとどまり、どこにも送信されません。',
      },
    ],
  },
  uk: {
    eyebrow: 'Ціни',
    title: 'Безкоштовно для Вас. Платно для тих, кому потрібне підтвердження.',
    intro:
      'Інструменти безкоштовні та без обмежень, адже працюють на Вашому пристрої й нічого нам не коштують. Ми беремо плату за те, що потрібно організації, яка зобовʼязана дотримуватися професійної таємниці, навколо самого інструмента.',
    free: {
      badge: 'Для всіх',
      price: 'Безкоштовно',
      subtitle: 'Без обмежень, без облікового запису, назавжди.',
      features: [
        'Усі PDF-інструменти набору, без винятків',
        'Необмежена кількість файлів, без квот і черги',
        'OCR, остаточне приховування даних і редагування тексту включено',
        'Жодного облікового запису, жодної реклами, жодних трекерів',
        'Обробка на 100 % локально, у Вашому браузері',
      ],
      button: 'Відкрити інструмент',
    },
    cabinet: {
      badge: 'VellumPDF Cabinet',
      subtitle: 'Річна ліцензія. Однаковий набір можливостей на кожному рівні: ціна залежить лише від розміру Вашої організації.',
      features: [
        'Письмова довідка про локальну обробку для Вашого реєстру nLPD / GDPR',
        'Версія, підготовлена для Вашої внутрішньої мережі, без доступу до інтернету, з письмовою допомогою під час встановлення',
        'Ваші кольори та Ваш логотип в інструменті',
        'Письмова підтримка, відповідь протягом одного робочого дня',
        'Оновлення та нові інструменти включено: для версії внутрішньої мережі вони надходять щокварталу',
      ],
      priceUnit: 'CHF на рік',
      tiers: [
        { id: 'petit', label: 'Бюро або фідуціарна фірма до 5 осіб', button: 'Оформити' },
        { id: 'moyen', label: 'Від 6 до 20 осіб', button: 'Оформити' },
        { id: 'grand', label: 'Понад 20 осіб або кілька офісів', button: 'Оформити' },
      ],
      fallbackButton: 'Напишіть нам електронною поштою',
      emailSubjectPrefix: 'Ліцензія VellumPDF Cabinet',
      stripeNote:
        'Ціна за рік, без ПДВ. Продаж здійснює Stripe, який у момент оплати додає швейцарський ПДВ у розмірі 8,1 % і перераховує його; видавець, зі свого боку, не є платником ПДВ. Ліцензія автоматично поновлюється щороку; Ви можете скасувати її будь-коли до завершення терміну, безкоштовно. Платіж обробляє Stripe: рахунок надсилається автоматично, а довідка оформлюється на імʼя бюро, вказане під час оплати.',
    },
    forWhom: {
      title: 'Створено для документів, які не повинні циркулювати',
      subtitle: 'Договори, розрахункові листки, досьє клієнтів, медичні документи.',
      metiers: [
        'Адвокатські бюро та нотаріальні контори',
        'Фідуціарні фірми та бухгалтерські бюро',
        'Відділи кадрів і розрахунку заробітної плати',
        'Медичні кабінети та страхові компанії',
      ],
    },
    faqEyebrow: 'Поширені запитання про ціни',
    faqs: [
      {
        q: 'Чому все безкоштовно і без жодних обмежень?',
        a: 'Тому що обробка відбувається цілком на Вашому пристрої: нам не потрібно орендувати жодного сервера, щоб конвертувати, обʼєднувати чи розпізнавати Ваші документи. Витрата, яка зазвичай виправдовує підписку, тобто обчислення на сервері, у нашому випадку просто відсутня. Обмежувати безкоштовну версію було б суто комерційним рішенням, і ми віддаємо перевагу тому, щоб від нього відмовитися.',
      },
      {
        q: 'Що ж тоді саме продає ліцензія Cabinet?',
        a: 'Вона не відкриває жодної функції: усі інструменти вже доступні. Вона пропонує те, що потрібно організації, яка зобовʼязана дотримуватися професійної таємниці, навколо самого інструмента: письмову довідку, яку можна додати до Вашого реєстру обробки даних, версію, що працює у Вашій власній мережі без залежності від інтернету, Вашу візуальну ідентичність і співрозмовника, який відповідає письмово.',
      },
      {
        q: 'Чи можна встановити VellumPDF самостійно, без ліцензії Cabinet?',
        a: 'Так. Код опубліковано за ліцензією GNU AGPL версії 3: Ви можете безкоштовно встановити й адаптувати його, дотримуючись цієї ліцензії. Ліцензія Cabinet позбавляє Вас цієї роботи й додає підписану довідку та письмову підтримку. Щоб вбудувати VellumPDF у продукт із закритим кодом, напишіть нам: можлива комерційна ліцензія.',
      },
      {
        q: 'Чому довідка має цінність?',
        a: 'Тому що бюро чи фідуціарна фірма мусить мати змогу показати, якими шляхами проходять документи їхніх клієнтів. У звичайному онлайн-наборі PDF-інструментів відповідь така: «через сервери постачальника», а це передбачає договір про субпідряд і аналіз ризиків. З VellumPDF відповідь така: «нікуди», але це потрібно вміти підтвердити письмово.',
      },
      {
        q: 'Як придбати ліцензію Cabinet?',
        a: 'Оберіть рівень, що відповідає розміру Вашої організації, і натисніть відповідну кнопку: оплата проходить онлайн через Stripe, за кілька миттєвостей. Рахунок надсилається автоматично, а довідку ми оформлюємо на імʼя бюро, вказане під час оплати. Маєте запитання, перш ніж вирішити? Напишіть нам, ми відповімо письмово.',
      },
      {
        q: 'Я отримав ключ ліцензії: як його активувати?',
        a: 'Ваш ключ (починається з VLC1) надходить електронною поштою після оплати. Відкрийте сторінку «Довідка» на сайті, вставте його в блок «Вже маєте ключ?» внизу сторінки та натисніть «Активувати»: іменна довідка й застосунок для встановлення одразу стануть доступними на цьому компʼютері. Ключ залишається у Вашому браузері й нікуди не надсилається.',
      },
    ],
  },
  ko: {
    eyebrow: '요금',
    title: '사용자에게는 무료. 증빙이 필요한 곳에는 유료.',
    intro:
      '도구는 사용자의 기기에서 작동하여 저희에게 비용이 들지 않으므로 무료이며 제한이 없습니다. 저희가 비용을 받는 것은, 직업상 비밀 유지 의무가 있는 조직이 도구 주변에서 필요로 하는 것입니다.',
    free: {
      badge: '모든 분께',
      price: '무료',
      subtitle: '제한도, 계정도 없이 영원히.',
      features: [
        '도구 모음의 모든 PDF 도구, 예외 없이',
        '무제한 파일, 할당량도 대기열도 없음',
        'OCR, 영구적인 민감 정보 가리기, 텍스트 편집 포함',
        '만들어야 하는 계정도, 광고도, 추적기도 없음',
        '브라우저에서 이루어지는 100 % 로컬 처리',
      ],
      button: '도구 열기',
    },
    cabinet: {
      badge: 'VellumPDF Cabinet',
      subtitle: '연간 라이선스입니다. 모든 등급의 구성은 같으며, 조직 규모에 따라 가격만 달라집니다.',
      features: [
        'nLPD / GDPR 처리 기록부에 넣을 수 있는, 로컬 처리에 관한 서면 확인서',
        '인터넷에 접속하지 않는 내부 네트워크용으로 준비된 버전, 서면 설치 지원 포함',
        '도구에 적용되는 조직의 색상과 로고',
        '서면 지원, 영업일 기준 하루 안에 답변',
        '업데이트와 새 도구 포함 — 내부 네트워크 버전에는 분기마다 제공',
      ],
      priceUnit: 'CHF / 년',
      tiers: [
        { id: 'petit', label: '5명 이하의 사무소 또는 회계 법인', button: '구독하기' },
        { id: 'moyen', label: '6~20명', button: '구독하기' },
        { id: 'grand', label: '20명 초과 또는 여러 사무소', button: '구독하기' },
      ],
      fallbackButton: '이메일로 문의하기',
      emailSubjectPrefix: 'VellumPDF Cabinet 라이선스',
      stripeNote:
        '가격은 연 단위이며 부가가치세(VAT)는 별도입니다. 판매는 Stripe를 통해 이루어지며, Stripe가 결제 시점에 스위스 VAT 8.1 %를 더해 납부합니다. 발행인은 VAT 납세 의무자가 아닙니다. 라이선스는 매년 자동으로 갱신되며, 만료 전에는 언제든지 비용 없이 해지할 수 있습니다. 결제는 Stripe에서 처리되며, 청구서는 자동으로 발송되고 확인서는 결제 시점에 입력한 사무소 이름으로 발급됩니다.',
    },
    forWhom: {
      title: '유통되어서는 안 되는 문서를 위해 설계되었습니다',
      subtitle: '계약서, 급여명세서, 고객 서류, 의료 문서.',
      metiers: [
        '법률사무소 및 공증인 사무소',
        '회계 법인 및 회계 사무소',
        '인사 및 급여 부서',
        '병의원 및 보험사',
      ],
    },
    faqEyebrow: '요금에 관한 자주 묻는 질문',
    faqs: [
      {
        q: '왜 모든 것이 아무 제한 없이 무료인가요?',
        a: '처리가 전적으로 사용자의 기기에서 이루어지기 때문입니다. 문서를 변환하고, 병합하고, 인식하기 위해 저희가 빌려야 하는 서버가 없습니다. 보통 구독을 정당화하는 비용인 서버 계산이 저희에게는 존재하지 않습니다. 따라서 무료 버전을 제한하는 것은 순전히 상업적인 결정이 되며, 저희는 그 결정을 하지 않기로 했습니다.',
      },
      {
        q: '그렇다면 Cabinet 라이선스는 정확히 무엇을 판매하나요?',
        a: '어떤 기능도 잠금 해제하지 않습니다. 모든 도구가 이미 열려 있습니다. 라이선스가 제공하는 것은 직업상 비밀 유지 의무가 있는 조직이 도구 주변에서 필요로 하는 것들입니다: 처리 기록부에 포함할 수 있는 서면 확인서, 인터넷에 의존하지 않고 자체 네트워크에서 작동하는 버전, 조직의 시각적 정체성, 그리고 서면으로 답변하는 담당자입니다.',
      },
      {
        q: 'Cabinet 라이선스 없이 VellumPDF를 직접 설치할 수 있나요?',
        a: '네. 코드는 GNU AGPL 버전 3 라이선스로 공개되어 있어, 이 라이선스를 준수하면 무료로 설치하고 수정할 수 있습니다. Cabinet 라이선스는 그 작업을 대신해 드리고 서명된 확인서와 서면 지원을 더해 드립니다. 코드를 공개하지 않는 제품에 VellumPDF를 통합하려면 저희에게 문의해 주세요. 상용 라이선스가 가능합니다.',
      },
      {
        q: '확인서는 왜 가치가 있나요?',
        a: '법률사무소나 회계 법인은 고객 문서가 어디를 거쳐 가는지 입증할 수 있어야 하기 때문입니다. 일반적인 온라인 PDF 도구 모음에서는 그 답이 「공급업체의 서버를 거칩니다」가 되며, 이는 재위탁 계약과 위험 분석을 전제로 합니다. VellumPDF에서는 「어디도 거치지 않습니다」가 답이지만, 이를 서면으로 입증할 수 있어야 합니다.',
      },
      {
        q: 'Cabinet 라이선스는 어떻게 구독하나요?',
        a: '조직 규모에 맞는 등급을 선택하고 해당 버튼을 클릭하세요. 결제는 Stripe를 통해 온라인으로 몇 초 만에 이루어집니다. 청구서는 자동으로 발송되며, 확인서는 결제 시점에 입력한 사무소 이름으로 발급해 드립니다. 결정하기 전에 궁금한 점이 있으신가요? 이메일로 문의해 주시면 서면으로 답변드립니다.',
      },
      {
        q: '라이선스 키를 받았습니다. 어떻게 활성화하나요?',
        a: '키(VLC1로 시작)는 결제 후 이메일로 도착합니다. 사이트의 확인서 페이지를 열고, 페이지 하단의 「이미 키가 있으신가요?」 블록에 붙여넣은 다음 활성화를 클릭하세요. 그 컴퓨터에서 기명 확인서와 설치형 앱을 바로 사용할 수 있게 됩니다. 키는 브라우저에만 보관되며 어디에도 전송되지 않습니다.',
      },
    ],
  },
  ru: {
    eyebrow: 'Тарифы',
    title: 'Бесплатно для вас. Платно для тех, кому нужно это доказывать.',
    intro:
      'Инструменты бесплатны и без ограничений, потому что работают на вашем устройстве и ничего нам не стоят. Мы берём плату за то, что нужно организации, связанной профессиональной тайной, вокруг самого инструмента.',
    free: {
      badge: 'Для всех',
      price: 'Бесплатно',
      subtitle: 'Без ограничений, без аккаунта, навсегда.',
      features: [
        'Все инструменты для PDF из набора, без исключений',
        'Неограниченное число файлов, никаких квот, никакой очереди',
        'OCR, окончательное скрытие данных и изменение текста включены',
        'Не нужно создавать аккаунт, никакой рекламы, никаких трекеров',
        '100 % локальная обработка в вашем браузере',
      ],
      button: 'Открыть инструмент',
    },
    cabinet: {
      badge: 'VellumPDF Cabinet',
      subtitle: 'Годовая лицензия. На каждом уровне одно и то же содержание — цену меняет только размер вашей организации.',
      features: [
        'Письменное подтверждение локальной обработки для вашего реестра nLPD / GDPR',
        'Версия, подготовленная для внутренней сети, без доступа в интернет, с письменной помощью при установке',
        'ваши цвета и ваш логотип на инструменте',
        'Поддержка в письменном виде, ответ в течение одного рабочего дня',
        'Обновления и новые инструменты включены — для версии во внутренней сети поставляются каждый квартал',
      ],
      priceUnit: 'CHF в год',
      tiers: [
        { id: 'petit', label: 'Контора или кабинет до 5 человек', button: 'Оформить подписку' },
        { id: 'moyen', label: 'От 6 до 20 человек', button: 'Оформить подписку' },
        { id: 'grand', label: 'Более 20 человек или несколько площадок', button: 'Оформить подписку' },
      ],
      fallbackButton: 'Написать нам по электронной почте',
      emailSubjectPrefix: 'Лицензия VellumPDF Cabinet',
      stripeNote:
        'Цена за год, без НДС. Продажу осуществляет Stripe, который добавляет швейцарский НДС в размере 8,1 % в момент оплаты и перечисляет его; сам издатель плательщиком НДС не является. Лицензия продлевается автоматически каждый год; вы можете отменить её в любой момент до окончания срока, без комиссий. Платёж обрабатывается Stripe: счёт отправляется автоматически, а подтверждение оформляется на имя организации, указанное при оплате.',
    },
    forWhom: {
      title: 'Создано для документов, которые не должны ходить по рукам',
      subtitle: 'Договоры, расчётные листки, дела клиентов, медицинские документы.',
      metiers: [
        'Адвокатские и нотариальные конторы',
        'Бухгалтерские и аудиторские фирмы',
        'Отделы кадров и расчёта зарплаты',
        'Медицинские кабинеты и страховые компании',
      ],
    },
    faqEyebrow: 'Частые вопросы о тарифах',
    faqs: [
      {
        q: 'Почему всё бесплатно и без ограничений?',
        a: 'Потому что обработка полностью происходит на вашем устройстве: нам не нужно арендовать сервер, чтобы преобразовывать, объединять или распознавать ваши документы. Затрат, которыми обычно оправдывают подписку, — вычислений на стороне сервера — у нас нет. Ограничивать бесплатную версию было бы чисто коммерческим решением, и мы предпочитаем без него обойтись.',
      },
      {
        q: 'Что же именно продаёт лицензия Cabinet?',
        a: 'Она не открывает никаких функций: все инструменты и так открыты. Она продаёт то, что нужно организации, связанной профессиональной тайной, вокруг инструмента, — письменное подтверждение, которое можно приобщить к реестру обработки данных, версию, работающую в собственной сети без зависимости от интернета, фирменный стиль и собеседника, который отвечает в письменном виде.',
      },
      {
        q: 'Можно ли установить VellumPDF самостоятельно, без лицензии Cabinet?',
        a: 'Да. Код опубликован по лицензии GNU AGPL версии 3: его можно бесплатно установить и доработать, соблюдая эту лицензию. Лицензия Cabinet избавляет от этой работы и добавляет подписанное подтверждение и письменную поддержку. Чтобы встроить VellumPDF в продукт с закрытым кодом, напишите нам: возможна коммерческая лицензия.',
      },
      {
        q: 'Чем ценно такое подтверждение?',
        a: 'Потому что адвокатская контора или бухгалтерская фирма должна уметь показать, куда попадают документы её клиентов. У обычного онлайн-сервиса для PDF ответ — «на серверы поставщика», а это предполагает договор о субподряде и анализ рисков. У VellumPDF ответ — «никуда», но это ещё нужно суметь доказать на бумаге.',
      },
      {
        q: 'Как оформить лицензию Cabinet?',
        a: 'Выберите уровень, соответствующий размеру вашей организации, и нажмите соответствующую кнопку: оплата проходит онлайн через Stripe за несколько мгновений. Счёт отправляется вам автоматически, а подтверждение мы оформляем на имя организации, указанное при оплате. Есть вопрос перед решением? Напишите нам — мы отвечаем в письменном виде.',
      },
      {
        q: 'Я получил ключ лицензии: как его активировать?',
        a: 'ваш ключ (он начинается с VLC1) приходит вам по электронной почте после оплаты. Откройте страницу «Подтверждение» на сайте, вставьте ключ в блок «У вас уже есть ключ?» внизу страницы и нажмите «Активировать»: именное подтверждение и устанавливаемое приложение сразу становятся доступны на этом компьютере. Ключ остаётся в вашем браузере и никуда не отправляется.',
      },
    ],
  },
  zh: {
    eyebrow: '资费',
    title: '对您免费。对需要证明的机构收费。',
    intro:
      '这些工具免费且不受限制，因为它们在您的设备上运行，对我们来说没有任何成本。我们收费的，是一家负有职业保密义务的机构在工具之外所需要的东西。',
    free: {
      badge: '面向所有人',
      price: '免费',
      subtitle: '不受限制，无需账号，永远如此。',
      features: [
        '套件中的所有 PDF 工具，无一例外',
        '文件数量不限，没有配额，无需排队',
        '包含 OCR、永久涂黑和文字修改',
        '无需创建账号，没有广告，没有追踪器',
        '100% 本地处理，就在您的浏览器中',
      ],
      button: '打开工具',
    },
    cabinet: {
      badge: 'VellumPDF Cabinet',
      subtitle: '年度许可。每一档的内容都相同——只有您机构的规模会影响价格。',
      features: [
        '本地处理的书面证明，供您的 nLPD / GDPR 记录册使用',
        '为您的内部网络准备好的版本，无需访问互联网，并附书面安装协助',
        '工具上使用您的配色和标志',
        '书面支持，一个工作日内回复',
        '包含更新和新工具——内部网络版本按季度交付',
      ],
      priceUnit: '瑞士法郎/年',
      tiers: [
        { id: 'petit', label: '最多 5 人的事务所', button: '订阅' },
        { id: 'moyen', label: '6 至 20 人', button: '订阅' },
        { id: 'grand', label: '20 人以上，或多个办公地点', button: '订阅' },
      ],
      fallbackButton: '通过电子邮件联系我们',
      emailSubjectPrefix: 'VellumPDF Cabinet 许可证',
      stripeNote:
        '价格按年计算，不含增值税。销售由 Stripe 办理，Stripe 会在付款时加收 8.1% 的瑞士增值税并代为缴纳；出版方本身不属于增值税纳税人。许可证每年自动续期；您可以在到期之前随时取消，不收取任何费用。付款由 Stripe 处理：发票会自动发送，证明则以付款时填写的事务所名称出具。',
    },
    forWhom: {
      title: '专为不应流转的文档而设计',
      subtitle: '合同、工资单、客户档案、医疗材料。',
      metiers: [
        '律师和公证人事务所',
        '会计与审计事务所',
        '人力资源与薪资部门',
        '诊所与保险机构',
      ],
    },
    faqEyebrow: '关于资费的常见问题',
    faqs: [
      {
        q: '为什么一切都免费、不受限制？',
        a: '因为处理完全在您的设备上进行：我们没有任何服务器需要租用，来转换、合并或识别您的文档。通常用来为订阅收费提供理由的成本——服务器端的计算——在我们这里并不存在。因此，限制免费版本纯粹是一种商业选择，而我们更愿意不这样做。',
      },
      {
        q: '那么 Cabinet 许可证究竟卖的是什么？',
        a: '它不会解锁任何功能：所有工具本来就都是开放的。它出售的，是一家受职业保密义务约束的机构在工具之外所需要的东西——一份可以归入其处理记录册的书面证明、一个在自己的内部网络上运行而不依赖互联网的版本、它自己的视觉形象，以及一位以书面方式回复的联系人。',
      },
      {
        q: '没有 Cabinet 许可证，我可以自己安装 VellumPDF 吗？',
        a: '可以。代码以 GNU AGPL 第 3 版许可证发布：只要遵守该许可证，您就可以免费安装和修改。Cabinet 许可证为您省去这项工作，并附加经签署的证明和书面支持。如需将 VellumPDF 集成到不公开代码的产品中，请写信给我们：可以提供商业许可证。',
      },
      {
        q: '为什么证明有价值？',
        a: '因为事务所或会计师事务所必须能够说明其客户的文档去了哪里。对于传统的在线 PDF 套件，答案是“在服务商的服务器上”，这就需要有分包合同和风险分析。对于 VellumPDF，答案是“哪里也没去”——而这一点还得能在纸面上证明。',
      },
      {
        q: '如何订阅 Cabinet 许可证？',
        a: '请选择与您机构规模相符的档位，然后点击相应的按钮：付款通过 Stripe 在线完成，只需片刻。发票会自动发送给您，我们会以付款时填写的事务所名称出具证明。在决定之前有疑问？请给我们写信，我们会以书面方式回复。',
      },
      {
        q: '我收到了许可证密钥：如何激活？',
        a: '您的密钥（以 VLC1 开头）会在付款后通过电子邮件发送给您。请打开本站的“证明”页面，把它粘贴到页面底部的“您已经有密钥了吗？”区块中，然后点击“激活”：实名的证明和可安装的应用会立即在这台电脑上可用。密钥只保存在您的浏览器中，不会发送到任何地方。',
      },
    ],
  },
  pl: {
    eyebrow: 'Cennik',
    title: 'Darmowe dla Ciebie. Płatne dla tych, którzy muszą to udowodnić.',
    intro:
      'Narzędzia są darmowe i bez limitu, bo działają na Twoim urządzeniu i nic nas nie kosztują. To, co pobieramy, to coś, czego potrzebuje organizacja objęta tajemnicą zawodową wokół samego narzędzia.',
    free: {
      badge: 'Dla wszystkich',
      price: 'Darmowe',
      subtitle: 'Bez limitu, bez konta, na zawsze.',
      features: [
        'Wszystkie narzędzia PDF pakietu, bez wyjątku',
        'Nieograniczona liczba plików, bez limitu, bez kolejki',
        'OCR, trwałe zaczernianie i edycja tekstu w zestawie',
        'Żadnego konta do założenia, żadnych reklam, żadnych trackerów',
        'Przetwarzanie w 100% lokalne, w Twojej przeglądarce',
      ],
      button: 'Otwórz narzędzie',
    },
    cabinet: {
      badge: 'VellumPDF Cabinet',
      subtitle: 'Licencja roczna. Ta sama zawartość na każdym poziomie — tylko wielkość Twojej struktury zmienia cenę.',
      features: [
        'Pisemne oświadczenie o lokalnym przetwarzaniu, do Twojego rejestru nLPD / RODO',
        'Wersja przygotowana dla Twojej sieci wewnętrznej, bez dostępu do internetu, z pisemną pomocą przy instalacji',
        'Twoje kolory i logo w narzędziu',
        'Wsparcie na piśmie, odpowiedź w ciągu jednego dnia roboczego',
        'Aktualizacje i nowe narzędzia w zestawie — dostarczane co kwartał dla wersji sieci wewnętrznej',
      ],
      priceUnit: 'CHF rocznie',
      tiers: [
        { id: 'petit', label: 'Kancelaria lub biuro powiernicze do 5 osób', button: 'Zamów' },
        { id: 'moyen', label: 'Od 6 do 20 osób', button: 'Zamów' },
        { id: 'grand', label: 'Ponad 20 osób albo kilka siedzib', button: 'Zamów' },
      ],
      fallbackButton: 'Napisz do nas e-mailem',
      emailSubjectPrefix: 'Licencja VellumPDF Cabinet',
      stripeNote:
        'Cena roczna, bez VAT. Sprzedaż realizuje Stripe, który dolicza szwajcarski VAT w wysokości 8,1% w momencie płatności i go odprowadza; wydawca z kolei nie podlega VAT. Licencja jest odnawiana automatycznie co roku; możesz ją anulować w dowolnym momencie przed terminem, bez kosztów. Płatność jest przetwarzana przez Stripe: faktura jest wysyłana automatycznie, a oświadczenie wystawiane na nazwę biura wskazanego w momencie płatności.',
    },
    forWhom: {
      title: 'Pomyślane dla dokumentów, które nie powinny krążyć',
      subtitle: 'Umowy, odcinki wypłaty, dokumentacja klientów, dokumenty medyczne.',
      metiers: [
        'Kancelarie adwokackie i notarialne',
        'Biura powiernicze i rachunkowe',
        'Dział HR i płace',
        'Gabinety lekarskie i ubezpieczyciele',
      ],
    },
    faqEyebrow: 'Najczęstsze pytania o cennik',
    faqs: [
      {
        q: 'Dlaczego wszystko jest darmowe, bez żadnego limitu?',
        a: 'Ponieważ przetwarzanie odbywa się całkowicie na Twoim urządzeniu: nie mamy żadnego serwera do wynajęcia, aby konwertować, łączyć czy rozpoznawać Twoje dokumenty. Koszt, który zwykle uzasadnia subskrypcję — obliczenia na serwerze — po prostu w naszym przypadku nie istnieje. Ograniczenie darmowej wersji byłoby więc czysto komercyjną decyzją, z której wolimy zrezygnować.',
      },
      {
        q: 'Więc co dokładnie sprzedaje licencja Cabinet?',
        a: 'Nie odblokowuje żadnej funkcji: wszystkie narzędzia są już otwarte. Sprzedaje to, czego potrzebuje organizacja objęta tajemnicą zawodową wokół narzędzia — pisemne oświadczenie, które można włączyć do Twojego rejestru czynności przetwarzania, wersję działającą w Twojej własnej sieci bez zależności od internetu, Twoją identyfikację wizualną oraz rozmówcę, który odpowiada na piśmie.',
      },
      {
        q: 'Czy mogę samodzielnie zainstalować VellumPDF, bez licencji Cabinet?',
        a: 'Tak. Kod jest opublikowany na licencji GNU AGPL w wersji 3: możesz go bezpłatnie zainstalować i dostosować, przestrzegając tej licencji. Licencja Cabinet oszczędza Ci tej pracy oraz dodaje podpisane oświadczenie i pisemne wsparcie. Aby włączyć VellumPDF do produktu z zamkniętym kodem, napisz do nas: możliwa jest licencja komercyjna.',
      },
      {
        q: 'Dlaczego oświadczenie ma wartość?',
        a: 'Ponieważ kancelaria lub biuro powiernicze muszą umieć wykazać, przez co przechodzą dokumenty ich klientów. Przy zwykłym pakiecie PDF online odpowiedź brzmi „przez serwery dostawcy”, co zakłada umowę powierzenia przetwarzania i analizę ryzyka. Przy VellumPDF odpowiedź brzmi „przez nic” — ale trzeba umieć to wykazać na piśmie.',
      },
      {
        q: 'Jak zamówić licencję Cabinet?',
        a: 'Wybierz poziom odpowiadający wielkości Twojej struktury i kliknij odpowiedni przycisk: płatność odbywa się online przez Stripe, w kilka chwil. Faktura jest wysyłana automatycznie, a oświadczenie wystawiamy na nazwę biura wskazanego w momencie płatności. Masz wątpliwości przed decyzją? Napisz do nas, odpowiadamy na piśmie.',
      },
      {
        q: 'Mam swój klucz licencyjny: jak go aktywować?',
        a: 'Twój klucz (zaczyna się od VLC1) dociera e-mailem po płatności. Otwórz stronę Oświadczenie na witrynie, wklej go w bloku „Masz już swój klucz?” na końcu strony i kliknij Aktywuj: imienne oświadczenie i instalowalna aplikacja stają się dostępne natychmiast na tym komputerze. Klucz pozostaje w Twojej przeglądarce i nigdzie nie jest wysyłany.',
      },
    ],
  },
  tr: {
    eyebrow: 'Fiyatlandırma',
    title: 'Sizin için ücretsiz. Kanıtlaması gerekenler için ücretli.',
    intro:
      'Araçlar ücretsizdir ve sınırsızdır, çünkü cihazınızda çalışır ve bize hiçbir maliyeti yoktur. Ücretlendirdiğimiz şey, mesleki sır yükümlülüğüne tabi bir kuruluşun araç etrafında ihtiyaç duyduğu şeydir.',
    free: {
      badge: 'Herkes için',
      price: 'Ücretsiz',
      subtitle: 'Sınırsız, hesapsız, sonsuza kadar.',
      features: [
        'Paketin tüm PDF araçları, istisnasız',
        'Sınırsız dosya, kota yok, sıra bekleme yok',
        'OCR, kalıcı karartma ve metin düzenleme dahil',
        'Oluşturulacak hesap yok, reklam yok, izleyici yok',
        '%100 yerel işleme, tarayıcınızda',
      ],
      button: 'Bir araç aç',
    },
    cabinet: {
      badge: 'VellumPDF Cabinet',
      subtitle: 'Yıllık lisans. Her düzeyde aynı içerik — yalnızca kuruluşunuzun büyüklüğü fiyatı değiştirir.',
      features: [
        'nLPD / GDPR kaydınız için yazılı yerel işleme beyanı',
        'İç ağınız için hazırlanmış, internet erişimi gerektirmeyen sürüm, kurulum için yazılı yardımla birlikte',
        'Araçta kendi renkleriniz ve logonuz',
        'Yazılı destek, bir iş günü içinde yanıt',
        'Güncellemeler ve yeni araçlar dahil — iç ağ sürümü için her çeyrekte teslim edilir',
      ],
      priceUnit: 'yılda CHF',
      tiers: [
        { id: 'petit', label: 'En fazla 5 kişilik büro veya mali müşavirlik', button: 'Abone ol' },
        { id: 'moyen', label: '6 ila 20 kişi', button: 'Abone ol' },
        { id: 'grand', label: '20 kişiden fazla, veya birden çok merkez', button: 'Abone ol' },
      ],
      fallbackButton: 'Bize e-posta ile ulaşın',
      emailSubjectPrefix: 'VellumPDF Cabinet lisansı',
      stripeNote:
        'Yıllık fiyat, KDV hariç. Satış, ödeme sırasında %8,1 İsviçre KDV’sini ekleyip aktaran Stripe üzerinden yapılır; yayıncı ise KDV’ye tabi değildir. Lisans her yıl otomatik olarak yenilenir; süresi dolmadan önce herhangi bir zamanda ücretsiz olarak iptal edebilirsiniz. Ödeme Stripe tarafından işlenir: fatura otomatik olarak gönderilir ve beyan, ödeme sırasında belirtilen büro adına düzenlenir.',
    },
    forWhom: {
      title: 'Dolaşmaması gereken belgeler için tasarlandı',
      subtitle: 'Sözleşmeler, maaş bordroları, müvekkil dosyaları, tıbbi belgeler.',
      metiers: [
        'Avukatlık büroları ve noterlikler',
        'Mali müşavirlik ve muhasebe büroları',
        'İK ve bordro departmanları',
        'Tıp muayenehaneleri ve sigorta şirketleri',
      ],
    },
    faqEyebrow: 'Fiyatlandırma hakkında sık sorulan sorular',
    faqs: [
      {
        q: 'Neden her şey, hiçbir sınır olmadan ücretsiz?',
        a: 'Çünkü işlem tamamen cihazınızda gerçekleşir: belgelerinizi dönüştürmek, birleştirmek veya tanımak için kiralayacağımız hiçbir sunucumuz yok. Genellikle bir aboneliği haklı çıkaran maliyet — sunucudaki hesaplama — bizim durumumuzda basitçe mevcut değil. Ücretsiz sürümü sınırlamak bu yüzden tamamen ticari bir karar olurdu, ve bundan vazgeçmeyi tercih ediyoruz.',
      },
      {
        q: 'Peki Cabinet lisansı tam olarak ne satıyor?',
        a: 'Hiçbir işlevin kilidini açmaz: tüm araçlar zaten açık. Mesleki sır yükümlülüğüne tabi bir kuruluşun araç etrafında ihtiyaç duyduğu şeyi satar — işleme kaydınıza eklenebilecek yazılı bir beyan, internete bağlı olmadan kendi ağınızda çalışan bir sürüm, görsel kimliğiniz ve yazılı olarak yanıt veren bir muhatap.',
      },
      {
        q: 'Cabinet lisansı olmadan VellumPDF’i kendim kurabilir miyim?',
        a: 'Evet. Kod GNU AGPL sürüm 3 lisansıyla yayımlanmıştır: bu lisansa uyarak kodu ücretsiz kurabilir ve uyarlayabilirsiniz. Cabinet lisansı sizi bu işten kurtarır, imzalı beyanı ve yazılı desteği ekler. VellumPDF’i kodu kapalı kalan bir ürüne eklemek için bize yazın: ticari lisans mümkündür.',
      },
      {
        q: 'Bir beyanın neden değeri var?',
        a: 'Çünkü bir büro veya bir mali müşavirlik, müvekkillerinin belgelerinin nereden geçtiğini kanıtlayabilmelidir. Sıradan bir çevrimiçi PDF paketiyle yanıt «bir tedarikçinin sunucularından geçer»dir, bu da bir alt işleme sözleşmesi ve bir risk analizi gerektirir. VellumPDF ile yanıt «hiçbir yerden geçmez»dir — ancak bunu yazılı olarak kanıtlayabilmek gerekir.',
      },
      {
        q: 'Bir Cabinet lisansı nasıl alınır?',
        a: 'Kuruluşunuzun büyüklüğüne uygun düzeyi seçin ve karşılık gelen düğmeye tıklayın: ödeme birkaç saniyede Stripe üzerinden çevrimiçi yapılır. Fatura otomatik olarak gönderilir ve beyanı, ödeme sırasında belirtilen büro adına düzenleriz. Karar vermeden önce bir sorunuz mu var? Bize yazın, yazılı olarak yanıtlarız.',
      },
      {
        q: 'Lisans anahtarımı aldım: nasıl etkinleştiririm?',
        a: 'Anahtarınız (VLC1 ile başlar) ödemeden sonra e-posta ile gelir. Sitenin Onay sayfasını açın, sayfanın altındaki «Anahtarınız zaten var mı?» bloğuna yapıştırın ve Etkinleştir’e tıklayın: isim belirtilen beyan ve kurulabilir uygulama bu bilgisayarda hemen kullanılabilir hale gelir. Anahtar tarayıcınızda kalır ve hiçbir yere gönderilmez.',
      },
    ],
  },
  id: {
    eyebrow: 'Harga',
    title: 'Gratis untuk Anda. Berbayar untuk yang perlu membuktikannya.',
    intro:
      'Alat-alat ini gratis dan tanpa batas, karena berjalan di perangkat Anda dan tidak membebani kami sama sekali. Yang kami kenakan biaya adalah apa yang diperlukan organisasi yang tunduk pada kerahasiaan profesional di sekitar alat ini.',
    free: {
      badge: 'Untuk semua orang',
      price: 'Gratis',
      subtitle: 'Tanpa batas, tanpa akun, selamanya.',
      features: [
        'Semua alat PDF dalam paket, tanpa kecuali',
        'Berkas tanpa batas, tanpa kuota, tanpa antrean',
        'OCR, penyensoran permanen, dan pengeditan teks termasuk',
        'Tidak perlu membuat akun, tanpa iklan, tanpa pelacak',
        'Pemrosesan 100 % lokal, di peramban Anda',
      ],
      button: 'Buka sebuah alat',
    },
    cabinet: {
      badge: 'VellumPDF Cabinet',
      subtitle: 'Lisensi tahunan. Isi yang sama di setiap tingkat — hanya ukuran struktur Anda yang mengubah harga.',
      features: [
        'Pernyataan tertulis pemrosesan lokal, untuk registrasi nLPD / RGPD Anda',
        'Versi yang disiapkan untuk jaringan internal Anda, tanpa akses internet, dengan bantuan tertulis untuk pemasangan',
        'Warna dan logo Anda sendiri pada alat',
        'Dukungan tertulis, respons dalam satu hari kerja',
        'Pembaruan dan alat baru termasuk — dikirim setiap kuartal untuk versi jaringan internal',
      ],
      priceUnit: 'CHF per tahun',
      tiers: [
        { id: 'petit', label: 'Kantor atau fiduciary hingga 5 orang', button: 'Berlangganan' },
        { id: 'moyen', label: '6 hingga 20 orang', button: 'Berlangganan' },
        { id: 'grand', label: 'Lebih dari 20 orang, atau beberapa lokasi', button: 'Berlangganan' },
      ],
      fallbackButton: 'Hubungi kami lewat e-mail',
      emailSubjectPrefix: 'Lisensi VellumPDF Cabinet',
      stripeNote:
        'Harga per tahun, tanpa PPN. Penjualan dilakukan oleh Stripe, yang menambahkan PPN Swiss sebesar 8,1 % saat pembayaran dan menyetorkannya; penerbit sendiri tidak dikenakan PPN. Lisensi diperbarui secara otomatis setiap tahun; Anda dapat membatalkannya kapan saja sebelum jatuh tempo, tanpa biaya. Pembayaran diproses oleh Stripe: faktur dikirim secara otomatis, dan pernyataan diterbitkan atas nama kantor yang ditunjukkan saat pembayaran.',
    },
    forWhom: {
      title: 'Dirancang untuk dokumen yang tidak boleh beredar',
      subtitle: 'Kontrak, slip gaji, berkas klien, dokumen medis.',
      metiers: [
        'Kantor pengacara dan notaris',
        'Fiduciary dan kantor akuntansi',
        'Departemen SDM dan penggajian',
        'Praktik medis dan perusahaan asuransi',
      ],
    },
    faqEyebrow: 'Pertanyaan yang sering diajukan tentang harga',
    faqs: [
      {
        q: 'Mengapa semuanya gratis, tanpa batasan apa pun?',
        a: 'Karena pemrosesan berlangsung sepenuhnya di perangkat Anda: kami tidak memiliki server yang perlu disewa untuk mengonversi, menggabungkan, atau mengenali dokumen Anda. Biaya yang biasanya membenarkan langganan — perhitungan di server — sama sekali tidak ada dalam kasus kami. Membatasi versi gratis karenanya akan menjadi keputusan yang murni komersial, dan kami memilih untuk tidak melakukannya.',
      },
      {
        q: 'Jadi, apa sebenarnya yang dijual lisensi Cabinet?',
        a: 'Lisensi ini tidak membuka fungsi apa pun: semua alat sudah terbuka. Lisensi ini menjual apa yang diperlukan organisasi yang tunduk pada kerahasiaan profesional di sekitar alat — pernyataan tertulis yang dapat dimasukkan ke dalam registrasi pemrosesan Anda, versi yang berjalan di jaringan Anda sendiri tanpa bergantung pada internet, identitas visual Anda, dan kontak yang merespons secara tertulis.',
      },
      {
        q: 'Bisakah saya memasang VellumPDF sendiri, tanpa lisensi Cabinet?',
        a: 'Ya. Kodenya dirilis di bawah lisensi GNU AGPL versi 3: Anda dapat memasang dan menyesuaikannya secara gratis dengan mematuhi lisensi tersebut. Lisensi Cabinet menghemat pekerjaan itu dan menambahkan pernyataan yang ditandatangani serta dukungan tertulis. Untuk mengintegrasikan VellumPDF ke dalam produk yang kodenya tetap tertutup, hubungi kami secara tertulis: lisensi komersial dimungkinkan.',
      },
      {
        q: 'Mengapa sebuah pernyataan memiliki nilai?',
        a: 'Karena kantor atau fiduciary perlu dapat menunjukkan ke mana dokumen kliennya mengalir. Dengan paket PDF daring biasa, jawabannya adalah «melalui server penyedia», yang berarti kontrak sub-pemrosesan dan analisis risiko. Dengan VellumPDF, jawabannya adalah «tidak ke mana pun» — tetapi perlu dapat dibuktikan secara tertulis.',
      },
      {
        q: 'Bagaimana cara berlangganan lisensi Cabinet?',
        a: 'Pilih tingkat yang sesuai dengan ukuran struktur Anda dan klik tombol yang sesuai: pembayaran dilakukan secara daring melalui Stripe, dalam beberapa saat. Faktur dikirim secara otomatis, dan kami menerbitkan pernyataan atas nama kantor yang ditunjukkan saat pembayaran. Ada pertanyaan sebelum memutuskan? Tulis kepada kami, kami merespons secara tertulis.',
      },
      {
        q: 'Saya sudah menerima kunci lisensi saya: bagaimana cara mengaktifkannya?',
        a: 'Kunci Anda (dimulai dengan VLC1) tiba lewat e-mail setelah pembayaran. Buka halaman Pernyataan di situs, tempelkan di blok «Sudah punya kunci Anda?» di akhir halaman, dan klik Aktifkan: pernyataan atas nama dan aplikasi yang dapat dipasang langsung tersedia di komputer itu. Kunci tetap berada di peramban Anda dan tidak dikirim ke mana pun.',
      },
    ],
  },
  nl: {
    eyebrow: 'Tarieven',
    title: 'Gratis voor u. Betaald voor wie het moet bewijzen.',
    intro:
      'De tools zijn gratis en zonder limiet, omdat ze op uw eigen apparaat draaien en ons niets kosten. Wat wij in rekening brengen, is wat een organisatie met een beroepsgeheim rond de tool nodig heeft.',
    free: {
      badge: 'Voor iedereen',
      price: 'Gratis',
      subtitle: 'Zonder limiet, zonder account, voor altijd.',
      features: [
        'Alle PDF-tools van de suite, zonder uitzondering',
        'Onbeperkt aantal bestanden, geen quotum, geen wachtrij',
        'OCR, definitief zwartlakken en tekstbewerking inbegrepen',
        'Geen account nodig, geen advertenties, geen trackers',
        '100% lokale verwerking, rechtstreeks in uw browser',
      ],
      button: 'Een tool openen',
    },
    cabinet: {
      badge: 'VellumPDF Cabinet',
      subtitle: 'Jaarlijkse licentie. Dezelfde inhoud op elk niveau — alleen de grootte van uw organisatie bepaalt de prijs.',
      features: [
        'Schriftelijke verklaring van lokale verwerking, voor uw verwerkingsregister nLPD / AVG',
        'Voor uw interne netwerk voorbereide versie, zonder internettoegang, met schriftelijke hulp bij de installatie',
        'Uw kleuren en uw logo op de tool',
        'Schriftelijke ondersteuning, antwoord binnen een werkdag',
        'Updates en nieuwe tools inbegrepen — elk kwartaal geleverd voor de versie voor het interne netwerk',
      ],
      priceUnit: 'CHF per jaar',
      tiers: [
        { id: 'petit', label: 'Kantoor of praktijk tot 5 personen', button: 'Abonneren' },
        { id: 'moyen', label: 'Van 6 tot 20 personen', button: 'Abonneren' },
        { id: 'grand', label: 'Meer dan 20 personen, of meerdere vestigingen', button: 'Abonneren' },
      ],
      fallbackButton: 'Neem per e-mail contact met ons op',
      emailSubjectPrefix: 'VellumPDF Cabinet-licentie',
      stripeNote:
        'Prijs per jaar, exclusief btw. De verkoop wordt afgehandeld door Stripe, dat bij de betaling de Zwitserse btw van 8,1 % toevoegt en afdraagt; de uitgever zelf is niet btw-plichtig. De licentie wordt elk jaar automatisch verlengd; u kunt op elk moment vóór de vervaldatum kosteloos opzeggen. De betaling wordt verwerkt door Stripe: de factuur wordt automatisch verzonden, en de verklaring wordt opgesteld op naam van het kantoor dat bij de betaling is opgegeven.',
    },
    forWhom: {
      title: 'Ontworpen voor documenten die niet mogen rondgaan',
      subtitle: 'Contracten, loonstroken, klantendossiers, medische stukken.',
      metiers: [
        'Advocaten- en notariskantoren',
        'Fiduciaire en accountantskantoren',
        'HR- en salarisadministratie',
        'Medische praktijken en verzekeraars',
      ],
    },
    faqEyebrow: 'Veelgestelde vragen over de tarieven',
    faqs: [
      {
        q: 'Waarom is alles gratis, zonder enige limiet?',
        a: 'Omdat de verwerking volledig op uw eigen apparaat plaatsvindt: wij hebben geen server te huren om uw documenten te converteren, samen te voegen of te herkennen. De kosten die een abonnement doorgaans rechtvaardigen — de serverzijdige berekening — bestaan bij ons eenvoudigweg niet. De gratis versie beperken zou dus een zuiver commerciële keuze zijn, en die maken wij liever niet.',
      },
      {
        q: 'Wat verkoopt de Cabinet-licentie dan precies?',
        a: 'Ze ontgrendelt geen enkele functie: alle tools staan al open. Ze biedt wat een organisatie met een beroepsgeheim rond de tool nodig heeft — een schriftelijke verklaring die u aan uw verwerkingsregister kunt toevoegen, een versie die op uw eigen netwerk draait zonder van internet afhankelijk te zijn, uw eigen huisstijl, en een aanspreekpunt dat schriftelijk antwoordt.',
      },
      {
        q: 'Kan ik VellumPDF zelf installeren, zonder Cabinet-licentie?',
        a: 'Ja. De code is gepubliceerd onder de licentie GNU AGPL, versie 3: u kunt hem gratis installeren en aanpassen, zolang u die licentie naleeft. De Cabinet-licentie bespaart u dat werk en voegt de ondertekende verklaring en schriftelijke ondersteuning toe. Wilt u VellumPDF inbouwen in een product waarvan de code gesloten blijft, schrijf ons dan: een commerciële licentie is mogelijk.',
      },
      {
        q: 'Waarom heeft een verklaring waarde?',
        a: 'Omdat een kantoor of fiduciaire moet kunnen aantonen waar de documenten van zijn cliënten terechtkomen. Bij een gewone online PDF-suite luidt het antwoord «op de servers van een leverancier», wat een verwerkersovereenkomst en een risicoanalyse veronderstelt. Bij VellumPDF luidt het antwoord «nergens» — maar dat moet u wel op papier kunnen bewijzen.',
      },
      {
        q: 'Hoe sluit ik een Cabinet-licentie af?',
        a: 'Kies het niveau dat bij de grootte van uw organisatie past en klik op de bijbehorende knop: de betaling verloopt online via Stripe, in enkele ogenblikken. De factuur wordt u automatisch toegestuurd, en wij stellen de verklaring op naam van het kantoor dat bij de betaling is opgegeven. Nog een vraag voordat u beslist? Schrijf ons, wij antwoorden schriftelijk.',
      },
      {
        q: 'Ik heb mijn licentiesleutel ontvangen: hoe activeer ik die?',
        a: 'Uw sleutel (begint met VLC1) ontvangt u per e-mail na de betaling. Open de pagina Verklaring van de site, plak de sleutel in het blok «Heeft u al uw sleutel?» onderaan de pagina en klik op Activeren: de verklaring op naam van uw organisatie en de installeerbare toepassing zijn onmiddellijk beschikbaar op dit apparaat. De sleutel blijft in uw browser en wordt nergens naartoe verstuurd.',
      },
    ],
  },
  vi: {
    eyebrow: 'Bảng giá',
    title: 'Miễn phí cho bạn. Có phí cho những ai cần chứng minh điều đó.',
    intro:
      'Các công cụ đều miễn phí và không giới hạn, vì chúng chạy trên thiết bị của bạn và không tốn kém gì cho chúng tôi. Điều chúng tôi tính phí là những gì một tổ chức phải giữ bí mật nghề nghiệp cần đến xung quanh công cụ đó.',
    free: {
      badge: 'Dành cho tất cả mọi người',
      price: 'Miễn phí',
      subtitle: 'Không giới hạn, không cần tài khoản, mãi mãi.',
      features: [
        'Tất cả công cụ PDF trong bộ, không ngoại lệ',
        'Không giới hạn số tệp, không hạn mức, không xếp hàng chờ',
        'Đã bao gồm OCR, bôi đen vĩnh viễn và chỉnh sửa văn bản',
        'Không cần tạo tài khoản, không quảng cáo, không theo dõi',
        'Xử lý 100% cục bộ, ngay trong trình duyệt của bạn',
      ],
      button: 'Mở một công cụ',
    },
    cabinet: {
      badge: 'VellumPDF Cabinet',
      subtitle: 'Giấy phép hằng năm. Cùng một nội dung ở mọi mức — chỉ quy mô tổ chức của bạn làm thay đổi giá.',
      features: [
        'Xác nhận bằng văn bản về việc xử lý cục bộ, dùng cho sổ theo dõi xử lý dữ liệu nLPD / GDPR của bạn',
        'Phiên bản được chuẩn bị cho mạng nội bộ của bạn, không cần truy cập internet, kèm hỗ trợ cài đặt bằng văn bản',
        'Màu sắc và logo của bạn trên công cụ',
        'Hỗ trợ bằng văn bản, phản hồi trong vòng một ngày làm việc',
        'Bao gồm cập nhật và công cụ mới — được giao mỗi quý cho phiên bản mạng nội bộ',
      ],
      priceUnit: 'CHF mỗi năm',
      tiers: [
        { id: 'petit', label: 'Văn phòng hoặc tổ chức tối đa 5 người', button: 'Đăng ký' },
        { id: 'moyen', label: 'Từ 6 đến 20 người', button: 'Đăng ký' },
        { id: 'grand', label: 'Trên 20 người, hoặc nhiều địa điểm', button: 'Đăng ký' },
      ],
      fallbackButton: 'Liên hệ với chúng tôi qua email',
      emailSubjectPrefix: 'Giấy phép VellumPDF Cabinet',
      stripeNote:
        'Giá theo năm, chưa gồm VAT. Việc bán hàng do Stripe thực hiện: Stripe cộng thêm thuế VAT Thụy Sĩ 8,1 % khi thanh toán và nộp lại khoản thuế đó; bản thân đơn vị xuất bản không thuộc diện chịu VAT. Giấy phép tự động gia hạn mỗi năm; bạn có thể hủy bất cứ lúc nào trước ngày đến hạn, không mất phí. Việc thanh toán được Stripe xử lý: hóa đơn được gửi tự động, và giấy xác nhận được lập theo tên tổ chức đã khai khi thanh toán.',
    },
    forWhom: {
      title: 'Được thiết kế cho những tài liệu không được phép lưu hành',
      subtitle: 'Hợp đồng, phiếu lương, hồ sơ khách hàng, hồ sơ y tế.',
      metiers: [
        'Văn phòng luật sư và công chứng',
        'Công ty ủy thác và văn phòng kế toán',
        'Bộ phận nhân sự và tiền lương',
        'Phòng khám y tế và công ty bảo hiểm',
      ],
    },
    faqEyebrow: 'Câu hỏi thường gặp về giá',
    faqs: [
      {
        q: 'Vì sao mọi thứ đều miễn phí, không giới hạn?',
        a: 'Vì việc xử lý diễn ra hoàn toàn trên thiết bị của bạn: chúng tôi không cần thuê máy chủ nào để chuyển đổi, gộp hay nhận diện tài liệu của bạn. Chi phí thường biện minh cho một gói thuê bao — tức là tính toán phía máy chủ — hoàn toàn không tồn tại đối với chúng tôi. Giới hạn phiên bản miễn phí do đó sẽ chỉ là một lựa chọn thuần túy vì lợi nhuận, và chúng tôi thà không làm vậy.',
      },
      {
        q: 'Vậy giấy phép Cabinet thực sự bán cái gì?',
        a: 'Nó không mở khóa bất kỳ tính năng nào: mọi công cụ đều đã sẵn sàng cho tất cả. Nó bán những gì một tổ chức phải giữ bí mật nghề nghiệp cần đến xung quanh công cụ — một xác nhận bằng văn bản mà bạn có thể đưa vào sổ theo dõi xử lý dữ liệu, một phiên bản chạy trên mạng riêng của bạn mà không phụ thuộc internet, bộ nhận diện thương hiệu riêng, và một đầu mối liên hệ trả lời bằng văn bản.',
      },
      {
        q: 'Tôi có thể tự cài đặt VellumPDF mà không cần giấy phép Cabinet không?',
        a: 'Có. Mã nguồn được công bố theo giấy phép GNU AGPL, phiên bản 3: bạn có thể cài đặt và điều chỉnh miễn phí, miễn là tuân thủ giấy phép này. Giấy phép Cabinet giúp bạn không phải làm việc đó, đồng thời bổ sung xác nhận có chữ ký và hỗ trợ bằng văn bản. Để tích hợp VellumPDF vào một sản phẩm có mã nguồn đóng, hãy viết cho chúng tôi: có thể cấp giấy phép thương mại.',
      },
      {
        q: 'Vì sao một giấy xác nhận lại có giá trị?',
        a: 'Vì một văn phòng luật sư hay một công ty ủy thác cần chứng minh được tài liệu của khách hàng mình đi đâu. Với một bộ công cụ PDF trực tuyến thông thường, câu trả lời là « trên máy chủ của một nhà cung cấp », điều này kéo theo hợp đồng xử lý dữ liệu và một đánh giá rủi ro. Với VellumPDF, câu trả lời là « không đi đâu cả » — nhưng vẫn cần chứng minh được điều đó bằng văn bản.',
      },
      {
        q: 'Làm sao để đăng ký giấy phép Cabinet?',
        a: 'Hãy chọn mức phù hợp với quy mô tổ chức của bạn, rồi nhấn vào nút tương ứng: việc thanh toán được thực hiện trực tuyến qua Stripe, chỉ trong giây lát. Hóa đơn sẽ được gửi tự động cho bạn, và chúng tôi lập giấy xác nhận theo tên tổ chức đã khai khi thanh toán. Còn thắc mắc trước khi quyết định? Hãy viết cho chúng tôi, chúng tôi sẽ trả lời bằng văn bản.',
      },
      {
        q: 'Tôi đã nhận được mã khóa giấy phép: kích hoạt như thế nào?',
        a: 'Mã khóa của bạn (bắt đầu bằng VLC1) sẽ được gửi qua email sau khi thanh toán. Hãy mở trang Giấy xác nhận trên trang web, dán mã vào ô « Bạn đã có mã khóa? » ở cuối trang, rồi nhấn Kích hoạt: giấy xác nhận mang tên tổ chức của bạn và ứng dụng có thể cài đặt sẽ có sẵn ngay trên thiết bị này. Mã khóa vẫn nằm trong trình duyệt của bạn và không được gửi đi bất cứ đâu.',
      },
    ],
  },
}

export default function Pricing() {
  const { pathname } = useLocation()
  const lang = langFromPath(pathname)
  const t = content[lang]
  const priceFormatter = new Intl.NumberFormat(PRICE_LOCALE[lang])
  // Pour fr-CH, Node sépare les milliers par une apostrophe et Chrome par une
  // espace fine : la page prérendue différait de celle du navigateur (erreur 418).
  const ecrirePrix = (n: number) =>
    lang === 'fr' ? priceFormatter.format(n).replace(/\D/g, '\u202f') : priceFormatter.format(n)

  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-16 md:py-24">
      <div className="mx-auto mb-14 max-w-2xl text-center">
        <SectionEyebrow>{t.eyebrow}</SectionEyebrow>
        <SectionTitle as="h1">{t.title}</SectionTitle>
        <p className="mt-4 leading-relaxed text-ink-500">{t.intro}</p>
      </div>

      <div className="flex flex-col gap-6">
        {/* Gratuit */}
        <div className="flex flex-col gap-8 rounded-3xl border border-ink-900/10 bg-white p-8 shadow-card md:flex-row md:items-start md:justify-between">
          <div className="md:max-w-xs">
            <div className="mb-2 flex items-center gap-2 text-ink-500">
              <Lock className="size-4" />
              <span className="text-xs font-semibold uppercase tracking-[0.15em]">
                {t.free.badge}
              </span>
            </div>
            <p className="font-display text-4xl font-semibold text-ink-900">
              {t.free.price}
            </p>
            <p className="mt-1 text-sm text-ink-500">{t.free.subtitle}</p>

            <LinkButton to={withLang('/outils', lang)} variant="ghost" className="mt-6">
              {t.free.button}
            </LinkButton>
          </div>

          <ul className="grid flex-1 gap-3 sm:grid-cols-2">
            {t.free.features.map((f) => (
              <li key={f} className="flex items-start gap-3 text-sm text-ink-800">
                <Check className="mt-0.5 size-4 shrink-0 text-gold-500" />
                <span>{f}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Cabinet */}
        <div className="ink-texture relative flex flex-col rounded-3xl border border-gold-400/40 bg-ink-900 p-8 shadow-card">
          <div className="mb-2 flex items-center gap-2 text-gold-300">
            <Building2 className="size-4" />
            <span className="text-xs font-semibold uppercase tracking-[0.15em]">
              {t.cabinet.badge}
            </span>
          </div>
          <p className="mt-1 max-w-2xl text-sm text-pretty text-vellum-300">{t.cabinet.subtitle}</p>

          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {t.cabinet.features.map((f) => (
              <li key={f} className="flex items-start gap-3 text-sm text-vellum-100">
                <Check className="mt-0.5 size-4 shrink-0 text-gold-300" />
                <span>{f}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8 grid gap-4 sm:grid-cols-3 sm:grid-rows-[auto_1fr_auto]">
            {t.cabinet.tiers.map((tier) => {
              const offre = OFFRES_CABINET.find((o) => o.id === tier.id)
              const prix = offre?.prix ?? 0
              const lien = offre?.lien ?? ''
              const mailtoHref = `mailto:${EMAIL_CONTACT}?subject=${encodeURIComponent(
                `${t.cabinet.emailSubjectPrefix} — ${tier.label}`,
              )}`

              return (
                <div
                  key={tier.id}
                  /* Sous-grille : libellé, prix et bouton s'alignent d'une carte
                     à l'autre même quand un libellé passe sur deux lignes, ce
                     qui dépend de la langue. */
                  className="flex flex-col rounded-2xl border border-gold-400/20 bg-ink-800/60 p-6 sm:row-span-3 sm:grid sm:grid-rows-subgrid"
                >
                  <p className="text-sm text-vellum-300">{tier.label}</p>
                  <p className="mt-3 flex flex-1 items-baseline gap-2 sm:mt-0 sm:items-end">
                    <span className="font-display text-3xl font-semibold text-vellum-50">
                      {ecrirePrix(prix)}
                    </span>
                    <span className="text-sm text-vellum-300">{t.cabinet.priceUnit}</span>
                  </p>

                  {lien ? (
                    <a
                      href={lien}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-6 inline-flex cursor-pointer items-center justify-center gap-2 rounded-full sm:self-end bg-gold-400 px-6 py-3 text-sm font-semibold text-ink-900 shadow-card transition hover:bg-gold-300"
                    >
                      {tier.button}
                    </a>
                  ) : (
                    <a
                      href={mailtoHref}
                      className="mt-6 inline-flex cursor-pointer items-center justify-center gap-2 rounded-full sm:self-end border border-gold-400/40 px-6 py-3 text-sm font-semibold text-vellum-50 transition hover:bg-white/5"
                    >
                      {t.cabinet.fallbackButton}
                    </a>
                  )}
                </div>
              )
            })}
          </div>

          <p className="mt-6 text-xs text-vellum-400">{t.cabinet.stripeNote}</p>
        </div>
      </div>

      {/* Pour qui */}
      <div className="mt-16 rounded-3xl border border-ink-900/8 bg-vellum-100/60 p-8">
        <div className="mb-6 flex items-center gap-3">
          <span className="flex size-10 items-center justify-center rounded-xl bg-ink-900 text-gold-300">
            <ShieldCheck className="size-5" />
          </span>
          <div>
            <p className="font-display text-xl font-semibold text-ink-900">
              {t.forWhom.title}
            </p>
            <p className="text-sm text-ink-500">{t.forWhom.subtitle}</p>
          </div>
        </div>
        <ul className="grid gap-3 sm:grid-cols-2">
          {t.forWhom.metiers.map((m) => (
            <li key={m} className="flex items-start gap-3 text-sm text-ink-800">
              <Check className="mt-0.5 size-4 shrink-0 text-gold-500" />
              <span>{m}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* FAQ tarifs */}
      <div className="mx-auto mt-20 max-w-3xl">
        <div className="mb-8 text-center">
          <SectionEyebrow>{t.faqEyebrow}</SectionEyebrow>
        </div>
        <div className="flex flex-col gap-6">
          {t.faqs.map((item) => (
            <div
              key={item.q}
              className="rounded-2xl border border-ink-900/8 bg-vellum-100/60 p-6"
            >
              <p className="font-display text-lg font-semibold text-ink-900">
                {item.q}
              </p>
              <p className="mt-2 leading-relaxed text-ink-500">{item.a}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
