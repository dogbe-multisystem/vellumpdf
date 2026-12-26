import { useLocation, Link } from 'react-router-dom'
import { Building2, Fingerprint, Mail, MapPin, Scale, ScrollText, User } from 'lucide-react'
import { SectionEyebrow, SectionTitle } from '../components/ui'
import { langFromPath, withLang, type Lang } from '../lib/i18n'
import { EDITEUR, EMAIL_CONTACT } from '../lib/commerce'

interface TermsSection {
  title: string
  paragraphs: string[]
  /** Liste à puces optionnelle, insérée entre le premier paragraphe et les suivants. */
  list?: string[]
  /** Lien interne optionnel, affiché sous les paragraphes. */
  link?: { to: '/tarifs' | '/confidentialite'; label: string }
}

interface Copy {
  badge: string
  title: string
  /** Phrase d’entrée : date de version et champ d’application. */
  subtitle: string
  /** Libellé de numérotation des sections (« Article », « Ziffer », …). */
  articleLabel: string
  parties: {
    title: string
    intro: string
    companyLabel: string
    formeLabel: string
    formeValue: string
    ownerLabel: string
    addressLabel: string
    paysValue: string
    /** Libellé de la ligne IDE, affichée seulement quand EDITEUR.ide est renseigné. */
    ideLabel: string
    emailLabel: string
  }
  /** Sections numérotées à partir de 2 ; la section 1 est l’identité ci-dessus. */
  sections: TermsSection[]
}

