import { useState, useEffect } from 'react'
import type { ChangeEvent } from 'react'
import { useLocation } from 'react-router-dom'
import { Building2, ClipboardList, FileCheck2, ShieldCheck } from 'lucide-react'
import { Button, LinkButton, SectionEyebrow, SectionTitle } from '../components/ui'
import { BusyPanel, ErrorNote, ResultPanel, TextField } from '../components/tool-ui'
import type { JobState } from '../components/tool-ui'
import { downloadBlob, savePdf } from '../lib/pdf'
import type { Lang } from '../lib/i18n'
import { langFromPath, withLang } from '../lib/i18n'
import { usePremiumStatus } from '../lib/premium'
import { LicenceActivation } from '../components/LicenceActivation'
import { chargerPdfLib } from '../lib/bibliotheques'
import { creerRedacteur } from '../lib/rapport-pdf'
import {
  buildLicenceAttestationPdf,
  formatDate,
  licenceAttestationFilename,
  todayIso,
} from '../lib/attestation'

// ---------------------------------------------------------------------------
// Contenu multilingue de la page et du PDF généré
// ---------------------------------------------------------------------------

interface AttestationCopy {
  badge: string
  h1Line1: string
  h1Line2: string
  hero: string
  explainEyebrow: string
  explainTitle: string
  explainP1: string
  explainP2: string
  busyMessage: string
  cardTitle: string
  cardSubtitle: string
  errorMessage: string
  orgNameLabel: string
  orgNamePlaceholder: string
  addressLabel: string
  addressOptional: string
  addressPlaceholder: string
  responsableLabel: string
  responsablePlaceholder: string
  fonctionLabel: string
  fonctionPlaceholder: string
  lieuLabel: string
  lieuPlaceholder: string
  dateLabel: string
  generateButton: string
  cabinetEyebrow: string
  cabinetTitle: string
  cabinetText: string
  cabinetCta: string
  cabinetActiveEyebrow: string
  cabinetActiveTitle: (name: string) => string
  cabinetActiveText: string
  cabinetActiveButton: string
  cabinetActiveBusy: string
  cabinetActiveError: string
  pdf: {
    filename: string
    docTitle: string
    docSubject: string
    generatedOn: (date: string) => string
    headings: {
      organisme: string
      objet: string
      nature: string
      destinataires: string
      transferts: string
      duree: string
      verification: string
      limites: string
    }
    texts: {
      objet: string
      nature: string
      destinataires: string
      transferts: string
      duree: string
      verification: string
      limites: string
    }
    fields: {
      nom: string
      adresse: string
      lieu: string
      date: string
      responsable: string
    }
    signature: string
    footer: string
  }
}

