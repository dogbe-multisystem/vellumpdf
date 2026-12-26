/**
 * Textes ajoutés au rapport de confidentialité quand il est devenu le
 * « Contrôle avant envoi » (26.10.2026) : les quatre nouveaux contrôles
 * (faux caviardage, versions antérieures, traceurs, traces d'IA), le résumé
 * en tête et le rapport PDF. Les textes d'origine restent dans InspectPdf.tsx.
 *
 * Règle du rapport PDF : il ne reproduit jamais le texte retrouvé sous un
 * caviardage ni le texte retiré d'une version antérieure — un rapport
 * transmis ne doit pas devenir lui-même la fuite. Il donne des nombres.
 */
import type { Lang } from '../../lib/i18n'
import type { EtapeControle } from '../../lib/controle-envoi'

export interface CopyControle {
  /** Messages d'attente, un par étape de l'analyse. */
  etapes: Record<EtapeControle, string>
  /** Résumé en tête du rapport. */
  resumeAcorriger: (n: number) => string
  resumeRien: string
  resumeLocal: string
  telecharger: string
  telechargerAide: string
  metaCree: (date: string) => string
  metaModifie: (date: string) => string

  sectionCaviardage: string
  caviardageRien: string
  caviardageTrouve: (mots: number, pages: string) => string
  caviardageZonesPropres: (zones: number) => string
  caviardageLimite: (examinees: number, total: number) => string

  sectionVersions: string
  versionsRien: string
  versionsTrouvees: (n: number) => string
  versionsTexteRetire: (lignes: number) => string
  versionsSansRetrait: string
  versionsSigne: string
  versionsApercu: string

  sectionTraceurs: string
  traceursRien: string
  traceursTrouves: (n: number) => string
  traceurParametres: (liste: string) => string
  traceurEnveloppe: (service: string) => string
  traceurCourriel: string
  traceurAssistant: string

  sectionIa: string
  iaRien: string
  iaTechniques: (n: number) => string
  iaFormules: (n: number) => string
  iaConseil: string

  pdf: {
    titre: string
    genere: (date: string) => string
    fichier: string
    taille: string
    pages: string
    empreinte: string
    resume: string
    pied: string
    nomFichier: string
  }
}

const pluriel = (n: number, un: string, plusieurs: string) => (n > 1 ? plusieurs : un)