const COPY: Record<Lang, Copy> = {
  fr: {
    badge: 'Conditions générales',
    title: 'Conditions générales',
    subtitle:
      'Version du 26 décembre 2026. Les présentes conditions régissent l’utilisation du site vellumpdf.ch et la souscription de la licence annuelle VellumPDF Cabinet ; elles sont soumises au droit suisse.',
    articleLabel: 'Article',
    parties: {
      title: 'Cocontractant',
      intro:
        'Tout contrat conclu sur ce site l’est avec l’éditeur suivant, désigné ci-après « l’éditeur ».',
      companyLabel: 'Raison sociale',
      formeLabel: 'Forme juridique',
      formeValue: 'Entreprise individuelle',
      ownerLabel: 'Propriétaire',
      addressLabel: 'Adresse',
      paysValue: 'Suisse',
      ideLabel: 'Numéro IDE',
      emailLabel: 'Contact',
    },
    sections: [
      {
        title: 'Objet',
        paragraphs: [
          'Le site vellumpdf.ch met à disposition des outils de traitement de documents PDF qui s’exécutent entièrement dans le navigateur de l’utilisateur, ainsi qu’une offre payante destinée aux organisations : la licence annuelle « VellumPDF Cabinet ».',
          'Les présentes conditions s’appliquent à l’utilisation gratuite des outils comme à la souscription de la licence. En passant commande, vous confirmez les avoir lues et acceptées.',
        ],
      },
      {
        title: 'Outils gratuits',
        paragraphs: [
          'Les outils sont gratuits, sans limite d’usage et sans compte. Le traitement des documents a lieu sur votre appareil : aucun fichier n’est transmis à l’éditeur ni à un serveur.',
          'L’utilisation gratuite ne fait naître aucun droit à la disponibilité ou au maintien d’un outil donné : l’éditeur peut faire évoluer la suite. Vous restez responsable d’utiliser les outils dans le respect du droit et des droits des tiers.',
        ],
      },
      {
        title: 'Contenu de la licence VellumPDF Cabinet',
        paragraphs: [
          'La licence VellumPDF Cabinet est une licence annuelle, non exclusive et non transférable, réservée aux besoins internes de l’organisation souscriptrice. Elle ne débloque aucune fonction — les outils sont déjà tous ouverts. Elle comprend :',
          'Le contenu de la licence est identique à chaque palier ; seule la taille de votre organisation détermine le prix.',
        ],
        list: [
          'une attestation écrite de traitement local, établie et signée par l’éditeur au nom de l’organisation indiqué lors du paiement, destinée à votre registre nLPD / RGPD ;',
          'une version préparée pour votre réseau interne, sans accès à internet, avec une aide écrite à l’installation ;',
          'la personnalisation de l’outil à vos couleurs et à votre logo ;',
          'un support par écrit, avec réponse sous un jour ouvré ;',
          'les mises à jour et les nouveaux outils pendant toute la durée de la licence.',
        ],
      },
      {
        title: 'Conclusion du contrat',
        paragraphs: [
          'La souscription s’effectue en ligne, depuis la page Tarifs, via une page de paiement hébergée par Stripe. Le contrat est conclu au moment où Stripe confirme le paiement ; la facture vous est ensuite envoyée par courrier électronique.',
          'Le nom d’organisation saisi lors du paiement sert à établir l’attestation ; il vous appartient d’en vérifier l’exactitude.',
        ],
      },
      {
        title: 'Prix et paiement',
        paragraphs: [
          'Les prix s’entendent en francs suisses, par année, selon trois paliers en fonction de la taille de l’organisation. Le prix applicable est celui affiché sur la page Tarifs au moment de la commande.',
          'Le paiement est encaissé via des pages hébergées par Stripe Payments Europe, Limited (Irlande). L’éditeur ne voit ni ne conserve à aucun moment le numéro de carte. Pour la licence Cabinet, Stripe intervient comme vendeur : il ajoute au prix la TVA suisse de 8,1 % au moment du paiement et la reverse. L’éditeur n’est lui-même pas assujetti à la taxe sur la valeur ajoutée et ne facture donc aucune TVA pour son propre compte.',
        ],
        link: { to: '/tarifs', label: 'Voir la page Tarifs' },
      },
      {
        title: 'Durée, reconduction et résiliation',
        paragraphs: [
          'La licence est conclue pour une durée d’un an à compter de la confirmation du paiement. L’abonnement se reconduit ensuite automatiquement d’année en année, aux conditions convenues lors de la souscription.',
          `Vous pouvez résilier à tout moment, sans frais et sans motif, par simple message écrit à ${EMAIL_CONTACT}, au plus tard avant l’échéance annuelle. La résiliation prend effet au terme de l’année en cours, qui reste due ; aucun remboursement au prorata n’est effectué.`,
          'Toute modification de prix est annoncée par écrit avant l’échéance et ne s’applique qu’à partir du renouvellement suivant ; jusque-là, vous restez libre de résilier. L’éditeur peut lui aussi renoncer au renouvellement en vous en informant par écrit avant l’échéance.',
        ],
      },
      {
        title: 'Livraison',
        paragraphs: [
          'L’accès et les documents sont transmis par voie électronique : l’attestation et la facture par courrier électronique, la version installable sous forme électronique. Aucun envoi physique n’est prévu.',
        ],
      },
      {
        title: 'Droit de rétractation',
        paragraphs: [
          'Le droit suisse ne prévoit pas de droit de rétractation légal pour un achat de ce type conclu à distance. La commande est donc ferme dès la confirmation du paiement.',
          'Ce cadre légal ne vous empêche pas de poser toutes vos questions avant de souscrire : nous y répondons par écrit. Et la résiliation avant chaque échéance annuelle reste possible à tout moment, sans frais.',
        ],
      },
      {
        title: 'Garantie et responsabilité',
        paragraphs: [
          'L’éditeur fournit les outils et les prestations de la licence avec diligence. Le traitement des documents s’effectue toutefois sur votre appareil : l’éditeur n’a accès à aucun de vos fichiers et ne peut ni les consulter, ni les restaurer. Nous vous recommandons de conserver une copie de vos fichiers originaux avant tout traitement.',
          'La responsabilité de l’éditeur est limitée, toutes prétentions confondues, au montant de la licence annuelle payée. Cette limitation ne s’applique ni en cas de faute grave ou intentionnelle, ni dans les cas où le droit suisse interdit de limiter la responsabilité.',
        ],
      },
      {
        title: 'Propriété intellectuelle',
        paragraphs: [
          'L’éditeur publie le code source de VellumPDF sous la licence GNU AGPL, version 3, qui régit l’utilisation, la modification et la redistribution de ce code. Il en conserve les droits d’auteur et peut aussi l’accorder sous une licence commerciale. Le nom « VellumPDF » et l’identité visuelle du site restent sa propriété et ne sont pas couverts par la licence AGPL. La licence Cabinet porte sur les prestations décrites plus haut ; elle ne restreint pas les droits accordés par la licence AGPL. Certains outils s’appuient sur des bibliothèques open source — pdf-lib, pdf.js, qpdf et Tesseract — régies par leurs propres licences.',
          'Vos documents vous appartiennent : l’éditeur n’acquiert aucun droit sur les fichiers que vous traitez avec les outils.',
        ],
      },
      {
        title: 'Protection des données',
        paragraphs: [
          'Les documents traités ne quittent jamais votre navigateur ; l’éditeur ne les voit pas. Les données liées au paiement sont traitées par Stripe. Le détail figure sur la page Confidentialité.',
        ],
        link: { to: '/confidentialite', label: 'Lire la page Confidentialité' },
      },
      {
        title: 'Modification des conditions',
        paragraphs: [
          'L’éditeur peut adapter les présentes conditions ; la version en vigueur, datée, est publiée sur cette page. La version applicable à une commande est celle en vigueur au moment de la commande ; une nouvelle version ne s’applique à une licence en cours qu’à partir du renouvellement suivant — jusque-là, vous pouvez résilier.',
        ],
      },
      {
        title: 'Droit applicable et for',
        paragraphs: [
          'Les présentes conditions sont soumises au droit suisse. Le for est à Genève, sous réserve des fors impératifs prévus par le droit suisse.',
        ],
      },
    ],
  },
  de: {
    badge: 'AGB',
    title: 'Allgemeine Geschäftsbedingungen',
    subtitle:
      'Fassung vom 26. Dezember 2026. Diese Bedingungen regeln die Nutzung der Website vellumpdf.ch und den Abschluss der Jahreslizenz VellumPDF Cabinet; sie unterstehen Schweizer Recht.',
    articleLabel: 'Ziffer',
    parties: {
      title: 'Vertragspartner',
      intro:
        'Jeder Vertrag, der über diese Website geschlossen wird, kommt mit dem folgenden Anbieter zustande (nachfolgend «der Anbieter»).',
      companyLabel: 'Firma',
      formeLabel: 'Rechtsform',
      formeValue: 'Einzelunternehmen',
      ownerLabel: 'Inhaber',
      addressLabel: 'Adresse',
      paysValue: 'Schweiz',
      ideLabel: 'UID-Nummer',
      emailLabel: 'Kontakt',
    },
    sections: [
      {
        title: 'Gegenstand',
        paragraphs: [
          'Die Website vellumpdf.ch stellt Werkzeuge zur Bearbeitung von PDF-Dokumenten bereit, die vollständig im Browser der Nutzerin oder des Nutzers laufen, sowie ein kostenpflichtiges Angebot für Organisationen: die Jahreslizenz «VellumPDF Cabinet».',
          'Diese Bedingungen gelten sowohl für die kostenlose Nutzung der Werkzeuge als auch für den Abschluss der Lizenz. Mit der Bestellung bestätigen Sie, sie gelesen und akzeptiert zu haben.',
        ],
      },
      {
        title: 'Kostenlose Werkzeuge',
        paragraphs: [
          'Die Werkzeuge sind kostenlos, ohne Nutzungslimite und ohne Konto. Die Verarbeitung findet auf Ihrem Gerät statt: Keine Datei wird an den Anbieter oder an einen Server übermittelt.',
          'Aus der kostenlosen Nutzung entsteht kein Anspruch auf Verfügbarkeit oder Fortbestand eines bestimmten Werkzeugs: Der Anbieter kann die Suite weiterentwickeln. Sie bleiben dafür verantwortlich, die Werkzeuge im Einklang mit dem Recht und den Rechten Dritter zu verwenden.',
        ],
      },
      {
        title: 'Inhalt der Lizenz VellumPDF Cabinet',
        paragraphs: [
          'Die Lizenz VellumPDF Cabinet ist eine Jahreslizenz, nicht exklusiv und nicht übertragbar, bestimmt für den internen Gebrauch der abschliessenden Organisation. Sie schaltet keine Funktion frei — alle Werkzeuge stehen bereits offen. Sie umfasst:',
          'Der Inhalt der Lizenz ist auf jeder Stufe identisch; nur die Grösse Ihrer Organisation bestimmt den Preis.',
        ],
        list: [
          'eine schriftliche Bestätigung der lokalen Verarbeitung, vom Anbieter ausgestellt und unterzeichnet auf den beim Bezahlvorgang angegebenen Namen der Organisation, für Ihr Verzeichnis nach revDSG / DSGVO;',
          'eine für Ihr internes Netzwerk vorbereitete Version, ganz ohne Internetzugang, mit schriftlicher Hilfe bei der Installation;',
          'die Anpassung des Werkzeugs an Ihre Farben und Ihr Logo;',
          'schriftlichen Support, mit Antwort innerhalb eines Werktags;',
          'Updates und neue Werkzeuge während der gesamten Laufzeit.',
        ],
      },
      {
        title: 'Vertragsabschluss',
        paragraphs: [
          'Der Abschluss erfolgt online über die Preisseite, auf einer von Stripe gehosteten Zahlungsseite. Der Vertrag kommt zustande, sobald Stripe die Zahlung bestätigt; die Rechnung erhalten Sie anschliessend per E-Mail.',
          'Der beim Bezahlvorgang angegebene Name der Organisation dient zur Ausstellung der Bestätigung; bitte prüfen Sie dessen Richtigkeit.',
        ],
      },
      {
        title: 'Preise und Zahlung',
        paragraphs: [
          'Die Preise verstehen sich in Schweizer Franken, pro Jahr, in drei Stufen nach Grösse der Organisation. Massgebend ist der auf der Preisseite angezeigte Preis im Zeitpunkt der Bestellung.',
          'Die Zahlung wird über Seiten abgewickelt, die von Stripe Payments Europe, Limited (Irland) gehostet werden. Der Anbieter sieht und speichert die Kartennummer zu keinem Zeitpunkt. Bei der Cabinet-Lizenz tritt Stripe als Verkäufer auf: Stripe rechnet beim Bezahlvorgang die Schweizer MWST von 8,1 % hinzu und führt sie ab. Der Anbieter selbst ist nicht mehrwertsteuerpflichtig und stellt daher keine MWST auf eigene Rechnung.',
        ],
        link: { to: '/tarifs', label: 'Zur Preisseite' },
      },
      {
        title: 'Laufzeit, Verlängerung und Kündigung',
        paragraphs: [
          'Die Lizenz wird für ein Jahr ab Zahlungsbestätigung abgeschlossen. Danach verlängert sich das Abonnement automatisch um jeweils ein weiteres Jahr, zu den beim Abschluss vereinbarten Bedingungen.',
          `Sie können jederzeit, kostenlos und ohne Angabe von Gründen kündigen, mit einer schriftlichen Mitteilung an ${EMAIL_CONTACT}, spätestens vor dem jährlichen Stichtag. Die Kündigung wird auf das Ende des laufenden Jahres wirksam; das laufende Jahr bleibt geschuldet, eine anteilige Rückerstattung erfolgt nicht.`,
          'Preisänderungen werden vor dem Stichtag schriftlich angekündigt und gelten erst ab der nächsten Verlängerung; bis dahin können Sie kündigen. Auch der Anbieter kann auf eine Verlängerung verzichten, indem er Sie vor dem Stichtag schriftlich informiert.',
        ],
      },
      {
        title: 'Lieferung',
        paragraphs: [
          'Zugang und Dokumente werden elektronisch übermittelt: die Bestätigung und die Rechnung per E-Mail, die installierbare Version in elektronischer Form. Ein physischer Versand ist nicht vorgesehen.',
        ],
      },
      {
        title: 'Widerrufsrecht',
        paragraphs: [
          'Das Schweizer Recht sieht für einen Kauf dieser Art, der aus der Ferne geschlossen wird, kein gesetzliches Widerrufsrecht vor. Die Bestellung ist deshalb mit der Zahlungsbestätigung verbindlich.',
          'Das hindert Sie nicht daran, vor dem Abschluss alle Ihre Fragen zu stellen — wir antworten schriftlich. Und die Kündigung vor jedem jährlichen Stichtag bleibt jederzeit kostenlos möglich.',
        ],
      },
      {
        title: 'Gewährleistung und Haftung',
        paragraphs: [
          'Der Anbieter erbringt die Werkzeuge und die Leistungen der Lizenz mit Sorgfalt. Die Verarbeitung der Dokumente findet jedoch auf Ihrem Gerät statt: Der Anbieter hat keinen Zugriff auf Ihre Dateien und kann sie weder einsehen noch wiederherstellen. Wir empfehlen, vor jeder Bearbeitung eine Kopie der Originaldateien aufzubewahren.',
          'Die Haftung des Anbieters ist, über alle Ansprüche hinweg, auf den Betrag der bezahlten Jahreslizenz beschränkt. Diese Beschränkung gilt weder bei grober Fahrlässigkeit oder Absicht noch in den Fällen, in denen das Schweizer Recht eine Haftungsbeschränkung nicht zulässt.',
        ],
      },
      {
        title: 'Geistiges Eigentum',
        paragraphs: [
          'Der Anbieter veröffentlicht den Quellcode von VellumPDF unter der Lizenz GNU AGPL, Version 3, welche die Nutzung, Änderung und Weitergabe dieses Codes regelt. Er behält die Urheberrechte daran und kann den Code auch unter einer kommerziellen Lizenz anbieten. Der Name «VellumPDF» und die visuelle Identität der Website bleiben sein Eigentum und sind von der AGPL nicht erfasst. Die Cabinet-Lizenz betrifft die oben beschriebenen Leistungen; sie schränkt die durch die AGPL gewährten Rechte nicht ein. Einzelne Werkzeuge greifen auf Open-Source-Bibliotheken zurück — pdf-lib, pdf.js, qpdf und Tesseract —, die ihren eigenen Lizenzen unterstehen.',
          'Ihre Dokumente gehören Ihnen: Der Anbieter erwirbt keinerlei Rechte an den Dateien, die Sie mit den Werkzeugen bearbeiten.',
        ],
      },
      {
        title: 'Datenschutz',
        paragraphs: [
          'Bearbeitete Dokumente verlassen Ihren Browser nie; der Anbieter sieht sie nicht. Die mit der Zahlung verbundenen Daten werden von Stripe bearbeitet. Einzelheiten finden Sie auf der Seite Datenschutz.',
        ],
        link: { to: '/confidentialite', label: 'Zur Seite Datenschutz' },
      },
      {
        title: 'Änderung der Bedingungen',
        paragraphs: [
          'Der Anbieter kann diese Bedingungen anpassen; die geltende, datierte Fassung wird auf dieser Seite veröffentlicht. Für eine Bestellung gilt die im Zeitpunkt der Bestellung gültige Fassung; auf eine laufende Lizenz findet eine neue Fassung frühestens ab der nächsten Verlängerung Anwendung — bis dahin können Sie kündigen.',
        ],
      },
      {
        title: 'Anwendbares Recht und Gerichtsstand',
        paragraphs: [
          'Diese Bedingungen unterstehen Schweizer Recht. Gerichtsstand ist Genf; zwingende Gerichtsstände des Schweizer Rechts bleiben vorbehalten.',
        ],
      },
    ],
  },
  it: {
    badge: 'Condizioni generali',
    title: 'Condizioni generali',
    subtitle:
      'Versione del 26 dicembre 2026. Le presenti condizioni disciplinano l’utilizzo del sito vellumpdf.ch e la sottoscrizione della licenza annuale VellumPDF Cabinet; sono soggette al diritto svizzero.',
    articleLabel: 'Articolo',
    parties: {
      title: 'Controparte contrattuale',
      intro:
        'Ogni contratto concluso su questo sito è stipulato con l’editore seguente (di seguito «l’editore»).',
      companyLabel: 'Ragione sociale',
      formeLabel: 'Forma giuridica',
      formeValue: 'Impresa individuale',
      ownerLabel: 'Titolare',
      addressLabel: 'Indirizzo',
      paysValue: 'Svizzera',
      ideLabel: 'Numero IDI',
      emailLabel: 'Contatto',
    },
    sections: [
      {
        title: 'Oggetto',
        paragraphs: [
          'Il sito vellumpdf.ch mette a disposizione strumenti per il trattamento di documenti PDF, eseguiti interamente nel browser dell’utente, nonché un’offerta a pagamento destinata alle organizzazioni: la licenza annuale «VellumPDF Cabinet».',
          'Le presenti condizioni si applicano sia all’utilizzo gratuito degli strumenti sia alla sottoscrizione della licenza. Con l’ordine, Lei conferma di averle lette e accettate.',
        ],
      },
      {
        title: 'Strumenti gratuiti',
        paragraphs: [
          'Gli strumenti sono gratuiti, senza limiti di utilizzo e senza account. Il trattamento avviene sul Suo dispositivo: nessun file viene trasmesso all’editore o a un server.',
          'L’utilizzo gratuito non fa sorgere alcun diritto alla disponibilità o al mantenimento di un determinato strumento: l’editore può far evolvere la suite. Lei resta responsabile di utilizzare gli strumenti nel rispetto del diritto e dei diritti di terzi.',
        ],
      },
      {
        title: 'Contenuto della licenza VellumPDF Cabinet',
        paragraphs: [
          'La licenza VellumPDF Cabinet è una licenza annuale, non esclusiva e non trasferibile, riservata alle esigenze interne dell’organizzazione sottoscrittrice. Non sblocca alcuna funzione — gli strumenti sono già tutti disponibili. Comprende:',
          'Il contenuto della licenza è identico per ogni livello; solo la dimensione della Sua organizzazione determina il prezzo.',
        ],
        list: [
          'un’attestazione scritta di trattamento locale, redatta e firmata dall’editore a nome dell’organizzazione indicato al momento del pagamento, per il Suo registro nLPD / GDPR;',
          'una versione preparata per la Sua rete interna, senza accesso a internet, con assistenza scritta per l’installazione;',
          'la personalizzazione dello strumento con i Suoi colori e il Suo logo;',
          'un supporto per iscritto, con risposta entro un giorno lavorativo;',
          'gli aggiornamenti e i nuovi strumenti per tutta la durata della licenza.',
        ],
      },
      {
        title: 'Conclusione del contratto',
        paragraphs: [
          'La sottoscrizione avviene online, dalla pagina Prezzi, tramite una pagina di pagamento ospitata da Stripe. Il contratto è concluso nel momento in cui Stripe conferma il pagamento; la fattura Le viene poi inviata per e-mail.',
          'Il nome dell’organizzazione indicato al momento del pagamento serve a redigere l’attestazione; La preghiamo di verificarne l’esattezza.',
        ],
      },
      {
        title: 'Prezzi e pagamento',
        paragraphs: [
          'I prezzi si intendono in franchi svizzeri, per anno, secondo tre livelli in funzione della dimensione dell’organizzazione. Fa stato il prezzo indicato sulla pagina Prezzi al momento dell’ordine.',
          'Il pagamento è incassato tramite pagine ospitate da Stripe Payments Europe, Limited (Irlanda). L’editore non vede né conserva in alcun momento il numero della carta. Per la licenza Cabinet, Stripe interviene in qualità di venditore: aggiunge al prezzo l’IVA svizzera dell’8,1 % al momento del pagamento e la versa. L’editore non è a sua volta soggetto all’imposta sul valore aggiunto e non fattura quindi alcuna IVA per proprio conto.',
        ],
        link: { to: '/tarifs', label: 'Vedere la pagina Prezzi' },
      },
      {
        title: 'Durata, rinnovo e disdetta',
        paragraphs: [
          'La licenza è conclusa per la durata di un anno dalla conferma del pagamento. L’abbonamento si rinnova poi automaticamente di anno in anno, alle condizioni convenute alla sottoscrizione.',
          `Lei può disdire in ogni momento, senza spese e senza indicarne i motivi, con una semplice comunicazione scritta a ${EMAIL_CONTACT}, al più tardi prima della scadenza annuale. La disdetta ha effetto al termine dell’anno in corso, che resta dovuto; non è previsto alcun rimborso pro rata.`,
          'Ogni modifica di prezzo è annunciata per iscritto prima della scadenza e si applica soltanto dal rinnovo successivo; fino ad allora Lei può disdire. Anche l’editore può rinunciare al rinnovo informandoLa per iscritto prima della scadenza.',
        ],
      },
      {
        title: 'Consegna',
        paragraphs: [
          'L’accesso e i documenti sono trasmessi per via elettronica: l’attestazione e la fattura per e-mail, la versione installabile in forma elettronica. Non è previsto alcun invio fisico.',
        ],
      },
      {
        title: 'Diritto di revoca',
        paragraphs: [
          'Il diritto svizzero non prevede un diritto di revoca legale per un acquisto di questo tipo concluso a distanza. L’ordine è quindi vincolante dalla conferma del pagamento.',
          'Questo quadro legale non Le impedisce di porre ogni domanda prima di sottoscrivere: rispondiamo per iscritto. E la disdetta prima di ogni scadenza annuale resta possibile in ogni momento, senza spese.',
        ],
      },
      {
        title: 'Garanzia e responsabilità',
        paragraphs: [
          'L’editore fornisce gli strumenti e le prestazioni della licenza con diligenza. Il trattamento dei documenti avviene tuttavia sul Suo dispositivo: l’editore non ha accesso ad alcun Suo file e non può né consultarlo né ripristinarlo. Le raccomandiamo di conservare una copia dei file originali prima di ogni trattamento.',
          'La responsabilità dell’editore è limitata, per l’insieme delle pretese, all’importo della licenza annuale pagata. Questa limitazione non si applica in caso di colpa grave o dolo, né nei casi in cui il diritto svizzero non consente di limitare la responsabilità.',
        ],
      },
      {
        title: 'Proprietà intellettuale',
        paragraphs: [
          'L’editore pubblica il codice sorgente di VellumPDF con licenza GNU AGPL, versione 3, che disciplina l’utilizzo, la modifica e la ridistribuzione di tale codice. Ne conserva i diritti d’autore e può concederlo anche con una licenza commerciale. Il nome «VellumPDF» e l’identità visiva del sito restano di sua proprietà e non sono coperti dalla licenza AGPL. La licenza Cabinet riguarda le prestazioni descritte sopra e non limita i diritti concessi dalla licenza AGPL. Alcuni strumenti si basano su librerie open source — pdf-lib, pdf.js, qpdf e Tesseract — soggette alle proprie licenze.',
          'I Suoi documenti Le appartengono: l’editore non acquisisce alcun diritto sui file che Lei elabora con gli strumenti.',
        ],
      },
      {
        title: 'Protezione dei dati',
        paragraphs: [
          'I documenti elaborati non lasciano mai il Suo browser; l’editore non li vede. I dati legati al pagamento sono trattati da Stripe. I dettagli figurano nella pagina Privacy.',
        ],
        link: { to: '/confidentialite', label: 'Leggere la pagina Privacy' },
      },
      {
        title: 'Modifica delle condizioni',
        paragraphs: [
          'L’editore può adattare le presenti condizioni; la versione in vigore, datata, è pubblicata su questa pagina. A un ordine si applica la versione in vigore al momento dell’ordine; a una licenza in corso una nuova versione si applica al più presto dal rinnovo successivo — fino ad allora Lei può disdire.',
        ],
      },
      {
        title: 'Diritto applicabile e foro',
        paragraphs: [
          'Le presenti condizioni sono soggette al diritto svizzero. Il foro è a Ginevra, fatti salvi i fori imperativi previsti dal diritto svizzero.',
        ],
      },
    ],
  },
  en: {
    badge: 'Terms & Conditions',
    title: 'Terms and Conditions',
    subtitle:
      'Version dated December 26, 2026. These terms govern the use of vellumpdf.ch and the subscription to the annual VellumPDF Cabinet license; they are governed by Swiss law.',
    articleLabel: 'Section',
    parties: {
      title: 'Contracting party',
      intro:
        'Any contract concluded on this site is entered into with the following publisher (the “publisher”).',
      companyLabel: 'Company name',
      formeLabel: 'Legal form',
      formeValue: 'Sole proprietorship',
      ownerLabel: 'Owner',
      addressLabel: 'Address',
      paysValue: 'Switzerland',
      ideLabel: 'UID number',
      emailLabel: 'Contact',
    },
    sections: [
      {
        title: 'Purpose and scope',
        paragraphs: [
          'The site vellumpdf.ch provides PDF tools that run entirely in the user’s browser, together with a paid offer for organizations: the annual “VellumPDF Cabinet” license.',
          'These terms apply both to the free use of the tools and to the subscription of the license. By placing an order, you confirm that you have read and accepted them.',
        ],
      },
      {
        title: 'Free tools',
        paragraphs: [
          'All tools are free, unlimited, and require no account. Processing happens on your device: no file is transmitted to the publisher or to any server.',
          'Free use creates no entitlement to the availability or continued existence of any given tool: the publisher may change the suite over time. You remain responsible for using the tools in compliance with the law and the rights of third parties.',
        ],
      },
      {
        title: 'What the VellumPDF Cabinet license includes',
        paragraphs: [
          'The VellumPDF Cabinet license is an annual, non-exclusive, non-transferable license, reserved for the internal needs of the subscribing organization. It unlocks no feature — every tool is already open. It includes:',
          'The content of the license is identical at every tier; only the size of your organization determines the price.',
        ],
        list: [
          'a written confirmation of local processing, issued and signed by the publisher in the organization name provided at checkout, for your Swiss FADP / GDPR register;',
          'a version prepared for your internal network, with no internet access required and written help with installation;',
          'the customization of the tool with your colors and your logo;',
          'written support, with a reply within one business day;',
          'updates and new tools for the full term of the license.',
        ],
      },
      {
        title: 'Formation of the contract',
        paragraphs: [
          'Subscription takes place online, from the Pricing page, on a payment page hosted by Stripe. The contract is formed when Stripe confirms the payment; the invoice is then sent to you by email.',
          'The organization name entered at checkout is used to issue the confirmation; please make sure it is accurate.',
        ],
      },
      {
        title: 'Prices and payment',
        paragraphs: [
          'Prices are in Swiss francs, per year, across three tiers based on the size of the organization. The applicable price is the one displayed on the Pricing page at the time of the order.',
          'Payment is collected through pages hosted by Stripe Payments Europe, Limited (Ireland). The publisher never sees or stores the card number. For the Cabinet license, Stripe acts as the seller: it adds Swiss VAT of 8.1% at checkout and remits it. The publisher itself is not liable for VAT and therefore invoices no VAT on its own account.',
        ],
        link: { to: '/tarifs', label: 'See the Pricing page' },
      },
      {
        title: 'Term, renewal and cancellation',
        paragraphs: [
          'The license is concluded for one year from the payment confirmation. The subscription then renews automatically for successive one-year periods, on the terms agreed at subscription.',
          `You may cancel at any time, free of charge and without giving reasons, by a simple written message to ${EMAIL_CONTACT}, at the latest before the annual renewal date. Cancellation takes effect at the end of the current year, which remains due; no pro-rata refund is made.`,
          'Any price change is announced in writing before the renewal date and applies only from the following renewal; until then, you remain free to cancel. The publisher may likewise decline to renew by informing you in writing before the renewal date.',
        ],
      },
      {
        title: 'Delivery',
        paragraphs: [
          'Access and documents are delivered electronically: the confirmation and the invoice by email, the installable version in electronic form. No physical shipment is provided.',
        ],
      },
      {
        title: 'Right of withdrawal',
        paragraphs: [
          'Swiss law provides no statutory right of withdrawal for a purchase of this kind concluded at a distance. The order therefore becomes binding upon payment confirmation.',
          'That legal framework does not stop you from asking any question before subscribing — we answer in writing. And cancellation before each annual renewal date remains possible at any time, free of charge.',
        ],
      },
      {
        title: 'Warranty and liability',
        paragraphs: [
          'The publisher provides the tools and the license services with due care. Processing, however, happens on your own device: the publisher has no access to your files and can neither view nor restore them. We recommend keeping a copy of your original files before any processing.',
          'The publisher’s liability is limited, for all claims combined, to the amount paid for the annual license. This limitation does not apply in cases of gross negligence or intent, nor where Swiss law does not allow liability to be limited.',
        ],
      },
      {
        title: 'Intellectual property',
        paragraphs: [
          'The publisher releases the VellumPDF source code under the GNU AGPL, version 3, which governs the use, modification, and redistribution of that code. The publisher keeps the copyright and may also offer the code under a commercial license. The name “VellumPDF” and the visual identity of the site remain the publisher’s property and are not covered by the AGPL. The Cabinet license concerns the services described above; it does not restrict the rights granted by the AGPL. Certain tools rely on open-source libraries — pdf-lib, pdf.js, qpdf, and Tesseract — each governed by its own license.',
          'Your documents are yours: the publisher acquires no rights over the files you process with the tools.',
        ],
      },
      {
        title: 'Data protection',
        paragraphs: [
          'Processed documents never leave your browser; the publisher does not see them. Data related to payment is processed by Stripe. Details are set out on the Privacy page.',
        ],
        link: { to: '/confidentialite', label: 'Read the Privacy page' },
      },
      {
        title: 'Changes to these terms',
        paragraphs: [
          'The publisher may update these terms; the current, dated version is published on this page. The version applicable to an order is the one in force at the time of the order; a new version applies to a running license no earlier than the next renewal — until then, you may cancel.',
        ],
      },
      {
        title: 'Governing law and jurisdiction',
        paragraphs: [
          'These terms are governed by Swiss law. The place of jurisdiction is Geneva, subject to any mandatory forums provided for by Swiss law.',
        ],
      },
    ],
  },
  es: {
    badge: 'Condiciones generales',
    title: 'Condiciones generales',
    subtitle:
      'Versión del 26 de diciembre de 2026. Las presentes condiciones rigen el uso del sitio vellumpdf.ch y la suscripción de la licencia anual VellumPDF Cabinet; están sujetas al derecho suizo.',
    articleLabel: 'Artículo',
    parties: {
      title: 'Contraparte contractual',
      intro:
        'Todo contrato celebrado en este sitio se concluye con el siguiente editor, denominado en adelante «el editor».',
      companyLabel: 'Razón social',
      formeLabel: 'Forma jurídica',
      formeValue: 'Empresa individual',
      ownerLabel: 'Propietario',
      addressLabel: 'Dirección',
      paysValue: 'Suiza',
      ideLabel: 'Número IDE',
      emailLabel: 'Contacto',
    },
    sections: [
      {
        title: 'Objeto',
        paragraphs: [
          'El sitio vellumpdf.ch pone a disposición herramientas de tratamiento de documentos PDF que se ejecutan íntegramente en el navegador del usuario, así como una oferta de pago destinada a organizaciones: la licencia anual «VellumPDF Cabinet».',
          'Las presentes condiciones se aplican tanto al uso gratuito de las herramientas como a la suscripción de la licencia. Al realizar un pedido, usted confirma haberlas leído y aceptado.',
        ],
      },
      {
        title: 'Herramientas gratuitas',
        paragraphs: [
          'Las herramientas son gratuitas, sin límite de uso y sin cuenta. El tratamiento de los documentos tiene lugar en su dispositivo: ningún archivo se transmite al editor ni a un servidor.',
          'El uso gratuito no genera ningún derecho a la disponibilidad o al mantenimiento de una herramienta determinada: el editor puede hacer evolucionar la suite. Usted sigue siendo responsable de utilizar las herramientas conforme al derecho y a los derechos de terceros.',
        ],
      },
      {
        title: 'Contenido de la licencia VellumPDF Cabinet',
        paragraphs: [
          'La licencia VellumPDF Cabinet es una licencia anual, no exclusiva y no transferible, reservada a las necesidades internas de la organización suscriptora. No desbloquea ninguna función — las herramientas ya están todas disponibles. Incluye:',
          'El contenido de la licencia es idéntico en cada nivel; solo el tamaño de su organización determina el precio.',
        ],
        list: [
          'una constancia escrita de tratamiento local, redactada y firmada por el editor a nombre de la organización indicada en el momento del pago, destinada a su registro nLPD / RGPD;',
          'una versión preparada para su red interna, sin acceso a internet, con ayuda por escrito para la instalación;',
          'la personalización de la herramienta con sus colores y su logotipo;',
          'un soporte por escrito, con respuesta en el plazo de un día hábil;',
          'las actualizaciones y las nuevas herramientas durante toda la vigencia de la licencia.',
        ],
      },
      {
        title: 'Celebración del contrato',
        paragraphs: [
          'La suscripción se realiza en línea, desde la página Tarifas, mediante una página de pago alojada por Stripe. El contrato se celebra en el momento en que Stripe confirma el pago; la factura se le envía después por correo electrónico.',
          'El nombre de la organización indicado en el momento del pago sirve para elaborar la constancia; le corresponde a usted verificar su exactitud.',
        ],
      },
      {
        title: 'Precio y pago',
        paragraphs: [
          'Los precios se entienden en francos suizos, por año, según tres niveles en función del tamaño de la organización. El precio aplicable es el que figura en la página Tarifas en el momento del pedido.',
          'El pago se cobra a través de páginas alojadas por Stripe Payments Europe, Limited (Irlanda). El editor no ve ni conserva en ningún momento el número de la tarjeta. Para la licencia Cabinet, Stripe interviene como vendedor: añade al precio el IVA suizo del 8,1 % en el momento del pago y lo remite. El propio editor no está sujeto al impuesto sobre el valor añadido y, por tanto, no factura ningún IVA por su propia cuenta.',
        ],
        link: { to: '/tarifs', label: 'Ver la página Tarifas' },
      },
      {
        title: 'Duración, renovación y resolución',
        paragraphs: [
          'La licencia se celebra por un periodo de un año a partir de la confirmación del pago. La suscripción se renueva después automáticamente año tras año, en las condiciones acordadas en la suscripción.',
          `Usted puede resolver el contrato en cualquier momento, sin gastos y sin motivo, mediante un simple mensaje por escrito a ${EMAIL_CONTACT}, a más tardar antes del vencimiento anual. La resolución surte efecto al término del año en curso, que sigue siendo debido; no se realiza ningún reembolso a prorrata.`,
          'Toda modificación de precio se anuncia por escrito antes del vencimiento y solo se aplica a partir de la renovación siguiente; hasta entonces, usted es libre de resolver el contrato. El editor también puede renunciar a la renovación informándole por escrito antes del vencimiento.',
        ],
      },
      {
        title: 'Entrega',
        paragraphs: [
          'El acceso y los documentos se transmiten por vía electrónica: la constancia y la factura por correo electrónico, la versión instalable en forma electrónica. No está prevista ninguna entrega física.',
        ],
      },
      {
        title: 'Derecho de desistimiento',
        paragraphs: [
          'El derecho suizo no prevé un derecho de desistimiento legal para una compra de este tipo celebrada a distancia. El pedido es, por tanto, firme desde la confirmación del pago.',
          'Este marco legal no le impide plantear todas sus preguntas antes de suscribir: le respondemos por escrito. Y la resolución antes de cada vencimiento anual sigue siendo posible en cualquier momento, sin gastos.',
        ],
      },
      {
        title: 'Garantía y responsabilidad',
        paragraphs: [
          'El editor presta las herramientas y las prestaciones de la licencia con diligencia. El tratamiento de los documentos se efectúa, sin embargo, en su dispositivo: el editor no tiene acceso a ninguno de sus archivos y no puede ni consultarlos ni restaurarlos. Le recomendamos conservar una copia de sus archivos originales antes de cualquier tratamiento.',
          'La responsabilidad del editor está limitada, para el conjunto de las reclamaciones, al importe de la licencia anual pagada. Esta limitación no se aplica en caso de falta grave o intencionada, ni en los casos en que el derecho suizo prohíbe limitar la responsabilidad.',
        ],
      },
      {
        title: 'Propiedad intelectual',
        paragraphs: [
          'El editor publica el código fuente de VellumPDF bajo la licencia GNU AGPL, versión 3, que rige el uso, la modificación y la redistribución de ese código. Conserva los derechos de autor y también puede ofrecerlo bajo una licencia comercial. El nombre «VellumPDF» y la identidad visual del sitio siguen siendo de su propiedad y no están cubiertos por la licencia AGPL. La licencia Cabinet se refiere a las prestaciones descritas más arriba y no restringe los derechos que concede la licencia AGPL. Algunas herramientas se apoyan en bibliotecas de código abierto — pdf-lib, pdf.js, qpdf y Tesseract — regidas por sus propias licencias.',
          'Sus documentos le pertenecen: el editor no adquiere ningún derecho sobre los archivos que usted trata con las herramientas.',
        ],
      },
      {
        title: 'Protección de datos',
        paragraphs: [
          'Los documentos tratados nunca salen de su navegador; el editor no los ve. Los datos relacionados con el pago son tratados por Stripe. Los detalles figuran en la página Privacidad.',
        ],
        link: { to: '/confidentialite', label: 'Leer la página Privacidad' },
      },
      {
        title: 'Modificación de las condiciones',
        paragraphs: [
          'El editor puede adaptar las presentes condiciones; la versión vigente, fechada, se publica en esta página. La versión aplicable a un pedido es la vigente en el momento del pedido; una nueva versión solo se aplica a una licencia en curso a partir de la renovación siguiente — hasta entonces, usted puede resolver el contrato.',
        ],
      },
      {
        title: 'Derecho aplicable y fuero',
        paragraphs: [
          'Las presentes condiciones están sujetas al derecho suizo. El fuero es Ginebra, sin perjuicio de los fueros imperativos previstos por el derecho suizo.',
        ],
      },
    ],
  },
  pt: {
    badge: 'Condições gerais',
    title: 'Condições gerais',
    subtitle:
      'Versão de 26 de dezembro de 2026. As presentes condições regem o uso do site vellumpdf.ch e a contratação da licença anual VellumPDF Cabinet; estão sujeitas ao direito suíço.',
    articleLabel: 'Artigo',
    parties: {
      title: 'Contraparte contratual',
      intro:
        'Todo contrato celebrado neste site é concluído com o editor a seguir, doravante denominado «o editor».',
      companyLabel: 'Razão social',
      formeLabel: 'Forma jurídica',
      formeValue: 'Empresa individual',
      ownerLabel: 'Proprietário',
      addressLabel: 'Endereço',
      paysValue: 'Suíça',
      ideLabel: 'Número IDE',
      emailLabel: 'Contato',
    },
    sections: [
      {
        title: 'Objeto',
        paragraphs: [
          'O site vellumpdf.ch disponibiliza ferramentas de processamento de documentos PDF executadas inteiramente no navegador do usuário, bem como uma oferta paga destinada a organizações: a licença anual «VellumPDF Cabinet».',
          'As presentes condições se aplicam tanto ao uso gratuito das ferramentas quanto à contratação da licença. Ao fazer um pedido, você confirma tê-las lido e aceitado.',
        ],
      },
      {
        title: 'Ferramentas gratuitas',
        paragraphs: [
          'As ferramentas são gratuitas, sem limite de uso e sem conta. O processamento dos documentos acontece no seu dispositivo: nenhum arquivo é transmitido ao editor nem a um servidor.',
          'O uso gratuito não gera nenhum direito à disponibilidade ou à manutenção de uma ferramenta específica: o editor pode fazer a suíte evoluir. Você continua responsável por usar as ferramentas em conformidade com o direito e com os direitos de terceiros.',
        ],
      },
      {
        title: 'Conteúdo da licença VellumPDF Cabinet',
        paragraphs: [
          'A licença VellumPDF Cabinet é uma licença anual, não exclusiva e intransferível, reservada às necessidades internas da organização contratante. Ela não desbloqueia nenhuma função — as ferramentas já estão todas disponíveis. Ela inclui:',
          'O conteúdo da licença é idêntico em cada nível; só o tamanho da sua organização determina o preço.',
        ],
        list: [
          'uma declaração escrita de processamento local, redigida e assinada pelo editor em nome da organização indicada no momento do pagamento, destinada ao seu registro nLPD / RGPD;',
          'uma versão preparada para a sua rede interna, sem acesso à internet, com ajuda por escrito na instalação;',
          'a personalização da ferramenta com as suas cores e o seu logotipo;',
          'um suporte por escrito, com resposta em um dia útil;',
          'as atualizações e as novas ferramentas durante toda a vigência da licença.',
        ],
      },
      {
        title: 'Celebração do contrato',
        paragraphs: [
          'A contratação é feita on-line, a partir da página Preços, por meio de uma página de pagamento hospedada pela Stripe. O contrato é celebrado no momento em que a Stripe confirma o pagamento; a fatura é enviada em seguida por e-mail.',
          'O nome da organização indicado no momento do pagamento serve para elaborar a declaração; cabe a você verificar a exatidão dele.',
        ],
      },
      {
        title: 'Preço e pagamento',
        paragraphs: [
          'Os preços são expressos em francos suíços, por ano, em três níveis conforme o tamanho da organização. O preço aplicável é o que consta na página Preços no momento do pedido.',
          'O pagamento é cobrado por meio de páginas hospedadas pela Stripe Payments Europe, Limited (Irlanda). O editor não vê nem guarda em nenhum momento o número do cartão. Para a licença Cabinet, a Stripe atua como vendedora: acrescenta ao preço o IVA suíço de 8,1 % no momento do pagamento e o repassa. O próprio editor não está sujeito ao imposto sobre o valor acrescentado e, portanto, não cobra nenhum IVA por conta própria.',
        ],
        link: { to: '/tarifs', label: 'Ver a página Preços' },
      },
      {
        title: 'Duração, renovação e rescisão',
        paragraphs: [
          'A licença é contratada por um período de um ano a partir da confirmação do pagamento. A assinatura é depois renovada automaticamente ano após ano, nas condições acordadas na contratação.',
          `Você pode rescindir o contrato a qualquer momento, sem custos e sem motivo, por meio de uma simples mensagem por escrito para ${EMAIL_CONTACT}, no máximo até o vencimento anual. A rescisão produz efeito ao fim do ano em curso, que continua devido; não há nenhum reembolso proporcional.`,
          'Toda alteração de preço é anunciada por escrito antes do vencimento e só se aplica a partir da renovação seguinte; até lá, você é livre para rescindir o contrato. O editor também pode renunciar à renovação informando você por escrito antes do vencimento.',
        ],
      },
      {
        title: 'Entrega',
        paragraphs: [
          'O acesso e os documentos são transmitidos por via eletrônica: a declaração e a fatura por e-mail, a versão instalável em forma eletrônica. Nenhuma entrega física está prevista.',
        ],
      },
      {
        title: 'Direito de arrependimento',
        paragraphs: [
          'O direito suíço não prevê um direito legal de arrependimento para uma compra desse tipo celebrada a distância. O pedido é, portanto, firme desde a confirmação do pagamento.',
          'Esse enquadramento legal não impede que você faça todas as suas perguntas antes de contratar: respondemos por escrito. E a rescisão antes de cada vencimento anual continua possível a qualquer momento, sem custos.',
        ],
      },
      {
        title: 'Garantia e responsabilidade',
        paragraphs: [
          'O editor presta as ferramentas e os serviços da licença com diligência. O processamento dos documentos é feito, no entanto, no seu dispositivo: o editor não tem acesso a nenhum dos seus arquivos e não pode nem consultá-los nem restaurá-los. Recomendamos guardar uma cópia dos seus arquivos originais antes de qualquer processamento.',
          'A responsabilidade do editor é limitada, para o conjunto das reclamações, ao valor da licença anual paga. Essa limitação não se aplica em caso de culpa grave ou dolo, nem nos casos em que o direito suíço proíbe limitar a responsabilidade.',
        ],
      },
      {
        title: 'Propriedade intelectual',
        paragraphs: [
          'O editor publica o código-fonte do VellumPDF sob a licença GNU AGPL, versão 3, que rege o uso, a modificação e a redistribuição desse código. Ele conserva os direitos autorais e também pode oferecê-lo sob uma licença comercial. O nome «VellumPDF» e a identidade visual do site continuam sendo de sua propriedade e não são cobertos pela licença AGPL. A licença Cabinet diz respeito aos serviços descritos acima e não restringe os direitos concedidos pela licença AGPL. Algumas ferramentas se apoiam em bibliotecas de código aberto — pdf-lib, pdf.js, qpdf e Tesseract — regidas pelas próprias licenças.',
          'Os seus documentos pertencem a você: o editor não adquire nenhum direito sobre os arquivos que você processa com as ferramentas.',
        ],
      },
      {
        title: 'Proteção de dados',
        paragraphs: [
          'Os documentos processados nunca saem do seu navegador; o editor não os vê. Os dados relacionados ao pagamento são tratados pela Stripe. Os detalhes estão na página Privacidade.',
        ],
        link: { to: '/confidentialite', label: 'Ler a página Privacidade' },
      },
      {
        title: 'Alteração das condições',
        paragraphs: [
          'O editor pode adaptar as presentes condições; a versão em vigor, datada, é publicada nesta página. A versão aplicável a um pedido é a que está em vigor no momento do pedido; uma nova versão só se aplica a uma licença em curso a partir da renovação seguinte — até lá, você pode rescindir o contrato.',
        ],
      },
      {
        title: 'Direito aplicável e foro',
        paragraphs: [
          'As presentes condições estão sujeitas ao direito suíço. O foro é Genebra, ressalvados os foros imperativos previstos pelo direito suíço.',
        ],
      },
    ],
  },
  hi: {
    badge: 'सामान्य शर्तें',
    title: 'सामान्य शर्तें',
    subtitle:
      '26 दिसंबर 2026 का संस्करण। ये शर्तें vellumpdf.ch साइट के उपयोग और VellumPDF Cabinet वार्षिक लाइसेंस की सदस्यता को नियंत्रित करती हैं; वे स्विस क़ानून के अधीन हैं।',
    articleLabel: 'अनुच्छेद',
    parties: {
      title: 'अनुबंध पक्ष',
      intro:
        'इस साइट पर किया गया हर अनुबंध नीचे बताए प्रकाशक के साथ किया जाता है, जिसे आगे “प्रकाशक” कहा गया है।',
      companyLabel: 'कंपनी का नाम',
      formeLabel: 'क़ानूनी स्वरूप',
      formeValue: 'एकल स्वामित्व वाली फ़र्म',
      ownerLabel: 'मालिक',
      addressLabel: 'पता',
      paysValue: 'स्विट्ज़रलैंड',
      ideLabel: 'IDE नंबर',
      emailLabel: 'संपर्क',
    },
    sections: [
      {
        title: 'उद्देश्य',
        paragraphs: [
          'vellumpdf.ch साइट PDF दस्तावेज़ प्रोसेसिंग के ऐसे टूल उपलब्ध कराती है जो पूरी तरह उपयोगकर्ता के ब्राउज़र में चलते हैं, साथ ही संगठनों के लिए एक सशुल्क पेशकश: वार्षिक लाइसेंस “VellumPDF Cabinet”।',
          'ये शर्तें टूल के मुफ़्त उपयोग पर भी लागू होती हैं और लाइसेंस की सदस्यता पर भी। ऑर्डर देकर, आप पुष्टि करते हैं कि आपने इन्हें पढ़ा और स्वीकार किया है।',
        ],
      },
      {
        title: 'मुफ़्त टूल',
        paragraphs: [
          'टूल मुफ़्त हैं, उपयोग की कोई सीमा नहीं और कोई खाता नहीं। दस्तावेज़ों की प्रोसेसिंग आपके डिवाइस पर होती है: कोई फ़ाइल प्रकाशक को या किसी सर्वर को नहीं भेजी जाती।',
          'मुफ़्त उपयोग से किसी विशेष टूल की उपलब्धता या उसके बने रहने का कोई अधिकार पैदा नहीं होता: प्रकाशक सूट को बदल सकता है। टूल को क़ानून और तीसरे पक्षों के अधिकारों का सम्मान करते हुए इस्तेमाल करने की ज़िम्मेदारी आपकी रहती है।',
        ],
      },
      {
        title: 'VellumPDF Cabinet लाइसेंस की सामग्री',
        paragraphs: [
          'VellumPDF Cabinet लाइसेंस एक वार्षिक, गैर-विशिष्ट और अहस्तांतरणीय लाइसेंस है, जो सदस्यता लेने वाले संगठन की आंतरिक ज़रूरतों के लिए आरक्षित है। यह कोई फ़ीचर नहीं खोलता — टूल पहले से सब खुले हैं। इसमें शामिल है:',
          'लाइसेंस की सामग्री हर स्तर पर एक जैसी है; सिर्फ़ आपके संगठन का आकार कीमत तय करता है।',
        ],
        list: [
          'स्थानीय प्रोसेसिंग का एक लिखित सत्यापन पत्र, जो प्रकाशक द्वारा भुगतान के समय बताए गए संगठन के नाम से बनाया और हस्ताक्षरित किया जाता है, आपके nLPD / GDPR रजिस्टर के लिए;',
          'आपके आंतरिक नेटवर्क के लिए तैयार किया गया संस्करण, इंटरनेट पहुँच के बिना, इंस्टॉल करने में लिखित सहायता के साथ;',
          'टूल को आपके रंगों और आपके लोगो के अनुसार ढालना;',
          'लिखित सहायता, एक कार्य-दिवस के भीतर उत्तर के साथ;',
          'लाइसेंस की पूरी अवधि में अपडेट और नए टूल।',
        ],
      },
      {
        title: 'अनुबंध का होना',
        paragraphs: [
          'सदस्यता ऑनलाइन, कीमतें पृष्ठ से, Stripe द्वारा होस्ट किए गए भुगतान पृष्ठ के ज़रिए की जाती है। अनुबंध उस क्षण बनता है जब Stripe भुगतान की पुष्टि करता है; बिल उसके बाद आपको ईमेल से भेजा जाता है।',
          'भुगतान के समय लिखा गया संगठन का नाम सत्यापन पत्र बनाने के लिए इस्तेमाल होता है; उसकी सटीकता जाँचना आपकी ज़िम्मेदारी है।',
        ],
      },
      {
        title: 'कीमत और भुगतान',
        paragraphs: [
          'कीमतें स्विस फ़्रैंक में, प्रति वर्ष, संगठन के आकार के अनुसार तीन स्तरों में हैं। लागू कीमत वही है जो ऑर्डर के समय कीमतें पृष्ठ पर दिखाई गई हो।',
          'भुगतान Stripe Payments Europe, Limited (आयरलैंड) द्वारा होस्ट किए गए पृष्ठों के ज़रिए लिया जाता है। प्रकाशक कभी भी कार्ड का नंबर न देखता है, न रखता है। Cabinet लाइसेंस के लिए Stripe विक्रेता के रूप में काम करता है: वह भुगतान के समय कीमत में 8.1% स्विस TVA जोड़ता है और उसे आगे जमा करता है। प्रकाशक खुद मूल्य वर्धित कर के अधीन नहीं है और इसलिए अपने खाते के लिए कोई TVA नहीं लगाता।',
        ],
        link: { to: '/tarifs', label: 'कीमतें पृष्ठ देखें' },
      },
      {
        title: 'अवधि, नवीनीकरण और समाप्ति',
        paragraphs: [
          'लाइसेंस भुगतान की पुष्टि से एक वर्ष की अवधि के लिए होता है। सदस्यता उसके बाद साल-दर-साल अपने आप नवीनीकृत होती है, उन शर्तों पर जो सदस्यता के समय तय हुई थीं।',
          `आप किसी भी समय, बिना शुल्क और बिना कारण, ${EMAIL_CONTACT} पर एक सादे लिखित संदेश से, वार्षिक देय तिथि से पहले तक, रद्द कर सकते हैं। रद्दीकरण चालू वर्ष के अंत में प्रभावी होता है, जो देय रहता है; आनुपातिक वापसी नहीं की जाती।`,
          'कीमत में हर बदलाव की घोषणा देय तिथि से पहले लिखित में की जाती है और वह सिर्फ़ अगले नवीनीकरण से लागू होता है; तब तक आप रद्द करने के लिए स्वतंत्र हैं। प्रकाशक भी देय तिथि से पहले आपको लिखित सूचना देकर नवीनीकरण से इनकार कर सकता है।',
        ],
      },
      {
        title: 'वितरण',
        paragraphs: [
          'पहुँच और दस्तावेज़ इलेक्ट्रॉनिक रूप से भेजे जाते हैं: सत्यापन पत्र और बिल ईमेल से, इंस्टॉल होने वाला संस्करण इलेक्ट्रॉनिक रूप में। कोई भौतिक डाक भेजना तय नहीं है।',
        ],
      },
      {
        title: 'वापसी का अधिकार',
        paragraphs: [
          'स्विस क़ानून में दूर से किए गए इस तरह के क्रय के लिए वापसी का कोई वैधानिक अधिकार नहीं है। इसलिए भुगतान की पुष्टि होते ही ऑर्डर पक्का हो जाता है।',
          'यह क़ानूनी ढाँचा आपको सदस्यता लेने से पहले अपने सारे सवाल पूछने से नहीं रोकता: हम उनका जवाब लिखित में देते हैं। और हर वार्षिक देय तिथि से पहले रद्द करना हर समय, बिना शुल्क के संभव रहता है।',
        ],
      },
      {
        title: 'गारंटी और उत्तरदायित्व',
        paragraphs: [
          'प्रकाशक टूल और लाइसेंस की सेवाएँ पूरी लगन से उपलब्ध कराता है। फिर भी दस्तावेज़ों की प्रोसेसिंग आपके डिवाइस पर होती है: प्रकाशक की आपकी किसी फ़ाइल तक पहुँच नहीं है और वह न उन्हें देख सकता है, न बहाल कर सकता है। हम सलाह देते हैं कि किसी भी प्रोसेसिंग से पहले अपनी मूल फ़ाइलों की एक प्रति रखें।',
          'प्रकाशक का उत्तरदायित्व, सभी दावों को मिलाकर, चुकाए गए वार्षिक लाइसेंस की राशि तक सीमित है। यह सीमा न गंभीर या जानबूझकर की गई गलती की स्थिति में लागू होती है, न उन स्थितियों में जहाँ स्विस क़ानून उत्तरदायित्व सीमित करने की मनाही करता है।',
        ],
      },
      {
        title: 'बौद्धिक संपदा',
        paragraphs: [
          'प्रकाशक VellumPDF का सोर्स कोड GNU AGPL लाइसेंस, संस्करण 3 के तहत प्रकाशित करता है, जो इस कोड के उपयोग, संशोधन और पुनर्वितरण को नियंत्रित करता है। कॉपीराइट प्रकाशक के पास रहता है और वह इस कोड को व्यावसायिक लाइसेंस के तहत भी दे सकता है। “VellumPDF” नाम और साइट की दृश्य पहचान प्रकाशक की संपत्ति बनी रहती है और AGPL लाइसेंस के दायरे में नहीं आती। Cabinet लाइसेंस ऊपर बताई गई सेवाओं के लिए है; यह AGPL लाइसेंस से मिले अधिकारों को सीमित नहीं करता। कुछ टूल ओपन सोर्स लाइब्रेरी पर आधारित हैं — pdf-lib, pdf.js, qpdf और Tesseract — जो अपने-अपने लाइसेंस के अधीन हैं।',
          'आपके दस्तावेज़ आपके हैं: जिन फ़ाइलों को आप टूल से प्रोसेस करते हैं, उन पर प्रकाशक कोई अधिकार नहीं पाता।',
        ],
      },
      {
        title: 'डेटा संरक्षण',
        paragraphs: [
          'प्रोसेस किए गए दस्तावेज़ आपके ब्राउज़र से कभी बाहर नहीं जाते; प्रकाशक उन्हें नहीं देखता। भुगतान से जुड़ा डेटा Stripe द्वारा प्रोसेस होता है। ब्यौरा गोपनीयता पृष्ठ पर है।',
        ],
        link: { to: '/confidentialite', label: 'गोपनीयता पृष्ठ पढ़ें' },
      },
      {
        title: 'शर्तों में बदलाव',
        paragraphs: [
          'प्रकाशक इन शर्तों को बदल सकता है; लागू, तारीख़ वाला संस्करण इसी पृष्ठ पर प्रकाशित किया जाता है। किसी ऑर्डर पर लागू संस्करण वही है जो ऑर्डर के समय प्रभावी था; नया संस्करण किसी चालू लाइसेंस पर अगले नवीनीकरण से ही लागू होता है — तब तक आप रद्द कर सकते हैं।',
        ],
      },
      {
        title: 'लागू क़ानून और क्षेत्राधिकार',
        paragraphs: [
          'ये शर्तें स्विस क़ानून के अधीन हैं। स्विस क़ानून में निर्धारित अनिवार्य क्षेत्राधिकार को छोड़कर, क्षेत्राधिकार जिनेवा में है।',
        ],
      },
    ],
  },
  ar: {
    badge: 'الشروط العامة',
    title: 'الشروط العامة',
    subtitle:
      'نسخة 26 ديسمبر 2026. تنظّم هذه الشروط استخدام موقع vellumpdf.ch والاشتراك في ترخيص VellumPDF Cabinet السنوي؛ وهي خاضعة للقانون السويسري.',
    articleLabel: 'المادة',
    parties: {
      title: 'الطرف المتعاقد',
      intro:
        'يُبرم كل عقد على هذا الموقع مع الناشر التالي، المسمى فيما يلي «الناشر».',
      companyLabel: 'اسم الشركة',
      formeLabel: 'الشكل القانوني',
      formeValue: 'مؤسسة فردية',
      ownerLabel: 'المالك',
      addressLabel: 'العنوان',
      paysValue: 'سويسرا',
      ideLabel: 'رقم IDE',
      emailLabel: 'التواصل',
    },
    sections: [
      {
        title: 'الموضوع',
        paragraphs: [
          'يوفّر موقع vellumpdf.ch أدوات لمعالجة مستندات PDF تُنفَّذ بالكامل في متصفح المستخدم، إضافة إلى عرض مدفوع موجّه للمؤسسات: الترخيص السنوي «VellumPDF Cabinet».',
          'تنطبق هذه الشروط على الاستخدام المجاني للأدوات كما على الاشتراك في الترخيص. وبإرسال الطلب، تؤكد أنك قرأتها وقبلتها.',
        ],
      },
      {
        title: 'الأدوات المجانية',
        paragraphs: [
          'الأدوات مجانية، وبلا حد للاستخدام وبلا حساب. وتجري معالجة المستندات على جهازك: فلا يُرسل أي ملف إلى الناشر ولا إلى أي خادم.',
          'لا ينشئ الاستخدام المجاني أي حق في توفر أداة معينة أو استمرارها: فيجوز للناشر تطوير المجموعة. وتبقى مسؤولًا عن استخدام الأدوات بما يتفق مع القانون وحقوق الغير.',
        ],
      },
      {
        title: 'محتوى ترخيص VellumPDF Cabinet',
        paragraphs: [
          'ترخيص VellumPDF Cabinet ترخيص سنوي، غير حصري وغير قابل للتحويل، مخصص للاحتياجات الداخلية للجهة المشتركة. ولا يفتح أي ميزة — فالأدوات كلها مفتوحة بالفعل. ويشمل:',
          'محتوى الترخيص متطابق في كل شريحة؛ ولا يحدد السعر سوى حجم جهتك.',
        ],
        list: [
          'شهادة مكتوبة بالمعالجة المحلية، يصدرها الناشر ويوقّعها باسم الجهة المذكورة عند الدفع، وهي مخصصة لسجلك وفق nLPD / GDPR؛',
          'نسخة مُعدّة لشبكتك الداخلية، دون وصول إلى الإنترنت، مع مساعدة مكتوبة في التثبيت؛',
          'تخصيص الأداة بألوانك وشعارك؛',
          'دعم مكتوب، مع رد خلال يوم عمل؛',
          'التحديثات والأدوات الجديدة طوال مدة الترخيص.',
        ],
      },
      {
        title: 'إبرام العقد',
        paragraphs: [
          'يتم الاشتراك عبر الإنترنت، من صفحة الأسعار، من خلال صفحة دفع تستضيفها Stripe. ويُبرم العقد عندما تؤكد Stripe الدفع؛ ثم تُرسل إليك الفاتورة بالبريد الإلكتروني.',
          'يُستخدم اسم الجهة المُدخَل عند الدفع في إصدار الشهادة؛ ويقع عليك التحقق من صحته.',
        ],
      },
      {
        title: 'السعر والدفع',
        paragraphs: [
          'الأسعار بالفرنك السويسري، سنويًا، وفق ثلاث شرائح بحسب حجم الجهة. والسعر المنطبق هو المعروض في صفحة الأسعار وقت الطلب.',
          'يُحصَّل الدفع عبر صفحات تستضيفها Stripe Payments Europe, Limited (أيرلندا). ولا يرى الناشر رقم البطاقة ولا يحتفظ به في أي وقت. وفي ترخيص Cabinet، تتدخل Stripe بصفتها البائع: فتضيف إلى السعر ضريبة القيمة المضافة السويسرية البالغة 8.1% عند الدفع وتحوّلها. والناشر نفسه غير خاضع لضريبة القيمة المضافة، فلا يفوتر أي ضريبة لحسابه الخاص.',
        ],
        link: { to: '/tarifs', label: 'عرض صفحة الأسعار' },
      },
      {
        title: 'المدة والتجديد والإنهاء',
        paragraphs: [
          'يُبرم الترخيص لمدة سنة من تأكيد الدفع. ثم يتجدد الاشتراك تلقائيًا سنة بعد سنة، بالشروط المتفق عليها عند الاشتراك.',
          `يمكنك الإنهاء في أي وقت، دون رسوم ودون سبب، برسالة مكتوبة بسيطة إلى ${EMAIL_CONTACT}، في موعد أقصاه قبل الاستحقاق السنوي. ويسري الإنهاء بنهاية السنة الجارية، التي تبقى مستحقة؛ ولا يُجرى أي استرداد بالتناسب.`,
          'يُعلَن عن أي تعديل في السعر كتابةً قبل الاستحقاق، ولا يسري إلا بدءًا من التجديد التالي؛ وحتى ذلك الحين تبقى حرًّا في الإنهاء. ويجوز للناشر كذلك أن يتخلى عن التجديد بإبلاغك كتابةً قبل الاستحقاق.',
        ],
      },
      {
        title: 'التسليم',
        paragraphs: [
          'يتم نقل الوصول والمستندات بالطريق الإلكتروني: الشهادة والفاتورة بالبريد الإلكتروني، والنسخة القابلة للتثبيت في شكل إلكتروني. ولا يُتوقع أي شحن مادي.',
        ],
      },
      {
        title: 'حق الرجوع',
        paragraphs: [
          'لا ينص القانون السويسري على حق قانوني في الرجوع عن عملية شراء من هذا النوع تتم عن بُعد. فالطلب نهائي إذن بمجرد تأكيد الدفع.',
          'ولا يمنعك هذا الإطار القانوني من طرح كل أسئلتك قبل الاشتراك: فنردّ عليها كتابةً. ويبقى الإنهاء قبل كل استحقاق سنوي ممكنًا في أي وقت، دون رسوم.',
        ],
      },
      {
        title: 'الضمان والمسؤولية',
        paragraphs: [
          'يوفّر الناشر الأدوات وخدمات الترخيص بعناية. غير أن معالجة المستندات تجري على جهازك: فلا يملك الناشر أي وصول إلى أي من ملفاتك، ولا يستطيع الاطلاع عليها ولا استعادتها. ونوصيك بالاحتفاظ بنسخة من ملفاتك الأصلية قبل أي معالجة.',
          'مسؤولية الناشر محدودة، في جميع المطالبات مجتمعة، بمبلغ الترخيص السنوي المدفوع. ولا ينطبق هذا الحد في حالة الخطأ الجسيم أو المتعمَّد، ولا في الحالات التي يمنع فيها القانون السويسري تحديد المسؤولية.',
        ],
      },
      {
        title: 'الملكية الفكرية',
        paragraphs: [
          'ينشر الناشر الشيفرة المصدرية لـ VellumPDF بموجب رخصة GNU AGPL، الإصدار 3، التي تنظّم استخدام هذه الشيفرة وتعديلها وإعادة توزيعها. ويحتفظ الناشر بحقوق المؤلف، ويمكنه أيضًا منحها بموجب رخصة تجارية. ويبقى الاسم «VellumPDF» والهوية البصرية للموقع ملكًا له ولا تشملهما رخصة AGPL. أما رخصة Cabinet فتتعلق بالخدمات الموصوفة أعلاه، ولا تقيّد الحقوق التي تمنحها رخصة AGPL. وتعتمد بعض الأدوات على مكتبات مفتوحة المصدر — pdf-lib وpdf.js وqpdf وTesseract — تخضع لرخصها الخاصة.',
          'مستنداتك ملك لك: لا يكتسب الناشر أي حق على الملفات التي تعالجها بالأدوات.',
        ],
      },
      {
        title: 'حماية البيانات',
        paragraphs: [
          'لا تغادر المستندات المعالَجة متصفحك أبدًا؛ ولا يراها الناشر. وتعالج Stripe البيانات المرتبطة بالدفع. والتفاصيل في صفحة الخصوصية.',
        ],
        link: { to: '/confidentialite', label: 'اقرأ صفحة الخصوصية' },
      },
      {
        title: 'تعديل الشروط',
        paragraphs: [
          'يجوز للناشر تكييف هذه الشروط؛ وتُنشر النسخة السارية، المؤرَّخة، في هذه الصفحة. والنسخة المنطبقة على طلب ما هي السارية وقت الطلب؛ ولا تسري نسخة جديدة على ترخيص جارٍ إلا بدءًا من التجديد التالي — وحتى ذلك الحين يمكنك الإنهاء.',
        ],
      },
      {
        title: 'القانون الواجب التطبيق والاختصاص',
        paragraphs: [
          'تخضع هذه الشروط للقانون السويسري. والاختصاص القضائي في جنيف، مع مراعاة جهات الاختصاص الإلزامية المنصوص عليها في القانون السويسري.',
        ],
      },
    ],
  },
  th: {
    badge: 'ข้อกำหนดและเงื่อนไข',
    title: 'ข้อกำหนดและเงื่อนไข',
    subtitle:
      'เวอร์ชันวันที่ 26 ธันวาคม 2026 ข้อกำหนดเหล่านี้ควบคุมการใช้เว็บไซต์ vellumpdf.ch และการสมัครใบอนุญาตรายปี VellumPDF Cabinet และอยู่ภายใต้กฎหมายสวิส',
    articleLabel: 'ข้อ',
    parties: {
      title: 'คู่สัญญา',
      intro:
        'สัญญาทุกฉบับที่ทำบนเว็บไซต์นี้ทำกับผู้จัดทำต่อไปนี้ ซึ่งต่อไปเรียกว่า “ผู้จัดทำ”',
      companyLabel: 'ชื่อนิติบุคคล',
      formeLabel: 'รูปแบบทางกฎหมาย',
      formeValue: 'กิจการเจ้าของคนเดียว',
      ownerLabel: 'เจ้าของ',
      addressLabel: 'ที่อยู่',
      paysValue: 'สวิตเซอร์แลนด์',
      ideLabel: 'หมายเลข IDE',
      emailLabel: 'ติดต่อ',
    },
    sections: [
      {
        title: 'วัตถุประสงค์',
        paragraphs: [
          'เว็บไซต์ vellumpdf.ch มอบเครื่องมือประมวลผลเอกสาร PDF ที่ทำงานทั้งหมดในเบราว์เซอร์ของผู้ใช้ รวมถึงข้อเสนอแบบเสียค่าใช้จ่ายสำหรับองค์กร คือใบอนุญาตรายปี “VellumPDF Cabinet”',
          'ข้อกำหนดเหล่านี้ใช้กับการใช้เครื่องมือฟรีและการสมัครใบอนุญาต เมื่อสั่งซื้อ คุณยืนยันว่าได้อ่านและยอมรับข้อกำหนดแล้ว',
        ],
      },
      {
        title: 'เครื่องมือฟรี',
        paragraphs: [
          'เครื่องมือใช้ฟรี ไม่จำกัดการใช้งาน และไม่ต้องมีบัญชี การประมวลผลเอกสารเกิดขึ้นบนอุปกรณ์ของคุณ ไม่มีไฟล์ใดถูกส่งไปยังผู้จัดทำหรือเซิร์ฟเวอร์',
          'การใช้งานฟรีไม่ก่อให้เกิดสิทธิ์ที่จะมีเครื่องมือใดเครื่องมือหนึ่งให้ใช้หรือคงอยู่ตลอดไป ผู้จัดทำอาจพัฒนาชุดเครื่องมือต่อไป คุณยังคงรับผิดชอบในการใช้เครื่องมือโดยเคารพกฎหมายและสิทธิของบุคคลที่สาม',
        ],
      },
      {
        title: 'เนื้อหาของใบอนุญาต VellumPDF Cabinet',
        paragraphs: [
          'ใบอนุญาต VellumPDF Cabinet เป็นใบอนุญาตรายปี ไม่เป็นเอกสิทธิ์ และโอนไม่ได้ สงวนไว้สำหรับความต้องการภายในขององค์กรผู้สมัคร ไม่ได้ปลดล็อกฟังก์ชันใด เพราะเครื่องมือเปิดให้ใช้ทั้งหมดอยู่แล้ว ใบอนุญาตประกอบด้วย:',
          'เนื้อหาของใบอนุญาตเหมือนกันในทุกระดับ มีเพียงขนาดขององค์กรของคุณที่กำหนดราคา',
        ],
        list: [
          'ใบรับรองเป็นลายลักษณ์อักษรว่าประมวลผลในเครื่อง ที่ผู้จัดทำจัดทำและลงนามในนามองค์กรที่ระบุขณะชำระเงิน เพื่อใช้กับทะเบียน nLPD / GDPR ของคุณ',
          'เวอร์ชันที่จัดเตรียมไว้สำหรับเครือข่ายภายในของคุณ โดยไม่ต้องเข้าถึงอินเทอร์เน็ต พร้อมความช่วยเหลือในการติดตั้งเป็นลายลักษณ์อักษร',
          'การปรับแต่งเครื่องมือให้เป็นสีและโลโก้ของคุณ',
          'การสนับสนุนเป็นลายลักษณ์อักษร ตอบภายในหนึ่งวันทำการ',
          'การอัปเดตและเครื่องมือใหม่ตลอดอายุของใบอนุญาต',
        ],
      },
      {
        title: 'การทำสัญญา',
        paragraphs: [
          'การสมัครทำทางออนไลน์จากหน้าราคา ผ่านหน้าชำระเงินที่โฮสต์โดย Stripe สัญญาเกิดขึ้นเมื่อ Stripe ยืนยันการชำระเงิน จากนั้นใบแจ้งหนี้จะถูกส่งให้คุณทางอีเมล',
          'ชื่อองค์กรที่กรอกขณะชำระเงินใช้ในการจัดทำใบรับรอง คุณมีหน้าที่ตรวจสอบความถูกต้อง',
        ],
      },
      {
        title: 'ราคาและการชำระเงิน',
        paragraphs: [
          'ราคาเป็นฟรังก์สวิส ต่อปี แบ่งเป็นสามระดับตามขนาดขององค์กร ราคาที่ใช้คือราคาที่แสดงบนหน้าราคาขณะสั่งซื้อ',
          'การชำระเงินเรียกเก็บผ่านหน้าที่โฮสต์โดย Stripe Payments Europe, Limited (ไอร์แลนด์) ผู้จัดทำไม่เห็นและไม่เก็บหมายเลขบัตรในเวลาใดเลย สำหรับใบอนุญาต Cabinet Stripe ทำหน้าที่เป็นผู้ขาย โดยเพิ่มภาษีมูลค่าเพิ่มของสวิตเซอร์แลนด์ 8.1% เข้ากับราคาเมื่อชำระเงินแล้วนำส่งเอง ผู้จัดทำเองไม่อยู่ภายใต้ภาษีมูลค่าเพิ่มจึงไม่เรียกเก็บภาษีมูลค่าเพิ่มในนามของตน',
        ],
        link: { to: '/tarifs', label: 'ดูหน้าราคา' },
      },
      {
        title: 'ระยะเวลา การต่ออายุ และการยกเลิก',
        paragraphs: [
          'ใบอนุญาตมีระยะเวลาหนึ่งปีนับจากการยืนยันการชำระเงิน จากนั้นการสมัครสมาชิกจะต่ออายุอัตโนมัติปีต่อปี ตามเงื่อนไขที่ตกลงกันขณะสมัคร',
          `คุณยกเลิกได้ทุกเมื่อ โดยไม่มีค่าใช้จ่ายและไม่ต้องให้เหตุผล เพียงส่งข้อความเป็นลายลักษณ์อักษรถึง ${EMAIL_CONTACT} อย่างช้าที่สุดก่อนวันครบกำหนดรายปี การยกเลิกมีผลเมื่อสิ้นปีปัจจุบัน ซึ่งยังต้องชำระ ไม่มีการคืนเงินตามสัดส่วน`,
          'การเปลี่ยนแปลงราคาทุกครั้งจะแจ้งเป็นลายลักษณ์อักษรก่อนวันครบกำหนด และมีผลตั้งแต่การต่ออายุครั้งถัดไปเท่านั้น จนถึงเวลานั้นคุณยังยกเลิกได้อย่างอิสระ ผู้จัดทำก็อาจไม่ต่ออายุได้เช่นกัน โดยแจ้งคุณเป็นลายลักษณ์อักษรก่อนวันครบกำหนด',
        ],
      },
      {
        title: 'การส่งมอบ',
        paragraphs: [
          'การเข้าถึงและเอกสารส่งมอบทางอิเล็กทรอนิกส์ ใบรับรองและใบแจ้งหนี้ทางอีเมล เวอร์ชันที่ติดตั้งได้ในรูปแบบอิเล็กทรอนิกส์ ไม่มีการจัดส่งทางกายภาพ',
        ],
      },
      {
        title: 'สิทธิ์ในการยกเลิกการซื้อ',
        paragraphs: [
          'กฎหมายสวิสไม่ได้กำหนดสิทธิ์ตามกฎหมายในการยกเลิกการซื้อประเภทนี้ที่ทำจากระยะไกล คำสั่งซื้อจึงมีผลผูกพันทันทีที่ยืนยันการชำระเงิน',
          'กรอบกฎหมายนี้ไม่ได้ห้ามไม่ให้คุณสอบถามทุกอย่างก่อนสมัคร เราตอบเป็นลายลักษณ์อักษร และการยกเลิกก่อนวันครบกำหนดรายปีทุกครั้งยังทำได้ตลอดเวลาโดยไม่มีค่าใช้จ่าย',
        ],
      },
      {
        title: 'การรับประกันและความรับผิด',
        paragraphs: [
          'ผู้จัดทำให้เครื่องมือและบริการของใบอนุญาตด้วยความเอาใจใส่ อย่างไรก็ตาม การประมวลผลเอกสารเกิดขึ้นบนอุปกรณ์ของคุณ ผู้จัดทำไม่สามารถเข้าถึงไฟล์ใดของคุณ และไม่สามารถเปิดดูหรือกู้คืนไฟล์เหล่านั้นได้ เราแนะนำให้เก็บสำเนาของไฟล์ต้นฉบับไว้ก่อนประมวลผลทุกครั้ง',
          'ความรับผิดของผู้จัดทำจำกัดไม่เกินมูลค่าของใบอนุญาตรายปีที่ชำระ ไม่ว่าจะเป็นข้อเรียกร้องใด ข้อจำกัดนี้ไม่ใช้กับกรณีความผิดร้ายแรงหรือโดยเจตนา และกรณีที่กฎหมายสวิสห้ามจำกัดความรับผิด',
        ],
      },
      {
        title: 'ทรัพย์สินทางปัญญา',
        paragraphs: [
          'ผู้จัดทำเผยแพร่ซอร์สโค้ดของ VellumPDF ภายใต้ใบอนุญาต GNU AGPL เวอร์ชัน 3 ซึ่งกำกับการใช้ การแก้ไข และการเผยแพร่ต่อของโค้ดนี้ ผู้จัดทำยังคงถือลิขสิทธิ์และอาจให้ใช้โค้ดภายใต้ใบอนุญาตเชิงพาณิชย์ได้ด้วย ชื่อ “VellumPDF” และอัตลักษณ์ภาพของเว็บไซต์ยังคงเป็นทรัพย์สินของผู้จัดทำและไม่อยู่ภายใต้ใบอนุญาต AGPL ใบอนุญาต Cabinet ครอบคลุมบริการที่อธิบายไว้ข้างต้น และไม่จำกัดสิทธิ์ที่ใบอนุญาต AGPL ให้ไว้ เครื่องมือบางอย่างอาศัยไลบรารีโอเพนซอร์ส ได้แก่ pdf-lib, pdf.js, qpdf และ Tesseract ซึ่งอยู่ภายใต้ใบอนุญาตของตนเอง',
          'เอกสารของคุณเป็นของคุณ ผู้จัดทำไม่ได้รับสิทธิ์ใดในไฟล์ที่คุณประมวลผลด้วยเครื่องมือ',
        ],
      },
      {
        title: 'การคุ้มครองข้อมูล',
        paragraphs: [
          'เอกสารที่ประมวลผลไม่เคยออกจากเบราว์เซอร์ของคุณ ผู้จัดทำไม่เห็นเอกสารเหล่านั้น ข้อมูลที่เกี่ยวกับการชำระเงินประมวลผลโดย Stripe รายละเอียดอยู่ที่หน้าความเป็นส่วนตัว',
        ],
        link: { to: '/confidentialite', label: 'อ่านหน้าความเป็นส่วนตัว' },
      },
      {
        title: 'การแก้ไขข้อกำหนด',
        paragraphs: [
          'ผู้จัดทำอาจปรับข้อกำหนดเหล่านี้ เวอร์ชันที่มีผลบังคับ ซึ่งระบุวันที่ไว้ เผยแพร่บนหน้านี้ เวอร์ชันที่ใช้กับคำสั่งซื้อคือเวอร์ชันที่มีผลบังคับขณะสั่งซื้อ เวอร์ชันใหม่จะใช้กับใบอนุญาตที่ยังมีผลอยู่ตั้งแต่การต่ออายุครั้งถัดไปเท่านั้น จนถึงเวลานั้นคุณยกเลิกได้',
        ],
      },
      {
        title: 'กฎหมายที่ใช้บังคับและศาล',
        paragraphs: [
          'ข้อกำหนดเหล่านี้อยู่ภายใต้กฎหมายสวิส ศาลที่มีเขตอำนาจอยู่ที่เจนีวา โดยไม่กระทบต่อเขตอำนาจศาลบังคับที่กฎหมายสวิสกำหนด',
        ],
      },
    ],
  },
  ja: {
    badge: '利用規約',
    title: '利用規約',
    subtitle:
      '2026年12月26日版。本規約は、サイトvellumpdf.chの利用、および年間ライセンス「VellumPDF Cabinet」の契約に適用されます。スイス法に準拠します。',
    articleLabel: '条項',
    parties: {
      title: 'ご契約の相手方',
      intro:
        'このサイトで結ばれるすべての契約は、以下の発行者（以下「発行者」）との間で成立します。',
      companyLabel: '商号',
      formeLabel: '法的形態',
      formeValue: '個人事業',
      ownerLabel: '所有者',
      addressLabel: '住所',
      paysValue: 'スイス',
      ideLabel: 'IDE番号',
      emailLabel: '連絡先',
    },
    sections: [
      {
        title: '目的',
        paragraphs: [
          'サイトvellumpdf.chは、ユーザーのブラウザー内で完全に実行される、PDFドキュメントの処理ツールを提供します。あわせて、組織向けの有料プランである年間ライセンス「VellumPDF Cabinet」を提供します。',
          '本規約は、ツールの無料での利用にも、ライセンスの契約にも適用されます。注文をすることで、あなたは、本規約を読み、同意したことを確認したものとします。',
        ],
      },
      {
        title: '無料ツール',
        paragraphs: [
          'ツールは、無料で、利用制限もアカウントもありません。ドキュメントの処理は、お使いのデバイス上で行われます。ファイルが、発行者にも、どのサーバーにも送信されることはありません。',
          '無料での利用は、特定のツールの提供や維持についての、いかなる権利も生じさせません。発行者は、ツール群を進化させることがあります。ツールを、法令および第三者の権利に従って使用する責任は、あなたにあります。',
        ],
      },
      {
        title: 'VellumPDF Cabinetライセンスの内容',
        paragraphs: [
          'VellumPDF Cabinetライセンスは、契約した組織の内部での必要のために限られた、年間の、非独占的で譲渡できないライセンスです。機能は何も解除しません。ツールは、すでにすべて利用できます。ライセンスには、次のものが含まれます。',
          'ライセンスの内容は、どの段階でも同じです。価格を決めるのは、組織の規模だけです。',
        ],
        list: [
          'お支払いの際に指定された組織の名義で、発行者が作成し署名する、ローカル処理についての書面による宣言書。スイス連邦データ保護法（nLPD）／GDPRの処理記録用です。',
          '社内ネットワーク向けに準備した、インターネットへのアクセスが不要な版（書面での導入支援付き）。',
          'ツールへの、貴組織の色とロゴの反映。',
          '営業日1日以内に回答する、書面でのサポート。',
          'ライセンスの有効期間中の、アップデートと新しいツール。',
        ],
      },
      {
        title: '契約の成立',
        paragraphs: [
          '契約は、料金のページから、Stripeがホストする決済ページを通じて、オンラインで行います。契約は、Stripeがお支払いを確認した時点で成立します。請求書は、そのあと、メールで送られます。',
          'お支払いの際に指定された組織名は、宣言書の作成に使われます。その正確さを確認するのは、あなたの役目です。',
        ],
      },
      {
        title: '価格とお支払い',
        paragraphs: [
          '価格は、組織の規模に応じた3つの段階で、スイスフラン、年額で表示します。適用される価格は、注文時に料金のページに記載されているものです。',
          'お支払いは、Stripe Payments Europe, Limited（アイルランド）がホストするページを通じて、徴収されます。発行者は、カード番号を、見ることも保管することもありません。Cabinetライセンスについては、Stripeが販売者となり、お支払いの際に、価格にスイスのVAT 8.1％を加えて、納付します。発行者自身は、付加価値税の課税対象ではないため、自らVATを請求することはありません。',
        ],
        link: { to: '/tarifs', label: '料金のページを見る' },
      },
      {
        title: '期間、更新、解約',
        paragraphs: [
          'ライセンスは、お支払いの確認から1年間の契約です。その後、契約時に合意した条件で、1年ごとに自動的に更新されます。',
          `${EMAIL_CONTACT}宛ての簡単な書面のメッセージにより、年間の期限までに、いつでも、費用なしで、理由を問わず、契約を解約できます。解約は、進行中の年の終わりに効力を生じ、その年の分は支払い義務が残ります。日割りでの返金はありません。`,
          '価格の変更は、期限の前に書面でお知らせし、次の更新から適用されます。それまでは、自由に解約できます。発行者も、期限の前に書面でお知らせすることで、更新しないことができます。',
        ],
      },
      {
        title: '提供',
        paragraphs: [
          'アクセスと書類は、電子的な方法で提供されます。宣言書と請求書はメールで、インストール版は電子的な形で提供されます。物の配送は予定されていません。',
        ],
      },
      {
        title: '撤回権',
        paragraphs: [
          'スイス法には、このような、遠隔で結ばれる購入について、法定の撤回権はありません。したがって、注文は、お支払いの確認の時点から確定します。',
          'この法的な枠組みは、契約の前に、あらゆる質問をしていただくことを妨げません。書面でお答えします。また、毎年の期限の前に解約することは、いつでも、費用なしで可能なままです。',
        ],
      },
      {
        title: '保証と責任',
        paragraphs: [
          '発行者は、ツールとライセンスのサービスを、注意を払って提供します。ただし、ドキュメントの処理は、お使いのデバイス上で行われるため、発行者は、ファイルのいずれにもアクセスできず、それを閲覧することも復元することもできません。処理の前に、元のファイルのコピーを保管しておくことをおすすめします。',
          '発行者の責任は、すべての請求を合わせて、支払われた年間ライセンスの金額に限られます。この制限は、重大な過失または故意の場合、およびスイス法が責任の制限を禁じている場合には、適用されません。',
        ],
      },
      {
        title: '知的財産',
        paragraphs: [
          '発行者は、VellumPDFのソースコードをGNU AGPLバージョン3のもとで公開しており、このコードの使用、改変、再配布には同ライセンスが適用されます。著作権は発行者が保持し、商用ライセンスで提供することもあります。「VellumPDF」という名称とサイトのビジュアルアイデンティティは発行者の所有に属し、AGPLの対象ではありません。Cabinetライセンスは上記のサービスを対象とし、AGPLが与える権利を制限するものではありません。一部のツールは、オープンソースのライブラリ（pdf-lib、pdf.js、qpdf、Tesseract）を利用しており、それぞれのライセンスに従います。',
          'ドキュメントは、あなたのものです。発行者は、あなたがツールで処理するファイルについて、いかなる権利も取得しません。',
        ],
      },
      {
        title: 'データ保護',
        paragraphs: [
          '処理されたドキュメントが、お使いのブラウザーの外に出ることはありません。発行者はそれを見ません。お支払いに関するデータは、Stripeが処理します。詳細は、プライバシーのページに記載しています。',
        ],
        link: { to: '/confidentialite', label: 'プライバシーのページを読む' },
      },
      {
        title: '規約の変更',
        paragraphs: [
          '発行者は、本規約を改めることがあります。有効な版は、日付とともに、このページに掲載されます。注文に適用されるのは、注文時に有効な版です。新しい版は、進行中のライセンスには、次の更新からのみ適用されます。それまでは、契約を解約できます。',
        ],
      },
      {
        title: '準拠法と裁判管轄',
        paragraphs: [
          '本規約は、スイス法に準拠します。裁判管轄は、ジュネーブですが、スイス法が定める強行的な管轄がある場合は、それに従います。',
        ],
      },
    ],
  },
  uk: {
    badge: 'Загальні умови',
    title: 'Загальні умови',
    subtitle:
      'Редакція від 26 грудня 2026 року. Ці умови регулюють використання сайту vellumpdf.ch та придбання річної ліцензії VellumPDF Cabinet; вони підпадають під швейцарське право.',
    articleLabel: 'Стаття',
    parties: {
      title: 'Договірна сторона',
      intro:
        'Будь-який договір, укладений на цьому сайті, укладається з наведеним нижче видавцем, надалі «видавець».',
      companyLabel: 'Назва',
      formeLabel: 'Організаційно-правова форма',
      formeValue: 'Індивідуальне підприємство',
      ownerLabel: 'Власник',
      addressLabel: 'Адреса',
      paysValue: 'Швейцарія',
      ideLabel: 'Номер IDE',
      emailLabel: 'Контакт',
    },
    sections: [
      {
        title: 'Предмет',
        paragraphs: [
          'Сайт vellumpdf.ch надає інструменти для обробки PDF-документів, що виконуються цілком у браузері користувача, а також платну пропозицію для організацій: річну ліцензію «VellumPDF Cabinet».',
          'Ці умови застосовуються як до безкоштовного використання інструментів, так і до придбання ліцензії. Оформлюючи замовлення, Ви підтверджуєте, що прочитали їх і погодилися з ними.',
        ],
      },
      {
        title: 'Безкоштовні інструменти',
        paragraphs: [
          'Інструменти безкоштовні, без обмежень використання та без облікового запису. Обробка документів відбувається на Вашому пристрої: жоден файл не передається ні видавцеві, ні на сервер.',
          'Безкоштовне використання не породжує жодного права на доступність чи підтримку конкретного інструмента: видавець може розвивати набір. Ви залишаєтеся відповідальними за те, щоб користуватися інструментами відповідно до закону та прав третіх осіб.',
        ],
      },
      {
        title: 'Зміст ліцензії VellumPDF Cabinet',
        paragraphs: [
          'Ліцензія VellumPDF Cabinet — це річна, невиключна й непередавана ліцензія, призначена для внутрішніх потреб організації-замовника. Вона не відкриває жодної функції: усі інструменти вже доступні. Вона включає:',
          'Зміст ліцензії однаковий на кожному рівні; ціну визначає лише розмір Вашої організації.',
        ],
        list: [
          'письмову довідку про локальну обробку, складену й підписану видавцем на імʼя організації, указаної під час оплати, для її реєстру nLPD / GDPR;',
          'версію, підготовлену для Вашої внутрішньої мережі, без доступу до інтернету, з письмовою допомогою під час встановлення;',
          'персоналізацію інструмента Вашими кольорами та Вашим логотипом;',
          'письмову підтримку з відповіддю протягом одного робочого дня;',
          'оновлення та нові інструменти протягом усього строку дії ліцензії.',
        ],
      },
      {
        title: 'Укладення договору',
        paragraphs: [
          'Замовлення оформлюється онлайн зі сторінки «Ціни» через платіжну сторінку, яку розміщує Stripe. Договір укладається в момент, коли Stripe підтверджує платіж; рахунок надсилається згодом електронною поштою.',
          'Назва організації, указана під час оплати, використовується для складання довідки; перевірити її правильність маєте Ви.',
        ],
      },
      {
        title: 'Ціна й оплата',
        paragraphs: [
          'Ціни зазначено в швейцарських франках, за рік, за трьома рівнями залежно від розміру організації. Застосовується ціна, указана на сторінці «Ціни» на момент замовлення.',
          'Оплата стягується через сторінки, які розміщує Stripe Payments Europe, Limited (Ірландія). Видавець ніколи не бачить і не зберігає номер картки. Для ліцензії Cabinet Stripe діє як продавець: у момент оплати він додає до ціни швейцарський ПДВ у розмірі 8,1 % і перераховує його. Сам видавець не є платником податку на додану вартість і тому не стягує жодного ПДВ самостійно.',
        ],
        link: { to: '/tarifs', label: 'Переглянути сторінку «Ціни»' },
      },
      {
        title: 'Строк, поновлення та розірвання',
        paragraphs: [
          'Ліцензію оформлюють на строк один рік від підтвердження платежу. Далі підписка автоматично поновлюється рік за роком на умовах, погоджених під час оформлення.',
          `Ви можете розірвати договір будь-коли, безкоштовно й без пояснення причин, надіславши просте письмове повідомлення на ${EMAIL_CONTACT}, щонайпізніше до річного терміну. Розірвання набуває чинності наприкінці поточного року, який залишається сплаченим; пропорційного відшкодування немає.`,
          'Будь-яку зміну ціни оголошують письмово до завершення терміну, і вона застосовується лише з наступного поновлення; до того часу Ви вільні розірвати договір. Видавець також може відмовитися від поновлення, повідомивши Вас письмово до завершення терміну.',
        ],
      },
      {
        title: 'Надання',
        paragraphs: [
          'Доступ і документи передаються в електронній формі: довідка та рахунок електронною поштою, версія для встановлення в електронному вигляді. Фізичного постачання не передбачено.',
        ],
      },
      {
        title: 'Право на відмову',
        paragraphs: [
          'Швейцарське право не передбачає законного права на відмову для такого виду покупки, укладеної дистанційно. Тому замовлення є остаточним із моменту підтвердження платежу.',
          'Ця правова рамка не заважає Вам поставити всі запитання до оформлення: ми відповідаємо письмово. А розірвання перед кожним річним терміном залишається можливим будь-коли, безкоштовно.',
        ],
      },
      {
        title: 'Гарантія та відповідальність',
        paragraphs: [
          'Видавець надає інструменти та послуги ліцензії сумлінно. Проте обробка документів відбувається на Вашому пристрої: видавець не має доступу до жодного з Ваших файлів і не може ні переглянути, ні відновити їх. Радимо зберігати копію оригінальних файлів перед будь-якою обробкою.',
          'Відповідальність видавця обмежена, щодо сукупності претензій, сумою сплаченої річної ліцензії. Це обмеження не застосовується у разі грубої недбалості чи умислу, а також у випадках, коли швейцарське право забороняє обмежувати відповідальність.',
        ],
      },
      {
        title: 'Інтелектуальна власність',
        paragraphs: [
          'Видавець публікує вихідний код VellumPDF за ліцензією GNU AGPL версії 3, яка регулює використання, зміну та поширення цього коду. Він зберігає авторські права й може також надавати код за комерційною ліцензією. Назва «VellumPDF» і візуальна ідентичність сайту залишаються його власністю, і ліцензія AGPL на них не поширюється. Ліцензія Cabinet стосується описаних вище послуг і не обмежує прав, наданих ліцензією AGPL. Деякі інструменти спираються на бібліотеки з відкритим кодом: pdf-lib, pdf.js, qpdf і Tesseract, які підпорядковуються власним ліцензіям.',
          'Ваші документи належать Вам: видавець не набуває жодних прав на файли, які Ви обробляєте за допомогою інструментів.',
        ],
      },
      {
        title: 'Захист даних',
        paragraphs: [
          'Оброблювані документи ніколи не залишають Вашого браузера; видавець їх не бачить. Дані, повʼязані з платежем, обробляє Stripe. Подробиці наведено на сторінці «Конфіденційність».',
        ],
        link: { to: '/confidentialite', label: 'Прочитати сторінку «Конфіденційність»' },
      },
      {
        title: 'Зміна умов',
        paragraphs: [
          'Видавець може змінювати ці умови; чинну редакцію з датою опубліковано на цій сторінці. До замовлення застосовується редакція, чинна на момент замовлення; нова редакція застосовується до поточної ліцензії лише з наступного поновлення, і до того часу Ви можете розірвати договір.',
        ],
      },
      {
        title: 'Застосовне право та підсудність',
        paragraphs: [
          'Ці умови підпадають під швейцарське право. Місцем юрисдикції є Женева, без шкоди для імперативних підсудностей, передбачених швейцарським правом.',
        ],
      },
    ],
  },
  ko: {
    badge: '일반 약관',
    title: '일반 약관',
    subtitle:
      '2026년 12월 26일 버전입니다. 이 약관은 vellumpdf.ch 사이트의 이용과 연간 라이선스 VellumPDF Cabinet의 구독에 적용되며, 스위스법의 적용을 받습니다.',
    articleLabel: '제',
    parties: {
      title: '계약 상대방',
      intro:
        '이 사이트에서 체결되는 모든 계약은 아래의 발행인(이하 「발행인」)과 체결됩니다.',
      companyLabel: '상호',
      formeLabel: '법적 형태',
      formeValue: '개인 사업체',
      ownerLabel: '대표',
      addressLabel: '주소',
      paysValue: '스위스',
      ideLabel: 'IDE 번호',
      emailLabel: '연락처',
    },
    sections: [
      {
        title: '목적',
        paragraphs: [
          'vellumpdf.ch 사이트는 사용자의 브라우저에서 전적으로 실행되는 PDF 문서 처리 도구와, 조직을 위한 유료 서비스인 연간 라이선스 「VellumPDF Cabinet」을 제공합니다.',
          '이 약관은 도구의 무료 이용과 라이선스 구독 모두에 적용됩니다. 주문하시면 이 약관을 읽고 동의한 것으로 확인됩니다.',
        ],
      },
      {
        title: '무료 도구',
        paragraphs: [
          '도구는 이용 제한도 계정도 없이 무료입니다. 문서 처리는 사용자의 기기에서 이루어지며, 어떤 파일도 발행인이나 서버로 전송되지 않습니다.',
          '무료 이용은 특정 도구의 제공이나 유지에 대한 어떠한 권리도 발생시키지 않습니다. 발행인은 도구 모음을 변경할 수 있습니다. 도구를 법령과 제3자의 권리에 맞게 사용할 책임은 사용자에게 있습니다.',
        ],
      },
      {
        title: 'VellumPDF Cabinet 라이선스의 내용',
        paragraphs: [
          'VellumPDF Cabinet 라이선스는 계약한 조직의 내부 용도로만 사용할 수 있는 연간, 비독점, 양도 불가 라이선스입니다. 어떤 기능도 잠금 해제하지 않으며, 도구는 이미 모두 이용할 수 있습니다. 라이선스에는 다음이 포함됩니다.',
          '라이선스의 내용은 모든 등급에서 동일하며, 조직의 규모만이 가격을 결정합니다.',
        ],
        list: [
          '결제 시점에 입력한 조직 명의로 발행인이 작성하고 서명하는, nLPD / GDPR 처리 기록부용 로컬 처리 서면 확인서',
          '인터넷에 접속하지 않는 내부 네트워크용으로 준비된 버전과 서면 설치 지원',
          '조직의 색상과 로고를 적용한 도구 맞춤 설정',
          '영업일 기준 하루 안에 답변하는 서면 지원',
          '라이선스 유효 기간 동안의 업데이트와 새 도구',
        ],
      },
      {
        title: '계약의 체결',
        paragraphs: [
          '구독은 요금 페이지에서 Stripe가 호스팅하는 결제 페이지를 통해 온라인으로 이루어집니다. 계약은 Stripe가 결제를 확인하는 시점에 체결되며, 이후 청구서가 이메일로 발송됩니다.',
          '결제 시점에 입력한 조직 이름은 확인서를 작성하는 데 사용됩니다. 그 정확성을 확인할 책임은 사용자에게 있습니다.',
        ],
      },
      {
        title: '가격과 결제',
        paragraphs: [
          '가격은 스위스 프랑으로, 연 단위이며 조직 규모에 따른 세 가지 등급으로 표시됩니다. 적용되는 가격은 주문 시점에 요금 페이지에 표시된 가격입니다.',
          '결제는 Stripe Payments Europe, Limited(아일랜드)가 호스팅하는 페이지를 통해 이루어집니다. 발행인은 카드 번호를 어떤 시점에도 보거나 보관하지 않습니다. Cabinet 라이선스에서는 Stripe가 판매자로서 결제 시점에 가격에 스위스 VAT 8.1 %를 더해 납부합니다. 발행인 자신은 부가가치세 납세 의무자가 아니므로 직접 VAT를 청구하지 않습니다.',
        ],
        link: { to: '/tarifs', label: '요금 페이지 보기' },
      },
      {
        title: '기간, 갱신, 해지',
        paragraphs: [
          '라이선스는 결제 확인일부터 1년 동안 체결됩니다. 이후 구독은 구독 시 합의한 조건에 따라 해마다 자동으로 갱신됩니다.',
          `사용자는 언제든지 비용 없이 사유 없이, 늦어도 연간 만료일까지 ${EMAIL_CONTACT}로 간단한 서면 메시지를 보내 계약을 해지할 수 있습니다. 해지는 진행 중인 연도가 끝날 때 효력이 발생하며, 그 연도의 요금은 그대로 납부해야 합니다. 일할 환불은 없습니다.`,
          '가격 변경은 만료 전에 서면으로 안내되며 다음 갱신부터만 적용됩니다. 그때까지 사용자는 자유롭게 계약을 해지할 수 있습니다. 발행인도 만료 전에 서면으로 알려 갱신을 하지 않을 수 있습니다.',
        ],
      },
      {
        title: '제공',
        paragraphs: [
          '접근 권한과 문서는 전자적 방식으로 전달됩니다. 확인서와 청구서는 이메일로, 설치형 버전은 전자 형태로 제공됩니다. 실물 배송은 예정되어 있지 않습니다.',
        ],
      },
      {
        title: '청약 철회권',
        paragraphs: [
          '스위스법은 이와 같은 원거리 구매에 대해 법정 청약 철회권을 규정하고 있지 않습니다. 따라서 주문은 결제가 확인된 순간부터 확정됩니다.',
          '이 법적 틀 때문에 구독 전에 질문하지 못하는 것은 아닙니다. 서면으로 모든 질문에 답변드립니다. 또한 매년 만료 전에는 언제든지 비용 없이 해지할 수 있습니다.',
        ],
      },
      {
        title: '보증과 책임',
        paragraphs: [
          '발행인은 도구와 라이선스 서비스를 성실하게 제공합니다. 다만 문서 처리는 사용자의 기기에서 이루어지므로, 발행인은 어떤 파일에도 접근할 수 없으며 이를 열람하거나 복원할 수 없습니다. 처리하기 전에 원본 파일의 사본을 보관하시기를 권장합니다.',
          '발행인의 책임은 모든 청구를 합하여 납부한 연간 라이선스 금액으로 제한됩니다. 이 제한은 중대한 과실이나 고의가 있는 경우, 그리고 스위스법이 책임 제한을 금지하는 경우에는 적용되지 않습니다.',
        ],
      },
      {
        title: '지적 재산권',
        paragraphs: [
          '발행인은 VellumPDF의 소스 코드를 GNU AGPL 버전 3 라이선스로 공개하며, 이 코드의 사용, 수정, 재배포에는 해당 라이선스가 적용됩니다. 저작권은 발행인이 보유하며, 상용 라이선스로도 제공할 수 있습니다. 「VellumPDF」라는 이름과 사이트의 시각적 정체성은 발행인의 재산이며 AGPL 라이선스의 적용을 받지 않습니다. Cabinet 라이선스는 위에서 설명한 서비스에 관한 것이며, AGPL 라이선스가 부여하는 권리를 제한하지 않습니다. 일부 도구는 pdf-lib, pdf.js, qpdf, Tesseract 등 오픈 소스 라이브러리를 기반으로 하며, 이들은 각자의 라이선스를 따릅니다.',
          '사용자의 문서는 사용자의 것입니다. 발행인은 도구로 처리하는 파일에 대한 어떠한 권리도 취득하지 않습니다.',
        ],
      },
      {
        title: '데이터 보호',
        paragraphs: [
          '처리된 문서는 브라우저 밖으로 나가지 않으며, 발행인은 이를 볼 수 없습니다. 결제와 관련된 데이터는 Stripe가 처리합니다. 자세한 내용은 개인정보 보호 페이지에 있습니다.',
        ],
        link: { to: '/confidentialite', label: '개인정보 보호 페이지 읽기' },
      },
      {
        title: '약관의 변경',
        paragraphs: [
          '발행인은 이 약관을 수정할 수 있으며, 시행 중인 날짜가 적힌 버전이 이 페이지에 게시됩니다. 주문에 적용되는 버전은 주문 시점에 시행 중인 버전입니다. 새 버전은 진행 중인 라이선스에 다음 갱신부터만 적용되며, 그때까지 사용자는 계약을 해지할 수 있습니다.',
        ],
      },
      {
        title: '준거법과 재판관할',
        paragraphs: [
          '이 약관은 스위스법의 적용을 받습니다. 재판관할은 제네바이며, 스위스법이 규정하는 강행적 재판관할은 그대로 유지됩니다.',
        ],
      },
    ],
  },
  ru: {
    badge: 'Общие условия',
    title: 'Общие условия',
    subtitle:
      'Редакция от 26 декабря 2026 года. Настоящие условия регулируют использование сайта vellumpdf.ch и оформление годовой лицензии VellumPDF Cabinet; они подчиняются швейцарскому праву.',
    articleLabel: 'Статья',
    parties: {
      title: 'Контрагент',
      intro:
        'Любой договор, заключённый на этом сайте, заключается со следующим издателем, далее — «издатель».',
      companyLabel: 'Наименование',
      formeLabel: 'Организационно-правовая форма',
      formeValue: 'Индивидуальное предприятие',
      ownerLabel: 'Владелец',
      addressLabel: 'Адрес',
      paysValue: 'Швейцария',
      ideLabel: 'Номер IDE',
      emailLabel: 'Контакт',
    },
    sections: [
      {
        title: 'Предмет',
        paragraphs: [
          'Сайт vellumpdf.ch предоставляет инструменты для обработки PDF-документов, которые полностью выполняются в браузере пользователя, а также платное предложение для организаций: годовую лицензию «VellumPDF Cabinet».',
          'Настоящие условия применяются как к бесплатному использованию инструментов, так и к оформлению лицензии. Оформляя заказ, вы подтверждаете, что прочли их и приняли.',
        ],
      },
      {
        title: 'Бесплатные инструменты',
        paragraphs: [
          'Инструменты бесплатны, без ограничений по использованию и без аккаунта. Обработка документов происходит на вашем устройстве: ни один файл не передаётся ни издателю, ни на какой-либо сервер.',
          'Бесплатное использование не порождает права на доступность или сохранение того или иного инструмента: издатель вправе развивать набор. Вы остаётесь ответственным за использование инструментов в соответствии с законом и с правами третьих лиц.',
        ],
      },
      {
        title: 'Содержание лицензии VellumPDF Cabinet',
        paragraphs: [
          'Лицензия VellumPDF Cabinet — это годовая неисключительная и непередаваемая лицензия, предназначенная для внутренних нужд оформившей её организации. Она не открывает никаких функций — все инструменты и так открыты. Она включает:',
          'Содержание лицензии одинаково на каждом уровне; цену определяет только размер вашей организации.',
        ],
        list: [
          'письменное подтверждение локальной обработки, оформленное и подписанное издателем на имя организации, указанное при оплате, для вашего реестра nLPD / GDPR;',
          'версию, подготовленную для внутренней сети, без доступа в интернет, с письменной помощью при установке;',
          'оформление инструмента в ваших цветах и с вашим логотипом;',
          'поддержку в письменном виде с ответом в течение одного рабочего дня;',
          'обновления и новые инструменты в течение всего срока действия лицензии.',
        ],
      },
      {
        title: 'Заключение договора',
        paragraphs: [
          'Оформление производится онлайн, на странице «Тарифы», через страницу оплаты, размещённую на Stripe. Договор считается заключённым в момент, когда Stripe подтверждает платёж; затем счёт отправляется вам по электронной почте.',
          'Название организации, введённое при оплате, используется для оформления подтверждения; проверить его правильность — ваша обязанность.',
        ],
      },
      {
        title: 'Цена и оплата',
        paragraphs: [
          'Цены указаны в швейцарских франках за год, по трём уровням в зависимости от размера организации. Применяется цена, указанная на странице «Тарифы» в момент заказа.',
          'Платёж принимается через страницы, размещённые на Stripe Payments Europe, Limited (Ирландия). Издатель ни в какой момент не видит и не хранит номер карты. В случае лицензии Cabinet Stripe выступает как продавец: он добавляет к цене швейцарский НДС в размере 8,1 % в момент оплаты и перечисляет его. Сам издатель не является плательщиком налога на добавленную стоимость и поэтому не выставляет никакого НДС за свой счёт.',
        ],
        link: { to: '/tarifs', label: 'Открыть страницу «Тарифы»' },
      },
      {
        title: 'Срок, продление и расторжение',
        paragraphs: [
          'Лицензия заключается на один год с момента подтверждения платежа. Затем подписка автоматически продлевается из года в год на условиях, согласованных при оформлении.',
          `вы можете расторгнуть её в любой момент, без комиссий и без указания причины, простым письменным сообщением на ${EMAIL_CONTACT}, не позднее чем до окончания годового срока. Расторжение вступает в силу по окончании текущего года, который остаётся подлежащим оплате; пропорциональный возврат средств не производится.`,
          'Любое изменение цены объявляется в письменном виде до окончания срока и применяется только со следующего продления; до этого момента вы вправе расторгнуть договор. Издатель также может отказаться от продления, уведомив вас об этом в письменном виде до окончания срока.',
        ],
      },
      {
        title: 'Поставка',
        paragraphs: [
          'Доступ и документы передаются в электронной форме: подтверждение и счёт — по электронной почте, устанавливаемая версия — в электронном виде. Физические отправления не предусмотрены.',
        ],
      },
      {
        title: 'Право на отказ',
        paragraphs: [
          'Швейцарское право не предусматривает законного права на отказ при дистанционной покупке такого рода. Поэтому заказ становится окончательным с момента подтверждения платежа.',
          'Эти рамки закона не мешают вам задать все вопросы до оформления: мы отвечаем на них в письменном виде. А расторжение до каждого годового срока остаётся возможным в любой момент, без комиссий.',
        ],
      },
      {
        title: 'Гарантия и ответственность',
        paragraphs: [
          'Издатель предоставляет инструменты и услуги по лицензии с должной тщательностью. Однако обработка документов происходит на вашем устройстве: издатель не имеет доступа ни к одному из ваших файлов и не может ни просматривать, ни восстанавливать их. Мы рекомендуем сохранять копию исходных файлов перед любой обработкой.',
          'Ответственность издателя по всем требованиям в совокупности ограничена суммой уплаченной годовой лицензии. Это ограничение не применяется ни в случае грубой или умышленной вины, ни в случаях, когда швейцарское право запрещает ограничивать ответственность.',
        ],
      },
      {
        title: 'Интеллектуальная собственность',
        paragraphs: [
          'Издатель публикует исходный код VellumPDF по лицензии GNU AGPL версии 3, которая регулирует использование, изменение и распространение этого кода. Он сохраняет авторские права и может также предоставлять код по коммерческой лицензии. Название «VellumPDF» и визуальная идентичность сайта остаются его собственностью, и лицензия AGPL на них не распространяется. Лицензия Cabinet касается описанных выше услуг и не ограничивает права, предоставленные лицензией AGPL. Некоторые инструменты опираются на библиотеки с открытым исходным кодом — pdf-lib, pdf.js, qpdf и Tesseract, — на которые распространяются их собственные лицензии.',
          'ваши документы принадлежат вам: издатель не приобретает никаких прав на файлы, которые вы обрабатываете с помощью инструментов.',
        ],
      },
      {
        title: 'Защита данных',
        paragraphs: [
          'Обрабатываемые документы никогда не покидают ваш браузер; издатель их не видит. Данные, связанные с платежом, обрабатываются Stripe. Подробности приведены на странице «Конфиденциальность».',
        ],
        link: { to: '/confidentialite', label: 'Прочитать страницу «Конфиденциальность»' },
      },
      {
        title: 'Изменение условий',
        paragraphs: [
          'Издатель вправе изменять настоящие условия; действующая редакция с указанием даты публикуется на этой странице. К заказу применяется редакция, действовавшая в момент заказа; новая редакция применяется к действующей лицензии только со следующего продления — до этого момента вы можете расторгнуть договор.',
        ],
      },
      {
        title: 'Применимое право и подсудность',
        paragraphs: [
          'Настоящие условия подчиняются швейцарскому праву. Место рассмотрения споров — Женева, с оговоркой об обязательной подсудности, предусмотренной швейцарским правом.',
        ],
      },
    ],
  },
  zh: {
    badge: '使用条款',
    title: '使用条款',
    subtitle:
      '2026 年 12 月 26 日版本。本条款规范 vellumpdf.ch 网站的使用，以及 VellumPDF Cabinet 年度许可证的订阅；它们受瑞士法律约束。',
    articleLabel: '条款',
    parties: {
      title: '合同相对方',
      intro:
        '在本网站上订立的任何合同，均与下列出版方订立，以下简称“出版方”。',
      companyLabel: '公司名称',
      formeLabel: '法律形式',
      formeValue: '个体企业',
      ownerLabel: '所有者',
      addressLabel: '地址',
      paysValue: '瑞士',
      ideLabel: 'IDE 编号（瑞士企业识别号）',
      emailLabel: '联系方式',
    },
    sections: [
      {
        title: '目的',
        paragraphs: [
          'vellumpdf.ch 网站提供完全在用户浏览器中运行的 PDF 文档处理工具，以及面向机构的付费方案：“VellumPDF Cabinet”年度许可证。',
          '本条款既适用于工具的免费使用，也适用于许可证的订阅。下单即表示您确认已阅读并接受本条款。',
        ],
      },
      {
        title: '免费工具',
        paragraphs: [
          '这些工具免费，不限使用次数，无需账号。文档在您的设备上处理：任何文件都不会传输给出版方或任何服务器。',
          '免费使用并不产生对某个工具的可用性或持续提供的任何权利：出版方可以调整这套工具。您有责任在遵守法律和第三方权利的前提下使用这些工具。',
        ],
      },
      {
        title: 'VellumPDF Cabinet 许可证的内容',
        paragraphs: [
          'VellumPDF Cabinet 许可证是年度许可，非独占，不可转让，仅限订阅机构的内部需求使用。它不会解锁任何功能——所有工具本来就都是开放的。它包括：',
          '许可证的内容在每一档都相同；只有您机构的规模决定价格。',
        ],
        list: [
          '一份关于本地处理的书面证明，由出版方以付款时填写的机构名称出具并签署，供您的 nLPD / GDPR 记录册使用；',
          '一个为您的内部网络准备好的版本，无需访问互联网，并附书面安装协助；',
          '按您的配色和标志定制工具；',
          '书面支持，一个工作日内回复；',
          '许可证有效期内的更新和新工具。',
        ],
      },
      {
        title: '合同的订立',
        paragraphs: [
          '订阅在线完成，从“资费”页面出发，通过由 Stripe 托管的付款页面。合同在 Stripe 确认付款的那一刻订立；发票随后会通过电子邮件发送给您。',
          '付款时填写的机构名称将用于出具证明；核实其准确性是您的责任。',
        ],
      },
      {
        title: '价格与付款',
        paragraphs: [
          '价格以瑞士法郎计，按年收取，根据机构规模分为三档。适用的价格以下单时“资费”页面上显示的价格为准。',
          '款项通过由 Stripe Payments Europe, Limited（爱尔兰）托管的页面收取。出版方在任何时候都不会看到，也不会保存银行卡号。对于 Cabinet 许可证，Stripe 以卖方身份出现：它会在付款时在价格之外加收 8.1% 的瑞士增值税并代为缴纳。出版方本身不属于增值税纳税人，因此不会为自己开具任何增值税。',
        ],
        link: { to: '/tarifs', label: '查看“资费”页面' },
      },
      {
        title: '期限、续期与解约',
        paragraphs: [
          '许可证的期限为一年，自付款确认之日起计算。订阅此后按订阅时约定的条件，逐年自动续期。',
          `您可以随时解约，无需任何费用，也无需任何理由，只需向 ${EMAIL_CONTACT} 发送书面消息，最迟须在年度到期之前。解约在当前年度结束时生效，当前年度的费用仍须支付；不按比例退款。`,
          '任何价格变动都会在到期之前以书面方式告知，并且只从下一次续期起适用；在此之前，您可以自由解约。出版方也可以放弃续期，只需在到期之前以书面方式通知您。',
        ],
      },
      {
        title: '交付',
        paragraphs: [
          '访问权限和文档均以电子方式交付：证明和发票通过电子邮件发送，可安装的版本以电子形式提供。不涉及任何实物寄送。',
        ],
      },
      {
        title: '撤回权',
        paragraphs: [
          '瑞士法律对于以远程方式订立的此类购买，并未规定法定的撤回权。因此，订单一经付款确认即为最终。',
          '这一法律框架并不妨碍您在订阅之前提出所有问题：我们会以书面方式回答。而且，在每次年度到期之前，您随时都可以解约，不收取任何费用。',
        ],
      },
      {
        title: '保证与责任',
        paragraphs: [
          '出版方以应有的审慎提供许可证所包含的工具和服务。但文档是在您的设备上处理的：出版方无法访问您的任何文件，既不能查看，也不能恢复。我们建议您在任何处理之前，保留好原始文件的副本。',
          '出版方的责任，无论何种主张，均以所支付的年度许可证金额为限。在存在重大过失或故意的情形下，以及瑞士法律禁止限制责任的情形下，这一限制不适用。',
        ],
      },
      {
        title: '知识产权',
        paragraphs: [
          '出版方以 GNU AGPL 第 3 版许可证发布 VellumPDF 的源代码，该许可证规范此代码的使用、修改和再分发。出版方保留著作权，也可以以商业许可证提供该代码。“VellumPDF”这一名称和网站的视觉形象仍然是出版方的财产，不在 AGPL 许可证的范围内。Cabinet 许可证涉及上文所述的服务，不限制 AGPL 许可证授予的权利。部分工具依托开源库——pdf-lib、pdf.js、qpdf 和 Tesseract——它们受各自的许可证约束。',
          '您的文档属于您：出版方不会取得对您用这些工具处理的文件的任何权利。',
        ],
      },
      {
        title: '数据保护',
        paragraphs: [
          '被处理的文档绝不会离开您的浏览器；出版方看不到它们。与付款相关的数据由 Stripe 处理。详情见隐私页面。',
        ],
        link: { to: '/confidentialite', label: '阅读隐私页面' },
      },
      {
        title: '条款的修改',
        paragraphs: [
          '出版方可以调整本条款；现行有效的、带有日期的版本会发布在本页面上。适用于某一订单的，是下单时有效的版本；新版本对于正在履行的许可证，只从下一次续期起适用——在此之前，您可以解约。',
        ],
      },
      {
        title: '适用法律与管辖',
        paragraphs: [
          '本条款受瑞士法律约束。管辖地为日内瓦，但瑞士法律规定的强制性管辖地除外。',
        ],
      },
    ],
  },
  pl: {
    badge: 'Ogólne warunki',
    title: 'Ogólne warunki',
    subtitle:
      'Wersja z 26 grudnia 2026. Niniejsze warunki regulują korzystanie ze strony vellumpdf.ch oraz zawarcie rocznej licencji VellumPDF Cabinet; podlegają prawu szwajcarskiemu.',
    articleLabel: 'Artykuł',
    parties: {
      title: 'Strona umowy',
      intro:
        'Każda umowa zawarta na tej stronie jest zawierana z poniższym wydawcą, zwanym dalej „wydawcą”.',
      companyLabel: 'Nazwa firmy',
      formeLabel: 'Forma prawna',
      formeValue: 'Jednoosobowa działalność gospodarcza',
      ownerLabel: 'Właściciel',
      addressLabel: 'Adres',
      paysValue: 'Szwajcaria',
      ideLabel: 'Numer IDE',
      emailLabel: 'Kontakt',
    },
    sections: [
      {
        title: 'Przedmiot',
        paragraphs: [
          'Strona vellumpdf.ch udostępnia narzędzia do przetwarzania dokumentów PDF działające całkowicie w przeglądarce użytkownika, a także płatną ofertę przeznaczoną dla organizacji: roczną licencję „VellumPDF Cabinet”.',
          'Niniejsze warunki mają zastosowanie zarówno do bezpłatnego korzystania z narzędzi, jak i do zawarcia licencji. Składając zamówienie, potwierdzasz zapoznanie się z nimi i ich akceptację.',
        ],
      },
      {
        title: 'Bezpłatne narzędzia',
        paragraphs: [
          'Narzędzia są darmowe, bez limitu użycia i bez konta. Przetwarzanie dokumentów odbywa się na Twoim urządzeniu: żaden plik nie jest przekazywany wydawcy ani na serwer.',
          'Bezpłatne korzystanie nie daje żadnego prawa do dostępności ani utrzymania konkretnego narzędzia: wydawca może rozwijać pakiet. Nadal odpowiadasz za korzystanie z narzędzi zgodnie z prawem oraz prawami osób trzecich.',
        ],
      },
      {
        title: 'Zawartość licencji VellumPDF Cabinet',
        paragraphs: [
          'Licencja VellumPDF Cabinet to licencja roczna, niewyłączna i niezbywalna, zarezerwowana na wewnętrzne potrzeby organizacji zamawiającej. Nie odblokowuje żadnej funkcji — wszystkie narzędzia są już dostępne. Obejmuje ona:',
          'Zawartość licencji jest identyczna na każdym poziomie; tylko wielkość Twojej organizacji określa cenę.',
        ],
        list: [
          'pisemne oświadczenie o lokalnym przetwarzaniu, sporządzone i podpisane przez wydawcę na nazwę organizacji wskazanej w momencie płatności, przeznaczone do Twojego rejestru nLPD / RODO;',
          'wersję przygotowaną dla Twojej sieci wewnętrznej, bez dostępu do internetu, z pisemną pomocą przy instalacji;',
          'personalizację narzędzia Twoimi kolorami i logo;',
          'wsparcie na piśmie, z odpowiedzią w ciągu jednego dnia roboczego;',
          'aktualizacje i nowe narzędzia przez cały okres obowiązywania licencji.',
        ],
      },
      {
        title: 'Zawarcie umowy',
        paragraphs: [
          'Zamówienie składa się online, ze strony Cennik, za pośrednictwem strony płatności hostowanej przez Stripe. Umowa zostaje zawarta w momencie potwierdzenia płatności przez Stripe; faktura zostaje następnie wysłana e-mailem.',
          'Nazwa organizacji wskazana w momencie płatności służy do sporządzenia oświadczenia; to Ty musisz sprawdzić jej poprawność.',
        ],
      },
      {
        title: 'Cena i płatność',
        paragraphs: [
          'Ceny są wyrażone we frankach szwajcarskich, rocznie, na trzech poziomach zależnie od wielkości organizacji. Obowiązująca cena to ta widoczna na stronie Cennik w momencie zamówienia.',
          'Płatność jest pobierana za pośrednictwem stron hostowanych przez Stripe Payments Europe, Limited (Irlandia). Wydawca nigdy nie widzi ani nie przechowuje numeru karty. W przypadku licencji Cabinet Stripe działa jako sprzedawca: dolicza do ceny szwajcarski VAT w wysokości 8,1% w momencie płatności i go odprowadza. Sam wydawca nie podlega podatkowi od wartości dodanej i w związku z tym nie pobiera żadnego VAT we własnym zakresie.',
        ],
        link: { to: '/tarifs', label: 'Zobacz stronę Cennik' },
      },
      {
        title: 'Czas trwania, odnowienie i rozwiązanie',
        paragraphs: [
          'Licencja jest zawierana na okres jednego roku od potwierdzenia płatności. Subskrypcja jest następnie odnawiana automatycznie rok po roku, na warunkach uzgodnionych przy zawieraniu umowy.',
          `Możesz rozwiązać umowę w dowolnym momencie, bez kosztów i bez podania powodu, wystarczy zwykła pisemna wiadomość na ${EMAIL_CONTACT}, najpóźniej do rocznego terminu odnowienia. Rozwiązanie staje się skuteczne z końcem bieżącego roku, który pozostaje należny; nie przysługuje żaden zwrot proporcjonalny.`,
          'Każda zmiana ceny jest ogłaszana na piśmie przed terminem odnowienia i ma zastosowanie dopiero od kolejnego odnowienia; do tego czasu możesz swobodnie rozwiązać umowę. Wydawca może też zrezygnować z odnowienia, informując Cię na piśmie przed terminem.',
        ],
      },
      {
        title: 'Dostawa',
        paragraphs: [
          'Dostęp i dokumenty są przekazywane drogą elektroniczną: oświadczenie i faktura e-mailem, wersja instalowalna w formie elektronicznej. Nie przewiduje się żadnej dostawy fizycznej.',
        ],
      },
      {
        title: 'Prawo odstąpienia',
        paragraphs: [
          'Prawo szwajcarskie nie przewiduje ustawowego prawa odstąpienia dla tego typu zakupu zawartego na odległość. Zamówienie jest więc wiążące od momentu potwierdzenia płatności.',
          'Ten stan prawny nie przeszkadza Ci zadać wszystkich pytań przed zawarciem umowy: odpowiadamy na piśmie. A rozwiązanie umowy przed każdym rocznym terminem odnowienia pozostaje możliwe w dowolnym momencie, bez kosztów.',
        ],
      },
      {
        title: 'Gwarancja i odpowiedzialność',
        paragraphs: [
          'Wydawca świadczy narzędzia i usługi licencji z należytą starannością. Przetwarzanie dokumentów odbywa się jednak na Twoim urządzeniu: wydawca nie ma dostępu do żadnego z Twoich plików i nie może ich ani przeglądać, ani przywracać. Zalecamy zachowanie kopii oryginalnych plików przed jakimkolwiek przetwarzaniem.',
          'Odpowiedzialność wydawcy jest ograniczona, dla wszystkich roszczeń łącznie, do wysokości opłaconej licencji rocznej. To ograniczenie nie ma zastosowania w przypadku rażącego niedbalstwa lub winy umyślnej, ani w przypadkach, w których prawo szwajcarskie zabrania ograniczania odpowiedzialności.',
        ],
      },
      {
        title: 'Własność intelektualna',
        paragraphs: [
          'Wydawca publikuje kod źródłowy VellumPDF na licencji GNU AGPL w wersji 3, która reguluje używanie, modyfikowanie i rozpowszechnianie tego kodu. Zachowuje prawa autorskie i może również udostępniać kod na licencji komercyjnej. Nazwa „VellumPDF” oraz identyfikacja wizualna strony pozostają jego własnością i nie są objęte licencją AGPL. Licencja Cabinet dotyczy świadczeń opisanych powyżej i nie ogranicza praw przyznanych przez licencję AGPL. Niektóre narzędzia opierają się na bibliotekach open source — pdf-lib, pdf.js, qpdf i Tesseract — podlegających własnym licencjom.',
          'Twoje dokumenty należą do Ciebie: wydawca nie nabywa żadnych praw do plików, które przetwarzasz za pomocą narzędzi.',
        ],
      },
      {
        title: 'Ochrona danych',
        paragraphs: [
          'Przetwarzane dokumenty nigdy nie opuszczają Twojej przeglądarki; wydawca ich nie widzi. Dane związane z płatnością są przetwarzane przez Stripe. Szczegóły znajdują się na stronie Prywatność.',
        ],
        link: { to: '/confidentialite', label: 'Przeczytaj stronę Prywatność' },
      },
      {
        title: 'Zmiana warunków',
        paragraphs: [
          'Wydawca może dostosowywać niniejsze warunki; wersja obowiązująca, opatrzona datą, jest publikowana na tej stronie. Wersją mającą zastosowanie do zamówienia jest ta obowiązująca w momencie zamówienia; nowa wersja ma zastosowanie do trwającej licencji dopiero od kolejnego odnowienia — do tego czasu możesz rozwiązać umowę.',
        ],
      },
      {
        title: 'Prawo właściwe i sąd właściwy',
        paragraphs: [
          'Niniejsze warunki podlegają prawu szwajcarskiemu. Sądem właściwym jest Genewa, z zastrzeżeniem obowiązkowych sądów przewidzianych przez prawo szwajcarskie.',
        ],
      },
    ],
  },
  tr: {
    badge: 'Genel şartlar',
    title: 'Genel şartlar',
    subtitle:
      '26 Aralık 2026 sürümü. Bu şartlar, vellumpdf.ch sitesinin kullanımını ve yıllık VellumPDF Cabinet lisansının satın alınmasını düzenler; İsviçre hukukuna tabidir.',
    articleLabel: 'Madde',
    parties: {
      title: 'Sözleşme tarafı',
      intro:
        'Bu sitede akdedilen her sözleşme, bundan böyle «yayıncı» olarak anılacak aşağıdaki yayıncıyla akdedilir.',
      companyLabel: 'Ticaret unvanı',
      formeLabel: 'Hukuki şekil',
      formeValue: 'Şahıs işletmesi',
      ownerLabel: 'Sahibi',
      addressLabel: 'Adres',
      paysValue: 'İsviçre',
      ideLabel: 'İşletme numarası',
      emailLabel: 'İletişim',
    },
    sections: [
      {
        title: 'Konu',
        paragraphs: [
          'vellumpdf.ch sitesi, kullanıcının tarayıcısında tamamen çalışan PDF belge işleme araçlarının yanı sıra, kuruluşlara yönelik ücretli bir teklif sunar: yıllık «VellumPDF Cabinet» lisansı.',
          'Bu şartlar hem araçların ücretsiz kullanımına hem de lisansın satın alınmasına uygulanır. Bir sipariş vererek, bunları okuduğunuzu ve kabul ettiğinizi onaylarsınız.',
        ],
      },
      {
        title: 'Ücretsiz araçlar',
        paragraphs: [
          'Araçlar ücretsizdir, kullanım sınırı yoktur ve hesap gerektirmez. Belgelerin işlenmesi cihazınızda gerçekleşir: hiçbir dosya yayıncıya veya bir sunucuya iletilmez.',
          'Ücretsiz kullanım, belirli bir aracın erişilebilirliğine veya bakımına ilişkin hiçbir hak doğurmaz: yayıncı paketi geliştirebilir. Araçları hukuka ve üçüncü tarafların haklarına uygun şekilde kullanmaktan siz sorumlu kalırsınız.',
        ],
      },
      {
        title: 'VellumPDF Cabinet lisansının içeriği',
        paragraphs: [
          'VellumPDF Cabinet lisansı, sözleşme yapan kuruluşun iç ihtiyaçlarına ayrılmış, münhasır olmayan ve devredilemez yıllık bir lisanstır. Hiçbir işlevin kilidini açmaz — araçların tümü zaten kullanılabilirdir. Şunları içerir:',
          'Lisansın içeriği her düzeyde aynıdır; yalnızca kuruluşunuzun büyüklüğü fiyatı belirler.',
        ],
        list: [
          'nLPD / GDPR kaydınız için, ödeme sırasında belirtilen kuruluş adına yayıncı tarafından yazılıp imzalanan yazılı bir yerel işleme beyanı;',
          'iç ağınız için hazırlanmış, internet erişimi gerektirmeyen bir sürüm ve kurulum için yazılı yardım;',
          'aracın kendi renkleriniz ve logonuzla kişiselleştirilmesi;',
          'bir iş günü içinde yanıt veren yazılı destek;',
          'lisans süresi boyunca güncellemeler ve yeni araçlar.',
        ],
      },
      {
        title: 'Sözleşmenin kurulması',
        paragraphs: [
          'Satın alma, Fiyatlar sayfasından, Stripe tarafından barındırılan bir ödeme sayfası aracılığıyla çevrimiçi yapılır. Sözleşme, Stripe’ın ödemeyi onayladığı anda kurulur; fatura ardından e-posta ile gönderilir.',
          'Ödeme sırasında belirtilen kuruluş adı, beyanın hazırlanması için kullanılır; doğruluğunu kontrol etmek size aittir.',
        ],
      },
      {
        title: 'Fiyat ve ödeme',
        paragraphs: [
          'Fiyatlar İsviçre frangı cinsinden, yıllık olarak, kuruluşun büyüklüğüne göre üç düzeyde belirtilir. Uygulanacak fiyat, sipariş anında Fiyatlar sayfasında belirtilen fiyattır.',
          'Ödeme, Stripe Payments Europe, Limited (İrlanda) tarafından barındırılan sayfalar aracılığıyla tahsil edilir. Yayıncı, kart numarasını hiçbir zaman görmez veya saklamaz. Cabinet lisansı için Stripe satıcı olarak hareket eder: ödeme sırasında fiyata %8,1 İsviçre KDV’sini ekler ve aktarır. Yayıncının kendisi katma değer vergisine tabi değildir ve dolayısıyla kendi adına hiçbir KDV almaz.',
        ],
        link: { to: '/tarifs', label: 'Fiyatlar sayfasına bakın' },
      },
      {
        title: 'Süre, yenileme ve fesih',
        paragraphs: [
          'Lisans, ödemenin onaylanmasından itibaren bir yıllık bir süre için satın alınır. Abonelik daha sonra, satın alma sırasında kararlaştırılan koşullarda, yıldan yıla otomatik olarak yenilenir.',
          `Sözleşmeyi, herhangi bir zamanda, ücretsiz ve gerekçesiz olarak, en geç yıllık vade tarihine kadar ${EMAIL_CONTACT} adresine yazılı basit bir mesajla feshedebilirsiniz. Fesih, hâlâ ödenmesi gereken içinde bulunulan yılın sonunda geçerli olur; orantılı bir geri ödeme yapılmaz.`,
          'Her fiyat değişikliği, vadeden önce yazılı olarak duyurulur ve yalnızca bir sonraki yenilemeden itibaren uygulanır; o zamana kadar sözleşmeyi feshetmekte özgürsünüz. Yayıncı da vadeden önce sizi yazılı olarak bilgilendirerek yenilemeden vazgeçebilir.',
        ],
      },
      {
        title: 'Teslimat',
        paragraphs: [
          'Erişim ve belgeler elektronik yolla iletilir: beyan ve fatura e-posta ile, kurulabilir sürüm elektronik biçimde. Hiçbir fiziksel teslimat öngörülmemiştir.',
        ],
      },
      {
        title: 'Cayma hakkı',
        paragraphs: [
          'İsviçre hukuku, mesafeli olarak akdedilen bu tür bir satın alma için yasal bir cayma hakkı öngörmez. Sipariş bu nedenle ödemenin onaylanmasından itibaren kesindir.',
          'Bu hukuki çerçeve, satın almadan önce tüm sorularınızı sormanıza engel değildir: yazılı olarak yanıtlarız. Ve her yıllık vadeden önce fesih, herhangi bir zamanda, ücretsiz olarak mümkün olmaya devam eder.',
        ],
      },
      {
        title: 'Garanti ve sorumluluk',
        paragraphs: [
          'Yayıncı, lisansın araçlarını ve hizmetlerini özenle sunar. Ancak belgelerin işlenmesi cihazınızda yapılır: yayıncının dosyalarınıza hiçbir erişimi yoktur ve onları ne görüntüleyebilir ne de kurtarabilir. Herhangi bir işlemeden önce orijinal dosyalarınızın bir kopyasını saklamanızı öneririz.',
          'Yayıncının sorumluluğu, tüm talepler için, ödenen yıllık lisans tutarıyla sınırlıdır. Bu sınırlama, ağır kusur veya kasıt durumunda ya da İsviçre hukukunun sorumluluğu sınırlamayı yasakladığı durumlarda uygulanmaz.',
        ],
      },
      {
        title: 'Fikri mülkiyet',
        paragraphs: [
          'Yayıncı, VellumPDF’in kaynak kodunu GNU AGPL sürüm 3 lisansıyla yayımlar; bu kodun kullanımı, değiştirilmesi ve yeniden dağıtılması bu lisansa tabidir. Telif hakları yayıncıda kalır ve yayıncı kodu ticari bir lisansla da sunabilir. «VellumPDF» adı ve sitenin görsel kimliği yayıncının mülkiyetinde kalır ve AGPL lisansının kapsamında değildir. Cabinet lisansı yukarıda açıklanan hizmetlerle ilgilidir ve AGPL lisansının verdiği hakları kısıtlamaz. Bazı araçlar açık kaynak kütüphanelere dayanır — pdf-lib, pdf.js, qpdf ve Tesseract — kendi lisanslarına tabidir.',
          'Belgeleriniz size aittir: yayıncı, araçlarla işlediğiniz dosyalar üzerinde hiçbir hak elde etmez.',
        ],
      },
      {
        title: 'Veri koruma',
        paragraphs: [
          'İşlenen belgeler tarayıcınızdan asla çıkmaz; yayıncı bunları görmez. Ödemeyle ilgili veriler Stripe tarafından işlenir. Ayrıntılar Gizlilik sayfasında yer alır.',
        ],
        link: { to: '/confidentialite', label: 'Gizlilik sayfasını okuyun' },
      },
      {
        title: 'Şartların değiştirilmesi',
        paragraphs: [
          'Yayıncı bu şartları uyarlayabilir; tarihli, yürürlükteki sürüm bu sayfada yayımlanır. Bir siparişe uygulanacak sürüm, sipariş anında yürürlükte olan sürümdür; yeni bir sürüm, devam eden bir lisansa yalnızca bir sonraki yenilemeden itibaren uygulanır — o zamana kadar sözleşmeyi feshedebilirsiniz.',
        ],
      },
      {
        title: 'Uygulanacak hukuk ve yetkili mahkeme',
        paragraphs: [
          'Bu şartlar İsviçre hukukuna tabidir. Yetkili mahkeme, İsviçre hukukunun öngördüğü zorunlu yetki alanları saklı kalmak kaydıyla, Cenevre’dir.',
        ],
      },
    ],
  },
  id: {
    badge: 'Syarat dan ketentuan umum',
    title: 'Syarat dan ketentuan umum',
    subtitle:
      'Versi 26 Desember 2026. Ketentuan ini mengatur penggunaan situs vellumpdf.ch dan pembelian lisensi tahunan VellumPDF Cabinet; tunduk pada hukum Swiss.',
    articleLabel: 'Pasal',
    parties: {
      title: 'Pihak kontrak',
      intro:
        'Setiap kontrak yang dibuat di situs ini disepakati dengan penerbit berikut, selanjutnya disebut «penerbit».',
      companyLabel: 'Nama usaha',
      formeLabel: 'Bentuk hukum',
      formeValue: 'Usaha perseorangan',
      ownerLabel: 'Pemilik',
      addressLabel: 'Alamat',
      paysValue: 'Swiss',
      ideLabel: 'Nomor IDE',
      emailLabel: 'Kontak',
    },
    sections: [
      {
        title: 'Tujuan',
        paragraphs: [
          'Situs vellumpdf.ch menyediakan alat pemrosesan dokumen PDF yang dijalankan sepenuhnya di peramban pengguna, serta penawaran berbayar yang ditujukan untuk organisasi: lisensi tahunan «VellumPDF Cabinet».',
          'Ketentuan ini berlaku baik untuk penggunaan gratis alat-alat tersebut maupun untuk pembelian lisensi. Dengan melakukan pemesanan, Anda mengonfirmasi telah membaca dan menyetujuinya.',
        ],
      },
      {
        title: 'Alat gratis',
        paragraphs: [
          'Alat-alat ini gratis, tanpa batas penggunaan, dan tanpa akun. Pemrosesan dokumen terjadi di perangkat Anda: tidak ada berkas yang dikirim kepada penerbit maupun ke server mana pun.',
          'Penggunaan gratis tidak menimbulkan hak apa pun atas ketersediaan atau pemeliharaan alat tertentu: penerbit dapat mengembangkan paket ini. Anda tetap bertanggung jawab untuk menggunakan alat-alat tersebut sesuai dengan hukum dan hak pihak ketiga.',
        ],
      },
      {
        title: 'Isi lisensi VellumPDF Cabinet',
        paragraphs: [
          'Lisensi VellumPDF Cabinet adalah lisensi tahunan, tidak eksklusif dan tidak dapat dipindahtangankan, yang disediakan untuk kebutuhan internal organisasi pembeli. Lisensi ini tidak membuka fungsi apa pun — semua alat sudah tersedia. Lisensi ini mencakup:',
          'Isi lisensi identik di setiap tingkat; hanya ukuran organisasi Anda yang menentukan harganya.',
        ],
        list: [
          'pernyataan tertulis pemrosesan lokal, ditulis dan ditandatangani oleh penerbit atas nama organisasi yang ditunjukkan saat pembayaran, untuk registrasi nLPD / RGPD Anda;',
          'versi yang disiapkan untuk jaringan internal Anda, tanpa akses internet, dengan bantuan tertulis untuk pemasangan;',
          'personalisasi alat dengan warna dan logo Anda;',
          'dukungan tertulis, dengan respons dalam satu hari kerja;',
          'pembaruan dan alat baru selama masa berlaku lisensi.',
        ],
      },
      {
        title: 'Pembentukan kontrak',
        paragraphs: [
          'Pembelian dilakukan secara daring, dari halaman Harga, melalui halaman pembayaran yang dihosting oleh Stripe. Kontrak terbentuk pada saat Stripe mengonfirmasi pembayaran; faktur kemudian dikirim lewat e-mail.',
          'Nama organisasi yang ditunjukkan saat pembayaran digunakan untuk menyusun pernyataan; Andalah yang bertanggung jawab memeriksa keakuratannya.',
        ],
      },
      {
        title: 'Harga dan pembayaran',
        paragraphs: [
          'Harga dinyatakan dalam franc Swiss, per tahun, dalam tiga tingkat sesuai ukuran organisasi. Harga yang berlaku adalah yang tercantum di halaman Harga pada saat pemesanan.',
          'Pembayaran ditagih melalui halaman yang dihosting oleh Stripe Payments Europe, Limited (Irlandia). Penerbit tidak pernah melihat maupun menyimpan nomor kartu. Untuk lisensi Cabinet, Stripe bertindak sebagai penjual: menambahkan PPN Swiss sebesar 8,1 % ke harga saat pembayaran dan menyetorkannya. Penerbit sendiri tidak dikenakan pajak pertambahan nilai dan karenanya tidak memungut PPN apa pun secara terpisah.',
        ],
        link: { to: '/tarifs', label: 'Lihat halaman Harga' },
      },
      {
        title: 'Durasi, perpanjangan, dan pengakhiran',
        paragraphs: [
          'Lisensi dibeli untuk jangka waktu satu tahun sejak konfirmasi pembayaran. Langganan kemudian diperbarui secara otomatis tahun demi tahun, sesuai ketentuan yang disepakati saat pembelian.',
          `Anda dapat mengakhiri kontrak kapan saja, tanpa biaya dan tanpa alasan, melalui pesan tertulis sederhana ke ${EMAIL_CONTACT}, paling lambat sebelum jatuh tempo tahunan. Pengakhiran berlaku pada akhir tahun berjalan, yang tetap harus dibayar; tidak ada pengembalian dana secara proporsional.`,
          'Setiap perubahan harga diumumkan secara tertulis sebelum jatuh tempo dan hanya berlaku mulai perpanjangan berikutnya; sebelum itu, Anda bebas mengakhiri kontrak. Penerbit juga dapat memilih untuk tidak memperpanjang dengan memberi tahu Anda secara tertulis sebelum jatuh tempo.',
        ],
      },
      {
        title: 'Penyerahan',
        paragraphs: [
          'Akses dan dokumen dikirim secara elektronik: pernyataan dan faktur lewat e-mail, versi yang dapat dipasang dalam bentuk elektronik. Tidak ada penyerahan fisik yang direncanakan.',
        ],
      },
      {
        title: 'Hak pembatalan',
        paragraphs: [
          'Hukum Swiss tidak menetapkan hak pembatalan hukum untuk pembelian jenis ini yang dilakukan dari jarak jauh. Pemesanan karenanya bersifat final sejak konfirmasi pembayaran.',
          'Ketentuan hukum ini tidak menghalangi Anda untuk mengajukan semua pertanyaan sebelum membeli: kami merespons secara tertulis. Dan pengakhiran sebelum setiap jatuh tempo tahunan tetap dapat dilakukan kapan saja, tanpa biaya.',
        ],
      },
      {
        title: 'Jaminan dan tanggung jawab',
        paragraphs: [
          'Penerbit memberikan alat dan layanan lisensi dengan penuh ketelitian. Namun, pemrosesan dokumen dilakukan di perangkat Anda: penerbit tidak memiliki akses ke berkas Anda mana pun dan tidak dapat melihat maupun memulihkannya. Kami menyarankan untuk menyimpan salinan berkas asli Anda sebelum pemrosesan apa pun.',
          'Tanggung jawab penerbit dibatasi, untuk seluruh klaim, hingga nilai lisensi tahunan yang dibayarkan. Pembatasan ini tidak berlaku dalam hal kelalaian berat atau kesengajaan, maupun dalam kasus yang dilarang oleh hukum Swiss untuk membatasi tanggung jawab.',
        ],
      },
      {
        title: 'Kekayaan intelektual',
        paragraphs: [
          'Penerbit merilis kode sumber VellumPDF di bawah lisensi GNU AGPL versi 3, yang mengatur penggunaan, modifikasi, dan distribusi ulang kode tersebut. Penerbit tetap memegang hak cipta dan juga dapat menawarkan kode tersebut dengan lisensi komersial. Nama «VellumPDF» dan identitas visual situs tetap menjadi milik penerbit dan tidak dicakup oleh lisensi AGPL. Lisensi Cabinet berkaitan dengan layanan yang dijelaskan di atas dan tidak membatasi hak yang diberikan oleh lisensi AGPL. Beberapa alat bergantung pada pustaka sumber terbuka — pdf-lib, pdf.js, qpdf, dan Tesseract — yang tunduk pada lisensinya masing-masing.',
          'Dokumen Anda tetap menjadi milik Anda: penerbit tidak memperoleh hak apa pun atas berkas yang Anda proses dengan alat-alat ini.',
        ],
      },
      {
        title: 'Perlindungan data',
        paragraphs: [
          'Dokumen yang diproses tidak pernah meninggalkan peramban Anda; penerbit tidak melihatnya. Data terkait pembayaran ditangani oleh Stripe. Rinciannya ada di halaman Privasi.',
        ],
        link: { to: '/confidentialite', label: 'Baca halaman Privasi' },
      },
      {
        title: 'Perubahan ketentuan',
        paragraphs: [
          'Penerbit dapat menyesuaikan ketentuan ini; versi yang berlaku, dengan tanggalnya, dipublikasikan di halaman ini. Versi yang berlaku untuk suatu pemesanan adalah versi yang berlaku pada saat pemesanan; versi baru hanya berlaku untuk lisensi yang sedang berjalan mulai perpanjangan berikutnya — sebelum itu, Anda dapat mengakhiri kontrak.',
        ],
      },
      {
        title: 'Hukum yang berlaku dan yurisdiksi',
        paragraphs: [
          'Ketentuan ini tunduk pada hukum Swiss. Yurisdiksi adalah Jenewa, kecuali yurisdiksi wajib yang ditetapkan oleh hukum Swiss.',
        ],
      },
    ],
  },
  nl: {
    badge: 'Algemene voorwaarden',
    title: 'Algemene voorwaarden',
    subtitle:
      'Versie van 26 december 2026. Deze voorwaarden regelen het gebruik van de site vellumpdf.ch en het afsluiten van de jaarlijkse VellumPDF Cabinet-licentie; ze zijn onderworpen aan Zwitsers recht.',
    articleLabel: 'Artikel',
    parties: {
      title: 'Contractpartij',
      intro:
        'Elke overeenkomst die op deze site wordt gesloten, wordt aangegaan met de hierna genoemde uitgever, hierna «de uitgever» genoemd.',
      companyLabel: 'Bedrijfsnaam',
      formeLabel: 'Rechtsvorm',
      formeValue: 'Eenmanszaak',
      ownerLabel: 'Eigenaar',
      addressLabel: 'Adres',
      paysValue: 'Zwitserland',
      ideLabel: 'IDE-nummer',
      emailLabel: 'Contact',
    },
    sections: [
      {
        title: 'Voorwerp',
        paragraphs: [
          'De site vellumpdf.ch stelt tools voor de verwerking van PDF-documenten beschikbaar die volledig in de browser van de gebruiker worden uitgevoerd, evenals een betaald aanbod voor organisaties: de jaarlijkse licentie «VellumPDF Cabinet».',
          'Deze voorwaarden gelden zowel voor het gratis gebruik van de tools als voor het afsluiten van de licentie. Door een bestelling te plaatsen, bevestigt u dat u ze heeft gelezen en aanvaard.',
        ],
      },
      {
        title: 'Gratis tools',
        paragraphs: [
          'De tools zijn gratis, zonder gebruikslimiet en zonder account. De verwerking van de documenten vindt plaats op uw apparaat: er wordt geen enkel bestand naar de uitgever of naar een server verzonden.',
          'Het gratis gebruik geeft geen enkel recht op de beschikbaarheid of het onderhoud van een specifieke tool: de uitgever kan de suite laten evolueren. U blijft verantwoordelijk voor het gebruik van de tools in overeenstemming met het recht en met de rechten van derden.',
        ],
      },
      {
        title: 'Inhoud van de VellumPDF Cabinet-licentie',
        paragraphs: [
          'De VellumPDF Cabinet-licentie is een jaarlijkse, niet-exclusieve en niet-overdraagbare licentie, voorbehouden aan de interne behoeften van de contracterende organisatie. Ze ontgrendelt geen enkele functie — alle tools zijn al beschikbaar. Ze omvat:',
          'De inhoud van de licentie is op elk niveau identiek; alleen de omvang van uw organisatie bepaalt de prijs.',
        ],
        list: [
          'een schriftelijke verklaring van lokale verwerking, opgesteld en ondertekend door de uitgever namens de organisatie die bij de betaling is opgegeven, bestemd voor uw nLPD-/AVG-register;',
          'een voor uw interne netwerk voorbereide versie, zonder internettoegang, met schriftelijke hulp bij de installatie;',
          'de aanpassing van de tool met uw kleuren en uw logo;',
          'schriftelijke ondersteuning, met antwoord binnen één werkdag;',
          'de updates en nieuwe tools gedurende de hele looptijd van de licentie.',
        ],
      },
      {
        title: 'Totstandkoming van de overeenkomst',
        paragraphs: [
          'Het afsluiten gebeurt online, vanaf de pagina Prijzen, via een betaalpagina die door Stripe wordt gehost. De overeenkomst komt tot stand op het moment dat Stripe de betaling bevestigt; de factuur wordt vervolgens per e-mail verzonden.',
          'De naam van de organisatie die bij de betaling is opgegeven, dient voor het opstellen van de verklaring; het is aan u om de juistheid ervan te controleren.',
        ],
      },
      {
        title: 'Prijs en betaling',
        paragraphs: [
          'De prijzen zijn uitgedrukt in Zwitserse frank, per jaar, in drie niveaus naargelang de omvang van de organisatie. De toepasselijke prijs is die welke op de pagina Prijzen staat op het moment van de bestelling.',
          'De betaling wordt geïnd via pagina’s die door Stripe Payments Europe, Limited (Ierland) worden gehost. De uitgever ziet of bewaart op geen enkel moment het kaartnummer. Voor de Cabinet-licentie treedt Stripe op als verkoper: zij voegt op het moment van betaling de Zwitserse btw van 8,1 % toe aan de prijs en draagt deze af. De uitgever zelf is niet onderworpen aan de belasting over de toegevoegde waarde en berekent dus zelf geen btw.',
        ],
        link: { to: '/tarifs', label: 'Bekijk de pagina Prijzen' },
      },
      {
        title: 'Duur, verlenging en beëindiging',
        paragraphs: [
          'De licentie wordt afgesloten voor een periode van één jaar vanaf de bevestiging van de betaling. Het abonnement wordt daarna jaar na jaar automatisch verlengd, onder de bij het afsluiten overeengekomen voorwaarden.',
          `U kunt de overeenkomst op elk moment beëindigen, zonder kosten en zonder reden, door middel van een eenvoudig schriftelijk bericht naar ${EMAIL_CONTACT}, uiterlijk tot de jaarlijkse vervaldatum. De beëindiging gaat in aan het einde van het lopende jaar, dat verschuldigd blijft; er vindt geen enkele evenredige terugbetaling plaats.`,
          'Elke prijswijziging wordt schriftelijk aangekondigd vóór de vervaldatum en geldt pas vanaf de volgende verlenging; tot dan bent u vrij om de overeenkomst te beëindigen. De uitgever kan ook afzien van verlenging door u schriftelijk te informeren vóór de vervaldatum.',
        ],
      },
      {
        title: 'Levering',
        paragraphs: [
          'De toegang en de documenten worden elektronisch verzonden: de verklaring en de factuur per e-mail, de installeerbare versie in elektronische vorm. Er is geen fysieke levering voorzien.',
        ],
      },
      {
        title: 'Herroepingsrecht',
        paragraphs: [
          'Het Zwitserse recht voorziet niet in een wettelijk herroepingsrecht voor een dergelijke op afstand gesloten aankoop. De bestelling is dus definitief vanaf de bevestiging van de betaling.',
          'Dit wettelijke kader belet niet dat u al uw vragen kunt stellen vóór het afsluiten: wij antwoorden schriftelijk. En beëindiging vóór elke jaarlijkse vervaldatum blijft te allen tijde mogelijk, zonder kosten.',
        ],
      },
      {
        title: 'Garantie en aansprakelijkheid',
        paragraphs: [
          'De uitgever levert de tools en de diensten van de licentie met zorgvuldigheid. De verwerking van de documenten gebeurt echter op uw apparaat: de uitgever heeft geen toegang tot uw bestanden en kan ze noch raadplegen noch herstellen. Wij raden aan een kopie van uw originele bestanden te bewaren vóór elke verwerking.',
          'De aansprakelijkheid van de uitgever is, voor het geheel van de claims, beperkt tot het bedrag van de betaalde jaarlicentie. Deze beperking geldt niet in geval van grove schuld of opzet, noch in de gevallen waarin het Zwitserse recht een beperking van de aansprakelijkheid verbiedt.',
        ],
      },
      {
        title: 'Intellectuele eigendom',
        paragraphs: [
          'De uitgever publiceert de broncode van VellumPDF onder de licentie GNU AGPL, versie 3, die het gebruik, de wijziging en de verspreiding van die code regelt. De uitgever behoudt het auteursrecht en kan de code ook onder een commerciële licentie aanbieden. De naam «VellumPDF» en de visuele identiteit van de site blijven eigendom van de uitgever en vallen niet onder de AGPL. De Cabinet-licentie betreft de hierboven beschreven diensten en beperkt de rechten die de AGPL verleent niet. Sommige tools steunen op opensourcebibliotheken — pdf-lib, pdf.js, qpdf en Tesseract — die onder hun eigen licenties vallen.',
          'Uw documenten zijn van u: de uitgever verwerft geen enkel recht op de bestanden die u met de tools verwerkt.',
        ],
      },
      {
        title: 'Gegevensbescherming',
        paragraphs: [
          'De verwerkte documenten verlaten nooit uw browser; de uitgever ziet ze niet. De gegevens met betrekking tot de betaling worden door Stripe verwerkt. De details staan op de pagina Privacy.',
        ],
        link: { to: '/confidentialite', label: 'Lees de pagina Privacy' },
      },
      {
        title: 'Wijziging van de voorwaarden',
        paragraphs: [
          'De uitgever kan deze voorwaarden aanpassen; de geldende, gedateerde versie wordt op deze pagina gepubliceerd. De op een bestelling toepasselijke versie is die welke geldt op het moment van de bestelling; een nieuwe versie geldt voor een lopende licentie pas vanaf de volgende verlenging — tot dan kunt u de overeenkomst beëindigen.',
        ],
      },
      {
        title: 'Toepasselijk recht en bevoegde rechtbank',
        paragraphs: [
          'Deze voorwaarden zijn onderworpen aan Zwitsers recht. De bevoegde rechtbank is Genève, onder voorbehoud van de dwingende bevoegdheden waarin het Zwitserse recht voorziet.',
        ],
      },
    ],
  },
  vi: {
    badge: 'Điều khoản chung',
    title: 'Điều khoản chung',
    subtitle:
      'Phiên bản ngày 26 tháng 12 năm 2026. Các điều khoản này quy định việc sử dụng trang web vellumpdf.ch và việc đăng ký giấy phép hằng năm VellumPDF Cabinet; chúng tuân theo pháp luật Thụy Sĩ.',
    articleLabel: 'Điều',
    parties: {
      title: 'Bên đối tác hợp đồng',
      intro:
        'Mọi hợp đồng được giao kết trên trang web này đều được ký với đơn vị xuất bản sau đây, gọi tắt là « đơn vị xuất bản ».',
      companyLabel: 'Tên công ty',
      formeLabel: 'Hình thức pháp lý',
      formeValue: 'Doanh nghiệp cá thể',
      ownerLabel: 'Chủ sở hữu',
      addressLabel: 'Địa chỉ',
      paysValue: 'Thụy Sĩ',
      ideLabel: 'Số IDE',
      emailLabel: 'Liên hệ',
    },
    sections: [
      {
        title: 'Đối tượng điều chỉnh',
        paragraphs: [
          'Trang web vellumpdf.ch cung cấp các công cụ xử lý tài liệu PDF chạy hoàn toàn trong trình duyệt của người dùng, cùng với một gói có phí dành cho các tổ chức: giấy phép hằng năm « VellumPDF Cabinet ».',
          'Các điều khoản này áp dụng cho cả việc sử dụng miễn phí công cụ lẫn việc đăng ký giấy phép. Khi đặt mua, bạn xác nhận đã đọc và chấp nhận các điều khoản này.',
        ],
      },
      {
        title: 'Công cụ miễn phí',
        paragraphs: [
          'Các công cụ đều miễn phí, không giới hạn sử dụng và không cần tài khoản. Việc xử lý tài liệu diễn ra trên thiết bị của bạn: không tệp nào được gửi đến đơn vị xuất bản hay đến bất kỳ máy chủ nào.',
          'Việc sử dụng miễn phí không tạo ra bất kỳ quyền nào đối với sự sẵn có hay việc duy trì một công cụ cụ thể: đơn vị xuất bản có thể thay đổi bộ công cụ theo thời gian. Bạn vẫn chịu trách nhiệm sử dụng các công cụ tuân theo pháp luật và quyền của bên thứ ba.',
        ],
      },
      {
        title: 'Nội dung của giấy phép VellumPDF Cabinet',
        paragraphs: [
          'Giấy phép VellumPDF Cabinet là giấy phép hằng năm, không độc quyền và không thể chuyển nhượng, chỉ dành cho nhu cầu nội bộ của tổ chức đăng ký. Giấy phép này không mở khóa bất kỳ tính năng nào — mọi công cụ đều đã sẵn sàng cho tất cả. Nó bao gồm:',
          'Nội dung của giấy phép giống nhau ở mọi mức; chỉ quy mô tổ chức của bạn quyết định giá.',
        ],
        list: [
          'một giấy xác nhận bằng văn bản về việc xử lý cục bộ, do đơn vị xuất bản lập và ký theo tên tổ chức đã khai khi thanh toán, dùng cho sổ theo dõi xử lý dữ liệu nLPD / GDPR của bạn;',
          'một phiên bản được chuẩn bị cho mạng nội bộ của bạn, không cần truy cập internet, kèm hỗ trợ cài đặt bằng văn bản;',
          'việc tùy chỉnh công cụ theo màu sắc và logo của bạn;',
          'hỗ trợ bằng văn bản, phản hồi trong vòng một ngày làm việc;',
          'các bản cập nhật và công cụ mới trong suốt thời hạn giấy phép.',
        ],
      },
      {
        title: 'Giao kết hợp đồng',
        paragraphs: [
          'Việc đăng ký được thực hiện trực tuyến, từ trang Bảng giá, thông qua một trang thanh toán do Stripe lưu trữ. Hợp đồng được giao kết vào thời điểm Stripe xác nhận thanh toán; hóa đơn sau đó được gửi cho bạn qua email.',
          'Tên tổ chức đã khai khi thanh toán được dùng để lập giấy xác nhận; bạn có trách nhiệm kiểm tra tính chính xác của tên đó.',
        ],
      },
      {
        title: 'Giá và thanh toán',
        paragraphs: [
          'Giá được tính bằng franc Thụy Sĩ, theo năm, chia thành ba mức tùy theo quy mô tổ chức. Giá áp dụng là giá hiển thị trên trang Bảng giá vào thời điểm đặt mua.',
          'Việc thanh toán được thu qua các trang do Stripe Payments Europe, Limited (Ireland) lưu trữ. Đơn vị xuất bản không bao giờ thấy hay lưu giữ số thẻ. Đối với giấy phép Cabinet, Stripe đóng vai trò người bán: Stripe cộng thêm thuế VAT Thụy Sĩ 8,1 % vào giá khi thanh toán và nộp lại khoản thuế đó. Bản thân đơn vị xuất bản không thuộc diện chịu thuế giá trị gia tăng nên không tính bất kỳ khoản VAT nào cho riêng mình.',
        ],
        link: { to: '/tarifs', label: 'Xem trang Bảng giá' },
      },
      {
        title: 'Thời hạn, gia hạn và chấm dứt hợp đồng',
        paragraphs: [
          'Giấy phép được giao kết trong thời hạn một năm kể từ khi xác nhận thanh toán. Sau đó, gói đăng ký tự động gia hạn từng năm một, theo các điều kiện đã thỏa thuận khi đăng ký.',
          `Bạn có thể chấm dứt hợp đồng bất cứ lúc nào, không mất phí và không cần nêu lý do, chỉ bằng một tin nhắn văn bản đơn giản gửi tới ${EMAIL_CONTACT}, chậm nhất là trước ngày đến hạn hằng năm. Việc chấm dứt có hiệu lực vào cuối năm hiện tại, năm này vẫn phải thanh toán đầy đủ; không có khoản hoàn tiền theo tỷ lệ nào được thực hiện.`,
          'Mọi thay đổi về giá được thông báo bằng văn bản trước ngày đến hạn và chỉ áp dụng từ lần gia hạn tiếp theo; cho đến lúc đó, bạn vẫn có quyền chấm dứt hợp đồng. Đơn vị xuất bản cũng có thể từ chối gia hạn bằng cách thông báo cho bạn bằng văn bản trước ngày đến hạn.',
        ],
      },
      {
        title: 'Giao hàng',
        paragraphs: [
          'Quyền truy cập và tài liệu được chuyển giao bằng phương thức điện tử: giấy xác nhận và hóa đơn qua email, phiên bản có thể cài đặt dưới dạng điện tử. Không có hình thức giao hàng vật lý nào được cung cấp.',
        ],
      },
      {
        title: 'Quyền rút lui khỏi hợp đồng',
        paragraphs: [
          'Pháp luật Thụy Sĩ không quy định quyền rút lui hợp pháp cho loại giao dịch mua từ xa này. Do đó, đơn đặt mua có hiệu lực ràng buộc ngay khi thanh toán được xác nhận.',
          'Khung pháp lý này không ngăn bạn đặt bất kỳ câu hỏi nào trước khi đăng ký: chúng tôi trả lời bằng văn bản. Và việc chấm dứt hợp đồng trước mỗi ngày đến hạn hằng năm vẫn có thể thực hiện bất cứ lúc nào, không mất phí.',
        ],
      },
      {
        title: 'Bảo đảm và trách nhiệm',
        paragraphs: [
          'Đơn vị xuất bản cung cấp các công cụ và dịch vụ của giấy phép một cách cẩn trọng. Tuy nhiên, việc xử lý tài liệu diễn ra trên thiết bị của bạn: đơn vị xuất bản không có quyền truy cập vào bất kỳ tệp nào của bạn và không thể xem hay khôi phục chúng. Chúng tôi khuyến nghị bạn giữ lại một bản sao của các tệp gốc trước khi xử lý.',
          'Trách nhiệm của đơn vị xuất bản, đối với toàn bộ các khiếu nại gộp lại, được giới hạn ở mức số tiền giấy phép hằng năm đã thanh toán. Giới hạn này không áp dụng trong trường hợp lỗi nghiêm trọng hoặc cố ý, cũng như trong các trường hợp mà pháp luật Thụy Sĩ không cho phép giới hạn trách nhiệm.',
        ],
      },
      {
        title: 'Sở hữu trí tuệ',
        paragraphs: [
          'Đơn vị xuất bản công bố mã nguồn của VellumPDF theo giấy phép GNU AGPL, phiên bản 3; giấy phép này điều chỉnh việc sử dụng, sửa đổi và phân phối lại mã nguồn đó. Đơn vị xuất bản giữ bản quyền và cũng có thể cung cấp mã nguồn theo giấy phép thương mại. Tên gọi « VellumPDF » và bản sắc hình ảnh của trang web vẫn thuộc quyền sở hữu của đơn vị xuất bản và không thuộc phạm vi của giấy phép AGPL. Giấy phép Cabinet liên quan đến các dịch vụ mô tả ở trên và không hạn chế các quyền mà giấy phép AGPL trao. Một số công cụ dựa trên các thư viện mã nguồn mở — pdf-lib, pdf.js, qpdf và Tesseract — tuân theo giấy phép riêng của mình.',
          'Tài liệu của bạn thuộc về bạn: đơn vị xuất bản không giành bất kỳ quyền nào đối với các tệp bạn xử lý bằng công cụ.',
        ],
      },
      {
        title: 'Bảo vệ dữ liệu',
        paragraphs: [
          'Tài liệu đã xử lý không bao giờ rời khỏi trình duyệt của bạn; đơn vị xuất bản không nhìn thấy chúng. Dữ liệu liên quan đến thanh toán được Stripe xử lý. Chi tiết được nêu tại trang Quyền riêng tư.',
        ],
        link: { to: '/confidentialite', label: 'Đọc trang Quyền riêng tư' },
      },
      {
        title: 'Sửa đổi điều khoản',
        paragraphs: [
          'Đơn vị xuất bản có thể điều chỉnh các điều khoản này; phiên bản đang có hiệu lực, có ghi ngày, được công bố tại trang này. Phiên bản áp dụng cho một đơn đặt mua là phiên bản có hiệu lực vào thời điểm đặt mua; một phiên bản mới chỉ áp dụng cho giấy phép đang còn hiệu lực sớm nhất là từ lần gia hạn tiếp theo — cho đến lúc đó, bạn có thể chấm dứt hợp đồng.',
        ],
      },
      {
        title: 'Luật áp dụng và tòa án có thẩm quyền',
        paragraphs: [
          'Các điều khoản này tuân theo pháp luật Thụy Sĩ. Tòa án có thẩm quyền là Genève, trừ những trường hợp thẩm quyền bắt buộc khác theo pháp luật Thụy Sĩ.',
        ],
      },
    ],
  },
}