const ATTESTATION_COPY: Record<Lang, AttestationCopy> = {
  fr: {
    badge: 'Registre des traitements',
    h1Line1: 'Un registre appelle une réponse.',
    h1Line2: 'La vôtre : nulle part.',
    hero:
      'Tout organisme qui tient un registre de traitement doit pouvoir décrire, pour chaque outil qu’il utilise, où passent les documents qu’il manipule. Avec VellumPDF, la réponse tient en un mot — et cette fiche vous aide à l’écrire noir sur blanc, en quelques secondes.',
    explainEyebrow: 'À quoi sert cette fiche',
    explainTitle: 'Une pièce pour votre dossier, pas un totem.',
    explainP1:
      'Cette fiche décrit, en une page, comment VellumPDF traite vos documents PDF. Une fois complétée avec les informations de votre organisme, elle rejoint le dossier interne qui documente votre registre des traitements — la pièce que l’on sort quand il faut montrer, noir sur blanc, où passent les documents que vous manipulez.',
    explainP2:
      'Elle n’est en revanche ni un conseil juridique, ni une certification délivrée par un tiers, ni un document signé par l’éditeur de VellumPDF : c’est une description technique du fonctionnement de l’outil, que vous complétez et dont vous assumez le contenu au sein de votre organisme.',
    busyMessage: 'Génération de la fiche…',
    cardTitle: 'Renseignez votre organisme',
    cardSubtitle:
      'Ces informations n’apparaissent que sur le PDF généré : elles ne sont ni transmises, ni conservées.',
    errorMessage: 'La génération de la fiche a échoué. Vérifiez les informations saisies et réessayez.',
    orgNameLabel: 'Nom de l’organisation',
    orgNamePlaceholder: 'Étude Dupont & associés',
    addressLabel: 'Adresse',
    addressOptional: '(facultative)',
    addressPlaceholder: 'Rue de l’Exemple 12, 1200 Genève',
    responsableLabel: 'Nom du responsable du traitement',
    responsablePlaceholder: 'Prénom Nom',
    fonctionLabel: 'Fonction',
    fonctionPlaceholder: 'Associé, DPO, responsable administratif…',
    lieuLabel: 'Lieu',
    lieuPlaceholder: 'Genève',
    dateLabel: 'Date',
    generateButton: 'Générer la fiche',
    cabinetEyebrow: 'Pour aller plus loin',
    cabinetTitle: 'Besoin d’une attestation signée par l’éditeur ?',
    cabinetText:
      'Cette fiche décrit le fonctionnement de l’outil ; c’est vous qui la remplissez et l’assumez. La licence VellumPDF Cabinet fournit, elle, une attestation établie et signée par l’éditeur, ainsi qu’une version installable sur votre réseau interne et un support par écrit.',
    cabinetCta: 'Découvrir VellumPDF Cabinet',
    cabinetActiveEyebrow: 'Licence VellumPDF Cabinet active',
    cabinetActiveTitle: (name) => `Votre attestation, au nom de ${name}`,
    cabinetActiveText:
      'Votre licence VellumPDF Cabinet est active : générez en un clic l’attestation de traitement local établie au nom de votre organisation, prête à rejoindre votre registre nLPD ou RGPD.',
    cabinetActiveButton: 'Générer mon attestation (PDF)',
    cabinetActiveBusy: 'Génération de l’attestation…',
    cabinetActiveError: 'La génération de l’attestation a échoué. Réessayez.',
    pdf: {
      filename: 'fiche-traitement-vellumpdf.pdf',
      docTitle: 'Fiche de traitement — utilisation de VellumPDF',
      docSubject: 'Description du traitement des documents PDF au moyen de l’outil VellumPDF',
      generatedOn: (date) =>
        `Document généré localement le ${date} avec l’outil VellumPDF (vellumpdf.ch)`,
      headings: {
        organisme: '1. Organisme',
        objet: '2. Objet',
        nature: '3. Nature du traitement',
        destinataires: '4. Destinataires des données',
        transferts: '5. Transferts hors de Suisse / de l’UE',
        duree: '6. Durée de conservation par l’éditeur',
        verification: '7. Vérification',
        limites: '8. Limites',
      },
      texts: {
        objet: 'Description du traitement des documents PDF au moyen de l’outil VellumPDF.',
        nature:
          'Les opérations proposées par VellumPDF — fusion, découpe, conversion, reconnaissance de texte, caviardage, chiffrement et modification de documents PDF — sont exécutées localement, par le navigateur de l’utilisateur, au moyen d’un code téléchargé depuis le site. Les fichiers traités ne sont à aucun moment transmis à un serveur, ni stockés, ni consultés par l’éditeur de l’outil.',
        destinataires:
          'Aucun. Les documents ne sont transmis à aucun tiers du fait de l’utilisation de VellumPDF.',
        transferts: 'Aucun transfert n’a lieu du fait de l’utilisation de VellumPDF.',
        duree: 'Sans objet : aucun document n’est conservé.',
        verification:
          'Le responsable du traitement peut le constater par lui-même, sans compétence technique particulière : il ouvre l’onglet Réseau (« Network ») des outils de développement de son navigateur pendant qu’une opération est en cours sur un document. Aucune requête contenant ce document ne doit y apparaître.',
        limites:
          'La présente fiche décrit le fonctionnement technique de l’outil VellumPDF ; elle ne constitue ni un conseil juridique, ni une certification délivrée par un tiers. L’appréciation de sa valeur pour le registre des traitements de l’organisme relève du responsable du traitement, qui la complète et en assume le contenu.',
      },
      fields: {
        nom: 'Nom',
        adresse: 'Adresse',
        lieu: 'Lieu',
        date: 'Date',
        responsable: 'Responsable',
      },
      signature: 'Signature : ..........................................',
      footer: 'Document produit localement avec VellumPDF — vellumpdf.ch',
    },
  },
  de: {
    badge: 'Bearbeitungsverzeichnis',
    h1Line1: 'Ein Verzeichnis verlangt eine Antwort.',
    h1Line2: 'Ihre: nirgendwohin.',
    hero:
      'Jede Organisation, die ein Verzeichnis der Bearbeitungstätigkeiten führt, muss für jedes verwendete Werkzeug angeben können, wohin die bearbeiteten Dokumente gelangen. Mit VellumPDF lautet die Antwort in einem einzigen Wort — und dieses Formular hilft Ihnen, sie in wenigen Sekunden schwarz auf weiss festzuhalten.',
    explainEyebrow: 'Wozu dieses Formular dient',
    explainTitle: 'Ein Nachweis für Ihre Akte, kein Feigenblatt.',
    explainP1:
      'Dieses Formular beschreibt auf einer Seite, wie VellumPDF Ihre PDF-Dokumente bearbeitet. Einmal mit den Angaben zu Ihrer Organisation ausgefüllt, wird daraus der Bearbeitungsnachweis, der in Ihre interne Akte zum Verzeichnis der Bearbeitungstätigkeiten aufgenommen wird — das Schriftstück, das Sie hervorholen, wenn Sie schwarz auf weiss zeigen müssen, wohin die von Ihnen bearbeiteten Dokumente gelangen.',
    explainP2:
      'Er ist hingegen weder eine Rechtsberatung noch eine von Dritten ausgestellte Zertifizierung noch ein von VellumPDF unterzeichnetes Dokument: Es handelt sich um eine technische Beschreibung der Funktionsweise des Werkzeugs, die Sie ausfüllen und für deren Inhalt Sie innerhalb Ihrer Organisation die Verantwortung tragen.',
    busyMessage: 'Der Bearbeitungsnachweis wird erstellt…',
    cardTitle: 'Angaben zu Ihrer Organisation',
    cardSubtitle:
      'Diese Angaben erscheinen nur auf dem erzeugten PDF: Sie werden weder übermittelt noch gespeichert.',
    errorMessage:
      'Die Erstellung des Nachweises ist fehlgeschlagen. Prüfen Sie die eingegebenen Angaben und versuchen Sie es erneut.',
    orgNameLabel: 'Name der Organisation',
    orgNamePlaceholder: 'Kanzlei Muster & Partner',
    addressLabel: 'Adresse',
    addressOptional: '(fakultativ)',
    addressPlaceholder: 'Musterstrasse 12, 8001 Zürich',
    responsableLabel: 'Name der verantwortlichen Person',
    responsablePlaceholder: 'Vorname Name',
    fonctionLabel: 'Funktion',
    fonctionPlaceholder: 'Partner, Datenschutzbeauftragter, Leiter Administration…',
    lieuLabel: 'Ort',
    lieuPlaceholder: 'Zürich',
    dateLabel: 'Datum',
    generateButton: 'Nachweis erstellen',
    cabinetEyebrow: 'Einen Schritt weiter',
    cabinetTitle: 'Brauchen Sie eine vom Anbieter unterzeichnete Bestätigung?',
    cabinetText:
      'Dieses Formular beschreibt die Funktionsweise des Werkzeugs; Sie füllen es aus und tragen die Verantwortung dafür. Die Lizenz VellumPDF Cabinet liefert hingegen eine vom Anbieter erstellte und unterzeichnete Bestätigung, dazu eine auf Ihrem internen Netzwerk installierbare Version und einen schriftlichen Support.',
    cabinetCta: 'VellumPDF Cabinet entdecken',
    cabinetActiveEyebrow: 'Lizenz VellumPDF Cabinet aktiv',
    cabinetActiveTitle: (name) => `Ihre Bestätigung, im Namen von ${name}`,
    cabinetActiveText:
      'Ihre Lizenz VellumPDF Cabinet ist aktiv: Erstellen Sie mit einem Klick die Bestätigung der lokalen Verarbeitung im Namen Ihrer Organisation, bereit für Ihr Verzeichnis nach revDSG oder DSGVO.',
    cabinetActiveButton: 'Bestätigung erstellen (PDF)',
    cabinetActiveBusy: 'Die Bestätigung wird erstellt…',
    cabinetActiveError: 'Die Erstellung der Bestätigung ist fehlgeschlagen. Versuchen Sie es erneut.',
    pdf: {
      filename: 'bearbeitungsnachweis-vellumpdf.pdf',
      docTitle: 'Bearbeitungsnachweis — Nutzung von VellumPDF',
      docSubject: 'Beschreibung der Bearbeitung von PDF-Dokumenten mittels des Werkzeugs VellumPDF',
      generatedOn: (date) =>
        `Dokument lokal erstellt am ${date} mit dem Werkzeug VellumPDF (vellumpdf.ch)`,
      headings: {
        organisme: '1. Organisation',
        objet: '2. Gegenstand',
        nature: '3. Art der Bearbeitung',
        destinataires: '4. Empfänger der Daten',
        transferts: '5. Übermittlungen ausserhalb der Schweiz / der EU',
        duree: '6. Aufbewahrungsdauer durch den Anbieter',
        verification: '7. Überprüfung',
        limites: '8. Grenzen',
      },
      texts: {
        objet: 'Beschreibung der Bearbeitung von PDF-Dokumenten mittels des Werkzeugs VellumPDF.',
        nature:
          'Die von VellumPDF angebotenen Vorgänge — Zusammenführen, Teilen, Konvertieren, Texterkennung, Schwärzen, Verschlüsseln und Bearbeiten von PDF-Dokumenten — werden lokal im Browser der Nutzerin oder des Nutzers ausgeführt, mittels eines von der Website heruntergeladenen Codes. Die bearbeiteten Dateien werden zu keinem Zeitpunkt an einen Server übermittelt, weder gespeichert noch vom Anbieter des Werkzeugs eingesehen.',
        destinataires:
          'Keine. Durch die Nutzung von VellumPDF werden die Dokumente an keine Drittpartei übermittelt.',
        transferts: 'Durch die Nutzung von VellumPDF findet keine Übermittlung statt.',
        duree: 'Nicht zutreffend: Es wird kein Dokument aufbewahrt.',
        verification:
          'Die verantwortliche Person kann dies selbst überprüfen, ganz ohne besondere technische Kenntnisse: Sie öffnet den Reiter «Netzwerk» («Network») der Entwicklertools ihres Browsers, während ein Vorgang an einem Dokument läuft. Dabei darf keine Anfrage erscheinen, die dieses Dokument enthält.',
        limites:
          'Der vorliegende Nachweis beschreibt die technische Funktionsweise des Werkzeugs VellumPDF; er stellt weder eine Rechtsberatung noch eine von Dritten ausgestellte Zertifizierung dar. Die Beurteilung seines Werts für das Verzeichnis der Bearbeitungstätigkeiten der Organisation obliegt der verantwortlichen Person, die ihn ausfüllt und für dessen Inhalt die Verantwortung trägt.',
      },
      fields: {
        nom: 'Name',
        adresse: 'Adresse',
        lieu: 'Ort',
        date: 'Datum',
        responsable: 'Verantwortlich',
      },
      signature: 'Unterschrift: ..........................................',
      footer: 'Dokument lokal erstellt mit VellumPDF — vellumpdf.ch',
    },
  },
  it: {
    badge: 'Registro dei trattamenti',
    h1Line1: 'Un registro pone una domanda.',
    h1Line2: 'La Sua risposta: da nessuna parte.',
    hero:
      'Ogni organizzazione che tiene un registro dei trattamenti deve poter descrivere, per ogni strumento che utilizza, dove finiscono i documenti che tratta. Con VellumPDF la risposta sta in una sola parola — e questo modulo La aiuta a metterla nero su bianco in pochi secondi.',
    explainEyebrow: 'A cosa serve questo modulo',
    explainTitle: 'Un documento per il Suo fascicolo, non un adempimento di facciata.',
    explainP1:
      'Questo modulo descrive, in una pagina, come VellumPDF tratta i Suoi documenti PDF. Una volta compilato con i dati della Sua organizzazione, diventa la scheda che confluisce nel fascicolo interno a documentazione del Suo registro dei trattamenti — il documento che si estrae quando occorre mostrare, nero su bianco, dove finiscono i documenti che Lei tratta.',
    explainP2:
      'Non costituisce invece né una consulenza legale, né una certificazione rilasciata da terzi, né un documento firmato dall’editore di VellumPDF: è una descrizione tecnica del funzionamento dello strumento, che Lei compila e di cui assume il contenuto all’interno della Sua organizzazione.',
    busyMessage: 'Generazione della scheda…',
    cardTitle: 'Indichi la Sua organizzazione',
    cardSubtitle:
      'Queste informazioni compaiono solo sul PDF generato: non vengono né trasmesse né conservate.',
    errorMessage: 'La generazione della scheda non è riuscita. Verifichi le informazioni inserite e riprovi.',
    orgNameLabel: 'Nome dell’organizzazione',
    orgNamePlaceholder: 'Studio legale Rossi & associati',
    addressLabel: 'Indirizzo',
    addressOptional: '(facoltativo)',
    addressPlaceholder: 'Via Esempio 12, 6900 Lugano',
    responsableLabel: 'Nome del responsabile del trattamento',
    responsablePlaceholder: 'Nome Cognome',
    fonctionLabel: 'Funzione',
    fonctionPlaceholder: 'Socio, responsabile della protezione dei dati, responsabile amministrativo…',
    lieuLabel: 'Luogo',
    lieuPlaceholder: 'Lugano',
    dateLabel: 'Data',
    generateButton: 'Generare la scheda',
    cabinetEyebrow: 'Per andare oltre',
    cabinetTitle: 'Le serve un’attestazione firmata dall’editore?',
    cabinetText:
      'Questo modulo descrive il funzionamento dello strumento; è Lei a compilarlo e ad assumerne la responsabilità. La licenza VellumPDF Cabinet fornisce invece un’attestazione redatta e firmata dall’editore, oltre a una versione installabile sulla Sua rete interna e a un supporto scritto.',
    cabinetCta: 'Scoprire VellumPDF Cabinet',
    cabinetActiveEyebrow: 'Licenza VellumPDF Cabinet attiva',
    cabinetActiveTitle: (name) => `La Sua attestazione, a nome di ${name}`,
    cabinetActiveText:
      'La Sua licenza VellumPDF Cabinet è attiva: generi con un clic l’attestazione di trattamento locale intestata alla Sua organizzazione, pronta per il Suo registro nLPD o GDPR.',
    cabinetActiveButton: 'Generare la mia attestazione (PDF)',
    cabinetActiveBusy: 'Generazione dell’attestazione…',
    cabinetActiveError: 'La generazione dell’attestazione non è riuscita. Riprovi.',
    pdf: {
      filename: 'scheda-trattamento-vellumpdf.pdf',
      docTitle: 'Scheda di trattamento — utilizzo di VellumPDF',
      docSubject: 'Descrizione del trattamento dei documenti PDF tramite lo strumento VellumPDF',
      generatedOn: (date) =>
        `Documento generato localmente il ${date} con lo strumento VellumPDF (vellumpdf.ch)`,
      headings: {
        organisme: '1. Organizzazione',
        objet: '2. Oggetto',
        nature: '3. Natura del trattamento',
        destinataires: '4. Destinatari dei dati',
        transferts: '5. Trasferimenti al di fuori della Svizzera / dell’UE',
        duree: '6. Durata di conservazione da parte dell’editore',
        verification: '7. Verifica',
        limites: '8. Limiti',
      },
      texts: {
        objet: 'Descrizione del trattamento dei documenti PDF tramite lo strumento VellumPDF.',
        nature:
          'Le operazioni offerte da VellumPDF — unione, divisione, conversione, riconoscimento del testo, oscuramento, cifratura e modifica di documenti PDF — sono eseguite localmente, dal browser dell’utente, mediante un codice scaricato dal sito. I file trattati non vengono in alcun momento trasmessi a un server, né conservati, né consultati dall’editore dello strumento.',
        destinataires:
          'Nessuno. I documenti non vengono trasmessi a terzi per effetto dell’utilizzo di VellumPDF.',
        transferts: 'Nessun trasferimento avviene per effetto dell’utilizzo di VellumPDF.',
        duree: 'Non applicabile: nessun documento viene conservato.',
        verification:
          'Il responsabile del trattamento può constatarlo da sé, senza competenze tecniche particolari: apre la scheda «Rete» («Network») degli strumenti di sviluppo del proprio browser mentre un’operazione è in corso su un documento. Non deve comparire alcuna richiesta contenente tale documento.',
        limites:
          'La presente scheda descrive il funzionamento tecnico dello strumento VellumPDF; non costituisce né una consulenza legale, né una certificazione rilasciata da terzi. La valutazione del suo valore per il registro dei trattamenti dell’organizzazione spetta al responsabile del trattamento, che la compila e ne assume il contenuto.',
      },
      fields: {
        nom: 'Nome',
        adresse: 'Indirizzo',
        lieu: 'Luogo',
        date: 'Data',
        responsable: 'Responsabile',
      },
      signature: 'Firma: ..........................................',
      footer: 'Documento prodotto localmente con VellumPDF — vellumpdf.ch',
    },
  },
  en: {
    badge: 'Record of processing activities',
    h1Line1: 'A record calls for an answer.',
    h1Line2: 'Yours: nowhere.',
    hero:
      'Every organization that maintains a record of processing activities must be able to describe, for each tool it uses, where the documents it handles actually go. With VellumPDF, the answer fits in one word — and this record helps you put it in writing, in a matter of seconds.',
    explainEyebrow: 'What this record is for',
    explainTitle: 'A document for your file, not a box-ticking exercise.',
    explainP1:
      'This record describes, on a single page, how VellumPDF processes your PDF documents. Once completed with your organization’s details, it becomes part of the internal file that documents your record of processing activities — the document you pull out when you need to show, in writing, where the documents you handle go.',
    explainP2:
      'It is, however, neither legal advice, nor a certification issued by a third party, nor a document signed by the publisher of VellumPDF: it is a technical description of how the tool works, which you complete and for whose content you are responsible within your organization.',
    busyMessage: 'Generating the record…',
    cardTitle: 'Enter your organization’s details',
    cardSubtitle:
      'This information appears only on the generated PDF: it is neither transmitted nor retained.',
    errorMessage: 'The record could not be generated. Check the information entered and try again.',
    orgNameLabel: 'Organization name',
    orgNamePlaceholder: 'Smith & Associates',
    addressLabel: 'Address',
    addressOptional: '(optional)',
    addressPlaceholder: '12 Example Street, 1200 Geneva',
    responsableLabel: 'Name of the controller',
    responsablePlaceholder: 'First name Last name',
    fonctionLabel: 'Role',
    fonctionPlaceholder: 'Partner, DPO, administrative manager…',
    lieuLabel: 'Place',
    lieuPlaceholder: 'Geneva',
    dateLabel: 'Date',
    generateButton: 'Generate the record',
    cabinetEyebrow: 'Go further',
    cabinetTitle: 'Need a written confirmation signed by the publisher?',
    cabinetText:
      'This record describes how the tool works; you are the one who fills it out and takes responsibility for it. The VellumPDF Cabinet license, on the other hand, provides a written confirmation drawn up and signed by the publisher, along with a version installable on your internal network and support in writing.',
    cabinetCta: 'Discover VellumPDF Cabinet',
    cabinetActiveEyebrow: 'VellumPDF Cabinet licence active',
    cabinetActiveTitle: (name) => `Your confirmation, in the name of ${name}`,
    cabinetActiveText:
      'Your VellumPDF Cabinet licence is active: generate, in one click, the local processing confirmation issued in your organization’s name, ready to file in your FADP or GDPR record.',
    cabinetActiveButton: 'Generate my confirmation (PDF)',
    cabinetActiveBusy: 'Generating the confirmation…',
    cabinetActiveError: 'The confirmation could not be generated. Please try again.',
    pdf: {
      filename: 'processing-record-vellumpdf.pdf',
      docTitle: 'Processing record — use of VellumPDF',
      docSubject: 'Description of PDF document processing using the VellumPDF tool',
      generatedOn: (date) =>
        `Document generated locally on ${date} using the VellumPDF tool (vellumpdf.ch)`,
      headings: {
        organisme: '1. Organization',
        objet: '2. Purpose',
        nature: '3. Nature of processing',
        destinataires: '4. Data recipients',
        transferts: '5. Transfers outside Switzerland / the EU',
        duree: '6. Retention period by the publisher',
        verification: '7. Verification',
        limites: '8. Limitations',
      },
      texts: {
        objet: 'Description of PDF document processing using the VellumPDF tool.',
        nature:
          'The operations offered by VellumPDF — merging, splitting, converting, text recognition, redaction, encryption, and editing of PDF documents — are performed locally, by the user’s browser, using code downloaded from the site. The files processed are at no point transmitted to a server, nor stored, nor accessed by the tool’s publisher.',
        destinataires:
          'None. No documents are transmitted to any third party as a result of using VellumPDF.',
        transferts: 'No transfer takes place as a result of using VellumPDF.',
        duree: 'Not applicable: no document is retained.',
        verification:
          'The controller can verify this personally, without any particular technical skill: open the “Network” tab of your browser’s developer tools while an operation is running on a document. No request containing that document should appear there.',
        limites:
          'This record describes the technical operation of the VellumPDF tool; it constitutes neither legal advice nor a certification issued by a third party. Assessing its value for the organization’s record of processing activities is the responsibility of the controller, who completes it and is responsible for its content.',
      },
      fields: {
        nom: 'Name',
        adresse: 'Address',
        lieu: 'Place',
        date: 'Date',
        responsable: 'Controller',
      },
      signature: 'Signature: ..........................................',
      footer: 'Document produced locally with VellumPDF — vellumpdf.ch',
    },
  },
  es: {
    badge: 'Registro de tratamientos',
    h1Line1: 'Un registro exige una respuesta.',
    h1Line2: 'La suya: en ningún lugar.',
    hero:
      'Toda organización que mantiene un registro de tratamientos debe poder describir, para cada herramienta que utiliza, adónde van los documentos que maneja. Con VellumPDF, la respuesta cabe en una palabra — y esta ficha le ayuda a ponerla por escrito en pocos segundos.',
    explainEyebrow: 'Para qué sirve esta ficha',
    explainTitle: 'Un documento para su expediente, no un trámite de fachada.',
    explainP1:
      'Esta ficha describe, en una página, cómo VellumPDF trata sus documentos PDF. Una vez completada con los datos de su organización, pasa a formar parte del expediente interno que documenta su registro de tratamientos — el documento que se presenta cuando hay que mostrar, por escrito, adónde van los documentos que usted maneja.',
    explainP2:
      'No constituye, en cambio, ni un asesoramiento jurídico, ni una certificación emitida por un tercero, ni un documento firmado por el editor de VellumPDF: es una descripción técnica del funcionamiento de la herramienta, que usted completa y cuyo contenido asume dentro de su organización.',
    busyMessage: 'Generando la ficha…',
    cardTitle: 'Indique los datos de su organización',
    cardSubtitle:
      'Esta información solo aparece en el PDF generado: no se transmite ni se conserva.',
    errorMessage: 'No fue posible generar la ficha. Compruebe la información introducida y vuelva a intentarlo.',
    orgNameLabel: 'Nombre de la organización',
    orgNamePlaceholder: 'Bufete Pérez y asociados',
    addressLabel: 'Dirección',
    addressOptional: '(opcional)',
    addressPlaceholder: 'Calle del Ejemplo 12, 1200 Ginebra',
    responsableLabel: 'Nombre del responsable del tratamiento',
    responsablePlaceholder: 'Nombre Apellido',
    fonctionLabel: 'Función',
    fonctionPlaceholder: 'Socio, DPO, responsable administrativo…',
    lieuLabel: 'Lugar',
    lieuPlaceholder: 'Ginebra',
    dateLabel: 'Fecha',
    generateButton: 'Generar la ficha',
    cabinetEyebrow: 'Para ir más lejos',
    cabinetTitle: '¿Necesita una confirmación firmada por el editor?',
    cabinetText:
      'Esta ficha describe el funcionamiento de la herramienta; es usted quien la completa y asume su contenido. La licencia VellumPDF Cabinet, en cambio, proporciona una confirmación redactada y firmada por el editor, además de una versión instalable en su red interna y soporte por escrito.',
    cabinetCta: 'Descubrir VellumPDF Cabinet',
    cabinetActiveEyebrow: 'Licencia VellumPDF Cabinet activa',
    cabinetActiveTitle: (name) => `Su confirmación, a nombre de ${name}`,
    cabinetActiveText:
      'Su licencia VellumPDF Cabinet está activa: genere con un clic la confirmación de tratamiento local emitida a nombre de su organización, lista para su registro nLPD o RGPD.',
    cabinetActiveButton: 'Generar mi confirmación (PDF)',
    cabinetActiveBusy: 'Generando la confirmación…',
    cabinetActiveError: 'No fue posible generar la confirmación. Vuelva a intentarlo.',
    pdf: {
      filename: 'ficha-tratamiento-vellumpdf.pdf',
      docTitle: 'Ficha de tratamiento — uso de VellumPDF',
      docSubject: 'Descripción del tratamiento de los documentos PDF mediante la herramienta VellumPDF',
      generatedOn: (date) =>
        `Documento generado localmente el ${date} con la herramienta VellumPDF (vellumpdf.ch)`,
      headings: {
        organisme: '1. Organización',
        objet: '2. Objeto',
        nature: '3. Naturaleza del tratamiento',
        destinataires: '4. Destinatarios de los datos',
        transferts: '5. Transferencias fuera de Suiza / de la UE',
        duree: '6. Duración de conservación por el editor',
        verification: '7. Verificación',
        limites: '8. Límites',
      },
      texts: {
        objet: 'Descripción del tratamiento de los documentos PDF mediante la herramienta VellumPDF.',
        nature:
          'Las operaciones que ofrece VellumPDF — unión, división, conversión, reconocimiento de texto, censura, cifrado y modificación de documentos PDF — se ejecutan localmente, en el navegador del usuario, mediante un código descargado desde el sitio. Los archivos tratados no se transmiten en ningún momento a un servidor, ni se almacenan, ni son consultados por el editor de la herramienta.',
        destinataires:
          'Ninguno. Los documentos no se transmiten a ningún tercero por el uso de VellumPDF.',
        transferts: 'No tiene lugar ninguna transferencia por el uso de VellumPDF.',
        duree: 'No aplica: no se conserva ningún documento.',
        verification:
          'El responsable del tratamiento puede comprobarlo por sí mismo, sin necesidad de conocimientos técnicos particulares: abre la pestaña «Red» («Network») de las herramientas de desarrollo de su navegador mientras se realiza una operación sobre un documento. No debe aparecer ninguna solicitud que contenga ese documento.',
        limites:
          'La presente ficha describe el funcionamiento técnico de la herramienta VellumPDF; no constituye ni un asesoramiento jurídico, ni una certificación emitida por un tercero. La evaluación de su valor para el registro de tratamientos de la organización corresponde al responsable del tratamiento, quien la completa y asume su contenido.',
      },
      fields: {
        nom: 'Nombre',
        adresse: 'Dirección',
        lieu: 'Lugar',
        date: 'Fecha',
        responsable: 'Responsable',
      },
      signature: 'Firma: ..........................................',
      footer: 'Documento producido localmente con VellumPDF — vellumpdf.ch',
    },
  },
  pt: {
    badge: 'Registro de tratamentos',
    h1Line1: 'Um registro exige uma resposta.',
    h1Line2: 'A sua: em lugar nenhum.',
    hero:
      'Toda organização que mantém um registro de tratamentos precisa poder descrever, para cada ferramenta que usa, para onde vão os documentos que ela manipula. Com o VellumPDF, a resposta cabe em uma palavra — e esta ficha ajuda você a colocá-la por escrito em poucos segundos.',
    explainEyebrow: 'Para que serve esta ficha',
    explainTitle: 'Um documento para o seu arquivo, não uma formalidade de fachada.',
    explainP1:
      'Esta ficha descreve, em uma página, como o VellumPDF processa os seus documentos PDF. Depois de preenchida com os dados da sua organização, ela passa a fazer parte do dossiê interno que documenta o seu registro de tratamentos — o documento apresentado quando é preciso mostrar, por escrito, para onde vão os documentos que você manipula.',
    explainP2:
      'Ela não constitui, por outro lado, nem um aconselhamento jurídico, nem uma certificação emitida por um terceiro, nem um documento assinado pelo editor do VellumPDF: é uma descrição técnica do funcionamento da ferramenta, que você preenche e cujo conteúdo assume dentro da sua organização.',
    busyMessage: 'Gerando a ficha…',
    cardTitle: 'Informe os dados da sua organização',
    cardSubtitle:
      'Essas informações aparecem apenas no PDF gerado: não são transmitidas nem guardadas.',
    errorMessage: 'Não foi possível gerar a ficha. Verifique as informações digitadas e tente de novo.',
    orgNameLabel: 'Nome da organização',
    orgNamePlaceholder: 'Escritório Silva e associados',
    addressLabel: 'Endereço',
    addressOptional: '(opcional)',
    addressPlaceholder: 'Rua do Exemplo 12, 1200 Genebra',
    responsableLabel: 'Nome do responsável pelo tratamento',
    responsablePlaceholder: 'Nome Sobrenome',
    fonctionLabel: 'Função',
    fonctionPlaceholder: 'Sócio, DPO, responsável administrativo…',
    lieuLabel: 'Local',
    lieuPlaceholder: 'Genebra',
    dateLabel: 'Data',
    generateButton: 'Gerar a ficha',
    cabinetEyebrow: 'Para ir mais longe',
    cabinetTitle: 'Precisa de uma confirmação assinada pelo editor?',
    cabinetText:
      'Esta ficha descreve o funcionamento da ferramenta; é você quem a preenche e assume o conteúdo dela. A licença VellumPDF Cabinet, por sua vez, fornece uma confirmação redigida e assinada pelo editor, além de uma versão instalável na sua rede interna e suporte por escrito.',
    cabinetCta: 'Conhecer o VellumPDF Cabinet',
    cabinetActiveEyebrow: 'Licença VellumPDF Cabinet ativa',
    cabinetActiveTitle: (name) => `A sua confirmação, em nome de ${name}`,
    cabinetActiveText:
      'A sua licença VellumPDF Cabinet está ativa: gere com um clique a confirmação de processamento local emitida em nome da sua organização, pronta para o seu registro nLPD ou RGPD.',
    cabinetActiveButton: 'Gerar a minha confirmação (PDF)',
    cabinetActiveBusy: 'Gerando a confirmação…',
    cabinetActiveError: 'Não foi possível gerar a confirmação. Tente de novo.',
    pdf: {
      filename: 'ficha-tratamento-vellumpdf.pdf',
      docTitle: 'Ficha de tratamento — uso do VellumPDF',
      docSubject: 'Descrição do tratamento dos documentos PDF por meio da ferramenta VellumPDF',
      generatedOn: (date) =>
        `Documento gerado localmente em ${date} com a ferramenta VellumPDF (vellumpdf.ch)`,
      headings: {
        organisme: '1. Organização',
        objet: '2. Objeto',
        nature: '3. Natureza do tratamento',
        destinataires: '4. Destinatários dos dados',
        transferts: '5. Transferências para fora da Suíça / da UE',
        duree: '6. Prazo de conservação pelo editor',
        verification: '7. Verificação',
        limites: '8. Limites',
      },
      texts: {
        objet: 'Descrição do tratamento dos documentos PDF por meio da ferramenta VellumPDF.',
        nature:
          'As operações oferecidas pelo VellumPDF — junção, divisão, conversão, reconhecimento de texto, ocultação, criptografia e modificação de documentos PDF — são executadas localmente, no navegador do usuário, por meio de um código baixado do site. Os arquivos processados não são transmitidos em nenhum momento a um servidor, nem armazenados, nem consultados pelo editor da ferramenta.',
        destinataires:
          'Nenhum. Os documentos não são transmitidos a nenhum terceiro pelo uso do VellumPDF.',
        transferts: 'Nenhuma transferência ocorre pelo uso do VellumPDF.',
        duree: 'Não se aplica: nenhum documento é guardado.',
        verification:
          'O responsável pelo tratamento pode verificar por conta própria, sem conhecimentos técnicos particulares: ele abre a aba «Rede» («Network») das ferramentas de desenvolvedor do navegador enquanto uma operação é feita sobre um documento. Nenhuma requisição contendo esse documento deve aparecer.',
        limites:
          'A presente ficha descreve o funcionamento técnico da ferramenta VellumPDF; ela não constitui nem um aconselhamento jurídico, nem uma certificação emitida por um terceiro. A avaliação do seu valor para o registro de tratamentos da organização cabe ao responsável pelo tratamento, que a preenche e assume o conteúdo dela.',
      },
      fields: {
        nom: 'Nome',
        adresse: 'Endereço',
        lieu: 'Local',
        date: 'Data',
        responsable: 'Responsável',
      },
      signature: 'Assinatura: ..........................................',
      footer: 'Documento produzido localmente com o VellumPDF — vellumpdf.ch',
    },
  },
  hi: {
    badge: 'प्रोसेसिंग रजिस्टर',
    h1Line1: 'रजिस्टर एक जवाब माँगता है।',
    h1Line2: 'आपका जवाब: कहीं नहीं।',
    hero:
      'प्रोसेसिंग रजिस्टर रखने वाली हर संस्था को, अपने इस्तेमाल किए हर टूल के लिए, यह बता पाना चाहिए कि वह जो दस्तावेज़ सँभालती है वे कहाँ से गुज़रते हैं। VellumPDF के साथ जवाब एक शब्द में आता है — और यह पत्र उसे काग़ज़ पर लिखने में आपकी मदद करता है, कुछ ही सेकंड में।',
    explainEyebrow: 'यह पत्र किस काम का है',
    explainTitle: 'आपकी फ़ाइल के लिए एक दस्तावेज़, कोई टोटम नहीं।',
    explainP1:
      'यह पत्र एक पृष्ठ में बताता है कि VellumPDF आपके PDF दस्तावेज़ों को कैसे प्रोसेस करता है। आपकी संस्था की जानकारी से पूरा कर देने के बाद, यह उस आंतरिक फ़ाइल में जुड़ता है जो आपके प्रोसेसिंग रजिस्टर का दस्तावेज़ीकरण करती है — वह कागज़ जिसे तब निकाला जाता है जब काग़ज़ पर दिखाना पड़े कि आप जिन दस्तावेज़ों को सँभालते हैं वे कहाँ से गुज़रते हैं।',
    explainP2:
      'लेकिन यह न क़ानूनी सलाह है, न किसी तीसरे पक्ष द्वारा दिया गया प्रमाणन, न VellumPDF के प्रकाशक का हस्ताक्षरित दस्तावेज़: यह टूल के कामकाज का एक तकनीकी विवरण है, जिसे आप पूरा करते हैं और जिसकी सामग्री की ज़िम्मेदारी आप अपनी संस्था के भीतर लेते हैं।',
    busyMessage: 'पत्र बन रहा है…',
    cardTitle: 'अपनी संस्था का विवरण भरें',
    cardSubtitle:
      'यह जानकारी सिर्फ़ बनने वाली PDF पर दिखती है: न भेजी जाती है, न रखी जाती है।',
    errorMessage: 'पत्र नहीं बन सका। भरी गई जानकारी जाँचें और फिर कोशिश करें।',
    orgNameLabel: 'संस्था का नाम',
    orgNamePlaceholder: 'शर्मा एंड एसोसिएट्स',
    addressLabel: 'पता',
    addressOptional: '(वैकल्पिक)',
    addressPlaceholder: 'उदाहरण मार्ग 12, 1200 जिनेवा',
    responsableLabel: 'प्रोसेसिंग के ज़िम्मेदार का नाम',
    responsablePlaceholder: 'नाम उपनाम',
    fonctionLabel: 'पद',
    fonctionPlaceholder: 'पार्टनर, DPO, प्रशासनिक प्रमुख…',
    lieuLabel: 'स्थान',
    lieuPlaceholder: 'जिनेवा',
    dateLabel: 'तारीख़',
    generateButton: 'पत्र बनाएँ',
    cabinetEyebrow: 'और आगे के लिए',
    cabinetTitle: 'क्या प्रकाशक द्वारा हस्ताक्षरित सत्यापन पत्र चाहिए?',
    cabinetText:
      'यह पत्र टूल के कामकाज का विवरण देता है; इसे आप भरते हैं और इसकी ज़िम्मेदारी आप लेते हैं। VellumPDF Cabinet लाइसेंस प्रकाशक द्वारा बनाया और हस्ताक्षरित सत्यापन पत्र देता है, साथ में आपके आंतरिक नेटवर्क पर इंस्टॉल होने वाला संस्करण और लिखित सहायता।',
    cabinetCta: 'VellumPDF Cabinet जानें',
    cabinetActiveEyebrow: 'VellumPDF Cabinet लाइसेंस सक्रिय',
    cabinetActiveTitle: (name) => `आपका सत्यापन पत्र, ${name} के नाम से`,
    cabinetActiveText:
      'आपका VellumPDF Cabinet लाइसेंस सक्रिय है: अपनी संस्था के नाम से बना स्थानीय प्रोसेसिंग का सत्यापन पत्र एक क्लिक में बनाएँ, जो आपके nLPD या GDPR रजिस्टर में जुड़ने के लिए तैयार है।',
    cabinetActiveButton: 'मेरा सत्यापन पत्र बनाएँ (PDF)',
    cabinetActiveBusy: 'सत्यापन पत्र बन रहा है…',
    cabinetActiveError: 'सत्यापन पत्र नहीं बन सका। फिर से कोशिश करें।',
    pdf: {
      filename: 'vellumpdf-processing-record.pdf',
      docTitle: 'प्रोसेसिंग पत्र — VellumPDF का उपयोग',
      docSubject: 'VellumPDF टूल द्वारा PDF दस्तावेज़ों की प्रोसेसिंग का विवरण',
      generatedOn: (date) =>
        `यह दस्तावेज़ ${date} को VellumPDF टूल (vellumpdf.ch) से स्थानीय रूप से बनाया गया`,
      headings: {
        organisme: '1. संस्था',
        objet: '2. विषय',
        nature: '3. प्रोसेसिंग की प्रकृति',
        destinataires: '4. डेटा के प्राप्तकर्ता',
        transferts: '5. स्विट्ज़रलैंड / यूरोपीय संघ से बाहर ट्रांसफ़र',
        duree: '6. प्रकाशक द्वारा रखे जाने की अवधि',
        verification: '7. सत्यापन',
        limites: '8. सीमाएँ',
      },
      texts: {
        objet: 'VellumPDF टूल द्वारा PDF दस्तावेज़ों की प्रोसेसिंग का विवरण।',
        nature:
          'VellumPDF द्वारा दी गई क्रियाएँ — PDF दस्तावेज़ों का मर्ज, विभाजन, रूपांतरण, टेक्स्ट पहचान, रिडैक्शन, एन्क्रिप्शन और संपादन — स्थानीय रूप से, उपयोगकर्ता के ब्राउज़र द्वारा, साइट से डाउनलोड किए गए कोड की मदद से की जाती हैं। प्रोसेस की गई फ़ाइलें किसी भी क्षण किसी सर्वर को नहीं भेजी जातीं, न टूल के प्रकाशक द्वारा रखी या देखी जाती हैं।',
        destinataires:
          'कोई नहीं। VellumPDF के इस्तेमाल के कारण दस्तावेज़ किसी तीसरे पक्ष को नहीं भेजे जाते।',
        transferts: 'VellumPDF के इस्तेमाल के कारण कोई ट्रांसफ़र नहीं होता।',
        duree: 'लागू नहीं: कोई दस्तावेज़ रखा नहीं जाता।',
        verification:
          'प्रोसेसिंग का ज़िम्मेदार इसे खुद, बिना किसी ख़ास तकनीकी जानकारी के, देख सकता है: वह किसी दस्तावेज़ पर कोई क्रिया चलने के दौरान अपने ब्राउज़र के डेवलपर टूल का Network (“नेटवर्क”) टैब खोलता है। उस दस्तावेज़ वाला कोई अनुरोध वहाँ नहीं दिखना चाहिए।',
        limites:
          'यह पत्र VellumPDF टूल के तकनीकी कामकाज का विवरण देता है; यह न क़ानूनी सलाह है, न किसी तीसरे पक्ष द्वारा दिया गया प्रमाणन। संस्था के प्रोसेसिंग रजिस्टर के लिए इसके मूल्य का आकलन प्रोसेसिंग के ज़िम्मेदार का काम है, जो इसे पूरा करता है और इसकी सामग्री की ज़िम्मेदारी लेता है।',
      },
      fields: {
        nom: 'नाम',
        adresse: 'पता',
        lieu: 'स्थान',
        date: 'तारीख़',
        responsable: 'ज़िम्मेदार',
      },
      signature: 'हस्ताक्षर: ..........................................',
      footer: 'VellumPDF के साथ स्थानीय रूप से बनाया गया दस्तावेज़ — vellumpdf.ch',
    },
  },
  ar: {
    badge: 'سجل المعالجات',
    h1Line1: 'السجل يستدعي جوابًا.',
    h1Line2: 'وجوابك: لا مكان.',
    hero:
      'يجب على كل جهة تحتفظ بسجل معالجة أن تستطيع أن تصف، لكل أداة تستخدمها، أين تمر المستندات التي تتعامل معها. ومع VellumPDF يكفي في الجواب كلمة واحدة — وهذه الورقة تساعدك على كتابته أسود على أبيض، في ثوانٍ.',
    explainEyebrow: 'ما فائدة هذه الورقة',
    explainTitle: 'مستند لملفك، لا تميمة.',
    explainP1:
      'تصف هذه الورقة، في صفحة واحدة، كيف يعالج VellumPDF مستندات PDF الخاصة بك. وبعد استكمالها بمعلومات جهتك، تنضم إلى الملف الداخلي الذي يوثّق سجل معالجاتك — المستند الذي يُخرَج حين يلزم أن تُظهر، أسود على أبيض، أين تمر المستندات التي تتعامل معها.',
    explainP2:
      'لكنها ليست مشورة قانونية، ولا شهادة صادرة عن طرف ثالث، ولا مستندًا موقَّعًا من ناشر VellumPDF: إنها وصف تقني لطريقة عمل الأداة، تستكملها أنت وتتحمل مسؤولية مضمونها داخل جهتك.',
    busyMessage: 'جارٍ إنشاء الورقة…',
    cardTitle: 'أدخل بيانات جهتك',
    cardSubtitle:
      'لا تظهر هذه المعلومات إلا على ملف PDF المُنشأ: فلا تُرسل ولا تُحفظ.',
    errorMessage: 'فشل إنشاء الورقة. تحقق من المعلومات المُدخَلة وأعد المحاولة.',
    orgNameLabel: 'اسم الجهة',
    orgNamePlaceholder: 'مكتب محاماة دوبون وشركاه',
    addressLabel: 'العنوان',
    addressOptional: '(اختياري)',
    addressPlaceholder: 'شارع المثال 12، 1200 جنيف',
    responsableLabel: 'اسم المسؤول عن المعالجة',
    responsablePlaceholder: 'الاسم الأول واللقب',
    fonctionLabel: 'الوظيفة',
    fonctionPlaceholder: 'شريك، مسؤول حماية البيانات (DPO)، مسؤول إداري…',
    lieuLabel: 'المكان',
    lieuPlaceholder: 'جنيف',
    dateLabel: 'التاريخ',
    generateButton: 'إنشاء الورقة',
    cabinetEyebrow: 'للمزيد',
    cabinetTitle: 'هل تحتاج إلى شهادة موقَّعة من الناشر؟',
    cabinetText:
      'تصف هذه الورقة طريقة عمل الأداة؛ وأنت من يملؤها ويتحمل مسؤوليتها. أما رخصة VellumPDF Cabinet فتوفر شهادة صادرة وموقَّعة من الناشر، ونسخة قابلة للتثبيت على شبكتك الداخلية، ودعمًا مكتوبًا.',
    cabinetCta: 'اكتشف VellumPDF Cabinet',
    cabinetActiveEyebrow: 'رخصة VellumPDF Cabinet مفعّلة',
    cabinetActiveTitle: (name) => `شهادتك، باسم ${name}`,
    cabinetActiveText:
      'رخصة VellumPDF Cabinet لديك مفعّلة: أنشئ بنقرة واحدة شهادة المعالجة المحلية الصادرة باسم جهتك، الجاهزة للانضمام إلى سجلك وفق قانون حماية البيانات السويسري الجديد (nLPD) أو اللائحة العامة لحماية البيانات (GDPR).',
    cabinetActiveButton: 'إنشاء شهادتي (PDF)',
    cabinetActiveBusy: 'جارٍ إنشاء الشهادة…',
    cabinetActiveError: 'فشل إنشاء الشهادة. أعد المحاولة.',
    pdf: {
      filename: 'processing-record-vellumpdf.pdf',
      docTitle: 'ورقة المعالجة — استخدام VellumPDF',
      docSubject: 'وصف معالجة مستندات PDF بواسطة أداة VellumPDF',
      generatedOn: (date) =>
        `مستند أُنشئ محليًا بتاريخ ${date} بأداة VellumPDF (vellumpdf.ch)`,
      headings: {
        organisme: '1. الجهة',
        objet: '2. الموضوع',
        nature: '3. طبيعة المعالجة',
        destinataires: '4. المستلمون للبيانات',
        transferts: '5. النقل خارج سويسرا / الاتحاد الأوروبي',
        duree: '6. مدة الاحتفاظ لدى الناشر',
        verification: '7. التحقق',
        limites: '8. الحدود',
      },
      texts: {
        objet: 'وصف معالجة مستندات PDF بواسطة أداة VellumPDF.',
        nature:
          'العمليات التي يقدّمها VellumPDF — الدمج والتقسيم والتحويل والتعرّف على النص والتسويد والتشفير وتعديل مستندات PDF — تُنفَّذ محليًا، بواسطة متصفح المستخدم، باستخدام شيفرة تُنزَّل من الموقع. ولا تُرسل الملفات المعالَجة في أي وقت إلى خادم، ولا تُخزَّن، ولا يطّلع عليها ناشر الأداة.',
        destinataires:
          'لا أحد. لا تُرسل المستندات إلى أي طرف ثالث بسبب استخدام VellumPDF.',
        transferts: 'لا يجري أي نقل بسبب استخدام VellumPDF.',
        duree: 'لا ينطبق: لا يُحتفظ بأي مستند.',
        verification:
          'يستطيع المسؤول عن المعالجة أن يتأكد من ذلك بنفسه، دون كفاءة تقنية خاصة: يفتح علامة تبويب الشبكة («Network») في أدوات المطوّر بمتصفحه بينما تجري عملية على مستند. ولا ينبغي أن يظهر هناك أي طلب يحتوي هذا المستند.',
        limites:
          'تصف هذه الورقة الطريقة التقنية لعمل أداة VellumPDF؛ وهي ليست مشورة قانونية ولا شهادة صادرة عن طرف ثالث. وتقدير قيمتها لسجل معالجات الجهة يعود إلى المسؤول عن المعالجة، الذي يستكملها ويتحمل مسؤولية مضمونها.',
      },
      fields: {
        nom: 'الاسم',
        adresse: 'العنوان',
        lieu: 'المكان',
        date: 'التاريخ',
        responsable: 'المسؤول',
      },
      signature: 'التوقيع: ..........................................',
      footer: 'مستند أُنتج محليًا بواسطة VellumPDF — vellumpdf.ch',
    },
  },
  th: {
    badge: 'ทะเบียนการประมวลผล',
    h1Line1: 'ทะเบียนต้องมีคำตอบ',
    h1Line2: 'คำตอบของคุณคือ ไม่ไปที่ไหนเลย',
    hero:
      'ทุกองค์กรที่จัดทำทะเบียนการประมวลผลต้องสามารถอธิบายได้ว่า สำหรับแต่ละเครื่องมือที่ใช้ เอกสารที่จัดการอยู่ไปที่ไหนบ้าง กับ VellumPDF คำตอบสั้นเพียงคำเดียว และเอกสารนี้ช่วยให้คุณเขียนเป็นลายลักษณ์อักษรได้ภายในไม่กี่วินาที',
    explainEyebrow: 'เอกสารนี้มีไว้ทำอะไร',
    explainTitle: 'เอกสารประกอบสำหรับแฟ้มของคุณ ไม่ใช่เครื่องรางของขลัง',
    explainP1:
      'เอกสารนี้อธิบายในหนึ่งหน้าว่า VellumPDF ประมวลผลเอกสาร PDF ของคุณอย่างไร เมื่อกรอกข้อมูลขององค์กรของคุณแล้ว เอกสารจะเข้าไปอยู่ในแฟ้มภายในที่บันทึกทะเบียนการประมวลผลของคุณ คือเอกสารที่หยิบมาแสดงเมื่อต้องชี้แจงเป็นลายลักษณ์อักษรว่าเอกสารที่คุณจัดการไปที่ไหน',
    explainP2:
      'แต่เอกสารนี้ไม่ใช่คำปรึกษาทางกฎหมาย ไม่ใช่การรับรองที่ออกโดยบุคคลที่สาม และไม่ใช่เอกสารที่ลงนามโดยผู้จัดทำ VellumPDF เป็นเพียงคำอธิบายทางเทคนิคของการทำงานของเครื่องมือ ซึ่งคุณเป็นผู้กรอกและรับผิดชอบเนื้อหาภายในองค์กรของคุณ',
    busyMessage: 'กำลังสร้างเอกสาร…',
    cardTitle: 'กรอกข้อมูลองค์กรของคุณ',
    cardSubtitle:
      'ข้อมูลเหล่านี้ปรากฏเฉพาะบน PDF ที่สร้างขึ้น ไม่ถูกส่งและไม่ถูกจัดเก็บ',
    errorMessage: 'สร้างเอกสารไม่สำเร็จ โปรดตรวจสอบข้อมูลที่กรอกแล้วลองอีกครั้ง',
    orgNameLabel: 'ชื่อองค์กร',
    orgNamePlaceholder: 'สำนักงานสมชายและหุ้นส่วน',
    addressLabel: 'ที่อยู่',
    addressOptional: '(ไม่บังคับ)',
    addressPlaceholder: 'Rue de l’Exemple 12, 1200 เจนีวา',
    responsableLabel: 'ชื่อผู้รับผิดชอบการประมวลผล',
    responsablePlaceholder: 'ชื่อ นามสกุล',
    fonctionLabel: 'ตำแหน่ง',
    fonctionPlaceholder: 'หุ้นส่วน DPO ผู้จัดการฝ่ายธุรการ…',
    lieuLabel: 'สถานที่',
    lieuPlaceholder: 'เจนีวา',
    dateLabel: 'วันที่',
    generateButton: 'สร้างเอกสาร',
    cabinetEyebrow: 'หากต้องการทราบเพิ่มเติม',
    cabinetTitle: 'ต้องการใบรับรองที่ลงนามโดยผู้จัดทำหรือไม่',
    cabinetText:
      'เอกสารนี้อธิบายการทำงานของเครื่องมือ คุณเป็นผู้กรอกและรับผิดชอบเอง ส่วนใบอนุญาต VellumPDF Cabinet มอบใบรับรองที่ผู้จัดทำจัดทำและลงนาม พร้อมเวอร์ชันที่ติดตั้งบนเครือข่ายภายในของคุณและการสนับสนุนเป็นลายลักษณ์อักษร',
    cabinetCta: 'ทำความรู้จัก VellumPDF Cabinet',
    cabinetActiveEyebrow: 'ใบอนุญาต VellumPDF Cabinet เปิดใช้งานอยู่',
    cabinetActiveTitle: (name) => `ใบรับรองของคุณ ในนามของ ${name}`,
    cabinetActiveText:
      'ใบอนุญาต VellumPDF Cabinet ของคุณเปิดใช้งานอยู่ สร้างใบรับรองการประมวลผลในเครื่องที่ออกในนามองค์กรของคุณได้ในคลิกเดียว พร้อมนำเข้าทะเบียน nLPD หรือ GDPR ของคุณ',
    cabinetActiveButton: 'สร้างใบรับรองของฉัน (PDF)',
    cabinetActiveBusy: 'กำลังสร้างใบรับรอง…',
    cabinetActiveError: 'สร้างใบรับรองไม่สำเร็จ โปรดลองอีกครั้ง',
    pdf: {
      filename: 'fiche-traitement-vellumpdf.pdf',
      docTitle: 'เอกสารบันทึกการประมวลผล — การใช้ VellumPDF',
      docSubject: 'คำอธิบายการประมวลผลเอกสาร PDF ด้วยเครื่องมือ VellumPDF',
      generatedOn: (date) =>
        `เอกสารนี้สร้างในเครื่องเมื่อวันที่ ${date} ด้วยเครื่องมือ VellumPDF (vellumpdf.ch)`,
      headings: {
        organisme: '1. องค์กร',
        objet: '2. วัตถุประสงค์',
        nature: '3. ลักษณะของการประมวลผล',
        destinataires: '4. ผู้รับข้อมูล',
        transferts: '5. การโอนข้อมูลออกนอกสวิตเซอร์แลนด์ / สหภาพยุโรป',
        duree: '6. ระยะเวลาที่ผู้จัดทำเก็บรักษา',
        verification: '7. การตรวจสอบ',
        limites: '8. ข้อจำกัด',
      },
      texts: {
        objet: 'คำอธิบายการประมวลผลเอกสาร PDF ด้วยเครื่องมือ VellumPDF',
        nature:
          'การดำเนินการที่ VellumPDF มีให้ ได้แก่ การรวม การแยก การแปลง การรู้จำข้อความ การปกปิดข้อมูล การเข้ารหัส และการแก้ไขเอกสาร PDF ทำงานในเครื่อง โดยเบราว์เซอร์ของผู้ใช้ ด้วยโค้ดที่ดาวน์โหลดจากเว็บไซต์ ไฟล์ที่ประมวลผลไม่ถูกส่งไปยังเซิร์ฟเวอร์ ไม่ถูกจัดเก็บ และไม่ถูกอ่านโดยผู้จัดทำเครื่องมือในเวลาใดเลย',
        destinataires:
          'ไม่มี เอกสารไม่ถูกส่งให้บุคคลที่สามใดจากการใช้ VellumPDF',
        transferts: 'ไม่มีการโอนข้อมูลใด ๆ จากการใช้ VellumPDF',
        duree: 'ไม่เกี่ยวข้อง เพราะไม่มีเอกสารใดถูกเก็บรักษา',
        verification:
          'ผู้รับผิดชอบการประมวลผลตรวจสอบได้ด้วยตนเองโดยไม่ต้องมีทักษะทางเทคนิคเป็นพิเศษ โดยเปิดแท็บ Network ของเครื่องมือสำหรับนักพัฒนาในเบราว์เซอร์ ขณะที่กำลังดำเนินการกับเอกสาร จะต้องไม่มีคำขอใดที่มีเอกสารนั้นปรากฏขึ้น',
        limites:
          'เอกสารฉบับนี้อธิบายการทำงานทางเทคนิคของเครื่องมือ VellumPDF ไม่ใช่คำปรึกษาทางกฎหมายและไม่ใช่การรับรองที่ออกโดยบุคคลที่สาม การประเมินคุณค่าของเอกสารต่อทะเบียนการประมวลผลขององค์กรเป็นหน้าที่ของผู้รับผิดชอบการประมวลผล ซึ่งเป็นผู้กรอกและรับผิดชอบเนื้อหา',
      },
      fields: {
        nom: 'ชื่อ',
        adresse: 'ที่อยู่',
        lieu: 'สถานที่',
        date: 'วันที่',
        responsable: 'ผู้รับผิดชอบ',
      },
      signature: 'ลายเซ็น: ..........................................',
      footer: 'เอกสารสร้างในเครื่องด้วย VellumPDF — vellumpdf.ch',
    },
  },
  ja: {
    badge: '処理記録',
    h1Line1: '記録には、答えが必要です。',
    h1Line2: 'あなたの答えは「どこにも」。',
    hero:
      '処理記録を備えているすべての組織は、使っているツールごとに、そのツールで扱うドキュメントがどこへ行くのかを、説明できなければなりません。VellumPDFなら、答えは一言で済みます。そしてこの資料が、それを数秒で文書にするお手伝いをします。',
    explainEyebrow: 'この資料の役割',
    explainTitle: '形ばかりの手続きではなく、あなたの記録のための書類。',
    explainP1:
      'この資料は、VellumPDFがPDFドキュメントをどのように処理するかを、1ページで説明します。組織の情報を記入すると、処理記録を裏づける社内の書類の一部になります。扱うドキュメントがどこへ行くのかを、書面で示す必要があるときに、提示する書類です。',
    explainP2:
      'ただし、これは、法的な助言でも、第三者が発行する認証でも、VellumPDFの発行者が署名した書類でもありません。ツールの動作についての技術的な説明であり、あなたが記入し、組織の中でその内容に責任を持つものです。',
    busyMessage: '資料を作成しています…',
    cardTitle: '組織の情報を入力してください',
    cardSubtitle:
      'これらの情報は、作成されるPDFにのみ表示されます。送信も保存もされません。',
    errorMessage: '資料を作成できませんでした。入力した情報をご確認のうえ、もう一度お試しください。',
    orgNameLabel: '組織名',
    orgNamePlaceholder: '山田法律事務所',
    addressLabel: '住所',
    addressOptional: '（任意）',
    addressPlaceholder: 'エグザンプル通り12、1200 ジュネーブ',
    responsableLabel: '処理責任者の氏名',
    responsablePlaceholder: '姓 名',
    fonctionLabel: '役職',
    fonctionPlaceholder: 'パートナー、DPO、事務責任者など…',
    lieuLabel: '場所',
    lieuPlaceholder: 'ジュネーブ',
    dateLabel: '日付',
    generateButton: '資料を作成',
    cabinetEyebrow: 'さらに詳しく',
    cabinetTitle: '発行者の署名入りの確認書が必要ですか？',
    cabinetText:
      'この資料は、ツールの動作を説明するもので、あなたが記入し、その内容に責任を持ちます。一方、VellumPDF Cabinetライセンスでは、発行者が作成して署名した確認書に加えて、社内ネットワークにインストールできる版と、書面でのサポートが提供されます。',
    cabinetCta: 'VellumPDF Cabinetについて',
    cabinetActiveEyebrow: 'VellumPDF Cabinetライセンスが有効です',
    cabinetActiveTitle: (name) => `${name}の名義の確認書`,
    cabinetActiveText:
      'VellumPDF Cabinetライセンスが有効です。組織の名義で発行されるローカル処理の確認書を、ワンクリックで作成できます。スイス連邦データ保護法（nLPD）またはGDPRの処理記録に、そのまま使えます。',
    cabinetActiveButton: '確認書（PDF）を作成',
    cabinetActiveBusy: '確認書を作成しています…',
    cabinetActiveError: '確認書を作成できませんでした。もう一度お試しください。',
    pdf: {
      filename: 'local-processing-record-vellumpdf.pdf',
      docTitle: '処理記録の資料 — VellumPDFの利用',
      docSubject: 'VellumPDFツールによるPDFドキュメントの処理についての説明',
      generatedOn: (date) =>
        `VellumPDFツール（vellumpdf.ch）により、${date}にローカルで作成された書類`,
      headings: {
        organisme: '1. 組織',
        objet: '2. 目的',
        nature: '3. 処理の性質',
        destinataires: '4. データの受領者',
        transferts: '5. スイス／EU域外への移転',
        duree: '6. 発行者による保管期間',
        verification: '7. 確認方法',
        limites: '8. 限界',
      },
      texts: {
        objet: 'VellumPDFツールによる、PDFドキュメントの処理についての説明。',
        nature:
          'VellumPDFが提供する操作（PDFドキュメントの結合、分割、変換、文字認識、墨消し、暗号化、変更）は、サイトからダウンロードされたコードによって、ユーザーのブラウザー内で、ローカルに実行されます。処理されるファイルが、サーバーに送信されることも、保管されることも、ツールの発行者に閲覧されることも、一切ありません。',
        destinataires:
          'なし。VellumPDFを使うことで、ドキュメントが第三者に送信されることはありません。',
        transferts: 'VellumPDFの利用によって行われる移転は、ありません。',
        duree: '該当なし。ドキュメントは何も保管されません。',
        verification:
          '処理責任者は、特別な技術的知識がなくても、ご自身で確認できます。ドキュメントに対して操作を行っている間に、ブラウザーの開発者ツールの「ネットワーク」（「Network」）タブを開きます。そのドキュメントを含むリクエストは、1つも表示されないはずです。',
        limites:
          'この資料は、VellumPDFツールの技術的な動作を説明するもので、法的な助言でも、第三者が発行する認証でもありません。組織の処理記録における価値の評価は、これを記入し、その内容に責任を持つ処理責任者に委ねられます。',
      },
      fields: {
        nom: '氏名',
        adresse: '住所',
        lieu: '場所',
        date: '日付',
        responsable: '責任者',
      },
      signature: '署名：..........................................',
      footer: 'VellumPDFでローカルに作成した書類 — vellumpdf.ch',
    },
  },
  uk: {
    badge: 'Реєстр обробки даних',
    h1Line1: 'Реєстр вимагає відповіді.',
    h1Line2: 'Ваша: ніде.',
    hero:
      'Кожна організація, що веде реєстр обробки даних, мусить мати змогу описати для кожного інструмента, яким вона користується, куди потрапляють документи, з якими вона працює. З VellumPDF відповідь вміщується в одне слово, а ця довідка допоможе Вам викласти її письмово за лічені секунди.',
    explainEyebrow: 'Навіщо ця довідка',
    explainTitle: 'Документ для Вашого архіву, а не показна формальність.',
    explainP1:
      'Ця довідка на одній сторінці описує, як VellumPDF обробляє Ваші PDF-документи. Після заповнення даними Вашої організації вона стає частиною внутрішнього досьє, яке документує Ваш реєстр обробки даних, тобто документа, який подають, коли потрібно письмово показати, куди потрапляють документи, з якими Ви працюєте.',
    explainP2:
      'Водночас вона не є ні юридичною консультацією, ні сертифікацією, виданою третьою стороною, ні документом, підписаним видавцем VellumPDF: це технічний опис роботи інструмента, який Ви заповнюєте й зміст якого берете на себе у своїй організації.',
    busyMessage: 'Створення довідки…',
    cardTitle: 'Вкажіть дані Вашої організації',
    cardSubtitle:
      'Ці відомості зʼявляються лише в створеному PDF: вони не передаються і не зберігаються.',
    errorMessage: 'Не вдалося створити довідку. Перевірте введені відомості та спробуйте ще раз.',
    orgNameLabel: 'Назва організації',
    orgNamePlaceholder: 'Адвокатське бюро Коваленко та партнери',
    addressLabel: 'Адреса',
    addressOptional: '(необовʼязково)',
    addressPlaceholder: 'Вулиця Прикладна 12, 1200 Женева',
    responsableLabel: 'Імʼя відповідального за обробку',
    responsablePlaceholder: 'Імʼя Прізвище',
    fonctionLabel: 'Посада',
    fonctionPlaceholder: 'Партнер, DPO, адміністративний керівник…',
    lieuLabel: 'Місце',
    lieuPlaceholder: 'Женева',
    dateLabel: 'Дата',
    generateButton: 'Створити довідку',
    cabinetEyebrow: 'Щоб піти далі',
    cabinetTitle: 'Потрібне підтвердження, підписане видавцем?',
    cabinetText:
      'Ця довідка описує роботу інструмента; Ви самі її заповнюєте й берете на себе її зміст. Натомість ліцензія VellumPDF Cabinet надає підтвердження, складене та підписане видавцем, а також версію для встановлення у Вашій внутрішній мережі та письмову підтримку.',
    cabinetCta: 'Дізнатися про VellumPDF Cabinet',
    cabinetActiveEyebrow: 'Ліцензія VellumPDF Cabinet активна',
    cabinetActiveTitle: (name) => `Ваше підтвердження на імʼя ${name}`,
    cabinetActiveText:
      'Ваша ліцензія VellumPDF Cabinet активна: одним натисканням створіть підтвердження локальної обробки, оформлене на імʼя Вашої організації, готове для Вашого реєстру nLPD або GDPR.',
    cabinetActiveButton: 'Створити моє підтвердження (PDF)',
    cabinetActiveBusy: 'Створення підтвердження…',
    cabinetActiveError: 'Не вдалося створити підтвердження. Спробуйте ще раз.',
    pdf: {
      filename: 'dovidka-obrobka-vellumpdf.pdf',
      docTitle: 'Довідка про обробку даних — використання VellumPDF',
      docSubject: 'Опис обробки PDF-документів за допомогою інструмента VellumPDF',
      generatedOn: (date) =>
        `Документ створено локально ${date} за допомогою інструмента VellumPDF (vellumpdf.ch)`,
      headings: {
        organisme: '1. Організація',
        objet: '2. Предмет',
        nature: '3. Характер обробки',
        destinataires: '4. Одержувачі даних',
        transferts: '5. Передавання за межі Швейцарії / ЄС',
        duree: '6. Строк зберігання видавцем',
        verification: '7. Перевірка',
        limites: '8. Обмеження',
      },
      texts: {
        objet: 'Опис обробки PDF-документів за допомогою інструмента VellumPDF.',
        nature:
          'Операції, які пропонує VellumPDF (обʼєднання, розділення, конвертація, розпізнавання тексту, приховування даних, шифрування та зміна PDF-документів), виконуються локально, у браузері користувача, за допомогою коду, завантаженого з сайту. Оброблювані файли ні в який момент не передаються на сервер, не зберігаються і не переглядаються видавцем інструмента.',
        destinataires:
          'Жодних. Документи не передаються жодній третій стороні в результаті використання VellumPDF.',
        transferts: 'Внаслідок використання VellumPDF жодних передавань не відбувається.',
        duree: 'Не застосовується: жоден документ не зберігається.',
        verification:
          'Відповідальний за обробку може перевірити це самостійно, без особливих технічних знань: він відкриває вкладку «Мережа» («Network») інструментів розробника в браузері під час виконання операції над документом. Жодного запиту, що містить цей документ, не повинно зʼявитися.',
        limites:
          'Ця довідка описує технічну роботу інструмента VellumPDF; вона не є ні юридичною консультацією, ні сертифікацією, виданою третьою стороною. Оцінка її цінності для реєстру обробки даних організації належить відповідальному за обробку, який її заповнює й бере на себе її зміст.',
      },
      fields: {
        nom: 'Назва',
        adresse: 'Адреса',
        lieu: 'Місце',
        date: 'Дата',
        responsable: 'Відповідальний',
      },
      signature: 'Підпис: ..........................................',
      footer: 'Документ створено локально за допомогою VellumPDF — vellumpdf.ch',
    },
  },
  ko: {
    badge: '처리 기록부',
    h1Line1: '기록부에는 답이 필요합니다.',
    h1Line2: '저희의 답: 어디도 거치지 않습니다.',
    hero:
      '처리 기록부를 관리하는 모든 조직은 사용하는 각 도구에 대해, 그 도구가 다루는 문서가 어디로 가는지 설명할 수 있어야 합니다. VellumPDF에서는 그 답이 한 마디로 끝납니다. 이 확인서는 그 답을 몇 초 만에 서면으로 남기도록 도와 드립니다.',
    explainEyebrow: '이 확인서의 용도',
    explainTitle: '형식적인 서류가 아니라, 보관할 수 있는 문서입니다.',
    explainP1:
      '이 확인서는 VellumPDF가 PDF 문서를 어떻게 처리하는지 한 페이지로 설명합니다. 조직의 정보를 채우면 처리 기록부를 증빙하는 내부 서류철의 일부가 됩니다. 다루는 문서가 어디로 가는지 서면으로 보여 주어야 할 때 제시하는 문서입니다.',
    explainP2:
      '반면 이 확인서는 법률 자문도, 제3자가 발급한 인증도, VellumPDF 발행인이 서명한 문서도 아닙니다. 도구의 작동 방식에 대한 기술적 설명이며, 사용자가 채우고 조직 안에서 그 내용에 책임을 지는 문서입니다.',
    busyMessage: '확인서를 만드는 중…',
    cardTitle: '조직 정보를 입력하세요',
    cardSubtitle:
      '이 정보는 생성되는 PDF에만 표시되며, 전송되거나 저장되지 않습니다.',
    errorMessage: '확인서를 만들 수 없습니다. 입력한 정보를 확인하고 다시 시도해 주세요.',
    orgNameLabel: '조직 이름',
    orgNamePlaceholder: '김앤박 법률사무소',
    addressLabel: '주소',
    addressOptional: '(선택 사항)',
    addressPlaceholder: '예시로 12, 1200 제네바',
    responsableLabel: '처리 책임자 이름',
    responsablePlaceholder: '이름 성',
    fonctionLabel: '직책',
    fonctionPlaceholder: '파트너, DPO, 행정 담당자…',
    lieuLabel: '장소',
    lieuPlaceholder: '제네바',
    dateLabel: '날짜',
    generateButton: '확인서 만들기',
    cabinetEyebrow: '더 나아가려면',
    cabinetTitle: '발행인이 서명한 확인서가 필요하신가요?',
    cabinetText:
      '이 확인서는 도구의 작동 방식을 설명하며, 사용자가 채우고 그 내용에 책임을 집니다. 반면 VellumPDF Cabinet 라이선스는 발행인이 작성하고 서명한 확인서와 함께, 내부 네트워크에 설치할 수 있는 버전과 서면 지원을 제공합니다.',
    cabinetCta: 'VellumPDF Cabinet 알아보기',
    cabinetActiveEyebrow: 'VellumPDF Cabinet 라이선스 활성',
    cabinetActiveTitle: (name) => `${name} 명의의 확인서`,
    cabinetActiveText:
      'VellumPDF Cabinet 라이선스가 활성화되어 있습니다. 클릭 한 번으로 조직 명의의 로컬 처리 확인서를 만드세요. nLPD 또는 GDPR 기록부에 바로 쓸 수 있습니다.',
    cabinetActiveButton: '내 확인서 만들기(PDF)',
    cabinetActiveBusy: '확인서를 만드는 중…',
    cabinetActiveError: '확인서를 만들 수 없습니다. 다시 시도해 주세요.',
    pdf: {
      filename: 'processing-record-vellumpdf.pdf',
      docTitle: '처리 확인서 — VellumPDF 이용',
      docSubject: 'VellumPDF 도구를 통한 PDF 문서 처리에 관한 설명',
      generatedOn: (date) =>
        `VellumPDF 도구(vellumpdf.ch)로 ${date}에 로컬에서 생성된 문서`,
      headings: {
        organisme: '1. 조직',
        objet: '2. 목적',
        nature: '3. 처리의 성격',
        destinataires: '4. 데이터 수신자',
        transferts: '5. 스위스/EU 밖으로의 이전',
        duree: '6. 발행인의 보관 기간',
        verification: '7. 확인',
        limites: '8. 한계',
      },
      texts: {
        objet: 'VellumPDF 도구를 통한 PDF 문서 처리에 관한 설명.',
        nature:
          'VellumPDF가 제공하는 작업(PDF 문서의 병합, 분할, 변환, 텍스트 인식, 민감 정보 가리기, 암호화, 수정)은 사이트에서 내려받은 코드를 통해 사용자의 브라우저에서 로컬로 실행됩니다. 처리되는 파일은 어떤 시점에도 서버로 전송되거나 저장되거나 도구 발행인이 열람하지 않습니다.',
        destinataires:
          '없음. VellumPDF를 사용해도 문서가 어떤 제3자에게도 전달되지 않습니다.',
        transferts: 'VellumPDF를 사용해도 이전은 발생하지 않습니다.',
        duree: '해당 없음: 보관되는 문서가 없습니다.',
        verification:
          '처리 책임자는 특별한 기술 지식 없이도 직접 확인할 수 있습니다. 문서에 작업을 수행하는 동안 브라우저 개발자 도구의 「네트워크」(「Network」) 탭을 엽니다. 해당 문서가 담긴 요청이 나타나서는 안 됩니다.',
        limites:
          '이 확인서는 VellumPDF 도구의 기술적 작동 방식을 설명하며, 법률 자문도, 제3자가 발급한 인증도 아닙니다. 조직의 처리 기록부에서 이 확인서가 갖는 가치에 대한 평가는 이를 채우고 그 내용에 책임을 지는 처리 책임자의 몫입니다.',
      },
      fields: {
        nom: '이름',
        adresse: '주소',
        lieu: '장소',
        date: '날짜',
        responsable: '책임자',
      },
      signature: '서명: ..........................................',
      footer: 'VellumPDF로 로컬에서 만든 문서 — vellumpdf.ch',
    },
  },
  ru: {
    badge: 'Реестр обработки данных',
    h1Line1: 'Реестр требует ответа.',
    h1Line2: 'ваш ответ: нигде.',
    hero:
      'Любая организация, которая ведёт реестр обработки данных, должна уметь описать для каждого используемого инструмента, куда попадают документы, с которыми она работает. С VellumPDF ответ умещается в одно слово — а эта справка поможет вам записать его чёрным по белому за несколько секунд.',
    explainEyebrow: 'Для чего эта справка',
    explainTitle: 'Документ для вашего досье, а не талисман.',
    explainP1:
      'Эта справка описывает на одной странице, как VellumPDF обрабатывает ваши PDF-документы. После заполнения сведениями о вашей организации она пополняет внутреннее досье, в котором документирован ваш реестр обработки данных, — документ, который достают, когда нужно показать чёрным по белому, куда попадают документы, с которыми вы работаете.',
    explainP2:
      'При этом она не является ни юридической консультацией, ни сертификацией, выданной третьей стороной, ни документом, подписанным издателем VellumPDF: это техническое описание работы инструмента, которое вы дополняете и за содержание которого отвечаете внутри вашей организации.',
    busyMessage: 'Создание справки…',
    cardTitle: 'Укажите сведения о вашей организации',
    cardSubtitle:
      'Эти сведения появляются только в созданном PDF: они не передаются и не сохраняются.',
    errorMessage: 'Не удалось создать справку. Проверьте введённые данные и повторите попытку.',
    orgNameLabel: 'Название организации',
    orgNamePlaceholder: 'Юридическая контора «Дюпон и партнёры»',
    addressLabel: 'Адрес',
    addressOptional: '(необязательно)',
    addressPlaceholder: 'Rue de l’Exemple 12, 1200 Женева',
    responsableLabel: 'Имя ответственного за обработку',
    responsablePlaceholder: 'Имя Фамилия',
    fonctionLabel: 'Должность',
    fonctionPlaceholder: 'Партнёр, DPO, административный руководитель…',
    lieuLabel: 'Место',
    lieuPlaceholder: 'Женева',
    dateLabel: 'Дата',
    generateButton: 'Создать справку',
    cabinetEyebrow: 'Чтобы узнать больше',
    cabinetTitle: 'Нужно подтверждение, подписанное издателем?',
    cabinetText:
      'Эта справка описывает работу инструмента; вы заполняете её сами и отвечаете за неё. Лицензия VellumPDF Cabinet, напротив, включает подтверждение, оформленное и подписанное издателем, а также версию для установки во внутренней сети и поддержку в письменном виде.',
    cabinetCta: 'Узнать о VellumPDF Cabinet',
    cabinetActiveEyebrow: 'Лицензия VellumPDF Cabinet активна',
    cabinetActiveTitle: (name) => `Ваше подтверждение на имя ${name}`,
    cabinetActiveText:
      'ваша лицензия VellumPDF Cabinet активна: создайте одним щелчком подтверждение локальной обработки, оформленное на имя вашей организации и готовое пополнить ваш реестр nLPD или GDPR.',
    cabinetActiveButton: 'Создать моё подтверждение (PDF)',
    cabinetActiveBusy: 'Создание подтверждения…',
    cabinetActiveError: 'Не удалось создать подтверждение. Повторите попытку.',
    pdf: {
      filename: 'spravka-ob-obrabotke-vellumpdf.pdf',
      docTitle: 'Справка об обработке — использование VellumPDF',
      docSubject: 'Описание обработки PDF-документов с помощью инструмента VellumPDF',
      generatedOn: (date) =>
        `Документ создан локально ${date} с помощью инструмента VellumPDF (vellumpdf.ch)`,
      headings: {
        organisme: '1. Организация',
        objet: '2. Предмет',
        nature: '3. Характер обработки',
        destinataires: '4. Получатели данных',
        transferts: '5. Передача за пределы Швейцарии / ЕС',
        duree: '6. Срок хранения у издателя',
        verification: '7. Проверка',
        limites: '8. Ограничения',
      },
      texts: {
        objet: 'Описание обработки PDF-документов с помощью инструмента VellumPDF.',
        nature:
          'Операции, предлагаемые VellumPDF, — объединение, разделение, преобразование, распознавание текста, скрытие данных, шифрование и изменение PDF-документов — выполняются локально, браузером пользователя, с помощью кода, загруженного с сайта. Обрабатываемые файлы ни в какой момент не передаются на сервер, не хранятся и не просматриваются издателем инструмента.',
        destinataires:
          'Нет. Документы не передаются никаким третьим лицам в связи с использованием VellumPDF.',
        transferts: 'В связи с использованием VellumPDF никакой передачи не происходит.',
        duree: 'Неприменимо: ни один документ не хранится.',
        verification:
          'Ответственный за обработку может убедиться в этом сам, без особых технических навыков: он открывает вкладку «Сеть» («Network») в инструментах разработчика своего браузера, пока над документом выполняется операция. Ни одного запроса, содержащего этот документ, там появиться не должно.',
        limites:
          'Настоящая справка описывает техническую работу инструмента VellumPDF; она не является ни юридической консультацией, ни сертификацией, выданной третьей стороной. Оценка её значения для реестра обработки данных организации относится к ответственному за обработку, который дополняет её и отвечает за её содержание.',
      },
      fields: {
        nom: 'Название',
        adresse: 'Адрес',
        lieu: 'Место',
        date: 'Дата',
        responsable: 'Ответственный',
      },
      signature: 'Подпись: ..........................................',
      footer: 'Документ создан локально с помощью VellumPDF — vellumpdf.ch',
    },
  },
  zh: {
    badge: '处理活动记录册',
    h1Line1: '记录册需要一个答案。',
    h1Line2: '您的答案是：哪里也没去。',
    hero:
      '任何保存处理活动记录册的机构，都必须能够说明：对于它所使用的每一个工具，它所处理的文档去了哪里。使用 VellumPDF，答案只有一个词——而这份说明可以帮助您在几秒钟内把它白纸黑字地写下来。',
    explainEyebrow: '这份说明有什么用',
    explainTitle: '是您档案中的一份材料，而不是一块摆设。',
    explainP1:
      '这份说明用一页纸，描述了 VellumPDF 如何处理您的 PDF 文档。填入您所在机构的信息后，它会归入记录您处理活动记录册的内部档案——当需要白纸黑字地说明您所处理的文档去了哪里时，拿出来的就是这份材料。',
    explainP2:
      '但它既不是法律意见，也不是由第三方出具的认证，更不是由 VellumPDF 出版方签署的文件：它是对工具运作方式的技术性描述，由您自己填写，并由您在所在机构内对其内容负责。',
    busyMessage: '正在生成说明…',
    cardTitle: '请填写您所在的机构',
    cardSubtitle:
      '这些信息只会出现在生成的 PDF 上：不会被传输，也不会被保存。',
    errorMessage: '生成说明失败。请检查所填写的信息，然后重试。',
    orgNameLabel: '机构名称',
    orgNamePlaceholder: '杜邦联合律师事务所',
    addressLabel: '地址',
    addressOptional: '（可选）',
    addressPlaceholder: '示例街 12 号，1200 日内瓦',
    responsableLabel: '处理负责人姓名',
    responsablePlaceholder: '姓名',
    fonctionLabel: '职务',
    fonctionPlaceholder: '合伙人、数据保护官（DPO）、行政主管……',
    lieuLabel: '地点',
    lieuPlaceholder: '日内瓦',
    dateLabel: '日期',
    generateButton: '生成说明',
    cabinetEyebrow: '想了解更多',
    cabinetTitle: '需要由出版方签署的证明吗？',
    cabinetText:
      '这份说明描述的是工具的运作方式；由您来填写，并由您负责。VellumPDF Cabinet 许可证则提供由出版方出具并签署的证明，还有可安装在您内部网络上的版本，以及书面支持。',
    cabinetCta: '了解 VellumPDF Cabinet',
    cabinetActiveEyebrow: 'VellumPDF Cabinet 许可证已激活',
    cabinetActiveTitle: (name) => `您的证明，以 ${name} 的名义出具`,
    cabinetActiveText:
      '您的 VellumPDF Cabinet 许可证已激活：只需一次点击，即可生成以您所在机构名义出具的本地处理证明，可直接归入您的 nLPD 或 GDPR 记录册。',
    cabinetActiveButton: '生成我的证明（PDF）',
    cabinetActiveBusy: '正在生成证明…',
    cabinetActiveError: '生成证明失败。请重试。',
    pdf: {
      filename: 'fiche-traitement-vellumpdf.pdf',
      docTitle: '处理说明——VellumPDF 的使用',
      docSubject: '使用 VellumPDF 工具处理 PDF 文档的说明',
      generatedOn: (date) =>
        `本文档于 ${date} 使用 VellumPDF 工具（vellumpdf.ch）在本地生成`,
      headings: {
        organisme: '1. 机构',
        objet: '2. 事由',
        nature: '3. 处理的性质',
        destinataires: '4. 数据的接收方',
        transferts: '5. 向瑞士/欧盟境外的传输',
        duree: '6. 出版方的保存期限',
        verification: '7. 验证',
        limites: '8. 局限',
      },
      texts: {
        objet: '说明使用 VellumPDF 工具处理 PDF 文档的方式。',
        nature:
          'VellumPDF 提供的各项操作——合并、拆分、转换、文字识别、涂黑、加密和修改 PDF 文档——都由用户的浏览器在本地执行，所用的代码从本网站下载。被处理的文件在任何时候都不会传输到服务器，也不会被工具的出版方存储或查看。',
        destinataires:
          '无。使用 VellumPDF 不会使文档被传输给任何第三方。',
        transferts: '使用 VellumPDF 不会产生任何传输。',
        duree: '不适用：不保存任何文档。',
        verification:
          '处理负责人无需特别的技术能力，即可自行验证：在某个文档正在被处理时，打开浏览器开发者工具中的“网络”（Network）标签页。其中不应出现任何包含该文档的请求。',
        limites:
          '本说明描述的是 VellumPDF 工具的技术运作方式；它既不构成法律意见，也不构成由第三方出具的认证。它对于该机构的处理活动记录册有多大价值，由处理负责人自行判断，处理负责人负责填写并对其内容负责。',
      },
      fields: {
        nom: '名称',
        adresse: '地址',
        lieu: '地点',
        date: '日期',
        responsable: '负责人',
      },
      signature: '签名：..........................................',
      footer: '本文档使用 VellumPDF 在本地生成——vellumpdf.ch',
    },
  },
  pl: {
    badge: 'Rejestr czynności przetwarzania',
    h1Line1: 'Rejestr wymaga odpowiedzi.',
    h1Line2: 'Twoja: donikąd.',
    hero:
      'Każda organizacja prowadząca rejestr czynności przetwarzania musi umieć opisać, dla każdego używanego narzędzia, dokąd trafiają przetwarzane przez nie dokumenty. Przy VellumPDF odpowiedź mieści się w jednym słowie — a ta karta pomoże Ci ująć to na piśmie w kilka sekund.',
    explainEyebrow: 'Do czego służy ta karta',
    explainTitle: 'Dokument do Twojego archiwum, a nie fasadowa formalność.',
    explainP1:
      'Ta karta opisuje na jednej stronie, jak VellumPDF przetwarza Twoje dokumenty PDF. Po wypełnieniu danymi Twojej organizacji staje się częścią wewnętrznej dokumentacji potwierdzającej Twój rejestr czynności przetwarzania — dokumentem przedstawianym, gdy trzeba pisemnie wykazać, dokąd trafiają przetwarzane przez Ciebie dokumenty.',
    explainP2:
      'Nie stanowi ona jednak ani porady prawnej, ani certyfikacji wydanej przez podmiot trzeci, ani dokumentu podpisanego przez wydawcę VellumPDF: to techniczny opis działania narzędzia, który wypełniasz i za którego treść odpowiadasz w swojej organizacji.',
    busyMessage: 'Generowanie karty…',
    cardTitle: 'Podaj dane swojej organizacji',
    cardSubtitle:
      'Te informacje pojawiają się wyłącznie w wygenerowanym pliku PDF: nie są przekazywane ani przechowywane.',
    errorMessage: 'Nie udało się wygenerować karty. Sprawdź wpisane informacje i spróbuj ponownie.',
    orgNameLabel: 'Nazwa organizacji',
    orgNamePlaceholder: 'Kancelaria Kowalski i wspólnicy',
    addressLabel: 'Adres',
    addressOptional: '(opcjonalnie)',
    addressPlaceholder: 'ul. Przykładowa 12, 00-001 Warszawa',
    responsableLabel: 'Imię i nazwisko osoby odpowiedzialnej za przetwarzanie',
    responsablePlaceholder: 'Imię Nazwisko',
    fonctionLabel: 'Funkcja',
    fonctionPlaceholder: 'Wspólnik, IOD, kierownik administracyjny…',
    lieuLabel: 'Miejscowość',
    lieuPlaceholder: 'Warszawa',
    dateLabel: 'Data',
    generateButton: 'Wygeneruj kartę',
    cabinetEyebrow: 'Aby pójść dalej',
    cabinetTitle: 'Potrzebujesz potwierdzenia podpisanego przez wydawcę?',
    cabinetText:
      'Ta karta opisuje działanie narzędzia; to Ty ją wypełniasz i odpowiadasz za jej treść. Licencja VellumPDF Cabinet z kolei dostarcza potwierdzenie sporządzone i podpisane przez wydawcę, a także wersję instalowalną w Twojej sieci wewnętrznej i wsparcie na piśmie.',
    cabinetCta: 'Poznaj VellumPDF Cabinet',
    cabinetActiveEyebrow: 'Aktywna licencja VellumPDF Cabinet',
    cabinetActiveTitle: (name) => `Twoje potwierdzenie, na nazwę ${name}`,
    cabinetActiveText:
      'Twoja licencja VellumPDF Cabinet jest aktywna: wygeneruj jednym kliknięciem potwierdzenie lokalnego przetwarzania wystawione na nazwę Twojej organizacji, gotowe do Twojego rejestru nLPD lub RODO.',
    cabinetActiveButton: 'Wygeneruj moje potwierdzenie (PDF)',
    cabinetActiveBusy: 'Generowanie potwierdzenia…',
    cabinetActiveError: 'Nie udało się wygenerować potwierdzenia. Spróbuj ponownie.',
    pdf: {
      filename: 'karta-przetwarzania-vellumpdf.pdf',
      docTitle: 'Karta przetwarzania — użycie VellumPDF',
      docSubject: 'Opis przetwarzania dokumentów PDF za pomocą narzędzia VellumPDF',
      generatedOn: (date) =>
        `Dokument wygenerowany lokalnie dnia ${date} za pomocą narzędzia VellumPDF (vellumpdf.ch)`,
      headings: {
        organisme: '1. Organizacja',
        objet: '2. Przedmiot',
        nature: '3. Charakter przetwarzania',
        destinataires: '4. Odbiorcy danych',
        transferts: '5. Transfery poza Szwajcarię / UE',
        duree: '6. Okres przechowywania przez wydawcę',
        verification: '7. Weryfikacja',
        limites: '8. Ograniczenia',
      },
      texts: {
        objet: 'Opis przetwarzania dokumentów PDF za pomocą narzędzia VellumPDF.',
        nature:
          'Operacje oferowane przez VellumPDF — łączenie, dzielenie, konwersja, rozpoznawanie tekstu, zaczernianie, szyfrowanie i modyfikacja dokumentów PDF — są wykonywane lokalnie, w przeglądarce użytkownika, za pomocą kodu pobranego ze strony. Przetwarzane pliki nie są w żadnym momencie przekazywane na serwer, ani przechowywane, ani odczytywane przez wydawcę narzędzia.',
        destinataires:
          'Brak. Dokumenty nie są przekazywane żadnemu podmiotowi trzeciemu w związku z korzystaniem z VellumPDF.',
        transferts: 'Żaden transfer nie zachodzi w związku z korzystaniem z VellumPDF.',
        duree: 'Nie dotyczy: żaden dokument nie jest przechowywany.',
        verification:
          'Osoba odpowiedzialna za przetwarzanie może zweryfikować to samodzielnie, bez szczególnej wiedzy technicznej: otwiera kartę „Sieć” („Network”) narzędzi deweloperskich przeglądarki podczas wykonywania operacji na dokumencie. Nie powinno pojawić się żadne żądanie zawierające ten dokument.',
        limites:
          'Niniejsza karta opisuje techniczne działanie narzędzia VellumPDF; nie stanowi ani porady prawnej, ani certyfikacji wydanej przez podmiot trzeci. Ocena jej wartości dla rejestru czynności przetwarzania organizacji należy do osoby odpowiedzialnej za przetwarzanie, która ją wypełnia i odpowiada za jej treść.',
      },
      fields: {
        nom: 'Nazwa',
        adresse: 'Adres',
        lieu: 'Miejscowość',
        date: 'Data',
        responsable: 'Odpowiedzialny',
      },
      signature: 'Podpis: ..........................................',
      footer: 'Dokument wygenerowany lokalnie za pomocą VellumPDF — vellumpdf.ch',
    },
  },
  tr: {
    badge: 'İşleme kaydı',
    h1Line1: 'Bir kayıt bir yanıt gerektirir.',
    h1Line2: 'Sizinki: hiçbir yer.',
    hero:
      'Bir işleme kaydı tutan her kuruluş, kullandığı her araç için, işlediği belgelerin nereye gittiğini açıklayabilmelidir. VellumPDF ile yanıt tek bir kelimeye sığar — ve bu belge, bunu birkaç saniyede yazılı hale getirmenize yardımcı olur.',
    explainEyebrow: 'Bu belge ne işe yarar',
    explainTitle: 'Arşiviniz için bir belge, gösterişlik bir formalite değil.',
    explainP1:
      'Bu belge, VellumPDF’in PDF belgelerinizi nasıl işlediğini tek bir sayfada açıklar. Kuruluşunuzun bilgileriyle doldurulduktan sonra, işleme kaydınızı belgeleyen iç dosyanızın bir parçası haline gelir — işlediğiniz belgelerin nereye gittiğini yazılı olarak göstermeniz gerektiğinde sunulan belge.',
    explainP2:
      'Bununla birlikte, ne hukuki bir danışmanlık, ne üçüncü bir taraf tarafından verilen bir sertifika, ne de VellumPDF’in yayıncısı tarafından imzalanmış bir belge oluşturur: aracın işleyişinin teknik bir açıklamasıdır, doldurup içeriğini kuruluşunuz içinde üstlendiğiniz.',
    busyMessage: 'Belge oluşturuluyor…',
    cardTitle: 'Kuruluşunuzun bilgilerini girin',
    cardSubtitle:
      'Bu bilgiler yalnızca oluşturulan PDF’te görünür: iletilmez veya saklanmaz.',
    errorMessage: 'Belge oluşturulamadı. Girdiğiniz bilgileri kontrol edin ve tekrar deneyin.',
    orgNameLabel: 'Kuruluş adı',
    orgNamePlaceholder: 'Yılmaz ve Ortakları Bürosu',
    addressLabel: 'Adres',
    addressOptional: '(isteğe bağlı)',
    addressPlaceholder: 'Örnek Caddesi 12, 1200 Cenevre',
    responsableLabel: 'İşlemeden sorumlu kişinin adı',
    responsablePlaceholder: 'Ad Soyad',
    fonctionLabel: 'Görev',
    fonctionPlaceholder: 'Ortak, veri koruma sorumlusu, idari sorumlu…',
    lieuLabel: 'Yer',
    lieuPlaceholder: 'Cenevre',
    dateLabel: 'Tarih',
    generateButton: 'Belgeyi oluştur',
    cabinetEyebrow: 'Daha ileri gitmek için',
    cabinetTitle: 'Yayıncı tarafından imzalanmış bir onaya mı ihtiyacınız var?',
    cabinetText:
      'Bu belge, aracın işleyişini açıklar; onu dolduran ve içeriğini üstlenen sizsiniz. VellumPDF Cabinet lisansı ise, yayıncı tarafından yazılıp imzalanmış bir onay, iç ağınıza kurulabilen bir sürüm ve yazılı destek sağlar.',
    cabinetCta: 'VellumPDF Cabinet’i tanıyın',
    cabinetActiveEyebrow: 'VellumPDF Cabinet lisansı etkin',
    cabinetActiveTitle: (name) => `Onayınız, ${name} adına`,
    cabinetActiveText:
      'VellumPDF Cabinet lisansınız etkin: kuruluşunuz adına düzenlenen, nLPD veya GDPR kaydınız için hazır yerel işleme onayını tek tıkla oluşturun.',
    cabinetActiveButton: 'Onayımı oluştur (PDF)',
    cabinetActiveBusy: 'Onay oluşturuluyor…',
    cabinetActiveError: 'Onay oluşturulamadı. Tekrar deneyin.',
    pdf: {
      filename: 'islem-belgesi-vellumpdf.pdf',
      docTitle: 'İşleme belgesi — VellumPDF kullanımı',
      docSubject: 'VellumPDF aracı aracılığıyla PDF belgelerinin işlenmesinin açıklaması',
      generatedOn: (date) =>
        `Belge, ${date} tarihinde VellumPDF aracıyla (vellumpdf.ch) yerel olarak oluşturuldu`,
      headings: {
        organisme: '1. Kuruluş',
        objet: '2. Konu',
        nature: '3. İşlemenin niteliği',
        destinataires: '4. Verilerin alıcıları',
        transferts: '5. İsviçre / AB dışına aktarımlar',
        duree: '6. Yayıncı tarafından saklama süresi',
        verification: '7. Doğrulama',
        limites: '8. Sınırlar',
      },
      texts: {
        objet: 'VellumPDF aracı aracılığıyla PDF belgelerinin işlenmesinin açıklaması.',
        nature:
          'VellumPDF’in sunduğu işlemler — PDF belgelerinin birleştirilmesi, bölünmesi, dönüştürülmesi, metin tanıma, karartma, şifreleme ve değiştirilmesi — siteden indirilen bir kod aracılığıyla, kullanıcının tarayıcısında yerel olarak gerçekleştirilir. İşlenen dosyalar hiçbir anda bir sunucuya iletilmez, saklanmaz veya aracın yayıncısı tarafından görüntülenmez.',
        destinataires:
          'Hiçbiri. VellumPDF kullanımı yoluyla belgeler hiçbir üçüncü tarafa iletilmez.',
        transferts: 'VellumPDF kullanımı yoluyla hiçbir aktarım gerçekleşmez.',
        duree: 'Geçerli değil: hiçbir belge saklanmaz.',
        verification:
          'İşlemeden sorumlu kişi, özel bir teknik bilgiye gerek olmadan bunu kendisi doğrulayabilir: bir belge üzerinde bir işlem yapılırken tarayıcının geliştirici araçlarındaki «Ağ» («Network») sekmesini açar. Bu belgeyi içeren hiçbir istek görünmemelidir.',
        limites:
          'Bu belge, VellumPDF aracının teknik işleyişini açıklar; ne hukuki bir danışmanlık ne de üçüncü bir taraf tarafından verilen bir sertifika oluşturur. Kuruluşun işleme kaydı için değerinin değerlendirilmesi, onu dolduran ve içeriğini üstlenen işlemeden sorumlu kişiye aittir.',
      },
      fields: {
        nom: 'Ad',
        adresse: 'Adres',
        lieu: 'Yer',
        date: 'Tarih',
        responsable: 'Sorumlu',
      },
      signature: 'İmza: ..........................................',
      footer: 'VellumPDF ile yerel olarak oluşturulan belge — vellumpdf.ch',
    },
  },
  id: {
    badge: 'Registrasi pemrosesan',
    h1Line1: 'Sebuah registrasi membutuhkan jawaban.',
    h1Line2: 'Jawaban Anda: tidak ke mana pun.',
    hero:
      'Setiap organisasi yang menyimpan registrasi pemrosesan perlu dapat menjelaskan, untuk setiap alat yang digunakan, ke mana dokumen yang ditanganinya pergi. Dengan VellumPDF, jawabannya cukup satu kata — dan lembar ini membantu Anda menuliskannya secara tertulis dalam beberapa detik.',
    explainEyebrow: 'Untuk apa lembar ini',
    explainTitle: 'Dokumen untuk arsip Anda, bukan formalitas semata.',
    explainP1:
      'Lembar ini menjelaskan, dalam satu halaman, bagaimana VellumPDF memproses dokumen PDF Anda. Setelah diisi dengan data organisasi Anda, lembar ini menjadi bagian dari berkas internal yang mendokumentasikan registrasi pemrosesan Anda — dokumen yang ditunjukkan saat Anda perlu menunjukkan secara tertulis ke mana dokumen yang Anda tangani pergi.',
    explainP2:
      'Namun, lembar ini bukan nasihat hukum, bukan sertifikasi yang diterbitkan pihak ketiga, maupun dokumen yang ditandatangani penerbit VellumPDF: ini adalah deskripsi teknis cara kerja alat, yang Anda isi dan yang isinya menjadi tanggung jawab organisasi Anda sendiri.',
    busyMessage: 'Membuat lembar…',
    cardTitle: 'Masukkan data organisasi Anda',
    cardSubtitle:
      'Informasi ini hanya muncul dalam PDF yang dihasilkan: tidak dikirim maupun disimpan.',
    errorMessage: 'Lembar ini tidak dapat dibuat. Periksa informasi yang dimasukkan dan coba lagi.',
    orgNameLabel: 'Nama organisasi',
    orgNamePlaceholder: 'Kantor Santoso dan rekan',
    addressLabel: 'Alamat',
    addressOptional: '(opsional)',
    addressPlaceholder: 'Jalan Contoh No. 12, 1200 Jenewa',
    responsableLabel: 'Nama penanggung jawab pemrosesan',
    responsablePlaceholder: 'Nama Lengkap',
    fonctionLabel: 'Jabatan',
    fonctionPlaceholder: 'Rekan, DPO, penanggung jawab administrasi…',
    lieuLabel: 'Lokasi',
    lieuPlaceholder: 'Jenewa',
    dateLabel: 'Tanggal',
    generateButton: 'Buat lembar',
    cabinetEyebrow: 'Untuk lebih lanjut',
    cabinetTitle: 'Perlu konfirmasi yang ditandatangani penerbit?',
    cabinetText:
      'Lembar ini menjelaskan cara kerja alat; Andalah yang mengisinya dan bertanggung jawab atas isinya. Lisensi VellumPDF Cabinet, sebaliknya, menyediakan konfirmasi yang ditulis dan ditandatangani oleh penerbit, ditambah versi yang dapat dipasang di jaringan internal Anda dan dukungan tertulis.',
    cabinetCta: 'Kenali VellumPDF Cabinet',
    cabinetActiveEyebrow: 'Lisensi VellumPDF Cabinet aktif',
    cabinetActiveTitle: (name) => `Konfirmasi Anda, atas nama ${name}`,
    cabinetActiveText:
      'Lisensi VellumPDF Cabinet Anda aktif: buat dengan satu klik konfirmasi pemrosesan lokal yang diterbitkan atas nama organisasi Anda, siap untuk registrasi nLPD atau RGPD Anda.',
    cabinetActiveButton: 'Buat konfirmasi saya (PDF)',
    cabinetActiveBusy: 'Membuat konfirmasi…',
    cabinetActiveError: 'Konfirmasi ini tidak dapat dibuat. Coba lagi.',
    pdf: {
      filename: 'lembar-pemrosesan-vellumpdf.pdf',
      docTitle: 'Lembar pemrosesan — penggunaan VellumPDF',
      docSubject: 'Deskripsi pemrosesan dokumen PDF melalui alat VellumPDF',
      generatedOn: (date) =>
        `Dokumen dibuat secara lokal pada ${date} dengan alat VellumPDF (vellumpdf.ch)`,
      headings: {
        organisme: '1. Organisasi',
        objet: '2. Tujuan',
        nature: '3. Sifat pemrosesan',
        destinataires: '4. Penerima data',
        transferts: '5. Transfer ke luar Swiss / UE',
        duree: '6. Masa penyimpanan oleh penerbit',
        verification: '7. Verifikasi',
        limites: '8. Batasan',
      },
      texts: {
        objet: 'Deskripsi pemrosesan dokumen PDF melalui alat VellumPDF.',
        nature:
          'Operasi yang ditawarkan VellumPDF — penggabungan, pembagian, konversi, pengenalan teks, penyensoran, enkripsi, dan pengeditan dokumen PDF — dijalankan secara lokal, di peramban pengguna, melalui kode yang diunduh dari situs. Berkas yang diproses tidak pernah dikirim ke server, tidak disimpan, maupun diakses oleh penerbit alat.',
        destinataires:
          'Tidak ada. Dokumen tidak dikirim ke pihak ketiga mana pun melalui penggunaan VellumPDF.',
        transferts: 'Tidak ada transfer yang terjadi melalui penggunaan VellumPDF.',
        duree: 'Tidak berlaku: tidak ada dokumen yang disimpan.',
        verification:
          'Penanggung jawab pemrosesan dapat memeriksanya sendiri, tanpa pengetahuan teknis khusus: buka tab «Network» («Jaringan») pada alat pengembang peramban selama operasi dilakukan pada sebuah dokumen. Tidak ada permintaan yang mengandung dokumen tersebut yang seharusnya muncul.',
        limites:
          'Lembar ini menjelaskan cara kerja teknis alat VellumPDF; ini bukan nasihat hukum maupun sertifikasi yang diterbitkan pihak ketiga. Penilaian nilai lembar ini untuk registrasi pemrosesan organisasi menjadi tanggung jawab penanggung jawab pemrosesan, yang mengisinya dan bertanggung jawab atas isinya.',
      },
      fields: {
        nom: 'Nama',
        adresse: 'Alamat',
        lieu: 'Lokasi',
        date: 'Tanggal',
        responsable: 'Penanggung jawab',
      },
      signature: 'Tanda tangan: ..........................................',
      footer: 'Dokumen dibuat secara lokal dengan VellumPDF — vellumpdf.ch',
    },
  },
  nl: {
    badge: 'Verwerkingsregister',
    h1Line1: 'Een register vraagt om een antwoord.',
    h1Line2: 'Het uwe: nergens.',
    hero:
      'Elke organisatie die een verwerkingsregister bijhoudt, moet voor elke tool die zij gebruikt kunnen beschrijven waar de documenten die zij verwerkt naartoe gaan. Bij VellumPDF past het antwoord in één woord — en dit document helpt u dat in enkele seconden zwart op wit te zetten.',
    explainEyebrow: 'Waarvoor dit document dient',
    explainTitle: 'Een stuk voor uw dossier, geen uithangbord.',
    explainP1:
      'Dit document beschrijft op één pagina hoe VellumPDF uw PDF-documenten verwerkt. Eenmaal ingevuld met de gegevens van uw organisatie, maakt het deel uit van het interne dossier waarmee u uw verwerkingsregister documenteert — het stuk dat u erbij haalt wanneer u zwart op wit moet laten zien waar de documenten die u verwerkt naartoe gaan.',
    explainP2:
      'Het is echter geen juridisch advies, geen certificering door een derde partij, en geen door de uitgever van VellumPDF ondertekend document: het is een technische beschrijving van de werking van de tool, die u zelf invult en waarvan u de inhoud binnen uw organisatie voor uw rekening neemt.',
    busyMessage: 'Document wordt gegenereerd…',
    cardTitle: 'Vul de gegevens van uw organisatie in',
    cardSubtitle:
      'Deze gegevens verschijnen alleen op het gegenereerde PDF-bestand: ze worden niet verzonden en niet bewaard.',
    errorMessage: 'Het genereren van het document is mislukt. Controleer de ingevoerde gegevens en probeer het opnieuw.',
    orgNameLabel: 'Naam van de organisatie',
    orgNamePlaceholder: 'Advocatenkantoor Jansen & partners',
    addressLabel: 'Adres',
    addressOptional: '(optioneel)',
    addressPlaceholder: 'Voorbeeldstraat 12, 1200 Genève',
    responsableLabel: 'Naam van de verwerkingsverantwoordelijke',
    responsablePlaceholder: 'Voornaam Achternaam',
    fonctionLabel: 'Functie',
    fonctionPlaceholder: 'Vennoot, DPO, administratief verantwoordelijke…',
    lieuLabel: 'Plaats',
    lieuPlaceholder: 'Genève',
    dateLabel: 'Datum',
    generateButton: 'Document genereren',
    cabinetEyebrow: 'Verder gaan',
    cabinetTitle: 'Heeft u een door de uitgever ondertekende bevestiging nodig?',
    cabinetText:
      'Dit document beschrijft de werking van de tool; u vult het zelf in en neemt de inhoud ervan voor uw rekening. De licentie VellumPDF Cabinet biedt daarentegen een door de uitgever opgestelde en ondertekende bevestiging, samen met een installeerbare versie op uw interne netwerk en ondersteuning op schrift.',
    cabinetCta: 'Meer over VellumPDF Cabinet',
    cabinetActiveEyebrow: 'Actieve VellumPDF Cabinet-licentie',
    cabinetActiveTitle: (name) => `Uw bevestiging, op naam van ${name}`,
    cabinetActiveText:
      'Uw VellumPDF Cabinet-licentie is actief: genereer met één klik de bevestiging van lokale verwerking op naam van uw organisatie, klaar voor uw AVG- of nLPD-register.',
    cabinetActiveButton: 'Mijn bevestiging genereren (PDF)',
    cabinetActiveBusy: 'Bevestiging wordt gegenereerd…',
    cabinetActiveError: 'Het genereren van de bevestiging is mislukt. Probeer het opnieuw.',
    pdf: {
      filename: 'verwerkingsdocument-vellumpdf.pdf',
      docTitle: 'Verwerkingsdocument — gebruik van VellumPDF',
      docSubject: 'Beschrijving van de verwerking van PDF-documenten via de tool VellumPDF',
      generatedOn: (date) =>
        `Document lokaal gegenereerd op ${date} met de tool VellumPDF (vellumpdf.ch)`,
      headings: {
        organisme: '1. Organisatie',
        objet: '2. Onderwerp',
        nature: '3. Aard van de verwerking',
        destinataires: '4. Ontvangers van de gegevens',
        transferts: '5. Doorgiften buiten Zwitserland / de EU',
        duree: '6. Bewaartermijn bij de uitgever',
        verification: '7. Controle',
        limites: '8. Beperkingen',
      },
      texts: {
        objet: 'Beschrijving van de verwerking van PDF-documenten via de tool VellumPDF.',
        nature:
          'De door VellumPDF aangeboden bewerkingen — samenvoegen, splitsen, converteren, tekstherkenning, zwartlakken, versleutelen en wijzigen van PDF-documenten — worden lokaal uitgevoerd, in de browser van de gebruiker, via code die van de website wordt gedownload. De verwerkte bestanden worden op geen enkel moment naar een server verzonden, noch opgeslagen, noch geraadpleegd door de uitgever van de tool.',
        destinataires:
          'Geen. De documenten worden door het gebruik van VellumPDF aan geen enkele derde partij doorgegeven.',
        transferts: 'Er vindt geen enkele doorgifte plaats door het gebruik van VellumPDF.',
        duree: 'Niet van toepassing: er wordt geen enkel document bewaard.',
        verification:
          'De verwerkingsverantwoordelijke kan dit zelf controleren, zonder bijzondere technische kennis: hij opent het tabblad "Netwerk" ("Network") van de ontwikkelaarstools van de browser terwijl een bewerking op een document wordt uitgevoerd. Er mag geen enkel verzoek verschijnen dat dit document bevat.',
        limites:
          'Dit document beschrijft de technische werking van de tool VellumPDF; het vormt geen juridisch advies en geen certificering door een derde partij. De beoordeling van de waarde ervan voor het verwerkingsregister van de organisatie is aan de verwerkingsverantwoordelijke, die het invult en de inhoud ervan voor zijn rekening neemt.',
      },
      fields: {
        nom: 'Naam',
        adresse: 'Adres',
        lieu: 'Plaats',
        date: 'Datum',
        responsable: 'Verantwoordelijke',
      },
      signature: 'Handtekening: ..........................................',
      footer: 'Document lokaal geproduceerd met VellumPDF — vellumpdf.ch',
    },
  },
  vi: {
    badge: 'Sổ theo dõi xử lý dữ liệu',
    h1Line1: 'Một sổ theo dõi đòi hỏi một câu trả lời.',
    h1Line2: 'Câu trả lời của bạn: không đi đâu cả.',
    hero:
      'Mọi tổ chức lưu giữ sổ theo dõi xử lý dữ liệu đều phải có khả năng mô tả, đối với mỗi công cụ mà mình sử dụng, tài liệu mà mình xử lý thực sự đi đâu. Với VellumPDF, câu trả lời chỉ gói gọn trong một từ — và tài liệu này giúp bạn viết rõ nó ra bằng văn bản, chỉ trong vài giây.',
    explainEyebrow: 'Tài liệu này dùng để làm gì',
    explainTitle: 'Một tài liệu cho hồ sơ của bạn, không phải một hình thức đối phó.',
    explainP1:
      'Tài liệu này mô tả, trong một trang, cách VellumPDF xử lý các tài liệu PDF của bạn. Sau khi được điền đầy đủ thông tin về tổ chức của bạn, nó trở thành một phần của hồ sơ nội bộ ghi lại sổ theo dõi xử lý dữ liệu của bạn — tài liệu bạn lấy ra khi cần chứng minh bằng văn bản tài liệu mà bạn xử lý đi đâu.',
    explainP2:
      'Tuy nhiên, đây không phải là tư vấn pháp lý, cũng không phải chứng nhận do bên thứ ba cấp, cũng không phải một tài liệu do đơn vị xuất bản VellumPDF ký: đây là một mô tả kỹ thuật về cách công cụ hoạt động, do bạn tự điền và tự chịu trách nhiệm về nội dung trong tổ chức của mình.',
    busyMessage: 'Đang tạo tài liệu…',
    cardTitle: 'Nhập thông tin tổ chức của bạn',
    cardSubtitle:
      'Thông tin này chỉ xuất hiện trên tệp PDF được tạo ra: nó không được gửi đi cũng không được lưu giữ.',
    errorMessage: 'Không thể tạo tài liệu. Hãy kiểm tra lại thông tin đã nhập và thử lại.',
    orgNameLabel: 'Tên tổ chức',
    orgNamePlaceholder: 'Văn phòng Nguyễn & cộng sự',
    addressLabel: 'Địa chỉ',
    addressOptional: '(không bắt buộc)',
    addressPlaceholder: '12 Đường Ví Dụ, 1200 Genève',
    responsableLabel: 'Tên người chịu trách nhiệm xử lý dữ liệu',
    responsablePlaceholder: 'Tên Họ',
    fonctionLabel: 'Chức vụ',
    fonctionPlaceholder: 'Thành viên hợp danh, DPO, phụ trách hành chính…',
    lieuLabel: 'Nơi lập',
    lieuPlaceholder: 'Genève',
    dateLabel: 'Ngày',
    generateButton: 'Tạo tài liệu',
    cabinetEyebrow: 'Để đi xa hơn',
    cabinetTitle: 'Bạn cần một giấy xác nhận do đơn vị xuất bản ký?',
    cabinetText:
      'Tài liệu này mô tả cách công cụ hoạt động; chính bạn là người điền và chịu trách nhiệm về nó. Giấy phép VellumPDF Cabinet, ngược lại, cung cấp một giấy xác nhận do đơn vị xuất bản lập và ký, cùng với một phiên bản có thể cài đặt trên mạng nội bộ của bạn và hỗ trợ bằng văn bản.',
    cabinetCta: 'Khám phá VellumPDF Cabinet',
    cabinetActiveEyebrow: 'Giấy phép VellumPDF Cabinet đang hoạt động',
    cabinetActiveTitle: (name) => `Giấy xác nhận của bạn, theo tên ${name}`,
    cabinetActiveText:
      'Giấy phép VellumPDF Cabinet của bạn đang hoạt động: chỉ với một cú nhấp, hãy tạo giấy xác nhận xử lý cục bộ được lập theo tên tổ chức của bạn, sẵn sàng để đưa vào sổ theo dõi nLPD hay GDPR của bạn.',
    cabinetActiveButton: 'Tạo giấy xác nhận của tôi (PDF)',
    cabinetActiveBusy: 'Đang tạo giấy xác nhận…',
    cabinetActiveError: 'Không thể tạo giấy xác nhận. Hãy thử lại.',
    pdf: {
      filename: 'tai-lieu-xu-ly-vellumpdf.pdf',
      docTitle: 'Tài liệu xử lý dữ liệu — sử dụng VellumPDF',
      docSubject: 'Mô tả việc xử lý tài liệu PDF bằng công cụ VellumPDF',
      generatedOn: (date) =>
        `Tài liệu được tạo cục bộ vào ngày ${date} bằng công cụ VellumPDF (vellumpdf.ch)`,
      headings: {
        organisme: '1. Tổ chức',
        objet: '2. Đối tượng',
        nature: '3. Bản chất của việc xử lý',
        destinataires: '4. Bên nhận dữ liệu',
        transferts: '5. Chuyển giao ra ngoài Thụy Sĩ / Liên minh châu Âu',
        duree: '6. Thời hạn lưu giữ bởi đơn vị xuất bản',
        verification: '7. Kiểm chứng',
        limites: '8. Giới hạn',
      },
      texts: {
        objet: 'Mô tả việc xử lý tài liệu PDF bằng công cụ VellumPDF.',
        nature:
          'Các thao tác mà VellumPDF cung cấp — gộp, tách, chuyển đổi, nhận diện văn bản, bôi đen, mã hóa và chỉnh sửa tài liệu PDF — được thực hiện cục bộ, bởi trình duyệt của người dùng, thông qua mã nguồn được tải về từ trang web. Các tệp được xử lý không bao giờ được gửi đến máy chủ, cũng không được lưu trữ, cũng không bị đơn vị xuất bản công cụ xem qua.',
        destinataires:
          'Không có. Tài liệu không được gửi đến bất kỳ bên thứ ba nào do việc sử dụng VellumPDF.',
        transferts: 'Không có việc chuyển giao nào diễn ra do việc sử dụng VellumPDF.',
        duree: 'Không áp dụng: không tài liệu nào được lưu giữ.',
        verification:
          'Người chịu trách nhiệm xử lý dữ liệu có thể tự mình kiểm chứng điều này, không cần kỹ năng kỹ thuật đặc biệt nào: chỉ cần mở tab « Mạng » (« Network ») trong công cụ dành cho nhà phát triển của trình duyệt trong khi một thao tác đang được thực hiện trên tài liệu. Không có yêu cầu nào chứa tài liệu đó được phép xuất hiện ở đó.',
        limites:
          'Tài liệu này mô tả cách vận hành kỹ thuật của công cụ VellumPDF; nó không phải là tư vấn pháp lý cũng không phải chứng nhận do bên thứ ba cấp. Việc đánh giá giá trị của nó đối với sổ theo dõi xử lý dữ liệu của tổ chức thuộc trách nhiệm của người phụ trách xử lý dữ liệu, người điền tài liệu này và chịu trách nhiệm về nội dung của nó.',
      },
      fields: {
        nom: 'Tên',
        adresse: 'Địa chỉ',
        lieu: 'Nơi lập',
        date: 'Ngày',
        responsable: 'Người chịu trách nhiệm',
      },
      signature: 'Chữ ký: ..........................................',
      footer: 'Tài liệu được tạo cục bộ bằng VellumPDF — vellumpdf.ch',
    },
  },
}

