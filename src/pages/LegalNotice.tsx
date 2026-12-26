import { useLocation, Link } from 'react-router-dom'
import {
  Building2,
  Copyright,
  CreditCard,
  Fingerprint,
  Mail,
  MapPin,
  Scale,
  ScrollText,
  Server,
  Shield,
  User,
  UserCheck,
} from 'lucide-react'
import { SectionEyebrow, SectionTitle } from '../components/ui'
import { langFromPath, withLang, type Lang } from '../lib/i18n'
import { EDITEUR } from '../lib/commerce'
import { textesVisiblement, VISIBLEMENT_URL } from '../components/SignatureVisiblement'

interface Copy {
  badge: string
  title: string
  subtitle: string
  publisher: {
    eyebrow: string
    title: string
    companyLabel: string
    formeLabel: string
    formeValue: string
    ownerLabel: string
    responsableLabel: string
    addressLabel: string
    paysValue: string
    /** Libellé de la ligne IDE, affichée seulement quand EDITEUR.ide est renseigné. */
    ideLabel: string
    emailLabel: string
    vatNote: string
  }
  hosting: {
    eyebrow: string
    title: string
    intro: string
    scopeNote: string
  }
  ip: {
    eyebrow: string
    title: string
    body: string
    librariesNote: string
    userDocsNote: string
  }
  data: {
    eyebrow: string
    title: string
    body: string
    linkLabel: string
  }
  payments: {
    eyebrow: string
    title: string
    body: string
    termsLinkLabel: string
  }
  liability: {
    eyebrow: string
    title: string
    siteBody: string
    linksBody: string
  }
  law: {
    eyebrow: string
    title: string
    body: string
  }
  versionNote: string
}