export default function Terms() {
  const { pathname } = useLocation()
  const lang = langFromPath(pathname)
  const t = COPY[lang]

  const partiesRows = [
    { icon: Building2, label: t.parties.companyLabel, value: EDITEUR.raisonSociale },
    { icon: Scale, label: t.parties.formeLabel, value: t.parties.formeValue },
    { icon: User, label: t.parties.ownerLabel, value: EDITEUR.proprietaire },
    {
      icon: MapPin,
      label: t.parties.addressLabel,
      value: `${EDITEUR.rue}, ${EDITEUR.codePostal} ${EDITEUR.ville}, ${t.parties.paysValue}`,
    },
    // Ligne IDE : n'apparaît que lorsque EDITEUR.ide (src/lib/commerce.ts)
    // contient le numéro « CHE-xxx.xxx.xxx » ; vide = aucune ligne.
    ...(EDITEUR.ide
      ? [{ icon: Fingerprint, label: t.parties.ideLabel, value: EDITEUR.ide }]
      : []),
  ]

  return (
    <>
      {/* En-tête */}
      <section className="ink-texture bg-ink-900">
        <div className="mx-auto w-full max-w-4xl px-4 py-20 text-center md:py-28">
          <p className="mx-auto mb-6 inline-flex items-center gap-2 rounded-full border border-gold-300/30 bg-gold-300/10 px-4 py-1.5 text-xs font-medium text-gold-300">
            <ScrollText className="size-3.5" />
            {t.badge}
          </p>
          <h1 className="font-display text-4xl font-semibold leading-tight text-vellum-50 md:text-5xl">
            {t.title}
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-vellum-300">
            {t.subtitle}
          </p>
        </div>
      </section>

      <section className="mx-auto w-full max-w-3xl px-4 py-16 md:py-24">
        <div className="space-y-16">
          {/* Article 1 — identité du cocontractant, depuis commerce.ts */}
          <div>
            <SectionEyebrow>{`${t.articleLabel} 1`}</SectionEyebrow>
            <SectionTitle>{t.parties.title}</SectionTitle>
            <p className="mt-6 text-base leading-relaxed text-ink-500">{t.parties.intro}</p>
            <dl className="mt-6 divide-y divide-ink-900/8 rounded-2xl border-2 border-gold-300/40 bg-white shadow-card">
              {partiesRows.map((row) => (
                <div key={row.label} className="flex items-start gap-4 px-6 py-4">
                  <span className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-xl bg-ink-900 text-gold-300">
                    <row.icon className="size-4" />
                  </span>
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wide text-ink-500">
                      {row.label}
                    </dt>
                    <dd className="mt-0.5 text-base font-medium text-ink-900">{row.value}</dd>
                  </div>
                </div>
              ))}
              <div className="flex items-start gap-4 px-6 py-4">
                <span className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-xl bg-ink-900 text-gold-300">
                  <Mail className="size-4" />
                </span>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wide text-ink-500">
                    {t.parties.emailLabel}
                  </dt>
                  <dd className="mt-0.5 text-base font-medium text-ink-900">
                    <a href={`mailto:${EDITEUR.email}`} className="hover:text-gold-500">
                      {EDITEUR.email}
                    </a>
                  </dd>
                </div>
              </div>
            </dl>
          </div>

          {/* Articles suivants, numérotés à partir de 2 */}
          {t.sections.map((section, i) => (
            <div key={section.title}>
              <SectionEyebrow>{`${t.articleLabel} ${i + 2}`}</SectionEyebrow>
              <SectionTitle>{section.title}</SectionTitle>
              <div className="mt-6 space-y-4 text-base leading-relaxed text-ink-500">
                <p>{section.paragraphs[0]}</p>
                {section.list && (
                  <ul className="list-disc space-y-2 pl-6">
                    {section.list.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}
                {section.paragraphs.slice(1).map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
                {section.link && (
                  <Link
                    to={withLang(section.link.to, lang)}
                    className="inline-block font-medium text-gold-700 hover:text-gold-600"
                  >
                    {section.link.label}
                  </Link>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}