// ---------------------------------------------------------------------------
// Formulaire
// ---------------------------------------------------------------------------

interface FormValues {
  orgName: string
  address: string
  responsableName: string
  fonction: string
  lieu: string
  date: string
}

const emptyValues: Omit<FormValues, 'date'> = {
  orgName: '',
  address: '',
  responsableName: '',
  fonction: '',
  lieu: '',
}

// ---------------------------------------------------------------------------
// Génération du PDF
// ---------------------------------------------------------------------------

async function buildFichePdf(values: FormValues, lang: Lang): Promise<Uint8Array> {
  const { PDFDocument } = await chargerPdfLib()
  const copy = ATTESTATION_COPY[lang].pdf

  const doc = await PDFDocument.create()
  doc.setTitle(copy.docTitle)
  doc.setSubject(copy.docSubject)
  doc.setProducer('VellumPDF — vellumpdf.ch')
  doc.setCreator('VellumPDF')
  doc.setLanguage(lang)

  const generationDate = formatDate(todayIso(), lang)
  const dateSaisie = formatDate(values.date, lang)
  const responsable = values.fonction.trim() ? `${values.responsableName} — ${values.fonction}` : values.responsableName
  const r = await creerRedacteur(doc, lang, [
    JSON.stringify(copy),
    values.orgName,
    values.address,
    responsable,
    values.lieu,
    generationDate,
    dateSaisie,
  ])

  r.titre(copy.docTitle)
  r.note(copy.generatedOn(generationDate))
  r.filet()

  // 1. Organisme
  r.rubrique(copy.headings.organisme)
  r.champ(copy.fields.nom, values.orgName)
  if (values.address.trim()) r.champ(copy.fields.adresse, values.address)
  r.filet()

  // 2 à 8 : objet, nature, destinataires, transferts, durée, vérification, limites
  const rubriques: [string, string][] = [
    [copy.headings.objet, copy.texts.objet],
    [copy.headings.nature, copy.texts.nature],
    [copy.headings.destinataires, copy.texts.destinataires],
    [copy.headings.transferts, copy.texts.transferts],
    [copy.headings.duree, copy.texts.duree],
    [copy.headings.verification, copy.texts.verification],
    [copy.headings.limites, copy.texts.limites],
  ]
  for (const [titre, texte] of rubriques) {
    r.rubrique(titre)
    r.paragraphe(texte)
    r.filet()
  }

  // Pied
  r.champ(copy.fields.lieu, values.lieu)
  r.champ(copy.fields.date, dateSaisie)
  r.champ(copy.fields.responsable, responsable)
  r.espace(8)
  r.paragraphe(copy.signature, { espaceApres: 22 })
  r.note(copy.footer, { taille: 8 })

  return savePdf(doc)
}