const COPY: Record<Lang, Copy> = {
  fr: {
    badge: 'Mentions légales',
    title: 'Mentions légales',
    subtitle:
      'Les informations qui suivent identifient l’éditeur de ce site, conformément aux obligations légales applicables en Suisse.',
    publisher: {
      eyebrow: '01 — Identité',
      title: 'Éditeur du site',
      companyLabel: 'Raison sociale',
      formeLabel: 'Forme juridique',
      formeValue: 'Entreprise individuelle',
      ownerLabel: 'Propriétaire',
      responsableLabel: 'Responsable du contenu',
      addressLabel: 'Adresse',
      paysValue: 'Suisse',
      ideLabel: 'Numéro IDE',
      emailLabel: 'Contact',
      vatNote: 'L’éditeur n’est pas assujetti à la taxe sur la valeur ajoutée (TVA).',
    },
    hosting: {
      eyebrow: '02 — Infrastructure',
      title: 'Hébergement',
      intro:
        'Le site vellumpdf.ch est hébergé par Vercel Inc., 340 S Lemon Ave #4133, Walnut, CA 91789, États-Unis.',
      scopeNote:
        'Seuls les fichiers du site (code, pages, images) sont hébergés chez Vercel. Aucun document déposé par une utilisatrice ou un utilisateur n’y transite : le traitement des PDF a lieu entièrement dans le navigateur, sans aucun envoi vers un serveur, y compris celui de l’hébergeur.',
    },
    ip: {
      eyebrow: '03 — Propriété intellectuelle',
      title: 'Propriété intellectuelle',
      body: 'L’éditeur publie le code source de VellumPDF sous la licence GNU AGPL, version 3, qui régit l’utilisation, la modification et la redistribution de ce code. Il en conserve les droits d’auteur et peut aussi l’accorder sous une licence commerciale. Le nom « VellumPDF » et l’identité visuelle du site restent sa propriété et ne sont pas couverts par la licence AGPL.',
      librariesNote:
        'Certains outils s’appuient sur des bibliothèques open source — pdf-lib, pdf.js, qpdf et Tesseract — qui restent chacune régies par leur propre licence.',
      userDocsNote:
        'Les documents que vous traitez avec les outils restent intégralement les vôtres : l’éditeur n’acquiert aucun droit sur vos fichiers.',
    },
    data: {
      eyebrow: '04 — Données',
      title: 'Traitement des données',
      body: 'Les documents traités avec les outils de ce site ne quittent jamais votre navigateur : ils ne sont ni transmis à un serveur, ni conservés par l’éditeur, quel que soit l’outil utilisé.',
      linkLabel: 'En savoir plus sur la page Confidentialité',
    },
    payments: {
      eyebrow: '05 — Paiements',
      title: 'Paiements',
      body: 'Les paiements effectués sur ce site sont traités par Stripe Payments Europe, Limited (Irlande). L’éditeur ne voit ni ne conserve à aucun moment le numéro de carte bancaire ou les données qui lui sont associées. Pour la licence Cabinet, Stripe intervient comme vendeur : il ajoute au prix la TVA suisse de 8,1 % au moment du paiement et la reverse ; l’éditeur, non assujetti, ne facture aucune TVA pour son propre compte. La vente de la licence est régie par les conditions générales.',
      termsLinkLabel: 'Lire les conditions générales',
    },
    liability: {
      eyebrow: '06 — Responsabilité',
      title: 'Limitation de responsabilité',
      siteBody:
        'L’éditeur apporte le plus grand soin au contenu de ce site. Il ne garantit toutefois ni l’exactitude, ni l’exhaustivité, ni l’actualité des informations publiées, et décline, dans les limites du droit suisse, toute responsabilité pour les dommages qui résulteraient de l’accès au site, de son utilisation ou de l’impossibilité d’y accéder. Le contenu du site ne constitue pas un conseil juridique.',
      linksBody:
        'Ce site peut contenir des liens vers des sites tiers. Ils sont fournis à titre d’information : l’éditeur n’a aucune influence sur leur contenu et n’en assume aucune responsabilité. L’accès à ces sites se fait sous votre propre responsabilité.',
    },
    law: {
      eyebrow: '07 — Droit applicable',
      title: 'Droit applicable',
      body: 'Le présent site et son utilisation sont soumis au droit suisse. Le for est à Genève, sous réserve des fors impératifs prévus par le droit suisse.',
    },
    versionNote: 'Version du 26 décembre 2026.',
  },
  de: {
    badge: 'Impressum',
    title: 'Impressum',
    subtitle:
      'Die folgenden Angaben identifizieren den Anbieter dieser Website gemäss den in der Schweiz geltenden gesetzlichen Pflichten.',
    publisher: {
      eyebrow: '01 — Angaben',
      title: 'Anbieter der Website',
      companyLabel: 'Firma',
      formeLabel: 'Rechtsform',
      formeValue: 'Einzelunternehmen',
      ownerLabel: 'Inhaber',
      responsableLabel: 'Verantwortlich für den Inhalt',
      addressLabel: 'Adresse',
      paysValue: 'Schweiz',
      ideLabel: 'UID-Nummer',
      emailLabel: 'Kontakt',
      vatNote: 'Der Anbieter ist nicht mehrwertsteuerpflichtig.',
    },
    hosting: {
      eyebrow: '02 — Infrastruktur',
      title: 'Hosting',
      intro:
        'Die Website vellumpdf.ch wird von Vercel Inc., 340 S Lemon Ave #4133, Walnut, CA 91789, USA, gehostet.',
      scopeNote:
        'Bei Vercel werden ausschliesslich die Dateien der Website (Code, Seiten, Bilder) gespeichert. Kein von einer Nutzerin oder einem Nutzer hochgeladenes Dokument gelangt dorthin: Die PDF-Verarbeitung findet vollständig im Browser statt, ohne jede Übermittlung an einen Server — auch nicht an jenen des Hosting-Anbieters.',
    },
    ip: {
      eyebrow: '03 — Geistiges Eigentum',
      title: 'Geistiges Eigentum',
      body: 'Der Anbieter veröffentlicht den Quellcode von VellumPDF unter der Lizenz GNU AGPL, Version 3, welche die Nutzung, Änderung und Weitergabe dieses Codes regelt. Er behält die Urheberrechte daran und kann den Code auch unter einer kommerziellen Lizenz anbieten. Der Name «VellumPDF» und die visuelle Identität der Website bleiben sein Eigentum und sind von der AGPL nicht erfasst.',
      librariesNote:
        'Einzelne Werkzeuge greifen auf Open-Source-Bibliotheken zurück — pdf-lib, pdf.js, qpdf und Tesseract —, die jeweils ihrer eigenen Lizenz unterstehen.',
      userDocsNote:
        'Die Dokumente, die Sie mit den Werkzeugen bearbeiten, bleiben vollständig Ihre eigenen: Der Anbieter erwirbt keinerlei Rechte an Ihren Dateien.',
    },
    data: {
      eyebrow: '04 — Daten',
      title: 'Datenbearbeitung',
      body: 'Dokumente, die mit den Werkzeugen dieser Website bearbeitet werden, verlassen Ihren Browser nie: Sie werden weder an einen Server übermittelt noch vom Anbieter gespeichert, unabhängig vom verwendeten Werkzeug.',
      linkLabel: 'Mehr dazu auf der Seite Datenschutz',
    },
    payments: {
      eyebrow: '05 — Zahlungen',
      title: 'Zahlungen',
      body: 'Zahlungen auf dieser Website werden von Stripe Payments Europe, Limited (Irland) abgewickelt. Der Anbieter sieht und speichert zu keinem Zeitpunkt die Kreditkartennummer oder damit verbundene Daten. Bei der Cabinet-Lizenz tritt Stripe als Verkäufer auf: Stripe rechnet beim Bezahlvorgang die Schweizer MWST von 8,1 % hinzu und führt sie ab; der Anbieter selbst ist nicht mehrwertsteuerpflichtig und stellt keine MWST auf eigene Rechnung. Der Verkauf der Lizenz richtet sich nach den Allgemeinen Geschäftsbedingungen.',
      termsLinkLabel: 'Zu den Allgemeinen Geschäftsbedingungen',
    },
    liability: {
      eyebrow: '06 — Haftung',
      title: 'Haftungsausschluss',
      siteBody:
        'Der Anbieter erstellt die Inhalte dieser Website mit grösster Sorgfalt. Er übernimmt jedoch keine Gewähr für deren Richtigkeit, Vollständigkeit und Aktualität und lehnt, soweit das Schweizer Recht dies zulässt, jede Haftung für Schäden ab, die aus dem Zugriff auf die Website, ihrer Nutzung oder der Unmöglichkeit des Zugriffs entstehen. Die Inhalte der Website stellen keine Rechtsberatung dar.',
      linksBody:
        'Diese Website kann Links zu Websites Dritter enthalten. Sie dienen lediglich der Information: Der Anbieter hat keinen Einfluss auf deren Inhalte und übernimmt dafür keine Verantwortung. Der Zugriff auf diese Websites erfolgt auf Ihre eigene Verantwortung.',
    },
    law: {
      eyebrow: '07 — Anwendbares Recht',
      title: 'Anwendbares Recht',
      body: 'Diese Website und ihre Nutzung unterstehen Schweizer Recht. Gerichtsstand ist Genf; zwingende Gerichtsstände des Schweizer Rechts bleiben vorbehalten.',
    },
    versionNote: 'Fassung vom 26. Dezember 2026.',
  },
  it: {
    badge: 'Note legali',
    title: 'Note legali',
    subtitle:
      'Le informazioni seguenti identificano l’editore di questo sito, conformemente agli obblighi legali applicabili in Svizzera.',
    publisher: {
      eyebrow: '01 — Identità',
      title: 'Editore del sito',
      companyLabel: 'Ragione sociale',
      formeLabel: 'Forma giuridica',
      formeValue: 'Impresa individuale',
      ownerLabel: 'Titolare',
      responsableLabel: 'Responsabile del contenuto',
      addressLabel: 'Indirizzo',
      paysValue: 'Svizzera',
      ideLabel: 'Numero IDI',
      emailLabel: 'Contatto',
      vatNote: 'L’editore non è soggetto all’imposta sul valore aggiunto (IVA).',
    },
    hosting: {
      eyebrow: '02 — Infrastruttura',
      title: 'Hosting',
      intro:
        'Il sito vellumpdf.ch è ospitato da Vercel Inc., 340 S Lemon Ave #4133, Walnut, CA 91789, Stati Uniti.',
      scopeNote:
        'Presso Vercel sono ospitati unicamente i file del sito (codice, pagine, immagini). Nessun documento caricato dall’utente vi transita: l’elaborazione dei PDF avviene interamente nel Suo browser, senza alcun invio a un server, nemmeno a quello del fornitore di hosting.',
    },
    ip: {
      eyebrow: '03 — Proprietà intellettuale',
      title: 'Proprietà intellettuale',
      body: 'L’editore pubblica il codice sorgente di VellumPDF con licenza GNU AGPL, versione 3, che disciplina l’utilizzo, la modifica e la ridistribuzione di tale codice. Ne conserva i diritti d’autore e può concederlo anche con una licenza commerciale. Il nome «VellumPDF» e l’identità visiva del sito restano di sua proprietà e non sono coperti dalla licenza AGPL.',
      librariesNote:
        'Alcuni strumenti si basano su librerie open source — pdf-lib, pdf.js, qpdf e Tesseract — ciascuna soggetta alla propria licenza.',
      userDocsNote:
        'I documenti che Lei elabora con gli strumenti restano interamente Suoi: l’editore non acquisisce alcun diritto sui Suoi file.',
    },
    data: {
      eyebrow: '04 — Dati',
      title: 'Trattamento dei dati',
      body: 'I documenti elaborati con gli strumenti di questo sito non lasciano mai il Suo browser: non vengono trasmessi a un server né conservati dall’editore, indipendentemente dallo strumento utilizzato.',
      linkLabel: 'Maggiori informazioni nella pagina Privacy',
    },
    payments: {
      eyebrow: '05 — Pagamenti',
      title: 'Pagamenti',
      body: 'I pagamenti effettuati su questo sito sono elaborati da Stripe Payments Europe, Limited (Irlanda). L’editore non vede né conserva in alcun momento il numero della carta di credito o i dati ad essa associati. Per la licenza Cabinet, Stripe interviene in qualità di venditore: aggiunge al prezzo l’IVA svizzera dell’8,1 % al momento del pagamento e la versa; l’editore, non soggetto all’IVA, non fattura alcuna imposta per proprio conto. La vendita della licenza è disciplinata dalle condizioni generali.',
      termsLinkLabel: 'Leggere le condizioni generali',
    },
    liability: {
      eyebrow: '06 — Responsabilità',
      title: 'Limitazione di responsabilità',
      siteBody:
        'L’editore cura con la massima attenzione i contenuti di questo sito. Non garantisce tuttavia l’esattezza, la completezza o l’attualità delle informazioni pubblicate e declina, nei limiti consentiti dal diritto svizzero, ogni responsabilità per i danni derivanti dall’accesso al sito, dal suo utilizzo o dall’impossibilità di accedervi. I contenuti del sito non costituiscono una consulenza giuridica.',
      linksBody:
        'Questo sito può contenere link verso siti di terzi. Sono forniti a titolo informativo: l’editore non ha alcuna influenza sui loro contenuti e non se ne assume alcuna responsabilità. L’accesso a tali siti avviene sotto la Sua responsabilità.',
    },
    law: {
      eyebrow: '07 — Diritto applicabile',
      title: 'Diritto applicabile',
      body: 'Il presente sito e il suo utilizzo sono soggetti al diritto svizzero. Il foro è a Ginevra, fatti salvi i fori imperativi previsti dal diritto svizzero.',
    },
    versionNote: 'Versione del 26 dicembre 2026.',
  },
  en: {
    badge: 'Legal Notice',
    title: 'Legal Notice',
    subtitle:
      'The information below identifies the publisher of this site, in accordance with the legal obligations applicable in Switzerland.',
    publisher: {
      eyebrow: '01 — Identity',
      title: 'Site publisher',
      companyLabel: 'Company name',
      formeLabel: 'Legal form',
      formeValue: 'Sole proprietorship',
      ownerLabel: 'Owner',
      responsableLabel: 'Responsible for content',
      addressLabel: 'Address',
      paysValue: 'Switzerland',
      ideLabel: 'UID number',
      emailLabel: 'Contact',
      vatNote: 'The publisher is not liable for VAT.',
    },
    hosting: {
      eyebrow: '02 — Infrastructure',
      title: 'Hosting',
      intro:
        'The site vellumpdf.ch is hosted by Vercel Inc., 340 S Lemon Ave #4133, Walnut, CA 91789, United States.',
      scopeNote:
        'Only the site’s own files (code, pages, images) are hosted with Vercel. No document uploaded by a user passes through it: PDF processing takes place entirely in the browser, with no transmission to any server, including that of the hosting provider.',
    },
    ip: {
      eyebrow: '03 — Intellectual property',
      title: 'Intellectual property',
      body: 'The publisher releases the VellumPDF source code under the GNU AGPL, version 3, which governs the use, modification, and redistribution of that code. The publisher keeps the copyright and may also offer the code under a commercial license. The name “VellumPDF” and the visual identity of the site remain the publisher’s property and are not covered by the AGPL.',
      librariesNote:
        'Certain tools rely on open-source libraries — pdf-lib, pdf.js, qpdf, and Tesseract — each governed by its own license.',
      userDocsNote:
        'The documents you process with the tools remain entirely yours: the publisher acquires no rights over your files.',
    },
    data: {
      eyebrow: '04 — Data',
      title: 'Data processing',
      body: 'Documents processed with the tools on this site never leave your browser: they are neither transmitted to a server nor retained by the publisher, whichever tool is used.',
      linkLabel: 'Learn more on the Privacy page',
    },
    payments: {
      eyebrow: '05 — Payments',
      title: 'Payments',
      body: 'Payments made on this site are processed by Stripe Payments Europe, Limited (Ireland). The publisher never sees or retains the card number or any data associated with it, at any point. For the Cabinet license, Stripe acts as the seller: it adds Swiss VAT of 8.1% at checkout and remits it; the publisher, not being liable for VAT, invoices no VAT on its own account. The sale of the license is governed by the Terms and Conditions.',
      termsLinkLabel: 'Read the Terms and Conditions',
    },
    liability: {
      eyebrow: '06 — Liability',
      title: 'Limitation of liability',
      siteBody:
        'The publisher takes great care over the content of this site. It does not, however, warrant the accuracy, completeness, or timeliness of the information published, and, to the extent permitted by Swiss law, accepts no liability for damage arising from accessing the site, using it, or being unable to access it. The content of this site does not constitute legal advice.',
      linksBody:
        'This site may contain links to third-party websites. They are provided for information only: the publisher has no influence over their content and accepts no responsibility for it. You access those sites at your own risk.',
    },
    law: {
      eyebrow: '07 — Applicable law',
      title: 'Applicable law',
      body: 'This site and its use are governed by Swiss law. The place of jurisdiction is Geneva, subject to any mandatory forums provided for by Swiss law.',
    },
    versionNote: 'Version dated December 26, 2026.',
  },
  es: {
    badge: 'Aviso legal',
    title: 'Aviso legal',
    subtitle:
      'La siguiente información identifica al editor de este sitio, conforme a las obligaciones legales aplicables en Suiza.',
    publisher: {
      eyebrow: '01 — Identidad',
      title: 'Editor del sitio',
      companyLabel: 'Razón social',
      formeLabel: 'Forma jurídica',
      formeValue: 'Empresa individual',
      ownerLabel: 'Propietario',
      responsableLabel: 'Responsable del contenido',
      addressLabel: 'Dirección',
      paysValue: 'Suiza',
      ideLabel: 'Número IDE',
      emailLabel: 'Contacto',
      vatNote: 'El editor no está sujeto al impuesto sobre el valor añadido (IVA).',
    },
    hosting: {
      eyebrow: '02 — Infraestructura',
      title: 'Alojamiento',
      intro:
        'El sitio vellumpdf.ch está alojado por Vercel Inc., 340 S Lemon Ave #4133, Walnut, CA 91789, Estados Unidos.',
      scopeNote:
        'En Vercel solo se alojan los archivos del sitio (código, páginas, imágenes). Ningún documento cargado por una usuaria o un usuario transita por allí: el tratamiento de los PDF tiene lugar íntegramente en el navegador, sin ningún envío a un servidor, incluido el del proveedor de alojamiento.',
    },
    ip: {
      eyebrow: '03 — Propiedad intelectual',
      title: 'Propiedad intelectual',
      body: 'El editor publica el código fuente de VellumPDF bajo la licencia GNU AGPL, versión 3, que rige el uso, la modificación y la redistribución de ese código. Conserva los derechos de autor y también puede ofrecerlo bajo una licencia comercial. El nombre «VellumPDF» y la identidad visual del sitio siguen siendo de su propiedad y no están cubiertos por la licencia AGPL.',
      librariesNote:
        'Algunas herramientas se apoyan en bibliotecas de código abierto — pdf-lib, pdf.js, qpdf y Tesseract — cada una regida por su propia licencia.',
      userDocsNote:
        'Los documentos que usted trata con las herramientas siguen siendo enteramente suyos: el editor no adquiere ningún derecho sobre sus archivos.',
    },
    data: {
      eyebrow: '04 — Datos',
      title: 'Tratamiento de datos',
      body: 'Los documentos tratados con las herramientas de este sitio nunca salen de su navegador: no se transmiten a un servidor ni son conservados por el editor, cualquiera que sea la herramienta utilizada.',
      linkLabel: 'Más información en la página Privacidad',
    },
    payments: {
      eyebrow: '05 — Pagos',
      title: 'Pagos',
      body: 'Los pagos realizados en este sitio son procesados por Stripe Payments Europe, Limited (Irlanda). El editor no ve ni conserva en ningún momento el número de la tarjeta bancaria ni los datos asociados a ella. Para la licencia Cabinet, Stripe interviene como vendedor: añade al precio el IVA suizo del 8,1 % en el momento del pago y lo remite; el editor, no sujeto al IVA, no factura ningún impuesto por su propia cuenta. La venta de la licencia se rige por las condiciones generales.',
      termsLinkLabel: 'Leer las condiciones generales',
    },
    liability: {
      eyebrow: '06 — Responsabilidad',
      title: 'Limitación de responsabilidad',
      siteBody:
        'El editor pone el máximo cuidado en el contenido de este sitio. Sin embargo, no garantiza la exactitud, la exhaustividad ni la actualidad de la información publicada, y declina, dentro de los límites del derecho suizo, toda responsabilidad por los daños que resulten del acceso al sitio, de su uso o de la imposibilidad de acceder a él. El contenido del sitio no constituye asesoramiento jurídico.',
      linksBody:
        'Este sitio puede contener enlaces a sitios de terceros. Se proporcionan a título informativo: el editor no tiene ninguna influencia sobre su contenido y no asume ninguna responsabilidad por él. El acceso a esos sitios se realiza bajo su propia responsabilidad.',
    },
    law: {
      eyebrow: '07 — Derecho aplicable',
      title: 'Derecho aplicable',
      body: 'El presente sitio y su uso están sujetos al derecho suizo. El fuero es Ginebra, sin perjuicio de los fueros imperativos previstos por el derecho suizo.',
    },
    versionNote: 'Versión del 26 de diciembre de 2026.',
  },
  pt: {
    badge: 'Aviso legal',
    title: 'Aviso legal',
    subtitle:
      'As informações a seguir identificam o editor deste site, conforme as obrigações legais aplicáveis na Suíça.',
    publisher: {
      eyebrow: '01 — Identidade',
      title: 'Editor do site',
      companyLabel: 'Razão social',
      formeLabel: 'Forma jurídica',
      formeValue: 'Empresa individual',
      ownerLabel: 'Proprietário',
      responsableLabel: 'Responsável pelo conteúdo',
      addressLabel: 'Endereço',
      paysValue: 'Suíça',
      ideLabel: 'Número IDE',
      emailLabel: 'Contato',
      vatNote: 'O editor não está sujeito ao imposto sobre o valor acrescentado (IVA).',
    },
    hosting: {
      eyebrow: '02 — Infraestrutura',
      title: 'Hospedagem',
      intro:
        'O site vellumpdf.ch é hospedado pela Vercel Inc., 340 S Lemon Ave #4133, Walnut, CA 91789, Estados Unidos.',
      scopeNote:
        'Na Vercel ficam hospedados apenas os arquivos do site (código, páginas, imagens). Nenhum documento carregado por uma usuária ou um usuário passa por lá: o processamento dos PDF acontece inteiramente no navegador, sem nenhum envio a um servidor, inclusive o do provedor de hospedagem.',
    },
    ip: {
      eyebrow: '03 — Propriedade intelectual',
      title: 'Propriedade intelectual',
      body: 'O editor publica o código-fonte do VellumPDF sob a licença GNU AGPL, versão 3, que rege o uso, a modificação e a redistribuição desse código. Ele conserva os direitos autorais e também pode oferecê-lo sob uma licença comercial. O nome «VellumPDF» e a identidade visual do site continuam sendo de sua propriedade e não são cobertos pela licença AGPL.',
      librariesNote:
        'Algumas ferramentas se apoiam em bibliotecas de código aberto — pdf-lib, pdf.js, qpdf e Tesseract — cada uma regida pela própria licença.',
      userDocsNote:
        'Os documentos que você processa com as ferramentas continuam sendo inteiramente seus: o editor não adquire nenhum direito sobre os seus arquivos.',
    },
    data: {
      eyebrow: '04 — Dados',
      title: 'Tratamento de dados',
      body: 'Os documentos processados com as ferramentas deste site nunca saem do seu navegador: não são transmitidos a um servidor nem guardados pelo editor, qualquer que seja a ferramenta usada.',
      linkLabel: 'Saiba mais na página Privacidade',
    },
    payments: {
      eyebrow: '05 — Pagamentos',
      title: 'Pagamentos',
      body: 'Os pagamentos feitos neste site são processados pela Stripe Payments Europe, Limited (Irlanda). O editor não vê nem guarda em nenhum momento o número do cartão bancário nem os dados associados a ele. Para a licença Cabinet, a Stripe atua como vendedora: acrescenta ao preço o IVA suíço de 8,1 % no momento do pagamento e o repassa; o editor, não sujeito ao IVA, não cobra nenhum imposto por conta própria. A venda da licença é regida pelas condições gerais.',
      termsLinkLabel: 'Ler as condições gerais',
    },
    liability: {
      eyebrow: '06 — Responsabilidade',
      title: 'Limitação de responsabilidade',
      siteBody:
        'O editor dedica o máximo cuidado ao conteúdo deste site. No entanto, não garante a exatidão, a completude nem a atualidade das informações publicadas, e recusa, nos limites do direito suíço, qualquer responsabilidade pelos danos resultantes do acesso ao site, do seu uso ou da impossibilidade de acessá-lo. O conteúdo do site não constitui aconselhamento jurídico.',
      linksBody:
        'Este site pode conter links para sites de terceiros. Eles são fornecidos a título informativo: o editor não tem nenhuma influência sobre o conteúdo deles e não assume nenhuma responsabilidade por ele. O acesso a esses sites é feito sob a sua própria responsabilidade.',
    },
    law: {
      eyebrow: '07 — Direito aplicável',
      title: 'Direito aplicável',
      body: 'O presente site e o seu uso estão sujeitos ao direito suíço. O foro é Genebra, ressalvados os foros imperativos previstos pelo direito suíço.',
    },
    versionNote: 'Versão de 26 de diciembre de 2026.',
  },
  hi: {
    badge: 'क़ानूनी सूचना',
    title: 'क़ानूनी सूचना',
    subtitle:
      'आगे दी गई जानकारी स्विट्ज़रलैंड में लागू क़ानूनी दायित्वों के अनुसार इस साइट के प्रकाशक की पहचान बताती है।',
    publisher: {
      eyebrow: '01 — पहचान',
      title: 'साइट का प्रकाशक',
      companyLabel: 'कंपनी का नाम',
      formeLabel: 'क़ानूनी स्वरूप',
      formeValue: 'एकल स्वामित्व वाली फ़र्म',
      ownerLabel: 'मालिक',
      responsableLabel: 'सामग्री के लिए ज़िम्मेदार',
      addressLabel: 'पता',
      paysValue: 'स्विट्ज़रलैंड',
      ideLabel: 'IDE नंबर',
      emailLabel: 'संपर्क',
      vatNote: 'प्रकाशक मूल्य वर्धित कर (TVA/VAT) के अधीन नहीं है।',
    },
    hosting: {
      eyebrow: '02 — बुनियादी ढाँचा',
      title: 'होस्टिंग',
      intro:
        'vellumpdf.ch साइट Vercel Inc., 340 S Lemon Ave #4133, Walnut, CA 91789, संयुक्त राज्य अमेरिका द्वारा होस्ट की जाती है।',
      scopeNote:
        'सिर्फ़ साइट की फ़ाइलें (कोड, पृष्ठ, इमेज) Vercel पर होस्ट होती हैं। किसी उपयोगकर्ता द्वारा डाला गया कोई दस्तावेज़ वहाँ से होकर नहीं गुज़रता: PDF की प्रोसेसिंग पूरी तरह ब्राउज़र में होती है, किसी भी सर्वर को, होस्टिंग प्रदाता के सर्वर को भी, कुछ भेजे बिना।',
    },
    ip: {
      eyebrow: '03 — बौद्धिक संपदा',
      title: 'बौद्धिक संपदा',
      body: 'प्रकाशक VellumPDF का सोर्स कोड GNU AGPL लाइसेंस, संस्करण 3 के तहत प्रकाशित करता है, जो इस कोड के उपयोग, संशोधन और पुनर्वितरण को नियंत्रित करता है। कॉपीराइट प्रकाशक के पास रहता है और वह इस कोड को व्यावसायिक लाइसेंस के तहत भी दे सकता है। “VellumPDF” नाम और साइट की दृश्य पहचान प्रकाशक की संपत्ति बनी रहती है और AGPL लाइसेंस के दायरे में नहीं आती।',
      librariesNote:
        'कुछ टूल ओपन सोर्स लाइब्रेरी पर आधारित हैं — pdf-lib, pdf.js, qpdf और Tesseract — जिनमें से हर एक अपने-अपने लाइसेंस के अधीन रहती है।',
      userDocsNote:
        'जिन दस्तावेज़ों को आप टूल से प्रोसेस करते हैं, वे पूरी तरह आपके ही रहते हैं: प्रकाशक को आपकी फ़ाइलों पर कोई अधिकार नहीं मिलता।',
    },
    data: {
      eyebrow: '04 — डेटा',
      title: 'डेटा की प्रोसेसिंग',
      body: 'इस साइट के टूल से प्रोसेस किए गए दस्तावेज़ आपके ब्राउज़र से कभी बाहर नहीं जाते: चाहे कोई भी टूल इस्तेमाल हो, वे न किसी सर्वर को भेजे जाते हैं, न प्रकाशक द्वारा रखे जाते हैं।',
      linkLabel: 'गोपनीयता पृष्ठ पर और जानें',
    },
    payments: {
      eyebrow: '05 — भुगतान',
      title: 'भुगतान',
      body: 'इस साइट पर किए गए भुगतान Stripe Payments Europe, Limited (आयरलैंड) द्वारा प्रोसेस किए जाते हैं। प्रकाशक कभी भी बैंक कार्ड का नंबर या उससे जुड़ा डेटा न देखता है, न रखता है। Cabinet लाइसेंस के लिए Stripe विक्रेता के रूप में काम करता है: वह भुगतान के समय कीमत में 8.1% स्विस TVA जोड़ता है और उसे आगे जमा करता है; प्रकाशक, जो इसके अधीन नहीं है, अपने खाते के लिए कोई TVA नहीं लगाता। लाइसेंस की बिक्री सामान्य शर्तों के अधीन है।',
      termsLinkLabel: 'सामान्य शर्तें पढ़ें',
    },
    liability: {
      eyebrow: '06 — उत्तरदायित्व',
      title: 'उत्तरदायित्व की सीमा',
      siteBody:
        'प्रकाशक इस साइट की सामग्री पर पूरा ध्यान देता है। फिर भी वह प्रकाशित जानकारी की सटीकता, संपूर्णता या सामयिकता की गारंटी नहीं देता, और स्विस क़ानून की सीमाओं के भीतर, साइट तक पहुँचने, उसके उपयोग या उस तक न पहुँच पाने से होने वाले किसी भी नुकसान की ज़िम्मेदारी से इनकार करता है। साइट की सामग्री क़ानूनी सलाह नहीं है।',
      linksBody:
        'इस साइट में तीसरे पक्ष की साइटों के लिंक हो सकते हैं। वे सिर्फ़ जानकारी के लिए दिए जाते हैं: प्रकाशक का उनकी सामग्री पर कोई प्रभाव नहीं है और वह उनकी कोई ज़िम्मेदारी नहीं लेता। उन साइटों तक पहुँच आपकी अपनी ज़िम्मेदारी पर है।',
    },
    law: {
      eyebrow: '07 — लागू क़ानून',
      title: 'लागू क़ानून',
      body: 'यह साइट और उसका उपयोग स्विस क़ानून के अधीन हैं। स्विस क़ानून में निर्धारित अनिवार्य क्षेत्राधिकार को छोड़कर, क्षेत्राधिकार जिनेवा में है।',
    },
    versionNote: '26 दिसंबर 2026 का संस्करण।',
  },
  ar: {
    badge: 'الإشعارات القانونية',
    title: 'الإشعارات القانونية',
    subtitle:
      'تحدد المعلومات التالية هوية ناشر هذا الموقع، وفقًا للالتزامات القانونية المعمول بها في سويسرا.',
    publisher: {
      eyebrow: '01 — الهوية',
      title: 'ناشر الموقع',
      companyLabel: 'اسم الشركة',
      formeLabel: 'الشكل القانوني',
      formeValue: 'مؤسسة فردية',
      ownerLabel: 'المالك',
      responsableLabel: 'المسؤول عن المحتوى',
      addressLabel: 'العنوان',
      paysValue: 'سويسرا',
      ideLabel: 'رقم IDE',
      emailLabel: 'التواصل',
      vatNote: 'الناشر غير خاضع لضريبة القيمة المضافة.',
    },
    hosting: {
      eyebrow: '02 — البنية التحتية',
      title: 'الاستضافة',
      intro:
        'يُستضاف موقع vellumpdf.ch لدى Vercel Inc.، العنوان: 340 S Lemon Ave #4133, Walnut, CA 91789، الولايات المتحدة.',
      scopeNote:
        'لا يُستضاف لدى Vercel سوى ملفات الموقع (الشيفرة والصفحات والصور). ولا يمر عبرها أي مستند يضعه مستخدم أو مستخدمة: إذ تجري معالجة ملفات PDF بالكامل في المتصفح، دون أي إرسال إلى أي خادم، بما في ذلك خادم المضيف.',
    },
    ip: {
      eyebrow: '03 — الملكية الفكرية',
      title: 'الملكية الفكرية',
      body: 'ينشر الناشر الشيفرة المصدرية لـ VellumPDF بموجب رخصة GNU AGPL، الإصدار 3، التي تنظّم استخدام هذه الشيفرة وتعديلها وإعادة توزيعها. ويحتفظ الناشر بحقوق المؤلف، ويمكنه أيضًا منحها بموجب رخصة تجارية. ويبقى الاسم «VellumPDF» والهوية البصرية للموقع ملكًا له ولا تشملهما رخصة AGPL.',
      librariesNote:
        'تعتمد بعض الأدوات على مكتبات مفتوحة المصدر — pdf-lib وpdf.js وqpdf وTesseract — وتبقى كل منها خاضعة لرخصتها الخاصة.',
      userDocsNote:
        'تبقى المستندات التي تعالجها بالأدوات ملكًا لك بالكامل: لا يكتسب الناشر أي حق على ملفاتك.',
    },
    data: {
      eyebrow: '04 — البيانات',
      title: 'معالجة البيانات',
      body: 'لا تغادر المستندات التي تُعالَج بأدوات هذا الموقع متصفحك أبدًا: فلا تُرسل إلى خادم، ولا يحتفظ بها الناشر، أيًّا كانت الأداة المستخدمة.',
      linkLabel: 'اعرف المزيد في صفحة الخصوصية',
    },
    payments: {
      eyebrow: '05 — المدفوعات',
      title: 'المدفوعات',
      body: 'تعالج شركة Stripe Payments Europe, Limited (أيرلندا) المدفوعات التي تتم على هذا الموقع. ولا يرى الناشر رقم البطاقة المصرفية ولا البيانات المرتبطة به، ولا يحتفظ بها في أي وقت. وفي ترخيص Cabinet، تتدخل Stripe بصفتها البائع: فتضيف إلى السعر ضريبة القيمة المضافة السويسرية البالغة 8.1% عند الدفع وتحوّلها؛ أما الناشر، غير الخاضع للضريبة، فلا يفوتر أي ضريبة قيمة مضافة لحسابه الخاص. ويخضع بيع الترخيص للشروط العامة.',
      termsLinkLabel: 'اقرأ الشروط العامة',
    },
    liability: {
      eyebrow: '06 — المسؤولية',
      title: 'حدود المسؤولية',
      siteBody:
        'يولي الناشر أقصى عناية لمحتوى هذا الموقع. غير أنه لا يضمن دقة المعلومات المنشورة ولا اكتمالها ولا حداثتها، ويخلي مسؤوليته، في حدود القانون السويسري، عن الأضرار التي قد تنتج عن الوصول إلى الموقع أو استخدامه أو تعذّر الوصول إليه. ولا يشكّل محتوى الموقع مشورة قانونية.',
      linksBody:
        'قد يحتوي هذا الموقع على روابط لمواقع أطراف ثالثة. وهي مقدمة على سبيل المعلومة: فلا تأثير للناشر على محتواها ولا يتحمل أي مسؤولية عنه. ويتم الوصول إلى هذه المواقع على مسؤوليتك الخاصة.',
    },
    law: {
      eyebrow: '07 — القانون الواجب التطبيق',
      title: 'القانون الواجب التطبيق',
      body: 'يخضع هذا الموقع واستخدامه للقانون السويسري. والاختصاص القضائي في جنيف، مع مراعاة جهات الاختصاص الإلزامية المنصوص عليها في القانون السويسري.',
    },
    versionNote: 'نسخة 26 ديسمبر 2026.',
  },
  th: {
    badge: 'ข้อมูลทางกฎหมาย',
    title: 'ข้อมูลทางกฎหมาย',
    subtitle:
      'ข้อมูลต่อไปนี้ระบุตัวผู้จัดทำเว็บไซต์นี้ ตามภาระผูกพันทางกฎหมายที่ใช้บังคับในสวิตเซอร์แลนด์',
    publisher: {
      eyebrow: '01 — ตัวตน',
      title: 'ผู้จัดทำเว็บไซต์',
      companyLabel: 'ชื่อนิติบุคคล',
      formeLabel: 'รูปแบบทางกฎหมาย',
      formeValue: 'กิจการเจ้าของคนเดียว',
      ownerLabel: 'เจ้าของ',
      responsableLabel: 'ผู้รับผิดชอบเนื้อหา',
      addressLabel: 'ที่อยู่',
      paysValue: 'สวิตเซอร์แลนด์',
      ideLabel: 'หมายเลข IDE',
      emailLabel: 'ติดต่อ',
      vatNote: 'ผู้จัดทำไม่อยู่ภายใต้ภาษีมูลค่าเพิ่ม (TVA)',
    },
    hosting: {
      eyebrow: '02 — โครงสร้างพื้นฐาน',
      title: 'โฮสติ้ง',
      intro:
        'เว็บไซต์ vellumpdf.ch โฮสต์โดย Vercel Inc., 340 S Lemon Ave #4133, Walnut, CA 91789, สหรัฐอเมริกา',
      scopeNote:
        'มีเพียงไฟล์ของเว็บไซต์ (โค้ด หน้า รูปภาพ) เท่านั้นที่โฮสต์ที่ Vercel ไม่มีเอกสารใดที่ผู้ใช้วางผ่านที่นั่น การประมวลผล PDF เกิดขึ้นทั้งหมดในเบราว์เซอร์ โดยไม่ส่งไปยังเซิร์ฟเวอร์ใด รวมถึงเซิร์ฟเวอร์ของผู้ให้บริการโฮสติ้ง',
    },
    ip: {
      eyebrow: '03 — ทรัพย์สินทางปัญญา',
      title: 'ทรัพย์สินทางปัญญา',
      body: 'ผู้จัดทำเผยแพร่ซอร์สโค้ดของ VellumPDF ภายใต้ใบอนุญาต GNU AGPL เวอร์ชัน 3 ซึ่งกำกับการใช้ การแก้ไข และการเผยแพร่ต่อของโค้ดนี้ ผู้จัดทำยังคงถือลิขสิทธิ์และอาจให้ใช้โค้ดภายใต้ใบอนุญาตเชิงพาณิชย์ได้ด้วย ชื่อ “VellumPDF” และอัตลักษณ์ภาพของเว็บไซต์ยังคงเป็นทรัพย์สินของผู้จัดทำและไม่อยู่ภายใต้ใบอนุญาต AGPL',
      librariesNote:
        'เครื่องมือบางอย่างอาศัยไลบรารีโอเพนซอร์ส ได้แก่ pdf-lib, pdf.js, qpdf และ Tesseract ซึ่งแต่ละไลบรารียังอยู่ภายใต้ใบอนุญาตของตนเอง',
      userDocsNote:
        'เอกสารที่คุณประมวลผลด้วยเครื่องมือยังคงเป็นของคุณทั้งหมด ผู้จัดทำไม่ได้รับสิทธิ์ใดในไฟล์ของคุณ',
    },
    data: {
      eyebrow: '04 — ข้อมูล',
      title: 'การประมวลผลข้อมูล',
      body: 'เอกสารที่ประมวลผลด้วยเครื่องมือของเว็บไซต์นี้ไม่เคยออกจากเบราว์เซอร์ของคุณ ไม่ถูกส่งไปยังเซิร์ฟเวอร์ และไม่ถูกผู้จัดทำเก็บรักษา ไม่ว่าจะใช้เครื่องมือใด',
      linkLabel: 'อ่านเพิ่มเติมที่หน้าความเป็นส่วนตัว',
    },
    payments: {
      eyebrow: '05 — การชำระเงิน',
      title: 'การชำระเงิน',
      body: 'การชำระเงินที่ทำบนเว็บไซต์นี้ดำเนินการโดย Stripe Payments Europe, Limited (ไอร์แลนด์) ผู้จัดทำไม่เห็นและไม่เก็บหมายเลขบัตรธนาคารหรือข้อมูลที่เกี่ยวข้องในเวลาใดเลย สำหรับใบอนุญาต Cabinet Stripe ทำหน้าที่เป็นผู้ขาย โดยเพิ่มภาษีมูลค่าเพิ่มของสวิตเซอร์แลนด์ 8.1% เข้ากับราคาเมื่อชำระเงินแล้วนำส่งเอง ส่วนผู้จัดทำซึ่งไม่อยู่ภายใต้ภาษีนี้ ไม่เรียกเก็บภาษีมูลค่าเพิ่มในนามของตน การขายใบอนุญาตอยู่ภายใต้ข้อกำหนดและเงื่อนไข',
      termsLinkLabel: 'อ่านข้อกำหนดและเงื่อนไข',
    },
    liability: {
      eyebrow: '06 — ความรับผิด',
      title: 'ข้อจำกัดความรับผิด',
      siteBody:
        'ผู้จัดทำใส่ใจเนื้อหาของเว็บไซต์นี้อย่างยิ่ง แต่ไม่รับประกันความถูกต้อง ความครบถ้วน หรือความทันสมัยของข้อมูลที่เผยแพร่ และปฏิเสธความรับผิดทั้งหมดตามขอบเขตที่กฎหมายสวิสอนุญาต สำหรับความเสียหายที่เกิดจากการเข้าถึงเว็บไซต์ การใช้งาน หรือการที่ไม่สามารถเข้าถึงได้ เนื้อหาของเว็บไซต์ไม่ใช่คำปรึกษาทางกฎหมาย',
      linksBody:
        'เว็บไซต์นี้อาจมีลิงก์ไปยังเว็บไซต์ของบุคคลที่สาม ลิงก์เหล่านี้ให้ไว้เพื่อเป็นข้อมูล ผู้จัดทำไม่มีอิทธิพลต่อเนื้อหาของเว็บไซต์เหล่านั้นและไม่รับผิดชอบใด ๆ การเข้าถึงเว็บไซต์เหล่านั้นเป็นความรับผิดชอบของคุณเอง',
    },
    law: {
      eyebrow: '07 — กฎหมายที่ใช้บังคับ',
      title: 'กฎหมายที่ใช้บังคับ',
      body: 'เว็บไซต์นี้และการใช้งานอยู่ภายใต้กฎหมายสวิส ศาลที่มีเขตอำนาจอยู่ที่เจนีวา โดยไม่กระทบต่อเขตอำนาจศาลบังคับที่กฎหมายสวิสกำหนด',
    },
    versionNote: 'เวอร์ชันวันที่ 26 ธันวาคม 2026',
  },
  ja: {
    badge: '法的表示',
    title: '法的表示',
    subtitle:
      '以下の情報は、スイスで適用される法的義務に従い、このサイトの発行者を示すものです。',
    publisher: {
      eyebrow: '01 — 身元',
      title: 'サイトの発行者',
      companyLabel: '商号',
      formeLabel: '法的形態',
      formeValue: '個人事業',
      ownerLabel: '所有者',
      responsableLabel: '内容の責任者',
      addressLabel: '住所',
      paysValue: 'スイス',
      ideLabel: 'IDE番号',
      emailLabel: '連絡先',
      vatNote: '発行者は、付加価値税（VAT）の課税対象ではありません。',
    },
    hosting: {
      eyebrow: '02 — インフラ',
      title: 'ホスティング',
      intro:
        'サイトvellumpdf.chは、Vercel Inc.（340 S Lemon Ave #4133, Walnut, CA 91789, アメリカ合衆国）でホスティングされています。',
      scopeNote:
        'Vercelにあるのは、サイトのファイル（コード、ページ、画像）だけです。ユーザーが読み込んだドキュメントは、そこを一切通りません。PDFの処理は、完全にブラウザー内で行われ、ホスティング事業者のサーバーを含め、どのサーバーにも送信されません。',
    },
    ip: {
      eyebrow: '03 — 知的財産',
      title: '知的財産',
      body: '発行者は、VellumPDFのソースコードをGNU AGPLバージョン3のもとで公開しており、このコードの使用、改変、再配布には同ライセンスが適用されます。著作権は発行者が保持し、商用ライセンスで提供することもあります。「VellumPDF」という名称とサイトのビジュアルアイデンティティは発行者の所有に属し、AGPLの対象ではありません。',
      librariesNote:
        'いくつかのツールは、オープンソースのライブラリ（pdf-lib、pdf.js、qpdf、Tesseract）を利用しており、それぞれがそれぞれのライセンスに従っています。',
      userDocsNote:
        'ツールで処理するドキュメントは、完全にあなたのものです。発行者は、あなたのファイルについて、いかなる権利も取得しません。',
    },
    data: {
      eyebrow: '04 — データ',
      title: 'データの処理',
      body: 'このサイトのツールで処理されるドキュメントが、お使いのブラウザーの外に出ることはありません。どのツールを使っても、サーバーに送信されることも、発行者に保管されることもありません。',
      linkLabel: '詳しくは、プライバシーのページをご覧ください',
    },
    payments: {
      eyebrow: '05 — お支払い',
      title: 'お支払い',
      body: 'このサイトでのお支払いは、Stripe Payments Europe, Limited（アイルランド）が処理します。発行者は、銀行カードの番号や、それに関連するデータを、見ることも保管することもありません。Cabinetライセンスについては、Stripeが販売者となり、お支払いの際に、価格にスイスのVAT 8.1％を加えて納付します。VATの課税対象ではない発行者は、自らは税を請求しません。ライセンスの販売は、利用規約に従います。',
      termsLinkLabel: '利用規約を読む',
    },
    liability: {
      eyebrow: '06 — 責任',
      title: '責任の制限',
      siteBody:
        '発行者は、このサイトの内容に、細心の注意を払っています。ただし、掲載された情報の正確性、完全性、最新性を保証するものではなく、スイス法の範囲内で、サイトへのアクセス、その利用、またはアクセスできないことから生じる損害についての、一切の責任を負いません。サイトの内容は、法的な助言ではありません。',
      linksBody:
        'このサイトには、第三者のサイトへのリンクが含まれることがあります。それらは情報として提供されるもので、発行者は、その内容に影響を及ぼすことができず、いかなる責任も負いません。それらのサイトへのアクセスは、ご自身の責任で行われます。',
    },
    law: {
      eyebrow: '07 — 準拠法',
      title: '準拠法',
      body: '本サイトとその利用は、スイス法に準拠します。裁判管轄は、ジュネーブですが、スイス法が定める強行的な管轄がある場合は、それに従います。',
    },
    versionNote: '2026年12月26日版。',
  },
  uk: {
    badge: 'Правова інформація',
    title: 'Правова інформація',
    subtitle:
      'Наведені нижче відомості ідентифікують видавця цього сайту відповідно до правових вимог, чинних у Швейцарії.',
    publisher: {
      eyebrow: '01 — Ідентифікація',
      title: 'Видавець сайту',
      companyLabel: 'Назва',
      formeLabel: 'Організаційно-правова форма',
      formeValue: 'Індивідуальне підприємство',
      ownerLabel: 'Власник',
      responsableLabel: 'Відповідальний за зміст',
      addressLabel: 'Адреса',
      paysValue: 'Швейцарія',
      ideLabel: 'Номер IDE',
      emailLabel: 'Контакт',
      vatNote: 'Видавець не є платником податку на додану вартість (ПДВ).',
    },
    hosting: {
      eyebrow: '02 — Інфраструктура',
      title: 'Хостинг',
      intro:
        'Сайт vellumpdf.ch розміщено на хостингу компанії Vercel Inc., 340 S Lemon Ave #4133, Walnut, CA 91789, Сполучені Штати Америки.',
      scopeNote:
        'На Vercel розміщено лише файли сайту (код, сторінки, зображення). Жоден документ, завантажений користувачем чи користувачкою, туди не потрапляє: обробка PDF відбувається цілком у браузері, без жодного надсилання на сервер, зокрема й на сервер хостинг-провайдера.',
    },
    ip: {
      eyebrow: '03 — Інтелектуальна власність',
      title: 'Інтелектуальна власність',
      body: 'Видавець публікує вихідний код VellumPDF за ліцензією GNU AGPL версії 3, яка регулює використання, зміну та поширення цього коду. Він зберігає авторські права й може також надавати код за комерційною ліцензією. Назва «VellumPDF» і візуальна ідентичність сайту залишаються його власністю, і ліцензія AGPL на них не поширюється.',
      librariesNote:
        'Деякі інструменти спираються на бібліотеки з відкритим кодом: pdf-lib, pdf.js, qpdf і Tesseract. Кожна з них підпорядковується власній ліцензії.',
      userDocsNote:
        'Документи, які Ви обробляєте за допомогою інструментів, залишаються повністю Вашими: видавець не набуває жодних прав на Ваші файли.',
    },
    data: {
      eyebrow: '04 — Дані',
      title: 'Обробка даних',
      body: 'Документи, оброблені за допомогою інструментів цього сайту, ніколи не залишають Вашого браузера: вони не передаються на сервер і не зберігаються видавцем, незалежно від використаного інструмента.',
      linkLabel: 'Докладніше на сторінці «Конфіденційність»',
    },
    payments: {
      eyebrow: '05 — Платежі',
      title: 'Платежі',
      body: 'Платежі, здійснені на цьому сайті, обробляє Stripe Payments Europe, Limited (Ірландія). Видавець ніколи не бачить і не зберігає ні номер банківської картки, ні повʼязані з нею дані. Для ліцензії Cabinet Stripe діє як продавець: у момент оплати він додає до ціни швейцарський ПДВ у розмірі 8,1 % і перераховує його; видавець, який не є платником ПДВ, самостійно не стягує жодного податку. Продаж ліцензії регулюється загальними умовами.',
      termsLinkLabel: 'Прочитати загальні умови',
    },
    liability: {
      eyebrow: '06 — Відповідальність',
      title: 'Обмеження відповідальності',
      siteBody:
        'Видавець докладає максимум зусиль до змісту цього сайту. Проте він не гарантує точності, повноти та актуальності опублікованої інформації й у межах швейцарського права відмовляється від будь-якої відповідальності за шкоду, спричинену доступом до сайту, його використанням або неможливістю доступу до нього. Зміст сайту не є юридичною консультацією.',
      linksBody:
        'Цей сайт може містити посилання на сайти третіх сторін. Їх подано з інформаційною метою: видавець не має жодного впливу на їхній зміст і не бере на себе жодної відповідальності за нього. Доступ до цих сайтів здійснюється на Вашу власну відповідальність.',
    },
    law: {
      eyebrow: '07 — Застосовне право',
      title: 'Застосовне право',
      body: 'Цей сайт і його використання підпадають під швейцарське право. Місцем юрисдикції є Женева, без шкоди для імперативних підсудностей, передбачених швейцарським правом.',
    },
    versionNote: 'Редакція від 26 грудня 2026 року.',
  },
  ko: {
    badge: '법적 고지',
    title: '법적 고지',
    subtitle:
      '다음 정보는 스위스에서 적용되는 법적 의무에 따라 이 사이트의 발행인을 밝힙니다.',
    publisher: {
      eyebrow: '01 — 신원',
      title: '사이트 발행인',
      companyLabel: '상호',
      formeLabel: '법적 형태',
      formeValue: '개인 사업체',
      ownerLabel: '대표',
      responsableLabel: '콘텐츠 책임자',
      addressLabel: '주소',
      paysValue: '스위스',
      ideLabel: 'IDE 번호',
      emailLabel: '연락처',
      vatNote: '발행인은 부가가치세(VAT) 납세 의무자가 아닙니다.',
    },
    hosting: {
      eyebrow: '02 — 인프라',
      title: '호스팅',
      intro:
        'vellumpdf.ch 사이트는 Vercel Inc.(340 S Lemon Ave #4133, Walnut, CA 91789, 미국)가 호스팅합니다.',
      scopeNote:
        'Vercel에는 사이트의 파일(코드, 페이지, 이미지)만 호스팅됩니다. 사용자가 불러온 문서는 그곳을 거치지 않습니다. PDF 처리는 전적으로 브라우저에서 이루어지며, 호스팅 업체의 서버를 포함하여 어떤 서버로도 전송되지 않습니다.',
    },
    ip: {
      eyebrow: '03 — 지적 재산권',
      title: '지적 재산권',
      body: '발행인은 VellumPDF의 소스 코드를 GNU AGPL 버전 3 라이선스로 공개하며, 이 코드의 사용, 수정, 재배포에는 해당 라이선스가 적용됩니다. 저작권은 발행인이 보유하며, 상용 라이선스로도 제공할 수 있습니다. 「VellumPDF」라는 이름과 사이트의 시각적 정체성은 발행인의 재산이며 AGPL 라이선스의 적용을 받지 않습니다.',
      librariesNote:
        '일부 도구는 pdf-lib, pdf.js, qpdf, Tesseract 등 오픈 소스 라이브러리를 기반으로 하며, 각 라이브러리는 자체 라이선스를 따릅니다.',
      userDocsNote:
        '도구로 처리하는 문서는 전적으로 사용자의 것으로 남습니다. 발행인은 사용자의 파일에 대한 어떠한 권리도 취득하지 않습니다.',
    },
    data: {
      eyebrow: '04 — 데이터',
      title: '데이터 처리',
      body: '이 사이트의 도구로 처리하는 문서는 브라우저 밖으로 나가지 않습니다. 어떤 도구를 사용하든 서버로 전송되거나 발행인이 보관하지 않습니다.',
      linkLabel: '개인정보 보호 페이지에서 더 알아보기',
    },
    payments: {
      eyebrow: '05 — 결제',
      title: '결제',
      body: '이 사이트에서 이루어지는 결제는 Stripe Payments Europe, Limited(아일랜드)가 처리합니다. 발행인은 은행 카드 번호와 그에 관련된 데이터를 어떤 시점에도 보거나 보관하지 않습니다. Cabinet 라이선스에서는 Stripe가 판매자로서 결제 시점에 가격에 스위스 VAT 8.1 %를 더해 납부합니다. VAT 납세 의무자가 아닌 발행인은 직접 어떤 세금도 청구하지 않습니다. 라이선스 판매는 일반 약관을 따릅니다.',
      termsLinkLabel: '일반 약관 읽기',
    },
    liability: {
      eyebrow: '06 — 책임',
      title: '책임의 제한',
      siteBody:
        '발행인은 이 사이트의 콘텐츠에 최대한의 주의를 기울입니다. 그러나 게시된 정보의 정확성, 완전성, 최신성을 보증하지 않으며, 스위스법이 허용하는 범위에서 사이트에 접속하거나 이용하거나 접속하지 못하여 발생한 손해에 대한 일체의 책임을 지지 않습니다. 사이트의 콘텐츠는 법률 자문이 아닙니다.',
      linksBody:
        '이 사이트에는 제3자 사이트로 연결되는 링크가 있을 수 있습니다. 링크는 정보 제공 목적으로 제공되며, 발행인은 해당 사이트의 콘텐츠에 어떠한 영향력도 없고 그에 대한 책임도 지지 않습니다. 해당 사이트의 이용은 사용자 본인의 책임으로 이루어집니다.',
    },
    law: {
      eyebrow: '07 — 준거법',
      title: '준거법',
      body: '이 사이트와 그 이용은 스위스법의 적용을 받습니다. 재판관할은 제네바이며, 스위스법이 규정하는 강행적 재판관할은 그대로 유지됩니다.',
    },
    versionNote: '2026년 12월 26일 버전.',
  },
  ru: {
    badge: 'Правовая информация',
    title: 'Правовая информация',
    subtitle:
      'Следующие сведения идентифицируют издателя этого сайта в соответствии с обязательными требованиями законодательства Швейцарии.',
    publisher: {
      eyebrow: '01 — Идентификация',
      title: 'Издатель сайта',
      companyLabel: 'Наименование',
      formeLabel: 'Организационно-правовая форма',
      formeValue: 'Индивидуальное предприятие',
      ownerLabel: 'Владелец',
      responsableLabel: 'Ответственный за содержание',
      addressLabel: 'Адрес',
      paysValue: 'Швейцария',
      ideLabel: 'Номер IDE',
      emailLabel: 'Контакт',
      vatNote: 'Издатель не является плательщиком налога на добавленную стоимость (НДС).',
    },
    hosting: {
      eyebrow: '02 — Инфраструктура',
      title: 'Хостинг',
      intro:
        'Сайт vellumpdf.ch размещён у Vercel Inc., 340 S Lemon Ave #4133, Walnut, CA 91789, США.',
      scopeNote:
        'У Vercel размещены только файлы сайта (код, страницы, изображения). Ни один документ, загруженный пользователем, через него не проходит: обработка PDF полностью происходит в браузере, без какой-либо отправки на сервер, в том числе на сервер хостинг-провайдера.',
    },
    ip: {
      eyebrow: '03 — Интеллектуальная собственность',
      title: 'Интеллектуальная собственность',
      body: 'Издатель публикует исходный код VellumPDF по лицензии GNU AGPL версии 3, которая регулирует использование, изменение и распространение этого кода. Он сохраняет авторские права и может также предоставлять код по коммерческой лицензии. Название «VellumPDF» и визуальная идентичность сайта остаются его собственностью, и лицензия AGPL на них не распространяется.',
      librariesNote:
        'Некоторые инструменты опираются на библиотеки с открытым исходным кодом — pdf-lib, pdf.js, qpdf и Tesseract, — каждая из которых по-прежнему регулируется собственной лицензией.',
      userDocsNote:
        'Документы, которые вы обрабатываете с помощью инструментов, полностью остаются вашими: издатель не приобретает никаких прав на ваши файлы.',
    },
    data: {
      eyebrow: '04 — Данные',
      title: 'Обработка данных',
      body: 'Документы, обрабатываемые с помощью инструментов этого сайта, никогда не покидают ваш браузер: они не передаются на сервер и не хранятся издателем, каким бы инструментом вы ни пользовались.',
      linkLabel: 'Подробнее на странице «Конфиденциальность»',
    },
    payments: {
      eyebrow: '05 — Платежи',
      title: 'Платежи',
      body: 'Платежи, совершаемые на этом сайте, обрабатываются Stripe Payments Europe, Limited (Ирландия). Издатель ни в какой момент не видит и не хранит номер банковской карты или связанные с ним данные. В случае лицензии Cabinet Stripe выступает как продавец: он добавляет к цене швейцарский НДС в размере 8,1 % в момент оплаты и перечисляет его; издатель, не являющийся плательщиком НДС, не выставляет никакого НДС за свой счёт. Продажа лицензии регулируется общими условиями.',
      termsLinkLabel: 'Прочитать общие условия',
    },
    liability: {
      eyebrow: '06 — Ответственность',
      title: 'Ограничение ответственности',
      siteBody:
        'Издатель уделяет содержанию этого сайта максимум внимания. Тем не менее он не гарантирует ни точности, ни полноты, ни актуальности опубликованной информации и в пределах швейцарского права снимает с себя всякую ответственность за ущерб, который может возникнуть в результате доступа к сайту, его использования или невозможности получить к нему доступ. Содержание сайта не является юридической консультацией.',
      linksBody:
        'Этот сайт может содержать ссылки на сторонние сайты. Они предоставляются в информационных целях: издатель не влияет на их содержание и не несёт за него никакой ответственности. Доступ к этим сайтам осуществляется на ваш собственный риск.',
    },
    law: {
      eyebrow: '07 — Применимое право',
      title: 'Применимое право',
      body: 'Настоящий сайт и его использование подчиняются швейцарскому праву. Место рассмотрения споров — Женева, с оговоркой об обязательной подсудности, предусмотренной швейцарским правом.',
    },
    versionNote: 'Редакция от 26 декабря 2026 года.',
  },
  zh: {
    badge: '法律声明',
    title: '法律声明',
    subtitle:
      '以下信息依据瑞士适用的法律义务，标明本网站出版方的身份。',
    publisher: {
      eyebrow: '01——身份',
      title: '网站出版方',
      companyLabel: '公司名称',
      formeLabel: '法律形式',
      formeValue: '个体企业',
      ownerLabel: '所有者',
      responsableLabel: '内容负责人',
      addressLabel: '地址',
      paysValue: '瑞士',
      ideLabel: 'IDE 编号（瑞士企业识别号）',
      emailLabel: '联系方式',
      vatNote: '出版方不属于增值税（TVA）纳税人。',
    },
    hosting: {
      eyebrow: '02——基础设施',
      title: '托管',
      intro:
        '网站 vellumpdf.ch 由 Vercel Inc. 托管，地址：340 S Lemon Ave #4133, Walnut, CA 91789，美国。',
      scopeNote:
        '只有网站的文件（代码、页面、图片）托管在 Vercel。用户放入的任何文档都不会经过那里：PDF 的处理完全在浏览器中进行，不会向任何服务器发送，包括托管商的服务器。',
    },
    ip: {
      eyebrow: '03——知识产权',
      title: '知识产权',
      body: '出版方以 GNU AGPL 第 3 版许可证发布 VellumPDF 的源代码，该许可证规范此代码的使用、修改和再分发。出版方保留著作权，也可以以商业许可证提供该代码。“VellumPDF”这一名称和网站的视觉形象仍然是出版方的财产，不在 AGPL 许可证的范围内。',
      librariesNote:
        '部分工具依托开源库——pdf-lib、pdf.js、qpdf 和 Tesseract——它们各自仍受其自身许可证的约束。',
      userDocsNote:
        '您用这些工具处理的文档，始终完全属于您：出版方不会取得对您文件的任何权利。',
    },
    data: {
      eyebrow: '04——数据',
      title: '数据处理',
      body: '用本网站的工具处理的文档，绝不会离开您的浏览器：无论使用哪个工具，它们都不会被传输到服务器，也不会被出版方保存。',
      linkLabel: '请在隐私页面了解更多',
    },
    payments: {
      eyebrow: '05——付款',
      title: '付款',
      body: '在本网站上完成的付款，由 Stripe Payments Europe, Limited（爱尔兰）处理。出版方在任何时候都不会看到，也不会保存银行卡号或与之相关的数据。对于 Cabinet 许可证，Stripe 以卖方身份出现：它会在付款时在价格之外加收 8.1% 的瑞士增值税并代为缴纳；出版方不属于纳税人，不会为自己开具任何增值税。许可证的销售受使用条款约束。',
      termsLinkLabel: '阅读使用条款',
    },
    liability: {
      eyebrow: '06——责任',
      title: '责任限制',
      siteBody:
        '出版方对本网站的内容十分用心。但对于所发布信息的准确性、完整性和时效性，出版方不作任何保证，并在瑞士法律允许的范围内，对因访问、使用本网站或无法访问本网站而造成的损害不承担任何责任。本网站的内容不构成法律意见。',
      linksBody:
        '本网站可能包含指向第三方网站的链接。这些链接仅供参考：出版方对其内容没有任何影响，也不承担任何责任。访问这些网站的风险由您自行承担。',
    },
    law: {
      eyebrow: '07——适用法律',
      title: '适用法律',
      body: '本网站及其使用均适用瑞士法律。管辖地为日内瓦，但瑞士法律规定的强制性管辖地除外。',
    },
    versionNote: '版本日期：2026 年 12 月 26 日。',
  },
  pl: {
    badge: 'Nota prawna',
    title: 'Nota prawna',
    subtitle:
      'Poniższe informacje identyfikują wydawcę tej strony, zgodnie z obowiązkami prawnymi obowiązującymi w Szwajcarii.',
    publisher: {
      eyebrow: '01 — Tożsamość',
      title: 'Wydawca strony',
      companyLabel: 'Nazwa firmy',
      formeLabel: 'Forma prawna',
      formeValue: 'Jednoosobowa działalność gospodarcza',
      ownerLabel: 'Właściciel',
      responsableLabel: 'Odpowiedzialny za treść',
      addressLabel: 'Adres',
      paysValue: 'Szwajcaria',
      ideLabel: 'Numer IDE',
      emailLabel: 'Kontakt',
      vatNote: 'Wydawca nie podlega podatkowi od wartości dodanej (VAT).',
    },
    hosting: {
      eyebrow: '02 — Infrastruktura',
      title: 'Hosting',
      intro:
        'Strona vellumpdf.ch jest hostowana przez Vercel Inc., 340 S Lemon Ave #4133, Walnut, CA 91789, Stany Zjednoczone.',
      scopeNote:
        'Na Vercel hostowane są wyłącznie pliki strony (kod, strony, obrazy). Żaden dokument wgrywany przez użytkowniczkę lub użytkownika tamtędy nie przechodzi: przetwarzanie plików PDF odbywa się całkowicie w przeglądarce, bez żadnej wysyłki na serwer, w tym serwer dostawcy hostingu.',
    },
    ip: {
      eyebrow: '03 — Własność intelektualna',
      title: 'Własność intelektualna',
      body: 'Wydawca publikuje kod źródłowy VellumPDF na licencji GNU AGPL w wersji 3, która reguluje używanie, modyfikowanie i rozpowszechnianie tego kodu. Zachowuje prawa autorskie i może również udostępniać kod na licencji komercyjnej. Nazwa „VellumPDF” oraz identyfikacja wizualna strony pozostają jego własnością i nie są objęte licencją AGPL.',
      librariesNote:
        'Niektóre narzędzia opierają się na bibliotekach open source — pdf-lib, pdf.js, qpdf i Tesseract — każda podlegająca własnej licencji.',
      userDocsNote:
        'Dokumenty, które przetwarzasz za pomocą narzędzi, pozostają całkowicie Twoje: wydawca nie nabywa żadnych praw do Twoich plików.',
    },
    data: {
      eyebrow: '04 — Dane',
      title: 'Przetwarzanie danych',
      body: 'Dokumenty przetwarzane za pomocą narzędzi tej strony nigdy nie opuszczają Twojej przeglądarki: nie są przekazywane na serwer ani przechowywane przez wydawcę, niezależnie od użytego narzędzia.',
      linkLabel: 'Dowiedz się więcej na stronie Prywatność',
    },
    payments: {
      eyebrow: '05 — Płatności',
      title: 'Płatności',
      body: 'Płatności dokonywane na tej stronie są przetwarzane przez Stripe Payments Europe, Limited (Irlandia). Wydawca nigdy nie widzi ani nie przechowuje numeru karty bankowej ani powiązanych z nim danych. W przypadku licencji Cabinet Stripe działa jako sprzedawca: dolicza do ceny szwajcarski VAT w wysokości 8,1% w momencie płatności i go odprowadza; wydawca, niepodlegający VAT, nie pobiera żadnego podatku we własnym zakresie. Sprzedaż licencji podlega ogólnym warunkom.',
      termsLinkLabel: 'Przeczytaj ogólne warunki',
    },
    liability: {
      eyebrow: '06 — Odpowiedzialność',
      title: 'Ograniczenie odpowiedzialności',
      siteBody:
        'Wydawca poświęca maksymalną staranność treści tej strony. Nie gwarantuje jednak dokładności, kompletności ani aktualności publikowanych informacji i, w granicach prawa szwajcarskiego, odrzuca wszelką odpowiedzialność za szkody wynikające z dostępu do strony, jej użytkowania lub niemożności dostępu do niej. Treść strony nie stanowi porady prawnej.',
      linksBody:
        'Ta strona może zawierać linki do stron osób trzecich. Są one podane informacyjnie: wydawca nie ma żadnego wpływu na ich treść i nie ponosi za nią żadnej odpowiedzialności. Dostęp do tych stron następuje na Twoją własną odpowiedzialność.',
    },
    law: {
      eyebrow: '07 — Prawo właściwe',
      title: 'Prawo właściwe',
      body: 'Niniejsza strona i jej użytkowanie podlegają prawu szwajcarskiemu. Sądem właściwym jest Genewa, z zastrzeżeniem obowiązkowych sądów przewidzianych przez prawo szwajcarskie.',
    },
    versionNote: 'Wersja z 26 grudnia 2026.',
  },
  tr: {
    badge: 'Yasal bilgiler',
    title: 'Yasal bilgiler',
    subtitle:
      'Aşağıdaki bilgiler, İsviçre’de geçerli yasal yükümlülüklere uygun olarak bu sitenin yayıncısını tanımlar.',
    publisher: {
      eyebrow: '01 — Kimlik',
      title: 'Sitenin yayıncısı',
      companyLabel: 'Ticaret unvanı',
      formeLabel: 'Hukuki şekil',
      formeValue: 'Şahıs işletmesi',
      ownerLabel: 'Sahibi',
      responsableLabel: 'İçerikten sorumlu',
      addressLabel: 'Adres',
      paysValue: 'İsviçre',
      ideLabel: 'İşletme numarası',
      emailLabel: 'İletişim',
      vatNote: 'Yayıncı katma değer vergisine (KDV) tabi değildir.',
    },
    hosting: {
      eyebrow: '02 — Altyapı',
      title: 'Barındırma',
      intro:
        'vellumpdf.ch sitesi, Vercel Inc., 340 S Lemon Ave #4133, Walnut, CA 91789, Amerika Birleşik Devletleri tarafından barındırılmaktadır.',
      scopeNote:
        'Vercel’de yalnızca sitenin dosyaları (kod, sayfalar, görseller) barındırılır. Bir kullanıcı tarafından yüklenen hiçbir belge oradan geçmez: PDF işleme tamamen tarayıcıda gerçekleşir, barındırma sağlayıcısı dahil hiçbir sunucuya gönderim yapılmaz.',
    },
    ip: {
      eyebrow: '03 — Fikri mülkiyet',
      title: 'Fikri mülkiyet',
      body: 'Yayıncı, VellumPDF’in kaynak kodunu GNU AGPL sürüm 3 lisansıyla yayımlar; bu kodun kullanımı, değiştirilmesi ve yeniden dağıtılması bu lisansa tabidir. Telif hakları yayıncıda kalır ve yayıncı kodu ticari bir lisansla da sunabilir. «VellumPDF» adı ve sitenin görsel kimliği yayıncının mülkiyetinde kalır ve AGPL lisansının kapsamında değildir.',
      librariesNote:
        'Bazı araçlar açık kaynak kütüphanelere dayanır — pdf-lib, pdf.js, qpdf ve Tesseract — her biri kendi lisansına tabidir.',
      userDocsNote:
        'Araçlarla işlediğiniz belgeler tamamen sizin kalır: yayıncı dosyalarınız üzerinde hiçbir hak elde etmez.',
    },
    data: {
      eyebrow: '04 — Veriler',
      title: 'Veri işleme',
      body: 'Bu sitenin araçlarıyla işlenen belgeler tarayıcınızdan asla çıkmaz: hangi araç kullanılırsa kullanılsın, bir sunucuya iletilmez veya yayıncı tarafından saklanmaz.',
      linkLabel: 'Gizlilik sayfasında daha fazla bilgi edinin',
    },
    payments: {
      eyebrow: '05 — Ödemeler',
      title: 'Ödemeler',
      body: 'Bu sitede yapılan ödemeler Stripe Payments Europe, Limited (İrlanda) tarafından işlenir. Yayıncı, banka kartı numarasını veya ona bağlı verileri hiçbir zaman görmez veya saklamaz. Cabinet lisansı için Stripe satıcı olarak hareket eder: ödeme sırasında fiyata %8,1 İsviçre KDV’sini ekler ve aktarır; KDV’ye tabi olmayan yayıncı ise kendi adına hiçbir vergi almaz. Lisansın satışı genel şartlara tabidir.',
      termsLinkLabel: 'Genel şartları okuyun',
    },
    liability: {
      eyebrow: '06 — Sorumluluk',
      title: 'Sorumluluk sınırlaması',
      siteBody:
        'Yayıncı, bu sitenin içeriğine azami özeni gösterir. Ancak yayımlanan bilgilerin doğruluğunu, eksiksizliğini veya güncelliğini garanti etmez ve İsviçre hukukunun izin verdiği ölçüde, siteye erişimden, kullanımından veya erişilememesinden kaynaklanan zararlar için her türlü sorumluluğu reddeder. Sitenin içeriği hukuki danışmanlık oluşturmaz.',
      linksBody:
        'Bu site üçüncü taraf sitelere bağlantılar içerebilir. Bunlar yalnızca bilgilendirme amacıyla sunulur: yayıncı bunların içeriği üzerinde hiçbir etkiye sahip değildir ve bunun için hiçbir sorumluluk üstlenmez. Bu sitelere erişim kendi sorumluluğunuzdadır.',
    },
    law: {
      eyebrow: '07 — Uygulanacak hukuk',
      title: 'Uygulanacak hukuk',
      body: 'Bu site ve kullanımı İsviçre hukukuna tabidir. Yetkili mahkeme, İsviçre hukukunun öngördüğü zorunlu yetki alanları saklı kalmak kaydıyla, Cenevre’dir.',
    },
    versionNote: '26 Aralık 2026 sürümü.',
  },
  id: {
    badge: 'Pemberitahuan hukum',
    title: 'Pemberitahuan hukum',
    subtitle:
      'Informasi berikut mengidentifikasi penerbit situs ini, sesuai kewajiban hukum yang berlaku di Swiss.',
    publisher: {
      eyebrow: '01 — Identitas',
      title: 'Penerbit situs',
      companyLabel: 'Nama usaha',
      formeLabel: 'Bentuk hukum',
      formeValue: 'Usaha perseorangan',
      ownerLabel: 'Pemilik',
      responsableLabel: 'Penanggung jawab isi',
      addressLabel: 'Alamat',
      paysValue: 'Swiss',
      ideLabel: 'Nomor IDE',
      emailLabel: 'Kontak',
      vatNote: 'Penerbit tidak dikenakan pajak pertambahan nilai (PPN).',
    },
    hosting: {
      eyebrow: '02 — Infrastruktur',
      title: 'Hosting',
      intro:
        'Situs vellumpdf.ch dihosting oleh Vercel Inc., 340 S Lemon Ave #4133, Walnut, CA 91789, Amerika Serikat.',
      scopeNote:
        'Hanya berkas situs (kode, halaman, gambar) yang dihosting di Vercel. Tidak ada dokumen yang diunggah pengguna yang melewati sana: pemrosesan PDF berlangsung sepenuhnya di peramban, tanpa pengiriman apa pun ke server, termasuk server penyedia hosting.',
    },
    ip: {
      eyebrow: '03 — Kekayaan intelektual',
      title: 'Kekayaan intelektual',
      body: 'Penerbit merilis kode sumber VellumPDF di bawah lisensi GNU AGPL versi 3, yang mengatur penggunaan, modifikasi, dan distribusi ulang kode tersebut. Penerbit tetap memegang hak cipta dan juga dapat menawarkan kode tersebut dengan lisensi komersial. Nama «VellumPDF» dan identitas visual situs tetap menjadi milik penerbit dan tidak dicakup oleh lisensi AGPL.',
      librariesNote:
        'Beberapa alat bergantung pada pustaka sumber terbuka — pdf-lib, pdf.js, qpdf, dan Tesseract — masing-masing tunduk pada lisensinya sendiri.',
      userDocsNote:
        'Dokumen yang Anda proses dengan alat-alat ini sepenuhnya tetap milik Anda: penerbit tidak memperoleh hak apa pun atas berkas Anda.',
    },
    data: {
      eyebrow: '04 — Data',
      title: 'Pemrosesan data',
      body: 'Dokumen yang diproses dengan alat di situs ini tidak pernah meninggalkan peramban Anda: dokumen itu tidak dikirim ke server maupun disimpan oleh penerbit, apa pun alat yang digunakan.',
      linkLabel: 'Pelajari lebih lanjut di halaman Privasi',
    },
    payments: {
      eyebrow: '05 — Pembayaran',
      title: 'Pembayaran',
      body: 'Pembayaran yang dilakukan di situs ini diproses oleh Stripe Payments Europe, Limited (Irlandia). Penerbit tidak pernah melihat maupun menyimpan nomor kartu bank atau data yang terkait dengannya. Untuk lisensi Cabinet, Stripe bertindak sebagai penjual: menambahkan PPN Swiss sebesar 8,1 % ke harga saat pembayaran dan menyetorkannya; penerbit, yang tidak dikenakan PPN, tidak memungut pajak apa pun secara terpisah. Penjualan lisensi tunduk pada syarat dan ketentuan umum.',
      termsLinkLabel: 'Baca syarat dan ketentuan umum',
    },
    liability: {
      eyebrow: '06 — Tanggung jawab',
      title: 'Pembatasan tanggung jawab',
      siteBody:
        'Penerbit mencurahkan perhatian maksimal pada isi situs ini. Namun, penerbit tidak menjamin keakuratan, kelengkapan, maupun kemutakhiran informasi yang dipublikasikan, dan menolak, sejauh diizinkan oleh hukum Swiss, segala tanggung jawab atas kerugian yang timbul dari akses ke situs, penggunaannya, atau ketidakmampuan mengaksesnya. Isi situs ini bukan merupakan nasihat hukum.',
      linksBody:
        'Situs ini dapat memuat tautan ke situs pihak ketiga. Tautan itu disediakan sebagai informasi: penerbit tidak memiliki pengaruh apa pun atas isinya dan tidak memikul tanggung jawab apa pun atasnya. Akses ke situs-situs tersebut dilakukan atas tanggung jawab Anda sendiri.',
    },
    law: {
      eyebrow: '07 — Hukum yang berlaku',
      title: 'Hukum yang berlaku',
      body: 'Situs ini dan penggunaannya tunduk pada hukum Swiss. Yurisdiksi adalah Jenewa, kecuali yurisdiksi wajib yang ditetapkan oleh hukum Swiss.',
    },
    versionNote: 'Versi 26 Desember 2026.',
  },
  nl: {
    badge: 'Colofon',
    title: 'Colofon',
    subtitle:
      'De volgende informatie identificeert de uitgever van deze site, conform de wettelijke verplichtingen die in Zwitserland van toepassing zijn.',
    publisher: {
      eyebrow: '01 — Identiteit',
      title: 'Uitgever van de site',
      companyLabel: 'Bedrijfsnaam',
      formeLabel: 'Rechtsvorm',
      formeValue: 'Eenmanszaak',
      ownerLabel: 'Eigenaar',
      responsableLabel: 'Verantwoordelijke voor de inhoud',
      addressLabel: 'Adres',
      paysValue: 'Zwitserland',
      ideLabel: 'IDE-nummer',
      emailLabel: 'Contact',
      vatNote: 'De uitgever is niet onderworpen aan de belasting over de toegevoegde waarde (btw).',
    },
    hosting: {
      eyebrow: '02 — Infrastructuur',
      title: 'Hosting',
      intro:
        'De site vellumpdf.ch wordt gehost door Vercel Inc., 340 S Lemon Ave #4133, Walnut, CA 91789, Verenigde Staten.',
      scopeNote:
        'Bij Vercel worden alleen de bestanden van de site gehost (code, pagina’s, afbeeldingen). Geen enkel document dat door een gebruikster of gebruiker wordt geüpload, passeert daar: de verwerking van de PDF’s vindt volledig in de browser plaats, zonder enige verzending naar een server, ook niet naar die van de hostingprovider.',
    },
    ip: {
      eyebrow: '03 — Intellectuele eigendom',
      title: 'Intellectuele eigendom',
      body: 'De uitgever publiceert de broncode van VellumPDF onder de licentie GNU AGPL, versie 3, die het gebruik, de wijziging en de verspreiding van die code regelt. De uitgever behoudt het auteursrecht en kan de code ook onder een commerciële licentie aanbieden. De naam «VellumPDF» en de visuele identiteit van de site blijven eigendom van de uitgever en vallen niet onder de AGPL.',
      librariesNote:
        'Sommige tools steunen op opensourcebibliotheken — pdf-lib, pdf.js, qpdf en Tesseract — elk onderworpen aan hun eigen licentie.',
      userDocsNote:
        'De documenten die u met de tools verwerkt, blijven volledig van u: de uitgever verwerft geen enkel recht op uw bestanden.',
    },
    data: {
      eyebrow: '04 — Gegevens',
      title: 'Gegevensverwerking',
      body: 'De documenten die met de tools van deze site worden verwerkt, verlaten nooit uw browser: ze worden niet naar een server verzonden, noch door de uitgever bewaard, ongeacht welke tool wordt gebruikt.',
      linkLabel: 'Meer weten op de pagina Privacy',
    },
    payments: {
      eyebrow: '05 — Betalingen',
      title: 'Betalingen',
      body: 'De betalingen op deze site worden verwerkt door Stripe Payments Europe, Limited (Ierland). De uitgever ziet of bewaart op geen enkel moment het bankkaartnummer of de bijbehorende gegevens. Voor de Cabinet-licentie treedt Stripe op als verkoper: zij voegt op het moment van betaling de Zwitserse btw van 8,1 % toe aan de prijs en draagt deze af; de uitgever, niet onderworpen aan de btw, berekent zelf geen belasting. De verkoop van de licentie wordt geregeld door de algemene voorwaarden.',
      termsLinkLabel: 'Lees de algemene voorwaarden',
    },
    liability: {
      eyebrow: '06 — Aansprakelijkheid',
      title: 'Beperking van aansprakelijkheid',
      siteBody:
        'De uitgever besteedt de grootst mogelijke zorg aan de inhoud van deze site. Hij garandeert echter niet de juistheid, volledigheid of actualiteit van de gepubliceerde informatie, en wijst, binnen de grenzen van het Zwitserse recht, elke aansprakelijkheid af voor schade die voortvloeit uit de toegang tot de site, het gebruik ervan of de onmogelijkheid om er toegang toe te krijgen. De inhoud van de site vormt geen juridisch advies.',
      linksBody:
        'Deze site kan links naar sites van derden bevatten. Deze worden ter informatie verstrekt: de uitgever heeft geen enkele invloed op de inhoud ervan en aanvaardt daarvoor geen enkele aansprakelijkheid. De toegang tot deze sites gebeurt op eigen verantwoordelijkheid.',
    },
    law: {
      eyebrow: '07 — Toepasselijk recht',
      title: 'Toepasselijk recht',
      body: 'Deze site en het gebruik ervan zijn onderworpen aan Zwitsers recht. De bevoegde rechtbank is Genève, onder voorbehoud van de dwingende bevoegdheden waarin het Zwitserse recht voorziet.',
    },
    versionNote: 'Versie van 26 december 2026.',
  },
  vi: {
    badge: 'Thông tin pháp lý',
    title: 'Thông tin pháp lý',
    subtitle:
      'Thông tin dưới đây xác định đơn vị xuất bản trang web này, theo đúng các nghĩa vụ pháp lý áp dụng tại Thụy Sĩ.',
    publisher: {
      eyebrow: '01 — Danh tính',
      title: 'Đơn vị xuất bản trang web',
      companyLabel: 'Tên công ty',
      formeLabel: 'Hình thức pháp lý',
      formeValue: 'Doanh nghiệp cá thể',
      ownerLabel: 'Chủ sở hữu',
      responsableLabel: 'Người chịu trách nhiệm nội dung',
      addressLabel: 'Địa chỉ',
      paysValue: 'Thụy Sĩ',
      ideLabel: 'Số IDE',
      emailLabel: 'Liên hệ',
      vatNote: 'Đơn vị xuất bản không thuộc diện chịu thuế giá trị gia tăng (VAT).',
    },
    hosting: {
      eyebrow: '02 — Hạ tầng',
      title: 'Lưu trữ',
      intro:
        'Trang web vellumpdf.ch được lưu trữ bởi Vercel Inc., 340 S Lemon Ave #4133, Walnut, CA 91789, Hoa Kỳ.',
      scopeNote:
        'Chỉ các tệp của trang web (mã nguồn, trang, hình ảnh) được lưu trữ trên Vercel. Không tài liệu nào do người dùng tải lên đi qua đó: việc xử lý PDF diễn ra hoàn toàn trong trình duyệt, không có bất kỳ gửi dữ liệu nào đến máy chủ, kể cả máy chủ của nhà cung cấp lưu trữ.',
    },
    ip: {
      eyebrow: '03 — Sở hữu trí tuệ',
      title: 'Sở hữu trí tuệ',
      body: 'Đơn vị xuất bản công bố mã nguồn của VellumPDF theo giấy phép GNU AGPL, phiên bản 3; giấy phép này điều chỉnh việc sử dụng, sửa đổi và phân phối lại mã nguồn đó. Đơn vị xuất bản giữ bản quyền và cũng có thể cung cấp mã nguồn theo giấy phép thương mại. Tên gọi « VellumPDF » và bản sắc hình ảnh của trang web vẫn thuộc quyền sở hữu của đơn vị xuất bản và không thuộc phạm vi của giấy phép AGPL.',
      librariesNote:
        'Một số công cụ dựa trên các thư viện mã nguồn mở — pdf-lib, pdf.js, qpdf và Tesseract — mỗi thư viện tuân theo giấy phép riêng của mình.',
      userDocsNote:
        'Các tài liệu bạn xử lý bằng các công cụ vẫn hoàn toàn thuộc về bạn: đơn vị xuất bản không giành bất kỳ quyền nào đối với tệp của bạn.',
    },
    data: {
      eyebrow: '04 — Dữ liệu',
      title: 'Xử lý dữ liệu',
      body: 'Các tài liệu được xử lý bằng công cụ của trang web này không bao giờ rời khỏi trình duyệt của bạn: chúng không được gửi đến máy chủ cũng không được đơn vị xuất bản lưu giữ, dù dùng công cụ nào.',
      linkLabel: 'Tìm hiểu thêm tại trang Quyền riêng tư',
    },
    payments: {
      eyebrow: '05 — Thanh toán',
      title: 'Thanh toán',
      body: 'Các khoản thanh toán trên trang web này được xử lý bởi Stripe Payments Europe, Limited (Ireland). Đơn vị xuất bản không bao giờ thấy hay lưu giữ số thẻ ngân hàng hoặc dữ liệu liên quan. Đối với giấy phép Cabinet, Stripe đóng vai trò người bán: Stripe cộng thêm thuế VAT Thụy Sĩ 8,1 % vào giá khi thanh toán và nộp lại khoản thuế đó; đơn vị xuất bản, không thuộc diện chịu VAT, không tính bất kỳ khoản VAT nào cho riêng mình. Việc bán giấy phép tuân theo điều khoản chung.',
      termsLinkLabel: 'Đọc điều khoản chung',
    },
    liability: {
      eyebrow: '06 — Trách nhiệm',
      title: 'Giới hạn trách nhiệm',
      siteBody:
        'Đơn vị xuất bản chăm chút tối đa cho nội dung của trang web này. Tuy nhiên, đơn vị này không đảm bảo tính chính xác, đầy đủ hay cập nhật của thông tin được công bố, và trong giới hạn pháp luật Thụy Sĩ cho phép, từ chối mọi trách nhiệm đối với thiệt hại phát sinh từ việc truy cập, sử dụng trang web hoặc không thể truy cập được. Nội dung trang web không phải là tư vấn pháp lý.',
      linksBody:
        'Trang web này có thể chứa liên kết đến các trang web của bên thứ ba. Các liên kết được cung cấp chỉ mang tính thông tin: đơn vị xuất bản không có ảnh hưởng gì đến nội dung của các trang đó và không chịu trách nhiệm gì về chúng. Bạn tự chịu trách nhiệm khi truy cập các trang web đó.',
    },
    law: {
      eyebrow: '07 — Luật áp dụng',
      title: 'Luật áp dụng',
      body: 'Trang web này và việc sử dụng nó tuân theo pháp luật Thụy Sĩ. Tòa án có thẩm quyền là Genève, trừ những trường hợp thẩm quyền bắt buộc khác theo pháp luật Thụy Sĩ.',
    },
    versionNote: 'Phiên bản ngày 26 tháng 12 năm 2026.',
  },
}