export const COPY_CONTROLE: Record<Lang, CopyControle> = {
  fr: {
    etapes: {
      structure: 'Lecture de la structure du document…',
      texte: 'Lecture du texte…',
      versions: 'Recherche des versions antérieures…',
      caviardage: 'Contrôle des zones noircies…',
    },
    resumeAcorriger: (n) => `${n} point${pluriel(n, '', 's')} à corriger avant l’envoi.`,
    resumeRien: 'Rien à corriger avant l’envoi.',
    resumeLocal: 'Le document n’a pas quitté votre appareil : ce contrôle a eu lieu dans votre navigateur.',
    telecharger: 'Télécharger le rapport (PDF)',
    telechargerAide: 'Le rapport donne des nombres : il ne reproduit ni le texte retrouvé sous un caviardage ni le texte retiré.',
    metaCree: (d) => `Créé le ${d}`,
    metaModifie: (d) => `Modifié le ${d}`,

    sectionCaviardage: 'Caviardage mal fait',
    caviardageRien: 'Aucun texte trouvé sous une zone noircie.',
    caviardageTrouve: (mots, pages) =>
      `${mots} mot${pluriel(mots, '', 's')} encore lisible${pluriel(mots, '', 's')} sous des zones noircies (page${pages.includes(',') ? 's' : ''} ${pages}). Un rectangle noir cache le texte à l’écran, mais le texte reste dans le fichier : il se copie et se recherche.`,
    caviardageZonesPropres: (z) => `${z} zone${pluriel(z, '', 's')} noircie${pluriel(z, '', 's')}, sans texte dessous.`,
    caviardageLimite: (e, t) => `Contrôle limité aux ${e} premières pages sur ${t}.`,

    sectionVersions: 'Versions antérieures',
    versionsRien: 'Aucune version antérieure dans le fichier.',
    versionsTrouvees: (n) =>
      `Le fichier contient ${n} version${pluriel(n, '', 's')} antérieure${pluriel(n, '', 's')} complète${pluriel(n, '', 's')}. Le logiciel a ajouté les modifications à la fin du fichier sans effacer l’état précédent, que n’importe qui peut rouvrir.`,
    versionsTexteRetire: (l) =>
      `${l} ligne${pluriel(l, '', 's')} de texte figurai${l > 1 ? 'ent' : 't'} dans une version antérieure et n’${l > 1 ? 'apparaissent' : 'apparaît'} plus dans la version actuelle.`,
    versionsSansRetrait: 'Aucun texte retiré depuis ces versions : elles ne contiennent que des ajouts (commentaires, champs remplis).',
    versionsSigne:
      'Le document est signé électroniquement : chaque signature ajoute une version, c’est le fonctionnement normal. Réécrire le fichier invaliderait la signature.',
    versionsApercu: 'Texte retiré, encore présent dans le fichier :',

    sectionTraceurs: 'Liens avec traceurs',
    traceursRien: 'Aucun lien ne porte de traceur connu.',
    traceursTrouves: (n) => `${n} lien${pluriel(n, '', 's')} porte${pluriel(n, '', 'nt')} un traceur : le destinataire qui clique renseigne un tiers.`,
    traceurParametres: (l) => `paramètres de suivi : ${l}`,
    traceurEnveloppe: (s) => `lien réécrit par ${s}`,
    traceurCourriel: 'contient une adresse e-mail en clair',
    traceurAssistant: 'copié depuis un assistant d’IA',

    sectionIa: 'Traces d’un assistant d’IA',
    iaRien: 'Aucun reste technique d’un assistant d’IA.',
    iaTechniques: (n) =>
      `${n} reste${pluriel(n, '', 's')} technique${pluriel(n, '', 's')} d’un assistant d’IA (titres Markdown, pastilles de sources, bandeau de l’interface).`,
    iaFormules: (n) => `${n} phrase${pluriel(n, '', 's')} d’accueil ou de fin typique${pluriel(n, '', 's')} d’un assistant, à relire.`,
    iaConseil:
      'Ce ne sont pas des preuves qu’un texte a été écrit par une IA, seulement des restes à retirer. Corrigez le document d’origine, puis exportez de nouveau le PDF.',

    pdf: {
      titre: 'Rapport de contrôle avant envoi',
      genere: (d) => `Établi le ${d} par VellumPDF, dans le navigateur de la personne qui a contrôlé le document.`,
      fichier: 'Fichier',
      taille: 'Taille',
      pages: 'Pages',
      empreinte: 'Empreinte SHA-256',
      resume: 'Résumé',
      pied:
        'Le document n’a pas été envoyé : le contrôle a eu lieu sur l’appareil. Ce rapport décrit le fichier dont l’empreinte figure ci-dessus ; il n’est pas une signature électronique et ne reproduit ni le texte retrouvé sous un caviardage ni le texte retiré. vellumpdf.ch',
      nomFichier: 'controle-avant-envoi',
    },
  },

  de: {
    etapes: {
      structure: 'Aufbau des Dokuments wird gelesen…',
      texte: 'Text wird gelesen…',
      versions: 'Frühere Versionen werden gesucht…',
      caviardage: 'Geschwärzte Stellen werden geprüft…',
    },
    resumeAcorriger: (n) => `${n} ${pluriel(n, 'Punkt', 'Punkte')} vor dem Versand zu beheben.`,
    resumeRien: 'Vor dem Versand ist nichts zu beheben.',
    resumeLocal: 'Das Dokument hat Ihr Gerät nicht verlassen: Die Prüfung lief in Ihrem Browser.',
    telecharger: 'Bericht herunterladen (PDF)',
    telechargerAide: 'Der Bericht nennt Zahlen: Er gibt weder Text unter einer Schwärzung noch entfernten Text wieder.',
    metaCree: (d) => `Erstellt am ${d}`,
    metaModifie: (d) => `Geändert am ${d}`,

    sectionCaviardage: 'Mangelhafte Schwärzung',
    caviardageRien: 'Unter keiner geschwärzten Stelle wurde Text gefunden.',
    caviardageTrouve: (mots, pages) =>
      `${mots} ${pluriel(mots, 'Wort ist', 'Wörter sind')} unter geschwärzten Stellen noch lesbar (${pages.includes(',') ? 'Seiten' : 'Seite'} ${pages}). Ein schwarzes Rechteck verdeckt den Text am Bildschirm, doch der Text bleibt in der Datei: Er lässt sich kopieren und durchsuchen.`,
    caviardageZonesPropres: (z) => `${z} geschwärzte ${pluriel(z, 'Stelle', 'Stellen')}, ohne Text darunter.`,
    caviardageLimite: (e, t) => `Prüfung auf die ersten ${e} von ${t} Seiten beschränkt.`,

    sectionVersions: 'Frühere Versionen',
    versionsRien: 'Keine frühere Version in der Datei.',
    versionsTrouvees: (n) =>
      `Die Datei enthält ${n} vollständige frühere ${pluriel(n, 'Version', 'Versionen')}. Das Programm hat die Änderungen ans Ende der Datei angehängt, ohne den vorherigen Stand zu löschen – jede Person kann ihn wieder öffnen.`,
    versionsTexteRetire: (l) =>
      `${l} ${pluriel(l, 'Textzeile stand', 'Textzeilen standen')} in einer früheren Version und ${pluriel(l, 'fehlt', 'fehlen')} in der aktuellen.`,
    versionsSansRetrait: 'Seit diesen Versionen wurde kein Text entfernt: Sie enthalten nur Ergänzungen (Kommentare, ausgefüllte Felder).',
    versionsSigne:
      'Das Dokument ist elektronisch signiert: Jede Signatur fügt eine Version hinzu, das ist normal. Ein Neuschreiben der Datei würde die Signatur ungültig machen.',
    versionsApercu: 'Entfernter Text, der noch in der Datei steht:',

    sectionTraceurs: 'Links mit Trackern',
    traceursRien: 'Kein Link trägt einen bekannten Tracker.',
    traceursTrouves: (n) =>
      `${n} ${pluriel(n, 'Link trägt', 'Links tragen')} einen Tracker: Wer klickt, gibt einem Dritten Auskunft.`,
    traceurParametres: (l) => `Tracking-Parameter: ${l}`,
    traceurEnveloppe: (s) => `Link umgeschrieben durch ${s}`,
    traceurCourriel: 'enthält eine E-Mail-Adresse im Klartext',
    traceurAssistant: 'aus einem KI-Assistenten kopiert',

    sectionIa: 'Spuren eines KI-Assistenten',
    iaRien: 'Keine technischen Reste eines KI-Assistenten.',
    iaTechniques: (n) =>
      `${n} technische ${pluriel(n, 'Rest', 'Reste')} eines KI-Assistenten (Markdown-Titel, Quellen-Chips, Kopfzeile der Oberfläche).`,
    iaFormules: (n) => `${n} für einen Assistenten typische ${pluriel(n, 'Einleitungs- oder Schlussformel', 'Einleitungs- oder Schlussformeln')}, bitte prüfen.`,
    iaConseil:
      'Das beweist nicht, dass ein Text von einer KI stammt; es sind nur Reste, die entfernt werden sollten. Korrigieren Sie das Ausgangsdokument und exportieren Sie das PDF erneut.',

    pdf: {
      titre: 'Prüfbericht vor dem Versand',
      genere: (d) => `Erstellt am ${d} durch VellumPDF, im Browser der Person, die das Dokument geprüft hat.`,
      fichier: 'Datei',
      taille: 'Grösse',
      pages: 'Seiten',
      empreinte: 'SHA-256-Prüfsumme',
      resume: 'Zusammenfassung',
      pied:
        'Das Dokument wurde nicht übermittelt: Die Prüfung erfolgte auf dem Gerät. Dieser Bericht beschreibt die Datei mit der oben genannten Prüfsumme; er ist keine elektronische Signatur und gibt weder Text unter einer Schwärzung noch entfernten Text wieder. vellumpdf.ch',
      nomFichier: 'pruefung-vor-dem-versand',
    },
  },

  it: {
    etapes: {
      structure: 'Lettura della struttura del documento…',
      texte: 'Lettura del testo…',
      versions: 'Ricerca delle versioni precedenti…',
      caviardage: 'Controllo delle zone annerite…',
    },
    resumeAcorriger: (n) => `${n} ${pluriel(n, 'punto', 'punti')} da correggere prima dell’invio.`,
    resumeRien: 'Niente da correggere prima dell’invio.',
    resumeLocal: 'Il documento non ha lasciato il suo dispositivo: il controllo si è svolto nel suo browser.',
    telecharger: 'Scaricare il rapporto (PDF)',
    telechargerAide: 'Il rapporto riporta dei numeri: non riproduce né il testo trovato sotto un oscuramento né il testo rimosso.',
    metaCree: (d) => `Creato il ${d}`,
    metaModifie: (d) => `Modificato il ${d}`,

    sectionCaviardage: 'Oscuramento mal fatto',
    caviardageRien: 'Nessun testo trovato sotto una zona annerita.',
    caviardageTrouve: (mots, pages) =>
      `${mots} ${pluriel(mots, 'parola ancora leggibile', 'parole ancora leggibili')} sotto zone annerite (${pages.includes(',') ? 'pagine' : 'pagina'} ${pages}). Un rettangolo nero nasconde il testo sullo schermo, ma il testo resta nel file: si può copiare e cercare.`,
    caviardageZonesPropres: (z) => `${z} ${pluriel(z, 'zona annerita', 'zone annerite')}, senza testo sotto.`,
    caviardageLimite: (e, t) => `Controllo limitato alle prime ${e} pagine su ${t}.`,

    sectionVersions: 'Versioni precedenti',
    versionsRien: 'Nessuna versione precedente nel file.',
    versionsTrouvees: (n) =>
      `Il file contiene ${n} ${pluriel(n, 'versione precedente completa', 'versioni precedenti complete')}. Il programma ha aggiunto le modifiche in fondo al file senza cancellare lo stato precedente, che chiunque può riaprire.`,
    versionsTexteRetire: (l) =>
      `${l} ${pluriel(l, 'riga di testo figurava', 'righe di testo figuravano')} in una versione precedente e non ${pluriel(l, 'compare', 'compaiono')} più nella versione attuale.`,
    versionsSansRetrait: 'Nessun testo rimosso da queste versioni: contengono solo aggiunte (commenti, campi compilati).',
    versionsSigne:
      'Il documento è firmato elettronicamente: ogni firma aggiunge una versione, è il funzionamento normale. Riscrivere il file invaliderebbe la firma.',
    versionsApercu: 'Testo rimosso, ancora presente nel file:',

    sectionTraceurs: 'Link con tracciatori',
    traceursRien: 'Nessun link contiene un tracciatore noto.',
    traceursTrouves: (n) =>
      `${n} ${pluriel(n, 'link contiene', 'link contengono')} un tracciatore: chi clicca informa un terzo.`,
    traceurParametres: (l) => `parametri di tracciamento: ${l}`,
    traceurEnveloppe: (s) => `link riscritto da ${s}`,
    traceurCourriel: 'contiene un indirizzo e-mail in chiaro',
    traceurAssistant: 'copiato da un assistente IA',

    sectionIa: 'Tracce di un assistente IA',
    iaRien: 'Nessun residuo tecnico di un assistente IA.',
    iaTechniques: (n) =>
      `${n} ${pluriel(n, 'residuo tecnico', 'residui tecnici')} di un assistente IA (titoli Markdown, etichette delle fonti, intestazione dell’interfaccia).`,
    iaFormules: (n) => `${n} ${pluriel(n, 'frase di apertura o di chiusura tipica', 'frasi di apertura o di chiusura tipiche')} di un assistente, da rileggere.`,
    iaConseil:
      'Non sono prove che un testo sia stato scritto da un’IA, solo residui da togliere. Corregga il documento d’origine, poi esporti di nuovo il PDF.',

    pdf: {
      titre: 'Rapporto di controllo prima dell’invio',
      genere: (d) => `Redatto il ${d} da VellumPDF, nel browser della persona che ha controllato il documento.`,
      fichier: 'File',
      taille: 'Dimensione',
      pages: 'Pagine',
      empreinte: 'Impronta SHA-256',
      resume: 'Riepilogo',
      pied:
        'Il documento non è stato inviato: il controllo si è svolto sul dispositivo. Questo rapporto descrive il file la cui impronta figura sopra; non è una firma elettronica e non riproduce né il testo trovato sotto un oscuramento né il testo rimosso. vellumpdf.ch',
      nomFichier: 'controllo-prima-invio',
    },
  },

  en: {
    etapes: {
      structure: 'Reading the document structure…',
      texte: 'Reading the text…',
      versions: 'Looking for earlier versions…',
      caviardage: 'Checking blacked-out areas…',
    },
    resumeAcorriger: (n) => `${n} ${pluriel(n, 'issue', 'issues')} to fix before sending.`,
    resumeRien: 'Nothing to fix before sending.',
    resumeLocal: 'The document never left your device: this check ran in your browser.',
    telecharger: 'Download the report (PDF)',
    telechargerAide: 'The report gives counts: it never reproduces text found under a redaction or text that was removed.',
    metaCree: (d) => `Created ${d}`,
    metaModifie: (d) => `Modified ${d}`,

    sectionCaviardage: 'Faulty redaction',
    caviardageRien: 'No text found under a blacked-out area.',
    caviardageTrouve: (mots, pages) =>
      `${mots} ${pluriel(mots, 'word is', 'words are')} still readable under blacked-out areas (${pages.includes(',') ? 'pages' : 'page'} ${pages}). A black box hides text on screen, but the text stays in the file: it can be copied and searched.`,
    caviardageZonesPropres: (z) => `${z} blacked-out ${pluriel(z, 'area', 'areas')}, with no text underneath.`,
    caviardageLimite: (e, t) => `Check limited to the first ${e} of ${t} pages.`,

    sectionVersions: 'Earlier versions',
    versionsRien: 'No earlier version in the file.',
    versionsTrouvees: (n) =>
      `The file contains ${n} complete earlier ${pluriel(n, 'version', 'versions')}. The software appended the changes to the end of the file without erasing the previous state, which anyone can reopen.`,
    versionsTexteRetire: (l) =>
      `${l} ${pluriel(l, 'line of text was', 'lines of text were')} in an earlier version and ${pluriel(l, 'is', 'are')} no longer in the current one.`,
    versionsSansRetrait: 'No text removed since those versions: they only hold additions (comments, filled-in fields).',
    versionsSigne:
      'The document is digitally signed: each signature adds a version, which is normal. Rewriting the file would invalidate the signature.',
    versionsApercu: 'Removed text, still present in the file:',

    sectionTraceurs: 'Links with trackers',
    traceursRien: 'No link carries a known tracker.',
    traceursTrouves: (n) => `${n} ${pluriel(n, 'link carries', 'links carry')} a tracker: whoever clicks tells a third party.`,
    traceurParametres: (l) => `tracking parameters: ${l}`,
    traceurEnveloppe: (s) => `link rewritten by ${s}`,
    traceurCourriel: 'contains an e-mail address in plain text',
    traceurAssistant: 'copied from an AI assistant',

    sectionIa: 'Traces of an AI assistant',
    iaRien: 'No technical leftovers from an AI assistant.',
    iaTechniques: (n) =>
      `${n} technical ${pluriel(n, 'leftover', 'leftovers')} from an AI assistant (Markdown headings, source chips, interface header).`,
    iaFormules: (n) => `${n} opening or closing ${pluriel(n, 'phrase', 'phrases')} typical of an assistant, worth rereading.`,
    iaConseil:
      'This does not prove a text was written by an AI; these are only leftovers to remove. Fix the original document, then export the PDF again.',

    pdf: {
      titre: 'Pre-send check report',
      genere: (d) => `Produced on ${d} by VellumPDF, in the browser of the person who checked the document.`,
      fichier: 'File',
      taille: 'Size',
      pages: 'Pages',
      empreinte: 'SHA-256 fingerprint',
      resume: 'Summary',
      pied:
        'The document was not uploaded: the check ran on the device. This report describes the file whose fingerprint appears above; it is not an electronic signature and never reproduces text found under a redaction or text that was removed. vellumpdf.ch',
      nomFichier: 'pre-send-check',
    },
  },

  es: {
    etapes: {
      structure: 'Leyendo la estructura del documento…',
      texte: 'Leyendo el texto…',
      versions: 'Buscando versiones anteriores…',
      caviardage: 'Comprobando las zonas ennegrecidas…',
    },
    resumeAcorriger: (n) => `${n} ${pluriel(n, 'punto', 'puntos')} que corregir antes del envío.`,
    resumeRien: 'Nada que corregir antes del envío.',
    resumeLocal: 'El documento no ha salido de su dispositivo: este control se ha realizado en su navegador.',
    telecharger: 'Descargar el informe (PDF)',
    telechargerAide: 'El informe da cifras: no reproduce ni el texto encontrado bajo una censura ni el texto eliminado.',
    metaCree: (d) => `Creado el ${d}`,
    metaModifie: (d) => `Modificado el ${d}`,

    sectionCaviardage: 'Censura mal hecha',
    caviardageRien: 'No se ha encontrado texto bajo ninguna zona ennegrecida.',
    caviardageTrouve: (mots, pages) =>
      `${mots} ${pluriel(mots, 'palabra todavía legible', 'palabras todavía legibles')} bajo zonas ennegrecidas (${pages.includes(',') ? 'páginas' : 'página'} ${pages}). Un rectángulo negro oculta el texto en pantalla, pero el texto sigue en el archivo: se puede copiar y buscar.`,
    caviardageZonesPropres: (z) => `${z} ${pluriel(z, 'zona ennegrecida', 'zonas ennegrecidas')}, sin texto debajo.`,
    caviardageLimite: (e, t) => `Control limitado a las ${e} primeras páginas de ${t}.`,

    sectionVersions: 'Versiones anteriores',
    versionsRien: 'Ninguna versión anterior en el archivo.',
    versionsTrouvees: (n) =>
      `El archivo contiene ${n} ${pluriel(n, 'versión anterior completa', 'versiones anteriores completas')}. El programa añadió las modificaciones al final del archivo sin borrar el estado anterior, que cualquiera puede reabrir.`,
    versionsTexteRetire: (l) =>
      `${l} ${pluriel(l, 'línea de texto figuraba', 'líneas de texto figuraban')} en una versión anterior y ya no ${pluriel(l, 'aparece', 'aparecen')} en la versión actual.`,
    versionsSansRetrait: 'Ningún texto eliminado desde esas versiones: solo contienen adiciones (comentarios, campos rellenados).',
    versionsSigne:
      'El documento está firmado electrónicamente: cada firma añade una versión, es el funcionamiento normal. Reescribir el archivo invalidaría la firma.',
    versionsApercu: 'Texto eliminado, todavía presente en el archivo:',

    sectionTraceurs: 'Enlaces con rastreadores',
    traceursRien: 'Ningún enlace lleva un rastreador conocido.',
    traceursTrouves: (n) => `${n} ${pluriel(n, 'enlace lleva', 'enlaces llevan')} un rastreador: quien hace clic informa a un tercero.`,
    traceurParametres: (l) => `parámetros de seguimiento: ${l}`,
    traceurEnveloppe: (s) => `enlace reescrito por ${s}`,
    traceurCourriel: 'contiene una dirección de correo electrónico en claro',
    traceurAssistant: 'copiado desde un asistente de IA',

    sectionIa: 'Restos de un asistente de IA',
    iaRien: 'Ningún resto técnico de un asistente de IA.',
    iaTechniques: (n) =>
      `${n} ${pluriel(n, 'resto técnico', 'restos técnicos')} de un asistente de IA (títulos Markdown, etiquetas de fuentes, cabecera de la interfaz).`,
    iaFormules: (n) =>
      `${n} ${pluriel(n, 'frase de apertura o de cierre típica', 'frases de apertura o de cierre típicas')} de un asistente, que conviene releer.`,
    iaConseil:
      'No son pruebas de que un texto lo haya escrito una IA, solo restos que retirar. Corrija el documento de origen y vuelva a exportar el PDF.',

    pdf: {
      titre: 'Informe de control antes del envío',
      genere: (d) => `Elaborado el ${d} por VellumPDF, en el navegador de la persona que controló el documento.`,
      fichier: 'Archivo',
      taille: 'Tamaño',
      pages: 'Páginas',
      empreinte: 'Huella SHA-256',
      resume: 'Resumen',
      pied:
        'El documento no se ha enviado: el control se realizó en el dispositivo. Este informe describe el archivo cuya huella figura arriba; no es una firma electrónica y no reproduce ni el texto encontrado bajo una censura ni el texto eliminado. vellumpdf.ch',
      nomFichier: 'control-antes-del-envio',
    },
  },


  pt: {
    etapes: {
      structure: 'Lendo a estrutura do documento…',
      texte: 'Lendo o texto…',
      versions: 'Procurando versões anteriores…',
      caviardage: 'Verificando as áreas escurecidas…',
    },
    resumeAcorriger: (n) => `${n} ${pluriel(n, 'ponto', 'pontos')} a corrigir antes do envio.`,
    resumeRien: 'Nada a corrigir antes do envio.',
    resumeLocal: 'O documento não saiu do seu dispositivo: esta verificação foi feita no seu navegador.',
    telecharger: 'Baixar o relatório (PDF)',
    telechargerAide: 'O relatório traz números: não reproduz nem o texto encontrado sob uma ocultação nem o texto removido.',
    metaCree: (d) => `Criado em ${d}`,
    metaModifie: (d) => `Modificado em ${d}`,

    sectionCaviardage: 'Ocultação malfeita',
    caviardageRien: 'Nenhum texto encontrado sob uma área escurecida.',
    caviardageTrouve: (mots, pages) =>
      `${mots} ${pluriel(mots, 'palavra ainda legível', 'palavras ainda legíveis')} sob áreas escurecidas (${pages.includes(',') ? 'páginas' : 'página'} ${pages}). Um retângulo preto esconde o texto na tela, mas o texto continua no arquivo: ele pode ser copiado e pesquisado.`,
    caviardageZonesPropres: (z) => `${z} ${pluriel(z, 'área escurecida', 'áreas escurecidas')}, sem texto por baixo.`,
    caviardageLimite: (e, t) => `Verificação limitada às ${e} primeiras páginas de ${t}.`,

    sectionVersions: 'Versões anteriores',
    versionsRien: 'Nenhuma versão anterior no arquivo.',
    versionsTrouvees: (n) =>
      `O arquivo contém ${n} ${pluriel(n, 'versão anterior completa', 'versões anteriores completas')}. O programa acrescentou as alterações ao final do arquivo sem apagar o estado anterior, que qualquer pessoa pode reabrir.`,
    versionsTexteRetire: (l) =>
      `${l} ${pluriel(l, 'linha de texto constava', 'linhas de texto constavam')} em uma versão anterior e não ${pluriel(l, 'aparece', 'aparecem')} mais na versão atual.`,
    versionsSansRetrait: 'Nenhum texto removido desde essas versões: elas só contêm acréscimos (comentários, campos preenchidos).',
    versionsSigne:
      'O documento está assinado eletronicamente: cada assinatura acrescenta uma versão, é o funcionamento normal. Reescrever o arquivo invalidaria a assinatura.',
    versionsApercu: 'Texto removido, ainda presente no arquivo:',

    sectionTraceurs: 'Links com rastreadores',
    traceursRien: 'Nenhum link contém um rastreador conhecido.',
    traceursTrouves: (n) => `${n} ${pluriel(n, 'link contém', 'links contêm')} um rastreador: quem clica informa um terceiro.`,
    traceurParametres: (l) => `parâmetros de rastreamento: ${l}`,
    traceurEnveloppe: (s) => `link reescrito por ${s}`,
    traceurCourriel: 'contém um endereço de e-mail em texto aberto',
    traceurAssistant: 'copiado de um assistente de IA',

    sectionIa: 'Vestígios de um assistente de IA',
    iaRien: 'Nenhum vestígio técnico de um assistente de IA.',
    iaTechniques: (n) =>
      `${n} ${pluriel(n, 'vestígio técnico', 'vestígios técnicos')} de um assistente de IA (títulos em Markdown, etiquetas de fontes, cabeçalho da interface).`,
    iaFormules: (n) =>
      `${n} ${pluriel(n, 'frase de abertura ou de encerramento típica', 'frases de abertura ou de encerramento típicas')} de um assistente, para reler.`,
    iaConseil:
      'Isso não prova que um texto foi escrito por uma IA, são apenas vestígios a remover. Corrija o documento de origem e exporte o PDF de novo.',

    pdf: {
      titre: 'Relatório de verificação antes do envio',
      genere: (d) => `Elaborado em ${d} pelo VellumPDF, no navegador da pessoa que verificou o documento.`,
      fichier: 'Arquivo',
      taille: 'Tamanho',
      pages: 'Páginas',
      empreinte: 'Impressão digital SHA-256',
      resume: 'Resumo',
      pied:
        'O documento não foi enviado: a verificação foi feita no dispositivo. Este relatório descreve o arquivo cuja impressão digital consta acima; não é uma assinatura eletrônica e não reproduz nem o texto encontrado sob uma ocultação nem o texto removido. vellumpdf.ch',
      nomFichier: 'verificacao-antes-do-envio',
    },
  },

  nl: {
    etapes: {
      structure: 'Documentstructuur wordt gelezen…',
      texte: 'Tekst wordt gelezen…',
      versions: 'Eerdere versies worden gezocht…',
      caviardage: 'Zwartgelakte gebieden worden gecontroleerd…',
    },
    resumeAcorriger: (n) => `${n} ${pluriel(n, 'punt', 'punten')} om te corrigeren voor het verzenden.`,
    resumeRien: 'Niets te corrigeren voor het verzenden.',
    resumeLocal: 'Het document heeft uw apparaat niet verlaten: deze controle vond plaats in uw browser.',
    telecharger: 'Rapport downloaden (PDF)',
    telechargerAide: 'Het rapport geeft aantallen: het geeft noch de tekst onder een zwartlakking noch verwijderde tekst weer.',
    metaCree: (d) => `Aangemaakt op ${d}`,
    metaModifie: (d) => `Gewijzigd op ${d}`,

    sectionCaviardage: 'Mislukte zwartlakking',
    caviardageRien: 'Onder geen enkel zwartgelakt gebied is tekst gevonden.',
    caviardageTrouve: (mots, pages) =>
      `${mots} ${pluriel(mots, 'woord is', 'woorden zijn')} nog leesbaar onder zwartgelakte gebieden (${pages.includes(',') ? 'pagina’s' : 'pagina'} ${pages}). Een zwarte rechthoek verbergt de tekst op het scherm, maar de tekst blijft in het bestand: hij kan worden gekopieerd en doorzocht.`,
    caviardageZonesPropres: (z) => `${z} ${pluriel(z, 'zwartgelakt gebied', 'zwartgelakte gebieden')}, zonder tekst eronder.`,
    caviardageLimite: (e, t) => `Controle beperkt tot de eerste ${e} van ${t} pagina’s.`,

    sectionVersions: 'Eerdere versies',
    versionsRien: 'Geen eerdere versie in het bestand.',
    versionsTrouvees: (n) =>
      `Het bestand bevat ${n} ${pluriel(n, 'volledige eerdere versie', 'volledige eerdere versies')}. Het programma heeft de wijzigingen aan het einde van het bestand toegevoegd zonder de vorige staat te wissen; iedereen kan die weer openen.`,
    versionsTexteRetire: (l) =>
      `${l} ${pluriel(l, 'regel tekst stond', 'regels tekst stonden')} in een eerdere versie en ${pluriel(l, 'komt', 'komen')} niet meer voor in de huidige versie.`,
    versionsSansRetrait: 'Sinds die versies is er geen tekst verwijderd: ze bevatten alleen toevoegingen (opmerkingen, ingevulde velden).',
    versionsSigne:
      'Het document is elektronisch ondertekend: elke handtekening voegt een versie toe, dat is normaal. Het bestand herschrijven zou de handtekening ongeldig maken.',
    versionsApercu: 'Verwijderde tekst, nog aanwezig in het bestand:',

    sectionTraceurs: 'Links met trackers',
    traceursRien: 'Geen enkele link bevat een bekende tracker.',
    traceursTrouves: (n) => `${n} ${pluriel(n, 'link bevat', 'links bevatten')} een tracker: wie klikt, geeft informatie aan een derde.`,
    traceurParametres: (l) => `trackingparameters: ${l}`,
    traceurEnveloppe: (s) => `link herschreven door ${s}`,
    traceurCourriel: 'bevat een e-mailadres in leesbare tekst',
    traceurAssistant: 'gekopieerd uit een AI-assistent',

    sectionIa: 'Sporen van een AI-assistent',
    iaRien: 'Geen technische resten van een AI-assistent.',
    iaTechniques: (n) =>
      `${n} technische ${pluriel(n, 'rest', 'resten')} van een AI-assistent (Markdown-koppen, bronlabels, kop van de interface).`,
    iaFormules: (n) =>
      `${n} ${pluriel(n, 'openings- of slotzin', 'openings- of slotzinnen')} die typisch ${pluriel(n, 'is', 'zijn')} voor een assistent, om opnieuw te lezen.`,
    iaConseil:
      'Dit bewijst niet dat een tekst door een AI is geschreven; het zijn alleen resten die verwijderd moeten worden. Corrigeer het brondocument en exporteer de PDF opnieuw.',

    pdf: {
      titre: 'Controlerapport voor het verzenden',
      genere: (d) => `Opgesteld op ${d} door VellumPDF, in de browser van de persoon die het document heeft gecontroleerd.`,
      fichier: 'Bestand',
      taille: 'Grootte',
      pages: 'Pagina’s',
      empreinte: 'SHA-256-vingerafdruk',
      resume: 'Samenvatting',
      pied:
        'Het document is niet verstuurd: de controle vond plaats op het apparaat. Dit rapport beschrijft het bestand waarvan de vingerafdruk hierboven staat; het is geen elektronische handtekening en geeft noch de tekst onder een zwartlakking noch verwijderde tekst weer. vellumpdf.ch',
      nomFichier: 'controle-voor-verzenden',
    },
  },


  pl: {
    etapes: {
      structure: 'Odczytywanie struktury dokumentu…',
      texte: 'Odczytywanie tekstu…',
      versions: 'Wyszukiwanie wcześniejszych wersji…',
      caviardage: 'Sprawdzanie zaczernionych obszarów…',
    },
    resumeAcorriger: (n) =>
      `${n} ${n === 1 ? 'punkt' : n % 10 >= 2 && n % 10 <= 4 && !(n % 100 >= 12 && n % 100 <= 14) ? 'punkty' : 'punktów'} do poprawienia przed wysłaniem.`,
    resumeRien: 'Nic do poprawienia przed wysłaniem.',
    resumeLocal: 'Dokument nie opuścił urządzenia: kontrola odbyła się w przeglądarce.',
    telecharger: 'Pobierz raport (PDF)',
    telechargerAide: 'Raport podaje liczby: nie powtarza ani tekstu znalezionego pod zaczernieniem, ani tekstu usuniętego.',
    metaCree: (d) => `Utworzono: ${d}`,
    metaModifie: (d) => `Zmodyfikowano: ${d}`,

    sectionCaviardage: 'Źle wykonane zaczernienie',
    caviardageRien: 'Nie znaleziono tekstu pod żadnym zaczernionym obszarem.',
    caviardageTrouve: (mots, pages) =>
      `Pod zaczernionymi obszarami nadal można przeczytać ${mots} ${mots === 1 ? 'słowo' : mots % 10 >= 2 && mots % 10 <= 4 && !(mots % 100 >= 12 && mots % 100 <= 14) ? 'słowa' : 'słów'} (${pages.includes(',') ? 'strony' : 'strona'} ${pages}). Czarny prostokąt ukrywa tekst na ekranie, ale tekst pozostaje w pliku: można go skopiować i przeszukać.`,
    caviardageZonesPropres: (z) =>
      `${z} ${z === 1 ? 'zaczerniony obszar' : z % 10 >= 2 && z % 10 <= 4 && !(z % 100 >= 12 && z % 100 <= 14) ? 'zaczernione obszary' : 'zaczernionych obszarów'}, bez tekstu pod spodem.`,
    caviardageLimite: (e, t) => `Kontrola ograniczona do pierwszych ${e} stron (z ${t}).`,

    sectionVersions: 'Wcześniejsze wersje',
    versionsRien: 'Brak wcześniejszej wersji w pliku.',
    versionsTrouvees: (n) =>
      `Plik zawiera ${n} ${n === 1 ? 'pełną wcześniejszą wersję' : n % 10 >= 2 && n % 10 <= 4 && !(n % 100 >= 12 && n % 100 <= 14) ? 'pełne wcześniejsze wersje' : 'pełnych wcześniejszych wersji'}. Program dopisał zmiany na końcu pliku, nie usuwając poprzedniego stanu, który każdy może ponownie otworzyć.`,
    versionsTexteRetire: (l) =>
      l === 1
        ? `${l} wiersz tekstu znajdował się we wcześniejszej wersji i nie występuje już w wersji bieżącej.`
        : l % 10 >= 2 && l % 10 <= 4 && !(l % 100 >= 12 && l % 100 <= 14)
          ? `${l} wiersze tekstu znajdowały się we wcześniejszej wersji i nie występują już w wersji bieżącej.`
          : `${l} wierszy tekstu znajdowało się we wcześniejszej wersji i nie występuje już w wersji bieżącej.`,
    versionsSansRetrait: 'Od tych wersji nie usunięto żadnego tekstu: zawierają tylko dodatki (komentarze, wypełnione pola).',
    versionsSigne:
      'Dokument jest podpisany elektronicznie: każdy podpis dodaje wersję, to normalne działanie. Przepisanie pliku od nowa unieważniłoby podpis.',
    versionsApercu: 'Usunięty tekst, nadal obecny w pliku:',

    sectionTraceurs: 'Linki z elementami śledzącymi',
    traceursRien: 'Żaden link nie zawiera znanego elementu śledzącego.',
    traceursTrouves: (n) =>
      `${n} ${n === 1 ? 'link zawiera' : n % 10 >= 2 && n % 10 <= 4 && !(n % 100 >= 12 && n % 100 <= 14) ? 'linki zawierają' : 'linków zawiera'} element śledzący: osoba, która kliknie, informuje osobę trzecią.`,
    traceurParametres: (l) => `parametry śledzenia: ${l}`,
    traceurEnveloppe: (s) => `link przepisany przez ${s}`,
    traceurCourriel: 'zawiera adres e-mail zapisany jawnym tekstem',
    traceurAssistant: 'skopiowany z asystenta AI',

    sectionIa: 'Ślady asystenta AI',
    iaRien: 'Brak technicznych pozostałości po asystencie AI.',
    iaTechniques: (n) =>
      `${n} ${n === 1 ? 'techniczna pozostałość' : n % 10 >= 2 && n % 10 <= 4 && !(n % 100 >= 12 && n % 100 <= 14) ? 'techniczne pozostałości' : 'technicznych pozostałości'} po asystencie AI (nagłówki Markdown, etykiety źródeł, nagłówek interfejsu).`,
    iaFormules: (n) =>
      n === 1
        ? `${n} fraza otwierająca lub kończąca, typowa dla asystenta, którą warto przeczytać ponownie.`
        : n % 10 >= 2 && n % 10 <= 4 && !(n % 100 >= 12 && n % 100 <= 14)
          ? `${n} frazy otwierające lub kończące, typowe dla asystenta, które warto przeczytać ponownie.`
          : `${n} fraz otwierających lub kończących, typowych dla asystenta, które warto przeczytać ponownie.`,
    iaConseil:
      'To nie dowód, że tekst napisała AI, a jedynie pozostałości do usunięcia. Popraw dokument źródłowy i wyeksportuj PDF ponownie.',

    pdf: {
      titre: 'Raport z kontroli przed wysłaniem',
      genere: (d) => `Sporządzono ${d} przez VellumPDF, w przeglądarce osoby, która sprawdzała dokument.`,
      fichier: 'Plik',
      taille: 'Rozmiar',
      pages: 'Strony',
      empreinte: 'Odcisk SHA-256',
      resume: 'Podsumowanie',
      pied:
        'Dokument nie został wysłany: kontrola odbyła się na urządzeniu. Ten raport opisuje plik, którego odcisk widnieje powyżej; nie jest podpisem elektronicznym i nie powtarza ani tekstu znalezionego pod zaczernieniem, ani tekstu usuniętego. vellumpdf.ch',
      nomFichier: 'kontrola-przed-wyslaniem',
    },
  },


  tr: {
    etapes: {
      structure: 'Belgenin yapısı okunuyor…',
      texte: 'Metin okunuyor…',
      versions: 'Önceki sürümler aranıyor…',
      caviardage: 'Karartılmış alanlar denetleniyor…',
    },
    resumeAcorriger: (n) => `Göndermeden önce düzeltilecek ${n} nokta var.`,
    resumeRien: 'Göndermeden önce düzeltilecek bir şey yok.',
    resumeLocal: 'Belge cihazınızdan çıkmadı: bu kontrol tarayıcınızda yapıldı.',
    telecharger: 'Raporu indir (PDF)',
    telechargerAide: 'Rapor sayılar verir: karartmanın altında bulunan metni de, kaldırılan metni de yeniden üretmez.',
    metaCree: (d) => `Oluşturulma: ${d}`,
    metaModifie: (d) => `Değiştirilme: ${d}`,

    sectionCaviardage: 'Hatalı karartma',
    caviardageRien: 'Karartılmış hiçbir alanın altında metin bulunmadı.',
    caviardageTrouve: (mots, pages) =>
      `Karartılmış alanların altında ${mots} sözcük hâlâ okunabiliyor (sayfa ${pages}). Siyah bir dikdörtgen metni ekranda gizler, ancak metin dosyada kalır: kopyalanabilir ve aranabilir.`,
    caviardageZonesPropres: (z) => `${z} karartılmış alan, altında metin yok.`,
    caviardageLimite: (e, t) => `Kontrol, ${t} sayfanın ilk ${e} sayfasıyla sınırlı.`,

    sectionVersions: 'Önceki sürümler',
    versionsRien: 'Dosyada önceki sürüm yok.',
    versionsTrouvees: (n) =>
      `Dosya ${n} eksiksiz önceki sürüm içeriyor. Program değişiklikleri, önceki durumu silmeden dosyanın sonuna ekledi; önceki durumu herkes yeniden açabilir.`,
    versionsTexteRetire: (l) => `${l} satır metin önceki bir sürümde yer alıyordu ve güncel sürümde artık görünmüyor.`,
    versionsSansRetrait: 'Bu sürümlerden bu yana hiçbir metin kaldırılmadı: yalnızca eklemeler içeriyorlar (yorumlar, doldurulmuş alanlar).',
    versionsSigne:
      'Belge elektronik olarak imzalanmış: her imza bir sürüm ekler, bu normal işleyiştir. Dosyayı yeniden yazmak imzayı geçersiz kılar.',
    versionsApercu: 'Kaldırılmış, ancak dosyada hâlâ duran metin:',

    sectionTraceurs: 'İzleyicili bağlantılar',
    traceursRien: 'Hiçbir bağlantı bilinen bir izleyici taşımıyor.',
    traceursTrouves: (n) => `${n} bağlantı bir izleyici taşıyor: tıklayan kişi bir üçüncü tarafı bilgilendirmiş olur.`,
    traceurParametres: (l) => `izleme parametreleri: ${l}`,
    traceurEnveloppe: (s) => `${s} tarafından yeniden yazılmış bağlantı`,
    traceurCourriel: 'düz metin olarak bir e-posta adresi içeriyor',
    traceurAssistant: 'bir yapay zeka asistanından kopyalanmış',

    sectionIa: 'Yapay zeka asistanı izleri',
    iaRien: 'Bir yapay zeka asistanından kalma teknik kalıntı yok.',
    iaTechniques: (n) =>
      `Bir yapay zeka asistanından kalma ${n} teknik kalıntı (Markdown başlıkları, kaynak etiketleri, arayüz üst bilgisi).`,
    iaFormules: (n) => `Bir asistana özgü ${n} açılış veya kapanış cümlesi; yeniden okunmalı.`,
    iaConseil:
      'Bunlar bir metnin yapay zeka tarafından yazıldığının kanıtı değildir, yalnızca kaldırılması gereken kalıntılardır. Kaynak belgeyi düzeltin, ardından PDF’i yeniden dışa aktarın.',

    pdf: {
      titre: 'Göndermeden önce kontrol raporu',
      genere: (d) => `${d} tarihinde VellumPDF tarafından, belgeyi kontrol eden kişinin tarayıcısında hazırlandı.`,
      fichier: 'Dosya',
      taille: 'Boyut',
      pages: 'Sayfalar',
      empreinte: 'SHA-256 parmak izi',
      resume: 'Özet',
      pied:
        'Belge gönderilmedi: kontrol cihazda yapıldı. Bu rapor, parmak izi yukarıda yer alan dosyayı anlatır; elektronik imza değildir ve karartmanın altında bulunan metni de, kaldırılan metni de yeniden üretmez. vellumpdf.ch',
      nomFichier: 'gondermeden-once-kontrol',
    },
  },



  zh: {
    etapes: {
      structure: '正在读取文档结构…',
      texte: '正在读取文字…',
      versions: '正在查找早期版本…',
      caviardage: '正在检查涂黑区域…',
    },
    resumeAcorriger: (n) => `发送前有 ${n} 项需要修正。`,
    resumeRien: '发送前无需修正任何内容。',
    resumeLocal: '文档没有离开您的设备：此次检查在您的浏览器中完成。',
    telecharger: '下载报告（PDF）',
    telechargerAide: '报告只给出数量：不会复述涂黑区域下找到的文字，也不会复述已删除的文字。',
    metaCree: (d) => `创建于 ${d}`,
    metaModifie: (d) => `修改于 ${d}`,

    sectionCaviardage: '涂黑不彻底',
    caviardageRien: '涂黑区域下没有发现文字。',
    caviardageTrouve: (mots, pages) =>
      `涂黑区域下仍可读取 ${mots} 个词（第 ${pages} 页）。黑色矩形只是在屏幕上遮住了文字，文字仍在文件中：可以被复制和搜索。`,
    caviardageZonesPropres: (z) => `${z} 处涂黑区域，下面没有文字。`,
    caviardageLimite: (e, t) => `检查仅限于前 ${e} 页（共 ${t} 页）。`,

    sectionVersions: '早期版本',
    versionsRien: '文件中没有早期版本。',
    versionsTrouvees: (n) =>
      `文件包含 ${n} 个完整的早期版本。软件把修改追加到了文件末尾，没有删除先前的状态，任何人都可以重新打开它。`,
    versionsTexteRetire: (l) => `有 ${l} 行文字出现在早期版本中，当前版本里已经没有了。`,
    versionsSansRetrait: '这些版本之后没有文字被删除：它们只包含新增内容（批注、已填写的字段）。',
    versionsSigne: '文档带有电子签名：每次签名都会增加一个版本，这是正常现象。重写文件会使签名失效。',
    versionsApercu: '已删除但仍在文件中的文字：',

    sectionTraceurs: '含跟踪器的链接',
    traceursRien: '没有链接带有已知的跟踪器。',
    traceursTrouves: (n) => `${n} 个链接带有跟踪器：点击链接的人会向第三方透露信息。`,
    traceurParametres: (l) => `跟踪参数：${l}`,
    traceurEnveloppe: (s) => `链接已被 ${s} 改写`,
    traceurCourriel: '明文包含电子邮件地址',
    traceurAssistant: '复制自 AI 助手',

    sectionIa: 'AI 助手的痕迹',
    iaRien: '没有 AI 助手留下的技术残留。',
    iaTechniques: (n) => `${n} 处 AI 助手留下的技术残留（Markdown 标题、来源标签、界面顶栏）。`,
    iaFormules: (n) => `${n} 句 AI 助手常见的开头或结尾用语，建议重新阅读。`,
    iaConseil: '这并不证明文本由 AI 撰写，只是需要清除的残留。请修改原始文档，然后重新导出 PDF。',

    pdf: {
      titre: '发送前检查报告',
      genere: (d) => `由 VellumPDF 于 ${d} 生成，在检查该文档的人的浏览器中完成。`,
      fichier: '文件',
      taille: '大小',
      pages: '页数',
      empreinte: 'SHA-256 指纹',
      resume: '摘要',
      pied:
        '文档没有被上传：检查在设备上完成。本报告描述的是上方指纹所对应的文件；它不是电子签名，也不会复述涂黑区域下找到的文字或已删除的文字。vellumpdf.ch',
      nomFichier: 'fasong-qian-jiancha',
    },
  },

  ja: {
    etapes: {
      structure: 'ドキュメントの構造を読み取っています…',
      texte: 'テキストを読み取っています…',
      versions: '以前のバージョンを探しています…',
      caviardage: '黒塗りの領域を確認しています…',
    },
    resumeAcorriger: (n) => `送信前に修正すべき項目が${n}件あります。`,
    resumeRien: '送信前に修正すべき項目はありません。',
    resumeLocal: 'ドキュメントはお使いのデバイスから出ていません。このチェックはブラウザー内で行われました。',
    telecharger: 'レポートをダウンロード（PDF）',
    telechargerAide: 'レポートに記載されるのは件数のみです。黒塗りの下で見つかったテキストも、削除されたテキストも、再掲しません。',
    metaCree: (d) => `作成日：${d}`,
    metaModifie: (d) => `更新日：${d}`,

    sectionCaviardage: '不完全な墨消し',
    caviardageRien: '黒塗りの領域の下にテキストは見つかりませんでした。',
    caviardageTrouve: (mots, pages) =>
      `黒塗りの領域の下に、まだ読み取れる単語が${mots}個あります（${pages}ページ）。黒い四角は画面上でテキストを隠しているだけで、テキストはファイルに残っています。コピーも検索もできます。`,
    caviardageZonesPropres: (z) => `黒塗りの領域が${z}か所あり、下にテキストはありません。`,
    caviardageLimite: (e, t) => `確認は最初の${e}ページまで（全${t}ページ）です。`,

    sectionVersions: '以前のバージョン',
    versionsRien: 'ファイルに以前のバージョンはありません。',
    versionsTrouvees: (n) =>
      `ファイルには、完全な以前のバージョンが${n}件含まれています。ソフトウェアは、以前の状態を消さずに、変更をファイルの末尾に追加しました。その状態は誰でも開き直せます。`,
    versionsTexteRetire: (l) => `以前のバージョンにあったテキストのうち、現在のバージョンにはない行が${l}行あります。`,
    versionsSansRetrait: 'これらのバージョン以降、削除されたテキストはありません。追加のみです（コメント、入力済みのフィールド）。',
    versionsSigne:
      'このドキュメントには電子署名があります。署名のたびにバージョンが1つ増えるのは正常な動作です。ファイルを書き直すと、署名は無効になります。',
    versionsApercu: '削除されたテキスト（ファイルにはまだ残っています）：',

    sectionTraceurs: 'トラッカー付きのリンク',
    traceursRien: '既知のトラッカーを含むリンクはありません。',
    traceursTrouves: (n) => `トラッカーを含むリンクが${n}件あります。クリックした人の情報が第三者に伝わります。`,
    traceurParametres: (l) => `トラッキングパラメーター：${l}`,
    traceurEnveloppe: (s) => `${s}によって書き換えられたリンク`,
    traceurCourriel: 'メールアドレスが平文で含まれている',
    traceurAssistant: 'AIアシスタントからコピーされた',

    sectionIa: 'AIアシスタントの形跡',
    iaRien: 'AIアシスタントの技術的な痕跡はありません。',
    iaTechniques: (n) => `AIアシスタントの技術的な痕跡が${n}件あります（Markdownの見出し、出典のラベル、画面上部のバナー）。`,
    iaFormules: (n) => `アシスタントに典型的な、書き出しまたは結びの定型文が${n}件あります。読み返してください。`,
    iaConseil:
      'これは、テキストがAIによって書かれた証拠ではありません。取り除くべき痕跡にすぎません。元のドキュメントを修正し、PDFを書き出し直してください。',

    pdf: {
      titre: '送信前チェックのレポート',
      genere: (d) => `${d}にVellumPDFが作成。ドキュメントを確認した人のブラウザー内で処理されました。`,
      fichier: 'ファイル',
      taille: 'サイズ',
      pages: 'ページ数',
      empreinte: 'SHA-256ハッシュ値',
      resume: '概要',
      pied:
        'ドキュメントはアップロードされていません。確認はデバイス上で行われました。このレポートは、上記のハッシュ値を持つファイルについて記したものです。電子署名ではなく、黒塗りの下で見つかったテキストも削除されたテキストも再掲しません。vellumpdf.ch',
      nomFichier: 'soshin-mae-check',
    },
  },


  ko: {
    etapes: {
      structure: '문서 구조를 읽는 중…',
      texte: '텍스트를 읽는 중…',
      versions: '이전 버전을 찾는 중…',
      caviardage: '검게 칠한 영역을 확인하는 중…',
    },
    resumeAcorriger: (n) => `전송 전에 수정할 항목이 ${n}개 있습니다.`,
    resumeRien: '전송 전에 수정할 항목이 없습니다.',
    resumeLocal: '문서는 기기를 벗어나지 않았습니다. 이 검사는 브라우저에서 이루어졌습니다.',
    telecharger: '보고서 내려받기(PDF)',
    telechargerAide: '보고서에는 숫자만 담깁니다. 검게 칠한 영역 아래에서 찾은 텍스트나 삭제된 텍스트는 보고서에 옮겨 적지 않습니다.',
    metaCree: (d) => `생성일: ${d}`,
    metaModifie: (d) => `수정일: ${d}`,

    sectionCaviardage: '잘못된 가리기',
    caviardageRien: '검게 칠한 영역 아래에서 텍스트를 찾지 못했습니다.',
    caviardageTrouve: (mots, pages) =>
      `검게 칠한 영역 아래에 아직 읽을 수 있는 단어가 ${mots}개 있습니다(${pages}페이지). 검은 사각형은 화면에서 텍스트를 가릴 뿐, 텍스트는 파일에 그대로 남아 있어 복사하고 검색할 수 있습니다.`,
    caviardageZonesPropres: (z) => `검게 칠한 영역 ${z}곳, 아래에 텍스트는 없습니다.`,
    caviardageLimite: (e, t) => `검사는 전체 ${t}페이지 중 처음 ${e}페이지로 제한되었습니다.`,

    sectionVersions: '이전 버전',
    versionsRien: '파일에 이전 버전이 없습니다.',
    versionsTrouvees: (n) =>
      `파일에 완전한 이전 버전이 ${n}개 들어 있습니다. 프로그램이 이전 상태를 지우지 않고 변경 내용을 파일 끝에 덧붙였으며, 누구나 그 상태를 다시 열 수 있습니다.`,
    versionsTexteRetire: (l) => `이전 버전에는 있었지만 현재 버전에는 없는 텍스트가 ${l}줄 있습니다.`,
    versionsSansRetrait: '이 버전들 이후 삭제된 텍스트는 없습니다. 추가된 내용(주석, 입력된 필드)만 있습니다.',
    versionsSigne:
      '문서에 전자 서명이 있습니다. 서명할 때마다 버전이 하나씩 추가되는 것은 정상입니다. 파일을 다시 쓰면 서명이 무효가 됩니다.',
    versionsApercu: '삭제되었지만 파일에 아직 남아 있는 텍스트:',

    sectionTraceurs: '추적기가 있는 링크',
    traceursRien: '알려진 추적기가 있는 링크가 없습니다.',
    traceursTrouves: (n) => `추적기가 있는 링크가 ${n}개 있습니다. 링크를 누르는 사람의 정보가 제3자에게 전달됩니다.`,
    traceurParametres: (l) => `추적 매개변수: ${l}`,
    traceurEnveloppe: (s) => `${s}에 의해 다시 쓰인 링크`,
    traceurCourriel: '이메일 주소가 그대로 들어 있음',
    traceurAssistant: 'AI 어시스턴트에서 복사됨',

    sectionIa: 'AI 어시스턴트의 흔적',
    iaRien: 'AI 어시스턴트의 기술적 흔적이 없습니다.',
    iaTechniques: (n) => `AI 어시스턴트의 기술적 흔적이 ${n}개 있습니다(Markdown 제목, 출처 표시, 인터페이스 상단 문구).`,
    iaFormules: (n) => `어시스턴트에서 흔히 나타나는 시작 또는 맺음 문구가 ${n}개 있습니다. 다시 읽어 보시기 바랍니다.`,
    iaConseil:
      'AI가 쓴 글이라는 증거가 아니라, 지워야 할 흔적일 뿐입니다. 원본 문서를 수정한 뒤 PDF를 다시 내보내 주십시오.',

    pdf: {
      titre: '전송 전 검사 보고서',
      genere: (d) => `${d}에 VellumPDF가 작성했으며, 문서를 검사한 사람의 브라우저에서 처리되었습니다.`,
      fichier: '파일',
      taille: '크기',
      pages: '페이지 수',
      empreinte: 'SHA-256 해시',
      resume: '요약',
      pied:
        '문서는 업로드되지 않았으며 검사는 기기에서 이루어졌습니다. 이 보고서는 위에 표시된 해시의 파일을 설명하며, 전자 서명이 아니고 검게 칠한 영역 아래에서 찾은 텍스트나 삭제된 텍스트를 옮겨 적지 않습니다. vellumpdf.ch',
      nomFichier: 'jeonsong-jeon-geomsa',
    },
  },

  ru: {
    etapes: {
      structure: 'Чтение структуры документа…',
      texte: 'Чтение текста…',
      versions: 'Поиск предыдущих версий…',
      caviardage: 'Проверка закрашенных областей…',
    },
    resumeAcorriger: (n) =>
      `Нужно исправить до отправки: ${n} ${['пункт', 'пункта', 'пунктов'][n % 10 === 1 && n % 100 !== 11 ? 0 : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 12 || n % 100 > 14) ? 1 : 2]}.`,
    resumeRien: 'Перед отправкой исправлять нечего.',
    resumeLocal: 'Документ не покидал ваше устройство: проверка выполнена в вашем браузере.',
    telecharger: 'Скачать отчёт (PDF)',
    telechargerAide: 'В отчёте только числа: он не воспроизводит ни текст, найденный под закрашенной областью, ни удалённый текст.',
    metaCree: (d) => `Создан: ${d}`,
    metaModifie: (d) => `Изменён: ${d}`,

    sectionCaviardage: 'Неудачное скрытие данных',
    caviardageRien: 'Под закрашенными областями текст не найден.',
    caviardageTrouve: (mots, pages) =>
      `Под закрашенными областями ещё можно прочитать: ${mots} ${['слово', 'слова', 'слов'][mots % 10 === 1 && mots % 100 !== 11 ? 0 : mots % 10 >= 2 && mots % 10 <= 4 && (mots % 100 < 12 || mots % 100 > 14) ? 1 : 2]} (${pages.includes(',') ? 'страницы' : 'страница'} ${pages}). Чёрный прямоугольник скрывает текст на экране, но текст остаётся в файле: его можно скопировать и найти поиском.`,
    caviardageZonesPropres: (z) => `Закрашенных областей: ${z}, текста под ними нет.`,
    caviardageLimite: (e, t) => `Проверены только первые страницы: ${e} из ${t}.`,

    sectionVersions: 'Предыдущие версии',
    versionsRien: 'В файле нет предыдущих версий.',
    versionsTrouvees: (n) =>
      `Полных предыдущих версий в файле: ${n}. Программа дописывала изменения в конец файла, не стирая прежнее состояние, и любой может открыть его снова.`,
    versionsTexteRetire: (l) => `Строк текста, которые были в предыдущей версии и отсутствуют в текущей: ${l}.`,
    versionsSansRetrait: 'Удалённого текста нет: в этих версиях только дополнения (комментарии, заполненные поля).',
    versionsSigne:
      'Документ подписан электронной подписью: каждая подпись добавляет версию, это нормально. Если переписать файл, подпись станет недействительной.',
    versionsApercu: 'Удалённый текст, который всё ещё есть в файле:',

    sectionTraceurs: 'Ссылки с трекерами',
    traceursRien: 'Ни одна ссылка не содержит известного трекера.',
    traceursTrouves: (n) => `Ссылок с трекером: ${n}. Тот, кто по ним переходит, сообщает об этом третьей стороне.`,
    traceurParametres: (l) => `параметры отслеживания: ${l}`,
    traceurEnveloppe: (s) => `ссылка переписана сервисом ${s}`,
    traceurCourriel: 'ссылка содержит адрес электронной почты в открытом виде',
    traceurAssistant: 'ссылка скопирована из ИИ-ассистента',

    sectionIa: 'Следы ИИ-ассистента',
    iaRien: 'Технических остатков ИИ-ассистента нет.',
    iaTechniques: (n) => `Технических остатков ИИ-ассистента: ${n} (заголовки Markdown, метки источников, шапка интерфейса).`,
    iaFormules: (n) => `Типичных для ассистента вступительных или заключительных фраз: ${n}, их стоит перечитать.`,
    iaConseil:
      'Это не доказательство того, что текст написан ИИ, а лишь остатки, которые нужно убрать. Исправьте исходный документ и снова экспортируйте PDF.',

    pdf: {
      titre: 'Отчёт о проверке перед отправкой',
      genere: (d) => `Составлен ${d} в VellumPDF, в браузере того, кто проверял документ.`,
      fichier: 'Файл',
      taille: 'Размер',
      pages: 'Страницы',
      empreinte: 'Отпечаток SHA-256',
      resume: 'Сводка',
      pied:
        'Документ не покидал устройство: проверка выполнена на нём. Этот отчёт описывает файл, отпечаток которого указан выше; он не является электронной подписью и не воспроизводит ни текст, найденный под закрашенной областью, ни удалённый текст. vellumpdf.ch',
      nomFichier: 'proverka-pered-otpravkoy',
    },
  },


  uk: {
    etapes: {
      structure: 'Читання структури документа…',
      texte: 'Читання тексту…',
      versions: 'Пошук попередніх версій…',
      caviardage: 'Перевірка зафарбованих ділянок…',
    },
    resumeAcorriger: (n) =>
      `Перед надсиланням потрібно виправити: ${n} ${['пункт', 'пункти', 'пунктів'][n % 10 === 1 && n % 100 !== 11 ? 0 : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 12 || n % 100 > 14) ? 1 : 2]}.`,
    resumeRien: 'Перед надсиланням виправляти нічого.',
    resumeLocal: 'Документ не залишав Вашого пристрою: перевірка відбулася у Вашому браузері.',
    telecharger: 'Завантажити звіт (PDF)',
    telechargerAide: 'У звіті лише числа: він не відтворює ні текст, знайдений під зафарбованою ділянкою, ні вилучений текст.',
    metaCree: (d) => `Створено: ${d}`,
    metaModifie: (d) => `Змінено: ${d}`,

    sectionCaviardage: 'Невдале приховування даних',
    caviardageRien: 'Під зафарбованими ділянками тексту не знайдено.',
    caviardageTrouve: (mots, pages) =>
      `Під зафарбованими ділянками ще можна прочитати: ${mots} ${['слово', 'слова', 'слів'][mots % 10 === 1 && mots % 100 !== 11 ? 0 : mots % 10 >= 2 && mots % 10 <= 4 && (mots % 100 < 12 || mots % 100 > 14) ? 1 : 2]} (${pages.includes(',') ? 'сторінки' : 'сторінка'} ${pages}). Чорний прямокутник приховує текст на екрані, але текст лишається у файлі: його можна скопіювати й знайти пошуком.`,
    caviardageZonesPropres: (z) => `Зафарбованих ділянок: ${z}, тексту під ними немає.`,
    caviardageLimite: (e, t) => `Перевірено лише перші сторінки: ${e} із ${t}.`,

    sectionVersions: 'Попередні версії',
    versionsRien: 'У файлі немає попередніх версій.',
    versionsTrouvees: (n) =>
      `Повних попередніх версій у файлі: ${n}. Програма дописувала зміни в кінець файлу, не стираючи попереднього стану, і будь-хто може відкрити його знову.`,
    versionsTexteRetire: (l) => `Рядків тексту, які були в попередній версії й відсутні в поточній: ${l}.`,
    versionsSansRetrait: 'Вилученого тексту немає: ці версії містять лише доповнення (коментарі, заповнені поля).',
    versionsSigne:
      'Документ підписано електронним підписом: кожен підпис додає версію, це нормально. Якщо переписати файл, підпис стане недійсним.',
    versionsApercu: 'Вилучений текст, який досі є у файлі:',

    sectionTraceurs: 'Посилання з трекерами',
    traceursRien: 'Жодне посилання не містить відомого трекера.',
    traceursTrouves: (n) => `Посилань із трекером: ${n}. Хто переходить за ними, повідомляє про це третій стороні.`,
    traceurParametres: (l) => `параметри відстеження: ${l}`,
    traceurEnveloppe: (s) => `посилання переписано сервісом ${s}`,
    traceurCourriel: 'посилання містить адресу електронної пошти у відкритому вигляді',
    traceurAssistant: 'посилання скопійовано з асистента ШІ',

    sectionIa: 'Сліди асистента ШІ',
    iaRien: 'Технічних залишків асистента ШІ немає.',
    iaTechniques: (n) => `Технічних залишків асистента ШІ: ${n} (заголовки Markdown, позначки джерел, шапка інтерфейсу).`,
    iaFormules: (n) => `Типових для асистента вступних або завершальних фраз: ${n}, їх варто перечитати.`,
    iaConseil:
      'Це не доказ того, що текст написав ШІ, а лише залишки, які треба прибрати. Виправте вихідний документ і знову експортуйте PDF.',

    pdf: {
      titre: 'Звіт про перевірку перед надсиланням',
      genere: (d) => `Складено ${d} у VellumPDF, у браузері того, хто перевіряв документ.`,
      fichier: 'Файл',
      taille: 'Розмір',
      pages: 'Сторінки',
      empreinte: 'Відбиток SHA-256',
      resume: 'Підсумок',
      pied:
        'Документ не залишав пристрою: перевірка відбулася на ньому. Цей звіт описує файл, відбиток якого наведено вище; він не є електронним підписом і не відтворює ні текст, знайдений під зафарбованою ділянкою, ні вилучений текст. vellumpdf.ch',
      nomFichier: 'perevirka-pered-nadsylannyam',
    },
  },


  ar: {
    etapes: {
      structure: 'جارٍ قراءة بنية المستند…',
      texte: 'جارٍ قراءة النص…',
      versions: 'جارٍ البحث عن الإصدارات السابقة…',
      caviardage: 'جارٍ فحص المناطق السوداء…',
    },
    resumeAcorriger: (n) =>
      n === 1
        ? 'نقطة واحدة تحتاج إلى تصحيح قبل الإرسال.'
        : n === 2
          ? 'نقطتان تحتاجان إلى تصحيح قبل الإرسال.'
          : `${n} ${n <= 10 ? 'نقاط' : 'نقطة'} تحتاج إلى تصحيح قبل الإرسال.`,
    resumeRien: 'لا شيء يحتاج إلى تصحيح قبل الإرسال.',
    resumeLocal: 'لم يغادر المستند جهازك: جرى هذا الفحص داخل متصفحك.',
    telecharger: 'تنزيل التقرير (PDF)',
    telechargerAide: 'يقدّم التقرير أرقامًا فقط: فهو لا يعيد إنتاج النص الموجود تحت تسويد ولا النص المحذوف.',
    metaCree: (d) => `أُنشئ في ${d}`,
    metaModifie: (d) => `عُدّل في ${d}`,

    sectionCaviardage: 'تسويد فاشل',
    caviardageRien: 'لم يُعثر على أي نص تحت منطقة سوداء.',
    caviardageTrouve: (mots, pages) =>
      `${
        mots === 1
          ? 'كلمة واحدة لا تزال مقروءة'
          : mots === 2
            ? 'كلمتان لا تزالان مقروءتين'
            : `${mots} ${mots <= 10 ? 'كلمات' : 'كلمة'} لا تزال مقروءة`
      } تحت مناطق سوداء (${pages.includes(',') ? 'الصفحات' : 'الصفحة'} ${pages}). يخفي المستطيل الأسود النص على الشاشة، لكن النص يبقى في الملف: يمكن نسخه والبحث فيه.`,
    caviardageZonesPropres: (z) =>
      z === 1
        ? 'منطقة سوداء واحدة بلا نص تحتها.'
        : z === 2
          ? 'منطقتان سوداوان بلا نص تحتهما.'
          : `${z} ${z <= 10 ? 'مناطق' : 'منطقة'} سوداء بلا نص تحتها.`,
    caviardageLimite: (e, t) => `اقتصر الفحص على الصفحات الأولى (${e} من ${t}).`,

    sectionVersions: 'الإصدارات السابقة',
    versionsRien: 'لا يوجد أي إصدار سابق في الملف.',
    versionsTrouvees: (n) =>
      `${
        n === 1
          ? 'يحتوي الملف على إصدار سابق كامل واحد.'
          : n === 2
            ? 'يحتوي الملف على إصدارين سابقين كاملين.'
            : n <= 10
              ? `يحتوي الملف على ${n} إصدارات سابقة كاملة.`
              : `يحتوي الملف على ${n} إصدارًا سابقًا كاملًا.`
      } أضاف البرنامج التعديلات في نهاية الملف دون أن يمحو الحالة السابقة، ويستطيع أي شخص إعادة فتحها.`,
    versionsTexteRetire: (l) =>
      l === 1
        ? 'كان سطر واحد من النص موجودًا في إصدار سابق ولم يعد موجودًا في الإصدار الحالي.'
        : l === 2
          ? 'كان سطران من النص موجودين في إصدار سابق ولم يعودا موجودين في الإصدار الحالي.'
          : l <= 10
            ? `كانت ${l} أسطر من النص موجودة في إصدار سابق ولم تعد موجودة في الإصدار الحالي.`
            : `كان ${l} سطرًا من النص موجودًا في إصدار سابق ولم يعد موجودًا في الإصدار الحالي.`,
    versionsSansRetrait: 'لم يُحذف أي نص منذ هذه الإصدارات: فهي لا تحتوي إلا على إضافات (تعليقات، حقول معبّأة).',
    versionsSigne:
      'المستند موقَّع إلكترونيًا: كل توقيع يضيف إصدارًا، وهذا هو السلوك المعتاد. وإعادة كتابة الملف ستُبطل التوقيع.',
    versionsApercu: 'نص محذوف، لا يزال موجودًا في الملف:',

    sectionTraceurs: 'روابط بها متتبِّعات',
    traceursRien: 'لا يحمل أي رابط متتبِّعًا معروفًا.',
    traceursTrouves: (n) =>
      n === 1
        ? 'رابط واحد يحمل متتبِّعًا: من ينقر عليه يُعلِم طرفًا ثالثًا.'
        : n === 2
          ? 'رابطان يحملان متتبِّعًا: من ينقر عليهما يُعلِم طرفًا ثالثًا.'
          : `${n} ${n <= 10 ? 'روابط' : 'رابطًا'} تحمل متتبِّعات: من ينقر عليها يُعلِم طرفًا ثالثًا.`,
    traceurParametres: (l) => `معاملات التتبّع: ${l}`,
    traceurEnveloppe: (s) => `رابط أعاد ${s} كتابته`,
    traceurCourriel: 'يحتوي على عنوان بريد إلكتروني بنص صريح',
    traceurAssistant: 'منسوخ من مساعد ذكاء اصطناعي',

    sectionIa: 'آثار مساعد ذكاء اصطناعي',
    iaRien: 'لا توجد بقايا تقنية لمساعد ذكاء اصطناعي.',
    iaTechniques: (n) =>
      `${
        n === 1
          ? 'بقية تقنية واحدة'
          : n === 2
            ? 'بقيتان تقنيتان'
            : `${n} ${n <= 10 ? 'بقايا' : 'بقية'} تقنية`
      } من مساعد ذكاء اصطناعي (عناوين Markdown، شارات المصادر، شريط الواجهة).`,
    iaFormules: (n) =>
      `${
        n === 1 ? 'عبارة واحدة' : n === 2 ? 'عبارتان' : `${n}`
      } من عبارات الافتتاح أو الختام النموذجية للمساعدين، تستحق إعادة القراءة.`,
    iaConseil:
      'هذه ليست دليلًا على أن نصًا كُتب بواسطة ذكاء اصطناعي، بل مجرد بقايا ينبغي إزالتها. صحّح المستند الأصلي ثم صدّر ملف PDF من جديد.',

    pdf: {
      titre: 'تقرير الفحص قبل الإرسال',
      genere: (d) => `أُعدّ في ${d} بواسطة VellumPDF، داخل متصفح الشخص الذي فحص المستند.`,
      fichier: 'الملف',
      taille: 'الحجم',
      pages: 'الصفحات',
      empreinte: 'بصمة SHA-256',
      resume: 'الملخص',
      pied:
        'لم يُرسَل المستند: جرى الفحص على الجهاز. يصف هذا التقرير الملف الذي تظهر بصمته أعلاه؛ وهو ليس توقيعًا إلكترونيًا ولا يعيد إنتاج النص الموجود تحت تسويد ولا النص المحذوف. vellumpdf.ch',
      nomFichier: 'fahs-qabl-al-irsal',
    },
  },

  hi: {
    etapes: {
      structure: 'दस्तावेज़ की संरचना पढ़ी जा रही है…',
      texte: 'टेक्स्ट पढ़ा जा रहा है…',
      versions: 'पिछले संस्करण खोजे जा रहे हैं…',
      caviardage: 'काले किए गए क्षेत्रों की जाँच हो रही है…',
    },
    resumeAcorriger: (n) => `भेजने से पहले ${n} बिंदु ठीक ${pluriel(n, 'करना है', 'करने हैं')}।`,
    resumeRien: 'भेजने से पहले कुछ भी ठीक करने की ज़रूरत नहीं है।',
    resumeLocal: 'दस्तावेज़ आपके डिवाइस से बाहर नहीं गया: यह जाँच आपके ब्राउज़र में हुई।',
    telecharger: 'रिपोर्ट डाउनलोड करें (PDF)',
    telechargerAide: 'रिपोर्ट में केवल संख्याएँ होती हैं: वह रिडैक्शन के नीचे मिला टेक्स्ट या हटाया गया टेक्स्ट नहीं दोहराती।',
    metaCree: (d) => `${d} को बनाया गया`,
    metaModifie: (d) => `${d} को बदला गया`,

    sectionCaviardage: 'त्रुटिपूर्ण रिडैक्शन',
    caviardageRien: 'काले किए गए किसी क्षेत्र के नीचे कोई टेक्स्ट नहीं मिला।',
    caviardageTrouve: (mots, pages) =>
      `काले किए गए क्षेत्रों के नीचे ${mots} शब्द अब भी ${pluriel(mots, 'पढ़ा जा सकता है', 'पढ़े जा सकते हैं')} (पृष्ठ ${pages})। काला आयत स्क्रीन पर टेक्स्ट को ढकता है, पर टेक्स्ट फ़ाइल में बना रहता है: उसे कॉपी किया और खोजा जा सकता है।`,
    caviardageZonesPropres: (z) =>
      `${z} ${pluriel(z, 'काला किया गया क्षेत्र, जिसके', 'काले किए गए क्षेत्र, जिनके')} नीचे कोई टेक्स्ट नहीं है।`,
    caviardageLimite: (e, t) => `जाँच कुल ${t} पृष्ठों में से केवल पहले ${e} पृष्ठों तक सीमित रही।`,

    sectionVersions: 'पिछले संस्करण',
    versionsRien: 'फ़ाइल में कोई पिछला संस्करण नहीं है।',
    versionsTrouvees: (n) =>
      `फ़ाइल में ${n} ${pluriel(n, 'पूरा पिछला संस्करण है', 'पूरे पिछले संस्करण हैं')}। सॉफ़्टवेयर ने बदलाव फ़ाइल के अंत में जोड़े और पिछली स्थिति मिटाई नहीं, जिसे कोई भी दोबारा खोल सकता है।`,
    versionsTexteRetire: (l) =>
      `टेक्स्ट की ${l} ${pluriel(l, 'पंक्ति', 'पंक्तियाँ')} किसी पिछले संस्करण में ${pluriel(l, 'थी', 'थीं')} और वर्तमान संस्करण में अब ${pluriel(l, 'नहीं है', 'नहीं हैं')}।`,
    versionsSansRetrait: 'इन संस्करणों से कोई टेक्स्ट हटाया नहीं गया: उनमें केवल जोड़ी गई चीज़ें हैं (टिप्पणियाँ, भरे हुए फ़ील्ड)।',
    versionsSigne:
      'दस्तावेज़ पर इलेक्ट्रॉनिक हस्ताक्षर है: हर हस्ताक्षर एक संस्करण जोड़ता है, यह सामान्य है। फ़ाइल को दोबारा लिखने से हस्ताक्षर अमान्य हो जाएगा।',
    versionsApercu: 'हटाया गया टेक्स्ट, जो अब भी फ़ाइल में मौजूद है:',

    sectionTraceurs: 'ट्रैकर वाले लिंक',
    traceursRien: 'किसी लिंक में कोई ज्ञात ट्रैकर नहीं है।',
    traceursTrouves: (n) =>
      `${n} लिंक में ट्रैकर ${pluriel(n, 'है', 'हैं')}: क्लिक करने वाला व्यक्ति किसी तीसरे पक्ष को जानकारी दे देता है।`,
    traceurParametres: (l) => `ट्रैकिंग पैरामीटर: ${l}`,
    traceurEnveloppe: (s) => `${s} द्वारा दोबारा लिखा गया लिंक`,
    traceurCourriel: 'इसमें ई-मेल पता सादे टेक्स्ट में मौजूद है',
    traceurAssistant: 'किसी AI असिस्टेंट से कॉपी किया गया',

    sectionIa: 'AI असिस्टेंट के निशान',
    iaRien: 'किसी AI असिस्टेंट का कोई तकनीकी अवशेष नहीं मिला।',
    iaTechniques: (n) =>
      `किसी AI असिस्टेंट के ${n} तकनीकी अवशेष (Markdown शीर्षक, स्रोत-चिप, इंटरफ़ेस की पट्टी)।`,
    iaFormules: (n) => `असिस्टेंट के विशिष्ट ${n} शुरुआती या समापन वाक्य, जिन्हें दोबारा पढ़ लेना चाहिए।`,
    iaConseil:
      'ये इस बात का प्रमाण नहीं हैं कि कोई टेक्स्ट AI ने लिखा है, केवल हटाने योग्य अवशेष हैं। मूल दस्तावेज़ को सुधारें, फिर PDF दोबारा एक्सपोर्ट करें।',

    pdf: {
      titre: 'भेजने से पहले की जाँच की रिपोर्ट',
      genere: (d) => `${d} को VellumPDF द्वारा तैयार की गई, दस्तावेज़ की जाँच करने वाले व्यक्ति के ब्राउज़र में।`,
      fichier: 'फ़ाइल',
      taille: 'आकार',
      pages: 'पृष्ठ',
      empreinte: 'SHA-256 फ़िंगरप्रिंट',
      resume: 'सारांश',
      pied:
        'दस्तावेज़ भेजा नहीं गया: जाँच डिवाइस पर हुई। यह रिपोर्ट उस फ़ाइल का ब्योरा देती है जिसका फ़िंगरप्रिंट ऊपर दिया गया है; यह इलेक्ट्रॉनिक हस्ताक्षर नहीं है और रिडैक्शन के नीचे मिला टेक्स्ट या हटाया गया टेक्स्ट नहीं दोहराती। vellumpdf.ch',
      nomFichier: 'bhejne-se-pehle-jaanch',
    },
  },

  th: {
    etapes: {
      structure: 'กำลังอ่านโครงสร้างของเอกสาร…',
      texte: 'กำลังอ่านข้อความ…',
      versions: 'กำลังค้นหาเวอร์ชันก่อนหน้า…',
      caviardage: 'กำลังตรวจสอบพื้นที่ที่ระบายดำ…',
    },
    resumeAcorriger: (n) => `มี ${n} ข้อที่ควรแก้ไขก่อนส่ง`,
    resumeRien: 'ไม่มีสิ่งที่ต้องแก้ไขก่อนส่ง',
    resumeLocal: 'เอกสารไม่ได้ออกจากอุปกรณ์ของคุณ การตรวจสอบนี้เกิดขึ้นในเบราว์เซอร์ของคุณ',
    telecharger: 'ดาวน์โหลดรายงาน (PDF)',
    telechargerAide: 'รายงานแสดงเป็นตัวเลข ไม่คัดลอกข้อความที่พบใต้การปกปิดข้อมูลหรือข้อความที่ถูกลบออกมาแสดง',
    metaCree: (d) => `สร้างเมื่อ ${d}`,
    metaModifie: (d) => `แก้ไขเมื่อ ${d}`,

    sectionCaviardage: 'การปกปิดข้อมูลที่ล้มเหลว',
    caviardageRien: 'ไม่พบข้อความใต้พื้นที่ที่ระบายดำ',
    caviardageTrouve: (mots, pages) =>
      `ยังอ่านข้อความได้ ${mots} คำใต้พื้นที่ที่ระบายดำ (หน้า ${pages}) สี่เหลี่ยมสีดำซ่อนข้อความบนหน้าจอ แต่ข้อความยังอยู่ในไฟล์ จึงคัดลอกและค้นหาได้`,
    caviardageZonesPropres: (z) => `พื้นที่ที่ระบายดำ ${z} แห่ง ไม่มีข้อความอยู่ข้างใต้`,
    caviardageLimite: (e, t) => `ตรวจสอบเฉพาะ ${e} หน้าแรกจากทั้งหมด ${t} หน้า`,

    sectionVersions: 'เวอร์ชันก่อนหน้า',
    versionsRien: 'ไม่มีเวอร์ชันก่อนหน้าในไฟล์',
    versionsTrouvees: (n) =>
      `ไฟล์มีเวอร์ชันก่อนหน้าที่สมบูรณ์ ${n} เวอร์ชัน โปรแกรมต่อการแก้ไขไว้ท้ายไฟล์โดยไม่ลบสถานะก่อนหน้า ซึ่งใครก็เปิดดูได้อีกครั้ง`,
    versionsTexteRetire: (l) => `ข้อความ ${l} บรรทัดเคยอยู่ในเวอร์ชันก่อนหน้า และไม่ปรากฏในเวอร์ชันปัจจุบันแล้ว`,
    versionsSansRetrait: 'ไม่มีข้อความถูกลบออกจากเวอร์ชันเหล่านี้ มีเพียงส่วนที่เพิ่มเข้ามา (ความคิดเห็น ช่องที่กรอกแล้ว)',
    versionsSigne:
      'เอกสารนี้มีลายเซ็นอิเล็กทรอนิกส์ ลายเซ็นแต่ละรายการจะเพิ่มหนึ่งเวอร์ชัน ซึ่งเป็นเรื่องปกติ การเขียนไฟล์ใหม่จะทำให้ลายเซ็นใช้ไม่ได้',
    versionsApercu: 'ข้อความที่ถูกลบ แต่ยังอยู่ในไฟล์:',

    sectionTraceurs: 'ลิงก์ที่มีตัวติดตาม',
    traceursRien: 'ไม่มีลิงก์ใดมีตัวติดตามที่รู้จัก',
    traceursTrouves: (n) => `มี ${n} ลิงก์ที่มีตัวติดตาม ผู้ที่คลิกจะเปิดเผยข้อมูลให้บุคคลที่สามทราบ`,
    traceurParametres: (l) => `พารามิเตอร์ติดตาม: ${l}`,
    traceurEnveloppe: (s) => `ลิงก์ที่ ${s} เขียนใหม่`,
    traceurCourriel: 'มีที่อยู่อีเมลอยู่ในรูปข้อความธรรมดา',
    traceurAssistant: 'คัดลอกมาจากผู้ช่วย AI',

    sectionIa: 'ร่องรอยของผู้ช่วย AI',
    iaRien: 'ไม่พบส่วนที่หลงเหลือทางเทคนิคจากผู้ช่วย AI',
    iaTechniques: (n) =>
      `พบส่วนที่หลงเหลือทางเทคนิคจากผู้ช่วย AI ${n} รายการ (หัวข้อ Markdown ป้ายแหล่งที่มา แถบหัวของอินเทอร์เฟซ)`,
    iaFormules: (n) => `พบประโยคเปิดหรือปิดแบบที่ผู้ช่วยมักใช้ ${n} ประโยค ควรอ่านทบทวน`,
    iaConseil:
      'สิ่งเหล่านี้ไม่ใช่หลักฐานว่าข้อความถูกเขียนโดย AI เป็นเพียงส่วนที่หลงเหลือซึ่งควรลบออก โปรดแก้ไขเอกสารต้นฉบับ แล้วส่งออก PDF อีกครั้ง',

    pdf: {
      titre: 'รายงานการตรวจสอบก่อนส่ง',
      genere: (d) => `จัดทำเมื่อ ${d} โดย VellumPDF ในเบราว์เซอร์ของผู้ที่ตรวจสอบเอกสาร`,
      fichier: 'ไฟล์',
      taille: 'ขนาด',
      pages: 'หน้า',
      empreinte: 'ค่าแฮช SHA-256',
      resume: 'สรุป',
      pied:
        'เอกสารไม่ได้ถูกส่งออกไป การตรวจสอบเกิดขึ้นบนอุปกรณ์ รายงานนี้อธิบายไฟล์ที่มีค่าแฮชตามที่ระบุไว้ด้านบน ไม่ใช่ลายเซ็นอิเล็กทรอนิกส์ และไม่คัดลอกข้อความที่พบใต้การปกปิดข้อมูลหรือข้อความที่ถูกลบออกมาแสดง vellumpdf.ch',
      nomFichier: 'truat-sop-kon-song',
    },
  },

  id: {
    etapes: {
      structure: 'Membaca struktur dokumen…',
      texte: 'Membaca teks…',
      versions: 'Mencari versi sebelumnya…',
      caviardage: 'Memeriksa area yang dihitamkan…',
    },
    resumeAcorriger: (n) => `${n} poin perlu diperbaiki sebelum dikirim.`,
    resumeRien: 'Tidak ada yang perlu diperbaiki sebelum dikirim.',
    resumeLocal: 'Dokumen tidak keluar dari perangkat Anda: pemeriksaan ini berlangsung di peramban Anda.',
    telecharger: 'Unduh laporan (PDF)',
    telechargerAide: 'Laporan hanya memuat angka: laporan tidak menyalin teks yang ditemukan di bawah penyensoran maupun teks yang telah dihapus.',
    metaCree: (d) => `Dibuat pada ${d}`,
    metaModifie: (d) => `Diubah pada ${d}`,

    sectionCaviardage: 'Penyensoran yang gagal',
    caviardageRien: 'Tidak ada teks yang ditemukan di bawah area yang dihitamkan.',
    caviardageTrouve: (mots, pages) =>
      `${mots} kata masih terbaca di bawah area yang dihitamkan (halaman ${pages}). Kotak hitam menutupi teks di layar, tetapi teks tetap ada di dalam berkas: teks itu dapat disalin dan dicari.`,
    caviardageZonesPropres: (z) => `${z} area dihitamkan, tanpa teks di bawahnya.`,
    caviardageLimite: (e, t) => `Pemeriksaan dibatasi pada ${e} halaman pertama dari ${t}.`,

    sectionVersions: 'Versi sebelumnya',
    versionsRien: 'Tidak ada versi sebelumnya dalam berkas.',
    versionsTrouvees: (n) =>
      `Berkas berisi ${n} versi sebelumnya yang lengkap. Perangkat lunak menambahkan perubahan di akhir berkas tanpa menghapus keadaan sebelumnya, yang dapat dibuka kembali oleh siapa pun.`,
    versionsTexteRetire: (l) => `${l} baris teks ada di versi sebelumnya dan tidak lagi muncul di versi saat ini.`,
    versionsSansRetrait: 'Tidak ada teks yang dihapus sejak versi-versi tersebut: isinya hanya penambahan (komentar, bidang yang telah diisi).',
    versionsSigne:
      'Dokumen ini ditandatangani secara elektronik: setiap tanda tangan menambah satu versi, dan itu hal yang wajar. Menulis ulang berkas akan membatalkan tanda tangan.',
    versionsApercu: 'Teks yang dihapus, tetapi masih ada di dalam berkas:',

    sectionTraceurs: 'Tautan dengan pelacak',
    traceursRien: 'Tidak ada tautan yang membawa pelacak yang dikenal.',
    traceursTrouves: (n) => `${n} tautan membawa pelacak: siapa pun yang mengkliknya memberi tahu pihak ketiga.`,
    traceurParametres: (l) => `parameter pelacakan: ${l}`,
    traceurEnveloppe: (s) => `tautan ditulis ulang oleh ${s}`,
    traceurCourriel: 'berisi alamat email dalam teks biasa',
    traceurAssistant: 'disalin dari asisten AI',

    sectionIa: 'Jejak asisten AI',
    iaRien: 'Tidak ada sisa teknis dari asisten AI.',
    iaTechniques: (n) =>
      `${n} sisa teknis dari asisten AI (judul Markdown, label sumber, bilah antarmuka).`,
    iaFormules: (n) => `${n} kalimat pembuka atau penutup yang khas asisten, sebaiknya dibaca ulang.`,
    iaConseil:
      'Ini bukan bukti bahwa suatu teks ditulis oleh AI, hanya sisa yang perlu dihapus. Perbaiki dokumen aslinya, lalu ekspor PDF sekali lagi.',

    pdf: {
      titre: 'Laporan pemeriksaan sebelum kirim',
      genere: (d) => `Disusun pada ${d} oleh VellumPDF, di peramban orang yang memeriksa dokumen.`,
      fichier: 'Berkas',
      taille: 'Ukuran',
      pages: 'Halaman',
      empreinte: 'Sidik jari SHA-256',
      resume: 'Ringkasan',
      pied:
        'Dokumen tidak dikirim: pemeriksaan berlangsung di perangkat. Laporan ini menggambarkan berkas yang sidik jarinya tercantum di atas; laporan ini bukan tanda tangan elektronik dan tidak menyalin teks yang ditemukan di bawah penyensoran maupun teks yang dihapus. vellumpdf.ch',
      nomFichier: 'pemeriksaan-sebelum-kirim',
    },
  },

  vi: {
    etapes: {
      structure: 'Đang đọc cấu trúc tài liệu…',
      texte: 'Đang đọc văn bản…',
      versions: 'Đang tìm các phiên bản trước đó…',
      caviardage: 'Đang kiểm tra các vùng bôi đen…',
    },
    resumeAcorriger: (n) => `${n} điểm cần khắc phục trước khi gửi.`,
    resumeRien: 'Không có gì cần khắc phục trước khi gửi.',
    resumeLocal: 'Tài liệu chưa rời khỏi thiết bị của bạn: việc kiểm tra này diễn ra trong trình duyệt của bạn.',
    telecharger: 'Tải xuống báo cáo (PDF)',
    telechargerAide: 'Báo cáo chỉ nêu các con số: báo cáo không sao chép văn bản tìm thấy dưới vùng bôi đen cũng như văn bản đã bị xóa.',
    metaCree: (d) => `Tạo ngày ${d}`,
    metaModifie: (d) => `Sửa đổi ngày ${d}`,

    sectionCaviardage: 'Bôi đen không đúng cách',
    caviardageRien: 'Không tìm thấy văn bản nào dưới vùng bôi đen.',
    caviardageTrouve: (mots, pages) =>
      `${mots} từ vẫn đọc được dưới các vùng bôi đen (trang ${pages}). Một hình chữ nhật đen che văn bản trên màn hình, nhưng văn bản vẫn nằm trong tệp: có thể sao chép và tìm kiếm nó.`,
    caviardageZonesPropres: (z) => `${z} vùng bôi đen, không có văn bản bên dưới.`,
    caviardageLimite: (e, t) => `Việc kiểm tra chỉ giới hạn ở ${e} trang đầu trên tổng số ${t} trang.`,

    sectionVersions: 'Phiên bản trước đó',
    versionsRien: 'Không có phiên bản trước đó nào trong tệp.',
    versionsTrouvees: (n) =>
      `Tệp chứa ${n} phiên bản trước đó đầy đủ. Phần mềm đã thêm các thay đổi vào cuối tệp mà không xóa trạng thái trước, và bất kỳ ai cũng có thể mở lại trạng thái đó.`,
    versionsTexteRetire: (l) => `${l} dòng văn bản từng có trong một phiên bản trước đó và không còn trong phiên bản hiện tại.`,
    versionsSansRetrait: 'Không có văn bản nào bị xóa kể từ các phiên bản này: chúng chỉ chứa phần bổ sung (bình luận, trường đã điền).',
    versionsSigne:
      'Tài liệu được ký điện tử: mỗi chữ ký thêm một phiên bản, đó là điều bình thường. Ghi lại tệp sẽ làm chữ ký mất hiệu lực.',
    versionsApercu: 'Văn bản đã bị xóa, nhưng vẫn còn trong tệp:',

    sectionTraceurs: 'Liên kết có trình theo dõi',
    traceursRien: 'Không có liên kết nào mang trình theo dõi đã biết.',
    traceursTrouves: (n) => `${n} liên kết mang trình theo dõi: người nhấp vào sẽ báo cho một bên thứ ba biết.`,
    traceurParametres: (l) => `tham số theo dõi: ${l}`,
    traceurEnveloppe: (s) => `liên kết bị ${s} viết lại`,
    traceurCourriel: 'chứa một địa chỉ email ở dạng văn bản thuần',
    traceurAssistant: 'sao chép từ một trợ lý AI',

    sectionIa: 'Dấu vết của trợ lý AI',
    iaRien: 'Không có dấu vết kỹ thuật nào của trợ lý AI.',
    iaTechniques: (n) =>
      `${n} dấu vết kỹ thuật của trợ lý AI (tiêu đề Markdown, nhãn nguồn, thanh đầu giao diện).`,
    iaFormules: (n) => `${n} câu mở đầu hoặc kết thúc đặc trưng của trợ lý, nên đọc lại.`,
    iaConseil:
      'Đây không phải bằng chứng rằng một văn bản do AI viết, chỉ là những dấu vết cần loại bỏ. Hãy sửa tài liệu gốc, rồi xuất lại PDF.',

    pdf: {
      titre: 'Báo cáo kiểm tra trước khi gửi',
      genere: (d) => `Lập ngày ${d} bởi VellumPDF, trong trình duyệt của người đã kiểm tra tài liệu.`,
      fichier: 'Tệp',
      taille: 'Dung lượng',
      pages: 'Trang',
      empreinte: 'Dấu vân tay SHA-256',
      resume: 'Tóm tắt',
      pied:
        'Tài liệu không được gửi đi: việc kiểm tra diễn ra trên thiết bị. Báo cáo này mô tả tệp có dấu vân tay ghi ở trên; nó không phải chữ ký điện tử và không sao chép văn bản tìm thấy dưới vùng bôi đen cũng như văn bản đã bị xóa. vellumpdf.ch',
      nomFichier: 'kiem-tra-truoc-khi-gui',
    },
  },
}

export function copyControle(lang: Lang): CopyControle {
  return COPY_CONTROLE[lang]
}