// ---------------------------------------------------------------------------
// Page
// ---------------------------------------------------------------------------

export default function Attestation() {
  const { pathname } = useLocation()
  const lang = langFromPath(pathname)
  const t = ATTESTATION_COPY[lang]

  // La date du jour est posée après le montage, pas au premier rendu : le
  // HTML est produit au build (prérendu), et une date calculée là-bas ne
  // serait pas celle du visiteur — l'hydratation signalerait la différence.
  const [values, setValues] = useState<FormValues>({ ...emptyValues, date: '' })
  useEffect(() => {
    setValues((v) => (v.date ? v : { ...v, date: todayIso() }))
  }, [])
  const [state, setState] = useState<JobState>('idle')
  const [error, setError] = useState('')
  const [result, setResult] = useState<Uint8Array | null>(null)

  const premium = usePremiumStatus()
  const [licenceState, setLicenceState] = useState<JobState>('idle')
  const [licenceError, setLicenceError] = useState('')
  const [licenceResult, setLicenceResult] = useState<Uint8Array | null>(null)

  const updateField = (key: keyof FormValues) => (e: ChangeEvent<HTMLInputElement>) => {
    setValues((v) => ({ ...v, [key]: e.target.value }))
  }

  const canGenerate = values.orgName.trim() !== '' && values.responsableName.trim() !== ''

  const generate = async () => {
    if (!canGenerate) return
    setState('working')
    setError('')
    try {
      const bytes = await buildFichePdf(values, lang)
      setResult(bytes)
      setState('done')
    } catch {
      setError(t.errorMessage)
      setState('idle')
    }
  }

  const reset = () => {
    setResult(null)
    setError('')
    setState('idle')
  }

  const generateLicenceAttestation = async () => {
    if (premium.state !== 'active') return
    setLicenceState('working')
    setLicenceError('')
    try {
      const bytes = await buildLicenceAttestationPdf(premium.licence, lang)
      setLicenceResult(bytes)
      setLicenceState('done')
    } catch {
      setLicenceError(t.cabinetActiveError)
      setLicenceState('idle')
    }
  }

  const resetLicenceAttestation = () => {
    setLicenceResult(null)
    setLicenceError('')
    setLicenceState('idle')
  }

  return (
    <>
      {/* En-tête */}
      <section className="ink-texture bg-ink-900">
        <div className="mx-auto w-full max-w-4xl px-4 py-20 text-center md:py-28">
          <p className="mx-auto mb-6 inline-flex items-center gap-2 rounded-full border border-gold-300/30 bg-gold-300/10 px-4 py-1.5 text-xs font-medium text-gold-300">
            <ClipboardList className="size-3.5" />
            {t.badge}
          </p>
          <h1 className="font-display text-4xl font-semibold leading-tight text-vellum-50 md:text-6xl">
            {t.h1Line1}
            <br />
            <span className="text-gold-300">{t.h1Line2}</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-vellum-300">
            {t.hero}
          </p>
        </div>
      </section>

      {/* Explication */}
      <section className="mx-auto w-full max-w-3xl px-4 py-16 md:py-20">
        <SectionEyebrow>{t.explainEyebrow}</SectionEyebrow>
        <SectionTitle>{t.explainTitle}</SectionTitle>
        <div className="mt-6 space-y-4 text-base leading-relaxed text-ink-500">
          <p>{t.explainP1}</p>
          <p>{t.explainP2}</p>
        </div>
      </section>

      {/* Formulaire / résultat */}
      <section className="border-y border-ink-900/8 bg-vellum-100/60">
        <div className="mx-auto w-full max-w-2xl px-4 py-16 md:py-20">
          {state === 'working' && <BusyPanel message={t.busyMessage} />}

          {state === 'done' && result && (
            <ResultPanel
              filename={t.pdf.filename}
              size={result.byteLength}
              onDownload={() => downloadBlob(result.slice(), t.pdf.filename)}
              onReset={reset}
            />
          )}

          {state === 'idle' && (
            <div className="rounded-3xl border border-ink-900/10 bg-white p-8 shadow-card">
              <div className="mb-6 flex items-center gap-3">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-ink-900 text-gold-300">
                  <FileCheck2 className="size-5" />
                </span>
                <div>
                  <p className="font-display text-lg font-semibold text-ink-900">
                    {t.cardTitle}
                  </p>
                  <p className="text-sm text-ink-500">{t.cardSubtitle}</p>
                </div>
              </div>

              {error && (
                <div className="mb-5">
                  <ErrorNote message={error} />
                </div>
              )}

              <div className="flex flex-col gap-4">
                <label className="flex flex-col gap-1.5">
                  <span className="text-sm font-semibold text-ink-900">
                    {t.orgNameLabel}
                  </span>
                  <TextField
                    value={values.orgName}
                    onChange={updateField('orgName')}
                    className="w-full"
                    placeholder={t.orgNamePlaceholder}
                  />
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="text-sm font-semibold text-ink-900">
                    {t.addressLabel}{' '}
                    <span className="font-normal text-ink-500">{t.addressOptional}</span>
                  </span>
                  <TextField
                    value={values.address}
                    onChange={updateField('address')}
                    className="w-full"
                    placeholder={t.addressPlaceholder}
                  />
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="text-sm font-semibold text-ink-900">
                    {t.responsableLabel}
                  </span>
                  <TextField
                    value={values.responsableName}
                    onChange={updateField('responsableName')}
                    className="w-full"
                    placeholder={t.responsablePlaceholder}
                  />
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="text-sm font-semibold text-ink-900">{t.fonctionLabel}</span>
                  <TextField
                    value={values.fonction}
                    onChange={updateField('fonction')}
                    className="w-full"
                    placeholder={t.fonctionPlaceholder}
                  />
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="text-sm font-semibold text-ink-900">{t.lieuLabel}</span>
                  <TextField
                    value={values.lieu}
                    onChange={updateField('lieu')}
                    className="w-full"
                    placeholder={t.lieuPlaceholder}
                  />
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="text-sm font-semibold text-ink-900">{t.dateLabel}</span>
                  <TextField
                    type="date"
                    value={values.date}
                    onChange={updateField('date')}
                    className="w-full"
                  />
                </label>
              </div>

              <Button onClick={generate} disabled={!canGenerate} className="mt-8 w-full">
                {t.generateButton}
              </Button>
            </div>
          )}
        </div>
      </section>

      {/* Contenu de la fiche, lisible sans la générer : les rubriques du PDF
          (déjà traduites) servent aussi de texte de page. Sans elles, la page
          prérendue ne montre presque que le formulaire, et Google la classe
          « soft 404 » (constaté le 03.11.2026). La numérotation du PDF est
          retirée : l'organisme et l'objet ne sont pas repris ici. */}
      <section className="mx-auto w-full max-w-3xl px-4 py-16 md:py-20">
        <SectionTitle>{t.pdf.docTitle}</SectionTitle>
        <dl className="mt-8 space-y-6">
          {(['nature', 'destinataires', 'transferts', 'duree', 'verification', 'limites'] as const).map(
            (key) => (
              <div key={key}>
                <dt className="font-display text-lg font-semibold text-ink-900">
                  {t.pdf.headings[key].replace(/^\d+\.\s*/, '')}
                </dt>
                <dd className="mt-2 text-base leading-relaxed text-ink-500">{t.pdf.texts[key]}</dd>
              </div>
            ),
          )}
        </dl>
      </section>

      {/* VellumPDF Cabinet. L'état `checking` (vérification Ed25519 au premier
          rendu) n'affiche rien : un client licencié ne doit pas voir flasher
          le discours commercial de la branche « pas de licence ». */}
      {premium.state === 'checking' ? null : premium.state === 'active' ? (
        <section className="mx-auto w-full max-w-2xl px-4 py-16 md:py-20">
          {licenceState === 'working' && <BusyPanel message={t.cabinetActiveBusy} />}

          {licenceState === 'done' && licenceResult && (
            <ResultPanel
              filename={licenceAttestationFilename(lang)}
              size={licenceResult.byteLength}
              onDownload={() =>
                downloadBlob(licenceResult.slice(), licenceAttestationFilename(lang))
              }
              onReset={resetLicenceAttestation}
            />
          )}

          {licenceState === 'idle' && (
            <div className="ink-texture rounded-3xl bg-ink-900 p-8 text-center shadow-card md:p-10">
              <span className="mx-auto mb-5 flex size-12 items-center justify-center rounded-2xl bg-gold-400/15 text-gold-300">
                <ShieldCheck className="size-5" />
              </span>
              <p className="mb-1 text-xs font-semibold uppercase tracking-[0.2em] text-gold-400">
                {t.cabinetActiveEyebrow}
              </p>
              <p className="font-display text-xl font-semibold text-vellum-50">
                {t.cabinetActiveTitle(premium.licence.n)}
              </p>
              <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-vellum-300">
                {t.cabinetActiveText}
              </p>

              {licenceError && (
                <div className="mx-auto mt-5 max-w-md">
                  <ErrorNote message={licenceError} />
                </div>
              )}

              <div className="mt-7">
                <Button variant="gold" onClick={generateLicenceAttestation}>
                  <Building2 className="size-4" />
                  {t.cabinetActiveButton}
                </Button>
              </div>
            </div>
          )}

          {/* Bannière licence + « Changer de clé » : seul chemin pour
              remplacer une clé active (renouvellement, faute dans le nom). */}
          <div className="mt-6">
            <LicenceActivation />
          </div>
        </section>
      ) : (
        <section className="mx-auto w-full max-w-3xl px-4 py-16 text-center md:py-20">
          <SectionEyebrow>{t.cabinetEyebrow}</SectionEyebrow>
          <SectionTitle>{t.cabinetTitle}</SectionTitle>
          <p className="mx-auto mt-4 max-w-xl leading-relaxed text-ink-500">{t.cabinetText}</p>
          <div className="mt-8">
            <LinkButton to={withLang('/tarifs', lang)} variant="gold">
              {t.cabinetCta}
            </LinkButton>
          </div>
          <div className="mt-10">
            <LicenceActivation />
          </div>
        </section>
      )}
    </>
  )
}