export default function LegalNotice() {
  const { pathname } = useLocation()
  const lang = langFromPath(pathname)
  const t = COPY[lang]

  const publisherRows = [
    { icon: Building2, label: t.publisher.companyLabel, value: EDITEUR.raisonSociale },
    { icon: Scale, label: t.publisher.formeLabel, value: t.publisher.formeValue },
    { icon: User, label: t.publisher.ownerLabel, value: EDITEUR.proprietaire },
    { icon: UserCheck, label: t.publisher.responsableLabel, value: EDITEUR.proprietaire },
    {
      icon: MapPin,
      label: t.publisher.addressLabel,
      value: `${EDITEUR.rue}, ${EDITEUR.codePostal} ${EDITEUR.ville}, ${t.publisher.paysValue}`,
    },
    // Ligne IDE : n'apparaît que lorsque EDITEUR.ide (src/lib/commerce.ts)
    // contient le numéro « CHE-xxx.xxx.xxx » ; vide = aucune ligne.
    ...(EDITEUR.ide
      ? [{ icon: Fingerprint, label: t.publisher.ideLabel, value: EDITEUR.ide }]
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
          {/* Éditeur du site */}
          <div>
            <SectionEyebrow>{t.publisher.eyebrow}</SectionEyebrow>
            <SectionTitle>{t.publisher.title}</SectionTitle>
            <dl className="mt-6 divide-y divide-ink-900/8 rounded-2xl border-2 border-gold-300/40 bg-white shadow-card">
              {publisherRows.map((row) => (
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
                    {t.publisher.emailLabel}
                  </dt>
                  <dd className="mt-0.5 text-base font-medium text-ink-900">
                    <a href={`mailto:${EDITEUR.email}`} className="hover:text-gold-500">
                      {EDITEUR.email}
                    </a>
                  </dd>
                </div>
              </div>
            </dl>
            <p className="mt-4 text-sm leading-relaxed text-ink-500">{t.publisher.vatNote}</p>
          </div>

          {/* Conception du site : signature de l'agence Visiblement */}
          <div>
            <SectionTitle>{textesVisiblement(lang).conception}</SectionTitle>
            <p className="mt-6 text-base leading-relaxed text-ink-500">
              {textesVisiblement(lang).legal}{' '}
              <a href={VISIBLEMENT_URL} target="_blank" rel="noopener" className="underline underline-offset-4">
                Visiblement
              </a>
              .
            </p>
          </div>

          {/* Hébergement */}
          <div>
            <SectionEyebrow>{t.hosting.eyebrow}</SectionEyebrow>
            <SectionTitle>{t.hosting.title}</SectionTitle>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-ink-500">
              <p className="flex gap-3">
                <Server className="mt-1 size-4 shrink-0 text-gold-500" />
                <span>{t.hosting.intro}</span>
              </p>
              <p>{t.hosting.scopeNote}</p>
            </div>
          </div>

          {/* Propriété intellectuelle */}
          <div>
            <SectionEyebrow>{t.ip.eyebrow}</SectionEyebrow>
            <SectionTitle>{t.ip.title}</SectionTitle>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-ink-500">
              <p className="flex gap-3">
                <Copyright className="mt-1 size-4 shrink-0 text-gold-500" />
                <span>{t.ip.body}</span>
              </p>
              <p>{t.ip.librariesNote}</p>
              <p>{t.ip.userDocsNote}</p>
            </div>
          </div>

          {/* Traitement des données */}
          <div>
            <SectionEyebrow>{t.data.eyebrow}</SectionEyebrow>
            <SectionTitle>{t.data.title}</SectionTitle>
            <div className="mt-6 text-base leading-relaxed text-ink-500">
              <p>{t.data.body}</p>
              <Link
                to={withLang('/confidentialite', lang)}
                className="mt-3 inline-block font-medium text-gold-700 hover:text-gold-600"
              >
                {t.data.linkLabel}
              </Link>
            </div>
          </div>

          {/* Paiements */}
          <div>
            <SectionEyebrow>{t.payments.eyebrow}</SectionEyebrow>
            <SectionTitle>{t.payments.title}</SectionTitle>
            <div className="mt-6 text-base leading-relaxed text-ink-500">
              <p className="flex gap-3">
                <CreditCard className="mt-1 size-4 shrink-0 text-gold-500" />
                <span>{t.payments.body}</span>
              </p>
              <Link
                to={withLang('/conditions', lang)}
                className="mt-3 inline-block font-medium text-gold-700 hover:text-gold-600"
              >
                {t.payments.termsLinkLabel}
              </Link>
            </div>
          </div>

          {/* Limitation de responsabilité */}
          <div>
            <SectionEyebrow>{t.liability.eyebrow}</SectionEyebrow>
            <SectionTitle>{t.liability.title}</SectionTitle>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-ink-500">
              <p className="flex gap-3">
                <Shield className="mt-1 size-4 shrink-0 text-gold-500" />
                <span>{t.liability.siteBody}</span>
              </p>
              <p>{t.liability.linksBody}</p>
            </div>
          </div>

          {/* Droit applicable */}
          <div>
            <SectionEyebrow>{t.law.eyebrow}</SectionEyebrow>
            <SectionTitle>{t.law.title}</SectionTitle>
            <div className="mt-6 text-base leading-relaxed text-ink-500">
              <p className="flex gap-3">
                <Scale className="mt-1 size-4 shrink-0 text-gold-500" />
                <span>{t.law.body}</span>
              </p>
            </div>
          </div>

          {/* Date de la version en vigueur */}
          <p className="text-sm text-ink-500/80">{t.versionNote}</p>
        </div>
      </section>
    </>
  )
}
