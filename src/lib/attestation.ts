/**
 * Génération de PDF pour la page /attestation.
 *
 * Deux documents distincts sortent de cette page :
 *   - la « fiche de traitement », gratuite, remplie et assumée par
 *     l'utilisateur (voir `buildFichePdf` dans `src/pages/Attestation.tsx`,
 *     qui réutilise les mêmes utilitaires de mise en page ci-dessous) ;
 *   - l'« attestation de traitement local », réservée aux licences VellumPDF
 *     Cabinet actives (`buildLicenceAttestationPdf` ci-dessous) : un document
 *     court, personnalisé au nom du cabinet, établi et « signé » (au sens
 *     éditorial, pas cryptographique) par l'éditeur.
 *
 * Les utilitaires de bas niveau (assainissement WinAnsi, découpe de texte,
 * dates localisées) sont partagés entre les deux afin d'éviter toute
 * divergence de rendu entre les deux PDF de cette page.
 */
import type { PDFFont } from 'pdf-lib'
import type { Lang } from './i18n'
import type { CabinetTier, Licence } from './premium'
import { chargerPdfLib } from './bibliotheques'
import { savePdf } from './pdf'
import { creerRedacteur } from './rapport-pdf'

// ---------------------------------------------------------------------------
// Assainissement du texte pour un rendu WinAnsi (police standard Helvetica)
// ---------------------------------------------------------------------------

/**
 * Points de code, au-delà de Latin-1, que l'encodage WinAnsi (Windows-1252)
 * sait malgré tout représenter — guillemets et apostrophes typographiques,
 * tirets demi-cadratin/cadratin, points de suspension, etc.
 */
const WIN_ANSI_EXTRA = new Set<number>([
  0x20ac, 0x201a, 0x0192, 0x201e, 0x2026, 0x2020, 0x2021, 0x02c6, 0x2030,
  0x0160, 0x2039, 0x0152, 0x017d, 0x2018, 0x2019, 0x201c, 0x201d, 0x2022,
  0x2013, 0x2014, 0x02dc, 0x2122, 0x0161, 0x203a, 0x0153, 0x017e, 0x0178,
])

/** Variantes rares que l'on ramène à un équivalent WinAnsi courant. */
const PDF_FALLBACKS: Record<string, string> = {
  '‐': '-',
  '‑': '-',
  '‒': '-',
  '―': '-',
  '′': "'",
  '″': '"',
  ' ': ' ',
}

function isWinAnsiCodePoint(codePoint: number): boolean {
  if (codePoint === 0x0a || codePoint === 0x0d) return true
  if (codePoint >= 0x20 && codePoint <= 0x7e) return true
  if (codePoint >= 0xa0 && codePoint <= 0xff) return true
  return WIN_ANSI_EXTRA.has(codePoint)
}

/**
 * Rend un texte sûr pour l'encodage WinAnsi utilisé par les polices standard
 * de pdf-lib. Les apostrophes et tirets typographiques usuels (’, —, «, »…)
 * sont déjà couverts par WinAnsi et traversent donc intacts — de même que les
 * ä, ö, ü, ß allemands et les voyelles accentuées italiennes (à, è, é, ì, ò,
 * ù), toutes situées dans la plage Latin-1 (0xA0–0xFF) ; seuls les caractères
 * réellement hors de ce jeu (émojis, idéogrammes, symboles exotiques qu'un
 * champ de formulaire pourrait contenir) sont remplacés par un équivalent sûr
 * — ou par « ? » à défaut — plutôt que de faire échouer la génération du PDF.
 */
export function sanitizeForPdf(text: string): string {
  let out = ''
  for (const ch of text) {
    const code = ch.codePointAt(0) ?? 0
    if (isWinAnsiCodePoint(code)) {
      out += ch
      continue
    }
    out += PDF_FALLBACKS[ch] ?? '?'
  }
  return out
}

// ---------------------------------------------------------------------------
// Découpe de texte en lignes (pdf-lib ne le fait pas tout seul)
// ---------------------------------------------------------------------------

/**
 * Découpe un texte en lignes qui tiennent dans `maxWidth`, à la police et
 * taille données. On coupe sur l'espace normale uniquement : une espace
 * insécable (U+00A0) reste donc collée à ses voisins et ne saute jamais de
 * ligne toute seule. Un mot isolé plus large que `maxWidth` est découpé
 * caractère par caractère pour ne jamais déborder de la page.
 */
export function wrapText(text: string, font: PDFFont, size: number, maxWidth: number): string[] {
  const lines: string[] = []
  for (const rawParagraph of text.split('\n')) {
    const words = rawParagraph.split(' ').filter(Boolean)
    if (words.length === 0) {
      lines.push('')
      continue
    }
    let current = ''
    for (const word of words) {
      const candidate = current ? `${current} ${word}` : word
      if (font.widthOfTextAtSize(candidate, size) <= maxWidth) {
        current = candidate
        continue
      }
      if (current) lines.push(current)
      if (font.widthOfTextAtSize(word, size) <= maxWidth) {
        current = word
        continue
      }
      let chunk = ''
      for (const ch of word) {
        const candidateChunk = chunk + ch
        if (font.widthOfTextAtSize(candidateChunk, size) > maxWidth && chunk) {
          lines.push(chunk)
          chunk = ch
        } else {
          chunk = candidateChunk
        }
      }
      current = chunk
    }
    if (current) lines.push(current)
  }
  return lines
}

// ---------------------------------------------------------------------------
// Dates (mois localisés par langue)
// ---------------------------------------------------------------------------

const MONTHS: Record<Lang, string[]> = {
  fr: [
    'janvier', 'février', 'mars', 'avril', 'mai', 'juin',
    'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre',
  ],
  de: [
    'Januar', 'Februar', 'März', 'April', 'Mai', 'Juni',
    'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember',
  ],
  it: [
    'gennaio', 'febbraio', 'marzo', 'aprile', 'maggio', 'giugno',
    'luglio', 'agosto', 'settembre', 'ottobre', 'novembre', 'dicembre',
  ],
  en: [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December',
  ],
  es: [
    'enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio',
    'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre',
  ],
  pt: [
    'janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho',
    'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro',
  ],
  hi: [
    'जनवरी', 'फ़रवरी', 'मार्च', 'अप्रैल', 'मई', 'जून',
    'जुलाई', 'अगस्त', 'सितंबर', 'अक्टूबर', 'नवंबर', 'दिसंबर',
  ],
  ar: [
    'يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو',
    'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر',
  ],
  th: [
    'มกราคม', 'กุมภาพันธ์', 'มีนาคม', 'เมษายน', 'พฤษภาคม', 'มิถุนายน',
    'กรกฎาคม', 'สิงหาคม', 'กันยายน', 'ตุลาคม', 'พฤศจิกายน', 'ธันวาคม',
  ],
  ja: [
    '1月', '2月', '3月', '4月', '5月', '6月',
    '7月', '8月', '9月', '10月', '11月', '12月',
  ],
  uk: [
    'січня', 'лютого', 'березня', 'квітня', 'травня', 'червня',
    'липня', 'серпня', 'вересня', 'жовтня', 'листопада', 'грудня',
  ],
  ko: [
    '1월', '2월', '3월', '4월', '5월', '6월',
    '7월', '8월', '9월', '10월', '11월', '12월',
  ],
  ru: [
    'января', 'февраля', 'марта', 'апреля', 'мая', 'июня',
    'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря',
  ],
  zh: [
    '1月', '2月', '3月', '4月', '5月', '6月',
    '7月', '8月', '9月', '10月', '11月', '12月',
  ],
  pl: [
    'stycznia', 'lutego', 'marca', 'kwietnia', 'maja', 'czerwca',
    'lipca', 'sierpnia', 'września', 'października', 'listopada', 'grudnia',
  ],
  tr: [
    'Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran',
    'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık',
  ],
  id: [
    'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
    'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember',
  ],
  nl: [
    'januari', 'februari', 'maart', 'april', 'mei', 'juni',
    'juli', 'augustus', 'september', 'oktober', 'november', 'december',
  ],
  vi: [
    'tháng 1', 'tháng 2', 'tháng 3', 'tháng 4', 'tháng 5', 'tháng 6',
    'tháng 7', 'tháng 8', 'tháng 9', 'tháng 10', 'tháng 11', 'tháng 12',
  ],
}

export function todayIso(): string {
  const d = new Date()
  const pad = (n: number) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
}

/** Formate une date ISO selon la convention typographique de chaque langue. */
export function formatDate(iso: string, lang: Lang): string {
  const match = iso.match(/^(\d{4})-(\d{2})-(\d{2})$/)
  if (!match) return iso
  const year = Number(match[1])
  const month = Number(match[2])
  const day = Number(match[3])
  const monthName = MONTHS[lang][month - 1]
  if (!monthName) return iso
  // Japonais et chinois : 2026年10月3日 ; coréen : 2026년 10월 3일 (ordre année-mois-jour).
  if (lang === 'ja' || lang === 'zh') return `${year}年${month}月${day}日`
  if (lang === 'ko') return `${year}년 ${month}월 ${day}일`
  if (lang === 'de') return `${day}. ${monthName} ${year}`
  return `${day} ${monthName} ${year}`
}

// ---------------------------------------------------------------------------
// Contenu de l'attestation VellumPDF Cabinet, par langue
// ---------------------------------------------------------------------------

interface LicenceAttestationCopy {
  filename: string
  docTitle: string
  docSubject: string
  generatedOn: (date: string) => string
  headings: {
    emetteur: string
    beneficiaire: string
    traitement: string
    utilite: string
  }
  emetteurText: string
  fields: {
    nom: string
    palier: string
    validite: string
  }
  tierLabels: Record<CabinetTier, string>
  traitementText: string
  utiliteText: string
  faitA: (date: string) => string
  refLicence: (ref: string) => string
  footer: string
}

const LICENCE_ATTESTATION_COPY: Record<Lang, LicenceAttestationCopy> = {
  fr: {
    filename: 'attestation-traitement-local-vellumpdf.pdf',
    docTitle: 'Attestation de traitement local',
    docSubject: 'Attestation de traitement local des documents PDF au moyen de l’outil VellumPDF',
    generatedOn: (date) =>
      `Document généré localement le ${date} avec l’outil VellumPDF (vellumpdf.ch)`,
    headings: {
      emetteur: '1. Émetteur',
      beneficiaire: '2. Bénéficiaire',
      traitement: '3. Traitement des documents',
      utilite: '4. Utilité pour votre registre',
    },
    emetteurText:
      'DOGBE MULTISYSTEM, entreprise individuelle établie à Carouge (Suisse), éditeur du site vellumpdf.ch.',
    fields: {
      nom: 'Cabinet',
      palier: 'Palier',
      validite: 'Valable jusqu’au',
    },
    tierLabels: {
      petit: 'Étude ou cabinet jusqu’à 5 personnes',
      moyen: 'De 6 à 20 personnes',
      grand: 'Plus de 20 personnes, ou plusieurs sites',
    },
    traitementText:
      'Les outils de vellumpdf.ch s’exécutent en JavaScript et WebAssembly directement dans le navigateur de l’utilisateur. Aucun document n’est téléversé, stocké ni lu par un serveur de l’éditeur : l’intégralité du traitement a lieu sur l’appareil de l’utilisateur. Cette architecture est vérifiable par toute personne, sans compétence technique particulière : l’en-tête Content-Security-Policy du site restreint les connexions sortantes à connect-src \'self\', et l’onglet Réseau des outils de développement du navigateur ne montre, pendant l’utilisation d’un outil, aucune requête contenant le document traité.',
    utiliteText:
      'La présente attestation peut être versée au registre des activités de traitement tenu par le bénéficiaire au titre de la loi fédérale sur la protection des données (nLPD) ou du règlement européen sur la protection des données (RGPD), comme pièce documentant le fonctionnement de l’outil VellumPDF.',
    faitA: (date) => `Fait à Carouge, le ${date} — DOGBE MULTISYSTEM`,
    refLicence: (ref) => `Réf. licence : ${ref}`,
    footer: 'Attestation produite localement avec VellumPDF — vellumpdf.ch',
  },
  de: {
    filename: 'bestaetigung-lokale-verarbeitung-vellumpdf.pdf',
    docTitle: 'Bestätigung der lokalen Verarbeitung',
    docSubject: 'Bestätigung der lokalen Verarbeitung von PDF-Dokumenten mit dem Werkzeug VellumPDF',
    generatedOn: (date) =>
      `Dokument lokal erstellt am ${date} mit dem Werkzeug VellumPDF (vellumpdf.ch)`,
    headings: {
      emetteur: '1. Ausstellerin',
      beneficiaire: '2. Begünstigte Organisation',
      traitement: '3. Verarbeitung der Dokumente',
      utilite: '4. Nutzen für Ihr Verzeichnis',
    },
    emetteurText:
      'DOGBE MULTISYSTEM, Einzelunternehmen mit Sitz in Carouge (Schweiz), Anbieterin der Website vellumpdf.ch.',
    fields: {
      nom: 'Kanzlei',
      palier: 'Stufe',
      validite: 'Gültig bis',
    },
    tierLabels: {
      petit: 'Kanzlei oder Unternehmen bis 5 Personen',
      moyen: '6 bis 20 Personen',
      grand: 'Mehr als 20 Personen oder mehrere Standorte',
    },
    traitementText:
      'Die Werkzeuge von vellumpdf.ch werden in JavaScript und WebAssembly direkt im Browser der Nutzerin oder des Nutzers ausgeführt. Kein Dokument wird an einen Server der Anbieterin übermittelt, dort gespeichert oder eingesehen: Die gesamte Verarbeitung findet auf dem Gerät der Nutzerin oder des Nutzers statt. Diese Architektur kann jede Person ohne besondere technische Kenntnisse überprüfen: Der Content-Security-Policy-Header der Website beschränkt ausgehende Verbindungen auf connect-src \'self\', und der Reiter «Netzwerk» der Entwicklertools des Browsers zeigt während der Nutzung eines Werkzeugs keine Anfrage, die das bearbeitete Dokument enthält.',
    utiliteText:
      'Diese Bestätigung kann dem Verzeichnis der Bearbeitungstätigkeiten der begünstigten Organisation nach revDSG oder DSGVO beigelegt werden, als Nachweis der Funktionsweise des Werkzeugs VellumPDF.',
    faitA: (date) => `Ausgestellt in Carouge, am ${date} — DOGBE MULTISYSTEM`,
    refLicence: (ref) => `Lizenzreferenz: ${ref}`,
    footer: 'Bestätigung lokal erstellt mit VellumPDF — vellumpdf.ch',
  },
  it: {
    filename: 'attestazione-trattamento-locale-vellumpdf.pdf',
    docTitle: 'Attestazione di trattamento locale',
    docSubject: 'Attestazione di trattamento locale dei documenti PDF tramite lo strumento VellumPDF',
    generatedOn: (date) =>
      `Documento generato localmente il ${date} con lo strumento VellumPDF (vellumpdf.ch)`,
    headings: {
      emetteur: '1. Emittente',
      beneficiaire: '2. Beneficiario',
      traitement: '3. Trattamento dei documenti',
      utilite: '4. Utilità per il Suo registro',
    },
    emetteurText:
      'DOGBE MULTISYSTEM, azienda individuale con sede a Carouge (Svizzera), editore del sito vellumpdf.ch.',
    fields: {
      nom: 'Studio',
      palier: 'Livello',
      validite: 'Valida fino al',
    },
    tierLabels: {
      petit: 'Studio o azienda fino a 5 persone',
      moyen: 'Da 6 a 20 persone',
      grand: 'Oltre 20 persone, o più sedi',
    },
    traitementText:
      'Gli strumenti di vellumpdf.ch vengono eseguiti in JavaScript e WebAssembly direttamente nel browser dell’utente. Nessun documento viene caricato, conservato o consultato da un server dell’editore: l’intero trattamento avviene sul dispositivo dell’utente. Questa architettura è verificabile da chiunque, senza particolari competenze tecniche: l’intestazione Content-Security-Policy del sito limita le connessioni in uscita a connect-src \'self\', e la scheda «Rete» degli strumenti di sviluppo del browser non mostra, durante l’utilizzo di uno strumento, alcuna richiesta contenente il documento trattato.',
    utiliteText:
      'La presente attestazione può essere inserita nel registro delle attività di trattamento tenuto dal beneficiario ai sensi della legge federale sulla protezione dei dati (nLPD) o del regolamento europeo sulla protezione dei dati (GDPR), come documento che attesta il funzionamento dello strumento VellumPDF.',
    faitA: (date) => `Fatto a Carouge, il ${date} — DOGBE MULTISYSTEM`,
    refLicence: (ref) => `Rif. licenza: ${ref}`,
    footer: 'Attestazione prodotta localmente con VellumPDF — vellumpdf.ch',
  },
  en: {
    filename: 'local-processing-confirmation-vellumpdf.pdf',
    docTitle: 'Local processing confirmation',
    docSubject: 'Confirmation of the local processing of PDF documents using the VellumPDF tool',
    generatedOn: (date) =>
      `Document generated locally on ${date} using the VellumPDF tool (vellumpdf.ch)`,
    headings: {
      emetteur: '1. Issuer',
      beneficiaire: '2. Beneficiary',
      traitement: '3. Document processing',
      utilite: '4. Use for your record',
    },
    emetteurText:
      'DOGBE MULTISYSTEM, a sole proprietorship based in Carouge (Switzerland), publisher of vellumpdf.ch.',
    fields: {
      nom: 'Organization',
      palier: 'Tier',
      validite: 'Valid until',
    },
    tierLabels: {
      petit: 'Firm or practice, up to 5 people',
      moyen: '6 to 20 people',
      grand: 'More than 20 people, or multiple locations',
    },
    traitementText:
      'The tools on vellumpdf.ch run in JavaScript and WebAssembly directly in the user’s browser. No document is uploaded to, stored on, or read by a server operated by the publisher: all processing takes place on the user’s own device. This architecture can be verified by anyone, with no particular technical skill: the site’s Content-Security-Policy header restricts outgoing connections to connect-src \'self\', and the “Network” tab of the browser’s developer tools shows no request containing the processed document while a tool is in use.',
    utiliteText:
      'This confirmation may be filed in the beneficiary’s record of processing activities under the Swiss Federal Act on Data Protection (FADP) or the EU General Data Protection Regulation (GDPR), as a document evidencing how the VellumPDF tool works.',
    faitA: (date) => `Issued in Carouge, on ${date} — DOGBE MULTISYSTEM`,
    refLicence: (ref) => `Licence reference: ${ref}`,
    footer: 'Confirmation produced locally with VellumPDF — vellumpdf.ch',
  },
  es: {
    filename: 'confirmacion-tratamiento-local-vellumpdf.pdf',
    docTitle: 'Confirmación de tratamiento local',
    docSubject: 'Confirmación del tratamiento local de documentos PDF mediante la herramienta VellumPDF',
    generatedOn: (date) =>
      `Documento generado localmente el ${date} con la herramienta VellumPDF (vellumpdf.ch)`,
    headings: {
      emetteur: '1. Emisor',
      beneficiaire: '2. Beneficiario',
      traitement: '3. Tratamiento de los documentos',
      utilite: '4. Utilidad para su registro',
    },
    emetteurText:
      'DOGBE MULTISYSTEM, empresa individual con sede en Carouge (Suiza), editor del sitio vellumpdf.ch.',
    fields: {
      nom: 'Organización',
      palier: 'Nivel',
      validite: 'Válido hasta',
    },
    tierLabels: {
      petit: 'Despacho o empresa de hasta 5 personas',
      moyen: 'De 6 a 20 personas',
      grand: 'Más de 20 personas, o varias sedes',
    },
    traitementText:
      'Las herramientas de vellumpdf.ch se ejecutan en JavaScript y WebAssembly directamente en el navegador del usuario. Ningún documento se sube, se almacena ni se lee en un servidor del editor: todo el tratamiento tiene lugar en el dispositivo del usuario. Esta arquitectura puede verificarla cualquier persona, sin conocimientos técnicos especiales: la cabecera Content-Security-Policy del sitio restringe las conexiones salientes a connect-src \'self\', y la pestaña Red de las herramientas de desarrollo del navegador no muestra, durante el uso de una herramienta, ninguna solicitud que contenga el documento tratado.',
    utiliteText:
      'La presente confirmación puede incorporarse al registro de actividades de tratamiento que lleve el beneficiario en virtud de la Ley federal de protección de datos suiza (nLPD) o del Reglamento europeo de protección de datos (RGPD), como documento que acredita el funcionamiento de la herramienta VellumPDF.',
    faitA: (date) => `Hecho en Carouge, el ${date} — DOGBE MULTISYSTEM`,
    refLicence: (ref) => `Ref. de licencia: ${ref}`,
    footer: 'Confirmación generada localmente con VellumPDF — vellumpdf.ch',
  },
  pt: {
    filename: 'confirmacao-tratamento-local-vellumpdf.pdf',
    docTitle: 'Confirmação de tratamento local',
    docSubject: 'Confirmação do tratamento local de documentos PDF pela ferramenta VellumPDF',
    generatedOn: (date) =>
      `Documento gerado localmente em ${date} com a ferramenta VellumPDF (vellumpdf.ch)`,
    headings: {
      emetteur: '1. Emissor',
      beneficiaire: '2. Beneficiário',
      traitement: '3. Tratamento dos documentos',
      utilite: '4. Utilidade para o seu registro',
    },
    emetteurText:
      'DOGBE MULTISYSTEM, empresa individual com sede em Carouge (Suíça), editora do site vellumpdf.ch.',
    fields: {
      nom: 'Organização',
      palier: 'Nível',
      validite: 'Válido até',
    },
    tierLabels: {
      petit: 'Escritório ou empresa de até 5 pessoas',
      moyen: 'De 6 a 20 pessoas',
      grand: 'Mais de 20 pessoas, ou várias sedes',
    },
    traitementText:
      'As ferramentas de vellumpdf.ch são executadas em JavaScript e WebAssembly diretamente no navegador do usuário. Nenhum documento é enviado, armazenado ou lido em um servidor da editora: todo o tratamento acontece no dispositivo do usuário. Essa arquitetura pode ser verificada por qualquer pessoa, sem conhecimentos técnicos especiais: o cabeçalho Content-Security-Policy do site restringe as conexões de saída a connect-src \'self\', e a aba Rede das ferramentas de desenvolvedor do navegador não mostra, durante o uso de uma ferramenta, nenhuma solicitação contendo o documento tratado.',
    utiliteText:
      'A presente confirmação pode ser incluída no registro das atividades de tratamento mantido pelo beneficiário nos termos da Lei federal suíça de proteção de dados (nLPD) ou do Regulamento europeu de proteção de dados (RGPD), como documento que comprova o funcionamento da ferramenta VellumPDF.',
    faitA: (date) => `Feito em Carouge, em ${date} — DOGBE MULTISYSTEM`,
    refLicence: (ref) => `Ref. da licença: ${ref}`,
    footer: 'Confirmação gerada localmente com o VellumPDF — vellumpdf.ch',
  },
  hi: {
    filename: 'local-processing-confirmation-vellumpdf.pdf',
    docTitle: 'स्थानीय प्रोसेसिंग का सत्यापन पत्र',
    docSubject: 'VellumPDF टूल द्वारा PDF दस्तावेज़ों की स्थानीय प्रोसेसिंग का सत्यापन पत्र',
    generatedOn: (date) =>
      `यह दस्तावेज़ ${date} को VellumPDF टूल (vellumpdf.ch) से स्थानीय रूप से बनाया गया`,
    headings: {
      emetteur: '1. जारीकर्ता',
      beneficiaire: '2. लाभार्थी',
      traitement: '3. दस्तावेज़ों की प्रोसेसिंग',
      utilite: '4. आपके रजिस्टर के लिए उपयोगिता',
    },
    emetteurText:
      'DOGBE MULTISYSTEM, स्विट्ज़रलैंड के कारूज में स्थित एक एकल स्वामित्व वाली फ़र्म, vellumpdf.ch साइट की प्रकाशक।',
    fields: {
      nom: 'संगठन',
      palier: 'स्तर',
      validite: 'इस तिथि तक मान्य',
    },
    tierLabels: {
      petit: 'फ़र्म या कार्यालय, 5 व्यक्तियों तक',
      moyen: '6 से 20 व्यक्ति',
      grand: '20 से अधिक व्यक्ति, या कई स्थान',
    },
    traitementText:
      'vellumpdf.ch के टूल JavaScript और WebAssembly में सीधे उपयोगकर्ता के ब्राउज़र में चलते हैं। कोई दस्तावेज़ प्रकाशक के किसी सर्वर पर अपलोड, सहेजा या पढ़ा नहीं जाता: पूरी प्रोसेसिंग उपयोगकर्ता के अपने डिवाइस पर होती है। इस बनावट को कोई भी, बिना किसी विशेष तकनीकी कौशल के, जाँच सकता है: साइट का Content-Security-Policy हेडर बाहर जाने वाले कनेक्शनों को connect-src \'self\' तक सीमित करता है, और ब्राउज़र के डेवलपर टूल का नेटवर्क टैब किसी टूल के इस्तेमाल के दौरान प्रोसेस किए जा रहे दस्तावेज़ वाला कोई अनुरोध नहीं दिखाता।',
    utiliteText:
      'यह सत्यापन पत्र लाभार्थी द्वारा स्विस संघीय डेटा संरक्षण अधिनियम (nLPD) या यूरोपीय डेटा संरक्षण विनियम (GDPR) के तहत रखे जाने वाले प्रोसेसिंग गतिविधियों के रजिस्टर में, VellumPDF टूल के कामकाज को दर्ज करने वाले दस्तावेज़ के रूप में जोड़ा जा सकता है।',
    faitA: (date) => `कारूज में ${date} को जारी — DOGBE MULTISYSTEM`,
    refLicence: (ref) => `लाइसेंस संदर्भ: ${ref}`,
    footer: 'VellumPDF के साथ स्थानीय रूप से बनाया गया सत्यापन पत्र — vellumpdf.ch',
  },
  ar: {
    filename: 'local-processing-confirmation-vellumpdf.pdf',
    docTitle: 'شهادة المعالجة المحلية',
    docSubject: 'شهادة المعالجة المحلية لمستندات PDF بواسطة أداة VellumPDF',
    generatedOn: (date) =>
      `مستند أُنشئ محليًا بتاريخ ${date} بأداة VellumPDF (vellumpdf.ch)`,
    headings: {
      emetteur: '1. الجهة المُصدِرة',
      beneficiaire: '2. الجهة المستفيدة',
      traitement: '3. معالجة المستندات',
      utilite: '4. الفائدة لسجلك',
    },
    emetteurText:
      'DOGBE MULTISYSTEM، مؤسسة فردية مقرها كاروج (سويسرا)، ناشرة موقع vellumpdf.ch.',
    fields: {
      nom: 'المكتب',
      palier: 'الشريحة',
      validite: 'صالحة حتى',
    },
    tierLabels: {
      petit: 'مكتب أو مؤسسة حتى 5 أشخاص',
      moyen: 'من 6 إلى 20 شخصًا',
      grand: 'أكثر من 20 شخصًا، أو عدة مواقع',
    },
    traitementText:
      'تُنفَّذ أدوات vellumpdf.ch بلغة JavaScript وWebAssembly مباشرة داخل متصفح المستخدم. ولا يُرفع أي مستند ولا يُخزَّن ولا يقرؤه أي خادم تابع للناشر: إذ تجري المعالجة بأكملها على جهاز المستخدم. وهذه البنية يمكن لأي شخص التحقق منها، دون كفاءة تقنية خاصة: فترويسة Content-Security-Policy للموقع تقصر الاتصالات الصادرة على connect-src \'self\'، ولا تُظهر علامة تبويب الشبكة في أدوات المطوّر بالمتصفح، أثناء استخدام أداة، أي طلب يحتوي المستند المعالَج.',
    utiliteText:
      'يمكن ضم هذه الشهادة إلى سجل أنشطة المعالجة الذي تمسكه الجهة المستفيدة بموجب القانون الاتحادي لحماية البيانات (nLPD) أو اللائحة الأوروبية لحماية البيانات (GDPR)، بوصفها مستندًا يوثّق طريقة عمل أداة VellumPDF.',
    faitA: (date) => `حُرِّر في كاروج، بتاريخ ${date} — DOGBE MULTISYSTEM`,
    refLicence: (ref) => `مرجع الترخيص: ${ref}`,
    footer: 'شهادة أُنتجت محليًا بواسطة VellumPDF — vellumpdf.ch',
  },
  th: {
    filename: 'attestation-traitement-local-vellumpdf.pdf',
    docTitle: 'ใบรับรองการประมวลผลในเครื่อง',
    docSubject: 'ใบรับรองการประมวลผลเอกสาร PDF ในเครื่องด้วยเครื่องมือ VellumPDF',
    generatedOn: (date) =>
      `เอกสารนี้สร้างในเครื่องเมื่อวันที่ ${date} ด้วยเครื่องมือ VellumPDF (vellumpdf.ch)`,
    headings: {
      emetteur: '1. ผู้จัดทำ',
      beneficiaire: '2. ผู้รับประโยชน์',
      traitement: '3. การประมวลผลเอกสาร',
      utilite: '4. ประโยชน์ต่อทะเบียนของคุณ',
    },
    emetteurText:
      'DOGBE MULTISYSTEM กิจการเจ้าของคนเดียวที่ตั้งอยู่ที่การูจ (สวิตเซอร์แลนด์) ผู้จัดทำเว็บไซต์ vellumpdf.ch',
    fields: {
      nom: 'สำนักงาน',
      palier: 'ระดับ',
      validite: 'มีผลถึงวันที่',
    },
    tierLabels: {
      petit: 'สำนักงานหรือสำนักงานเล็กไม่เกิน 5 คน',
      moyen: 'ตั้งแต่ 6 ถึง 20 คน',
      grand: 'มากกว่า 20 คน หรือหลายสถานที่',
    },
    traitementText:
      'เครื่องมือของ vellumpdf.ch ทำงานด้วย JavaScript และ WebAssembly โดยตรงในเบราว์เซอร์ของผู้ใช้ ไม่มีเอกสารใดถูกอัปโหลด จัดเก็บ หรืออ่านโดยเซิร์ฟเวอร์ของผู้จัดทำ การประมวลผลทั้งหมดเกิดขึ้นบนอุปกรณ์ของผู้ใช้ สถาปัตยกรรมนี้ใครก็ตรวจสอบได้โดยไม่ต้องมีทักษะทางเทคนิคเป็นพิเศษ ส่วนหัว Content-Security-Policy ของเว็บไซต์จำกัดการเชื่อมต่อขาออกไว้ที่ connect-src \'self\' และแท็บ Network ของเครื่องมือสำหรับนักพัฒนาในเบราว์เซอร์จะไม่แสดงคำขอใดที่มีเอกสารที่กำลังประมวลผลขณะใช้เครื่องมือ',
    utiliteText:
      'ใบรับรองฉบับนี้นำไปเก็บในทะเบียนบันทึกกิจกรรมการประมวลผลที่ผู้รับประโยชน์จัดทำตามกฎหมายคุ้มครองข้อมูลของสวิตเซอร์แลนด์ (nLPD) หรือข้อบังคับคุ้มครองข้อมูลของสหภาพยุโรป (GDPR) ได้ ในฐานะเอกสารที่บันทึกการทำงานของเครื่องมือ VellumPDF',
    faitA: (date) => `ทำที่การูจ เมื่อวันที่ ${date} — DOGBE MULTISYSTEM`,
    refLicence: (ref) => `เลขที่อ้างอิงใบอนุญาต: ${ref}`,
    footer: 'ใบรับรองสร้างในเครื่องด้วย VellumPDF — vellumpdf.ch',
  },
  ja: {
    filename: 'local-processing-confirmation-vellumpdf.pdf',
    docTitle: 'ローカル処理の確認書',
    docSubject: 'VellumPDFツールによる、PDFドキュメントのローカル処理についての確認書',
    generatedOn: (date) =>
      `VellumPDFツール（vellumpdf.ch）により、${date}にローカルで作成された書類`,
    headings: {
      emetteur: '1. 発行者',
      beneficiaire: '2. 受益者',
      traitement: '3. ドキュメントの処理',
      utilite: '4. 記録における意義',
    },
    emetteurText:
      'DOGBE MULTISYSTEM。スイス・カルージュに所在する個人事業で、サイトvellumpdf.chの発行者です。',
    fields: {
      nom: '組織',
      palier: '段階',
      validite: '有効期限',
    },
    tierLabels: {
      petit: '5人までの事務所または会社',
      moyen: '6〜20人',
      grand: '21人以上、または複数の拠点',
    },
    traitementText:
      'vellumpdf.chのツールは、ユーザーのブラウザー内で、JavaScriptとWebAssemblyにより、直接実行されます。ドキュメントが、発行者のサーバーに送信されることも、保管されることも、読み取られることもありません。処理のすべては、ユーザーのデバイス上で行われます。この構造は、特別な技術的知識がなくても、誰でも確認できます。サイトのContent-Security-Policyヘッダーは、外部への接続をconnect-src \'self\'に制限しており、ブラウザーの開発者ツールの「ネットワーク」タブには、ツールの使用中に、処理中のドキュメントを含むリクエストは1つも表示されません。',
    utiliteText:
      'この確認書は、受益者が、スイス連邦データ保護法（nLPD）またはEUのGDPRに基づいて保持する、処理活動の記録に含めることができます。VellumPDFツールの動作を裏づける書類として使えます。',
    faitA: (date) => `${date}、カルージュにて作成 — DOGBE MULTISYSTEM`,
    refLicence: (ref) => `ライセンス参照番号：${ref}`,
    footer: 'VellumPDFでローカルに作成した確認書 — vellumpdf.ch',
  },
  uk: {
    filename: 'pidtverdzhennia-lokalnoi-obrobky-vellumpdf.pdf',
    docTitle: 'Підтвердження локальної обробки',
    docSubject: 'Підтвердження локальної обробки PDF-документів за допомогою інструмента VellumPDF',
    generatedOn: (date) =>
      `Документ створено локально ${date} за допомогою інструмента VellumPDF (vellumpdf.ch)`,
    headings: {
      emetteur: '1. Видавець',
      beneficiaire: '2. Одержувач',
      traitement: '3. Обробка документів',
      utilite: '4. Користь для Вашого реєстру',
    },
    emetteurText:
      'DOGBE MULTISYSTEM, індивідуальне підприємство із місцезнаходженням у Каружі (Швейцарія), видавець сайту vellumpdf.ch.',
    fields: {
      nom: 'Організація',
      palier: 'Рівень',
      validite: 'Дійсне до',
    },
    tierLabels: {
      petit: 'Бюро чи підприємство до 5 осіб',
      moyen: 'Від 6 до 20 осіб',
      grand: 'Понад 20 осіб або кілька офісів',
    },
    traitementText:
      'Інструменти vellumpdf.ch виконуються на JavaScript і WebAssembly безпосередньо в браузері користувача. Жоден документ не надсилається, не зберігається і не читається на сервері видавця: уся обробка відбувається на пристрої користувача. Цю архітектуру може перевірити будь-хто, без особливих технічних знань: заголовок Content-Security-Policy сайту обмежує вихідні зʼєднання значенням connect-src \'self\', а вкладка «Мережа» інструментів розробника в браузері під час користування інструментом не показує жодного запиту, що містив би оброблюваний документ.',
    utiliteText:
      'Це підтвердження можна додати до реєстру діяльності з обробки даних, який веде одержувач відповідно до Федерального закону Швейцарії про захист даних (nLPD) або Загального регламенту ЄС із захисту даних (GDPR), як документ, що підтверджує роботу інструмента VellumPDF.',
    faitA: (date) => `Складено в Каружі, ${date} — DOGBE MULTISYSTEM`,
    refLicence: (ref) => `Ідентифікатор ліцензії: ${ref}`,
    footer: 'Підтвердження створено локально за допомогою VellumPDF — vellumpdf.ch',
  },
  ko: {
    filename: 'local-processing-confirmation-vellumpdf.pdf',
    docTitle: '로컬 처리 확인서',
    docSubject: 'VellumPDF 도구를 통한 PDF 문서의 로컬 처리에 관한 확인서',
    generatedOn: (date) =>
      `VellumPDF 도구(vellumpdf.ch)로 ${date}에 로컬에서 생성된 문서`,
    headings: {
      emetteur: '1. 발급자',
      beneficiaire: '2. 수혜자',
      traitement: '3. 문서 처리',
      utilite: '4. 처리 기록부에서의 용도',
    },
    emetteurText:
      'DOGBE MULTISYSTEM, 스위스 카루주에 본점을 둔 개인 사업체이며 vellumpdf.ch 사이트의 발행인입니다.',
    fields: {
      nom: '조직',
      palier: '등급',
      validite: '유효 기간',
    },
    tierLabels: {
      petit: '5명 이하의 사무소 또는 기업',
      moyen: '6~20명',
      grand: '20명 초과 또는 여러 사무소',
    },
    traitementText:
      'vellumpdf.ch의 도구는 사용자의 브라우저에서 JavaScript와 WebAssembly로 직접 실행됩니다. 어떤 문서도 발행인의 서버로 전송되거나 저장되거나 읽히지 않습니다. 모든 처리는 사용자의 기기에서 이루어집니다. 이 구조는 특별한 기술 지식이 없어도 누구나 확인할 수 있습니다. 사이트의 Content-Security-Policy 헤더는 외부 연결을 connect-src \'self\'로 제한하며, 브라우저 개발자 도구의 네트워크 탭에는 도구를 사용하는 동안 처리 중인 문서가 담긴 요청이 나타나지 않습니다.',
    utiliteText:
      '이 확인서는 스위스 연방 데이터 보호법(nLPD) 또는 유럽 개인정보보호 일반 규정(GDPR)에 따라 수혜자가 보유하는 처리 활동 기록부에, VellumPDF 도구의 작동 방식을 증명하는 문서로서 포함할 수 있습니다.',
    faitA: (date) => `카루주에서 ${date}에 작성 — DOGBE MULTISYSTEM`,
    refLicence: (ref) => `라이선스 참조번호: ${ref}`,
    footer: 'VellumPDF로 로컬에서 생성된 확인서 — vellumpdf.ch',
  },
  ru: {
    filename: 'podtverzhdenie-lokalnoj-obrabotki-vellumpdf.pdf',
    docTitle: 'Подтверждение локальной обработки',
    docSubject: 'Подтверждение локальной обработки PDF-документов с помощью инструмента VellumPDF',
    generatedOn: (date) =>
      `Документ создан локально ${date} с помощью инструмента VellumPDF (vellumpdf.ch)`,
    headings: {
      emetteur: '1. Издатель',
      beneficiaire: '2. Получатель',
      traitement: '3. Обработка документов',
      utilite: '4. Польза для вашего реестра',
    },
    emetteurText:
      'DOGBE MULTISYSTEM, индивидуальное предприятие в Каруже (Швейцария), издатель сайта vellumpdf.ch.',
    fields: {
      nom: 'Кабинет',
      palier: 'Уровень',
      validite: 'Действительно до',
    },
    tierLabels: {
      petit: 'Контора или кабинет до 5 человек',
      moyen: 'От 6 до 20 человек',
      grand: 'Более 20 человек или несколько площадок',
    },
    traitementText:
      'Инструменты vellumpdf.ch работают на JavaScript и WebAssembly прямо в браузере пользователя. Ни один документ не загружается, не сохраняется и не читается сервером издателя: вся обработка происходит на устройстве пользователя. Эту архитектуру может проверить любой человек без особых технических навыков: заголовок Content-Security-Policy сайта ограничивает исходящие соединения значением connect-src \'self\', а вкладка «Сеть» инструментов разработчика в браузере во время работы с инструментом не показывает ни одного запроса, содержащего обрабатываемый документ.',
    utiliteText:
      'Настоящее подтверждение может быть приобщено к реестру действий по обработке данных, который получатель ведёт в соответствии с федеральным законом о защите данных (nLPD) или европейским Общим регламентом по защите данных (GDPR), как документ, описывающий работу инструмента VellumPDF.',
    faitA: (date) => `Составлено в Каруже, ${date} — DOGBE MULTISYSTEM`,
    refLicence: (ref) => `Номер лицензии: ${ref}`,
    footer: 'Подтверждение создано локально с помощью VellumPDF — vellumpdf.ch',
  },
  zh: {
    filename: 'attestation-traitement-local-vellumpdf.pdf',
    docTitle: '本地处理证明',
    docSubject: '使用 VellumPDF 工具在本地处理 PDF 文档的证明',
    generatedOn: (date) =>
      `本文档于 ${date} 使用 VellumPDF 工具（vellumpdf.ch）在本地生成`,
    headings: {
      emetteur: '1. 出具方',
      beneficiaire: '2. 受益方',
      traitement: '3. 文档的处理方式',
      utilite: '4. 对您的记录册的用途',
    },
    emetteurText:
      'DOGBE MULTISYSTEM，设立于瑞士卡鲁日的个体企业，vellumpdf.ch 网站的出版方。',
    fields: {
      nom: '事务所',
      palier: '档位',
      validite: '有效期至',
    },
    tierLabels: {
      petit: '最多 5 人的事务所',
      moyen: '6 至 20 人',
      grand: '20 人以上，或多个办公地点',
    },
    traitementText:
      'vellumpdf.ch 的工具以 JavaScript 和 WebAssembly 的形式，直接在用户的浏览器中运行。任何文档都不会被上传、存储，也不会被出版方的服务器读取：全部处理都在用户的设备上完成。任何人都可以验证这一架构，无需特别的技术能力：本网站的 Content-Security-Policy 标头把对外连接限制为 connect-src \'self\'，而使用工具期间，浏览器开发者工具的“网络”标签页中，不会出现任何包含被处理文档的请求。',
    utiliteText:
      '本证明可作为说明 VellumPDF 工具运作方式的材料，归入受益方依据瑞士联邦数据保护法（nLPD）或欧盟《通用数据保护条例》（GDPR）所保存的处理活动记录册。',
    faitA: (date) => `于卡鲁日，${date} — DOGBE MULTISYSTEM`,
    refLicence: (ref) => `许可证编号：${ref}`,
    footer: '本证明使用 VellumPDF 在本地生成 — vellumpdf.ch',
  },
  pl: {
    filename: 'potwierdzenie-przetwarzania-lokalnego-vellumpdf.pdf',
    docTitle: 'Potwierdzenie lokalnego przetwarzania',
    docSubject: 'Potwierdzenie lokalnego przetwarzania dokumentów PDF za pomocą narzędzia VellumPDF',
    generatedOn: (date) =>
      `Dokument wygenerowany lokalnie dnia ${date} za pomocą narzędzia VellumPDF (vellumpdf.ch)`,
    headings: {
      emetteur: '1. Wystawca',
      beneficiaire: '2. Beneficjent',
      traitement: '3. Przetwarzanie dokumentów',
      utilite: '4. Przydatność dla Państwa rejestru',
    },
    emetteurText:
      'DOGBE MULTISYSTEM, jednoosobowa działalność gospodarcza z siedzibą w Carouge (Szwajcaria), wydawca strony vellumpdf.ch.',
    fields: {
      nom: 'Organizacja',
      palier: 'Poziom',
      validite: 'Ważne do',
    },
    tierLabels: {
      petit: 'Kancelaria lub firma licząca do 5 osób',
      moyen: 'Od 6 do 20 osób',
      grand: 'Ponad 20 osób lub kilka siedzib',
    },
    traitementText:
      'Narzędzia vellumpdf.ch działają w JavaScript i WebAssembly bezpośrednio w przeglądarce użytkownika. Żaden dokument nie jest wysyłany, przechowywany ani odczytywany na serwerze wydawcy: całe przetwarzanie odbywa się na urządzeniu użytkownika. Tę architekturę może zweryfikować każdy, bez specjalnej wiedzy technicznej: nagłówek Content-Security-Policy strony ogranicza połączenia wychodzące do connect-src \'self\', a karta Sieć narzędzi deweloperskich przeglądarki nie pokazuje podczas korzystania z narzędzia żadnego żądania zawierającego przetwarzany dokument.',
    utiliteText:
      'Niniejsze potwierdzenie może zostać dołączone do rejestru czynności przetwarzania prowadzonego przez beneficjenta na podstawie szwajcarskiej federalnej ustawy o ochronie danych (nLPD) lub europejskiego rozporządzenia o ochronie danych (RODO), jako dokument poświadczający sposób działania narzędzia VellumPDF.',
    faitA: (date) => `Sporządzono w Carouge, dnia ${date} — DOGBE MULTISYSTEM`,
    refLicence: (ref) => `Nr referencyjny licencji: ${ref}`,
    footer: 'Potwierdzenie wygenerowane lokalnie za pomocą VellumPDF — vellumpdf.ch',
  },
  tr: {
    filename: 'yerel-isleme-onayi-vellumpdf.pdf',
    docTitle: 'Yerel işleme onayı',
    docSubject: 'VellumPDF aracı tarafından PDF belgelerinin yerel olarak işlendiğinin onayı',
    generatedOn: (date) =>
      `Belge, ${date} tarihinde VellumPDF aracıyla (vellumpdf.ch) yerel olarak oluşturuldu`,
    headings: {
      emetteur: '1. Düzenleyen',
      beneficiaire: '2. Yararlanan',
      traitement: '3. Belgelerin işlenmesi',
      utilite: '4. Kaydınız için yararı',
    },
    emetteurText:
      'DOGBE MULTISYSTEM, merkezi Carouge’da (İsviçre) bulunan, vellumpdf.ch sitesinin yayıncısı olan şahıs işletmesi.',
    fields: {
      nom: 'Kuruluş',
      palier: 'Düzey',
      validite: 'Şu tarihe kadar geçerli',
    },
    tierLabels: {
      petit: 'En fazla 5 kişilik büro veya şirket',
      moyen: '6 ila 20 kişi',
      grand: '20 kişiden fazla, veya birden çok merkez',
    },
    traitementText:
      'vellumpdf.ch araçları, kullanıcının tarayıcısında doğrudan JavaScript ve WebAssembly ile çalışır. Hiçbir belge yayıncının bir sunucusuna yüklenmez, orada saklanmaz veya okunmaz: tüm işlem kullanıcının cihazında gerçekleşir. Bu mimari, özel teknik bilgi gerektirmeden herkes tarafından doğrulanabilir: sitenin Content-Security-Policy başlığı giden bağlantıları connect-src \'self\' ile sınırlar ve bir araç kullanılırken tarayıcının geliştirici araçlarındaki Ağ sekmesi, işlenen belgeyi içeren hiçbir istek göstermez.',
    utiliteText:
      'Bu onay, İsviçre federal veri koruma yasası (nLPD) veya Avrupa Genel Veri Koruma Tüzüğü (GDPR) uyarınca yararlanıcı tarafından tutulan işleme faaliyetleri kaydına, VellumPDF aracının işleyişini kanıtlayan bir belge olarak eklenebilir.',
    faitA: (date) => `Carouge’da düzenlenmiştir, ${date} — DOGBE MULTISYSTEM`,
    refLicence: (ref) => `Lisans referansı: ${ref}`,
    footer: 'VellumPDF ile yerel olarak oluşturulan onay — vellumpdf.ch',
  },
  id: {
    filename: 'konfirmasi-pemrosesan-lokal-vellumpdf.pdf',
    docTitle: 'Konfirmasi pemrosesan lokal',
    docSubject: 'Konfirmasi pemrosesan lokal dokumen PDF menggunakan alat VellumPDF',
    generatedOn: (date) =>
      `Dokumen dibuat secara lokal pada ${date} dengan alat VellumPDF (vellumpdf.ch)`,
    headings: {
      emetteur: '1. Penerbit',
      beneficiaire: '2. Penerima',
      traitement: '3. Pemrosesan dokumen',
      utilite: '4. Kegunaan untuk registrasi Anda',
    },
    emetteurText:
      'DOGBE MULTISYSTEM, perusahaan perseorangan yang berkedudukan di Carouge (Swiss), penerbit situs vellumpdf.ch.',
    fields: {
      nom: 'Organisasi',
      palier: 'Tingkat',
      validite: 'Berlaku hingga',
    },
    tierLabels: {
      petit: 'Kantor atau perusahaan hingga 5 orang',
      moyen: '6 hingga 20 orang',
      grand: 'Lebih dari 20 orang, atau beberapa lokasi',
    },
    traitementText:
      'Alat-alat di vellumpdf.ch berjalan dalam JavaScript dan WebAssembly langsung di peramban pengguna. Tidak ada dokumen yang diunggah, disimpan, atau dibaca oleh server milik penerbit: seluruh pemrosesan berlangsung di perangkat pengguna. Arsitektur ini dapat diperiksa oleh siapa saja, tanpa keahlian teknis khusus: header Content-Security-Policy situs ini membatasi koneksi keluar hanya ke connect-src \'self\', dan tab Jaringan pada alat pengembang peramban tidak menunjukkan permintaan apa pun yang berisi dokumen yang diproses selama penggunaan sebuah alat.',
    utiliteText:
      'Konfirmasi ini dapat dilampirkan pada catatan kegiatan pemrosesan yang dikelola oleh penerima berdasarkan Undang-Undang Federal Swiss tentang Perlindungan Data (nLPD) atau Peraturan Perlindungan Data Umum Eropa (GDPR), sebagai dokumen yang membuktikan cara kerja alat VellumPDF.',
    faitA: (date) => `Dibuat di Carouge, pada ${date} — DOGBE MULTISYSTEM`,
    refLicence: (ref) => `Ref. lisensi: ${ref}`,
    footer: 'Konfirmasi dibuat secara lokal dengan VellumPDF — vellumpdf.ch',
  },
  nl: {
    filename: 'lokale-verwerkingsbevestiging-vellumpdf.pdf',
    docTitle: 'Bevestiging van lokale verwerking',
    docSubject: 'Bevestiging van de lokale verwerking van PDF-documenten met de tool VellumPDF',
    generatedOn: (date) =>
      `Document lokaal gegenereerd op ${date} met de tool VellumPDF (vellumpdf.ch)`,
    headings: {
      emetteur: '1. Uitgever',
      beneficiaire: '2. Begunstigde',
      traitement: '3. Verwerking van de documenten',
      utilite: '4. Nut voor uw register',
    },
    emetteurText:
      'DOGBE MULTISYSTEM, eenmanszaak gevestigd in Carouge (Zwitserland), uitgever van de website vellumpdf.ch.',
    fields: {
      nom: 'Organisatie',
      palier: 'Niveau',
      validite: 'Geldig tot',
    },
    tierLabels: {
      petit: 'Kantoor of onderneming tot 5 personen',
      moyen: '6 tot 20 personen',
      grand: 'Meer dan 20 personen, of meerdere vestigingen',
    },
    traitementText:
      'De tools van vellumpdf.ch draaien in JavaScript en WebAssembly rechtstreeks in de browser van de gebruiker. Er wordt geen enkel document geüpload, opgeslagen of gelezen door een server van de uitgever: de volledige verwerking vindt plaats op het apparaat van de gebruiker. Deze architectuur kan door iedereen worden gecontroleerd, zonder bijzondere technische kennis: de Content-Security-Policy-header van de site beperkt uitgaande verbindingen tot connect-src \'self\', en het tabblad Netwerk van de ontwikkelaarstools van de browser toont, tijdens het gebruik van een tool, geen enkel verzoek dat het verwerkte document bevat.',
    utiliteText:
      'Deze bevestiging kan worden opgenomen in het verwerkingsregister dat de begunstigde bijhoudt op grond van de Zwitserse federale wet op de gegevensbescherming (nLPD) of de Europese Algemene Verordening Gegevensbescherming (AVG), als bewijsstuk van de werking van de tool VellumPDF.',
    faitA: (date) => `Opgemaakt te Carouge, op ${date} — DOGBE MULTISYSTEM`,
    refLicence: (ref) => `Licentiereferentie: ${ref}`,
    footer: 'Bevestiging lokaal gegenereerd met VellumPDF — vellumpdf.ch',
  },
  vi: {
    filename: 'xac-nhan-xu-ly-cuc-bo-vellumpdf.pdf',
    docTitle: 'Xác nhận xử lý cục bộ',
    docSubject: 'Xác nhận việc xử lý cục bộ các tài liệu PDF bằng công cụ VellumPDF',
    generatedOn: (date) =>
      `Tài liệu được tạo cục bộ vào ${date} bằng công cụ VellumPDF (vellumpdf.ch)`,
    headings: {
      emetteur: '1. Đơn vị phát hành',
      beneficiaire: '2. Đơn vị thụ hưởng',
      traitement: '3. Xử lý tài liệu',
      utilite: '4. Giá trị sử dụng cho sổ đăng ký của bạn',
    },
    emetteurText:
      'DOGBE MULTISYSTEM, doanh nghiệp cá nhân có trụ sở tại Carouge (Thụy Sĩ), đơn vị phát hành trang vellumpdf.ch.',
    fields: {
      nom: 'Văn phòng',
      palier: 'Cấp độ',
      validite: 'Có hiệu lực đến',
    },
    tierLabels: {
      petit: 'Văn phòng hoặc công ty đến 5 người',
      moyen: 'Từ 6 đến 20 người',
      grand: 'Trên 20 người, hoặc nhiều địa điểm',
    },
    traitementText:
      'Các công cụ của vellumpdf.ch chạy bằng JavaScript và WebAssembly trực tiếp trong trình duyệt của người dùng. Không tài liệu nào được tải lên, lưu trữ hay đọc bởi máy chủ của đơn vị phát hành: toàn bộ quá trình xử lý diễn ra trên thiết bị của người dùng. Cấu trúc này có thể được bất kỳ ai kiểm chứng, mà không cần kỹ năng kỹ thuật đặc biệt: tiêu đề Content-Security-Policy của trang giới hạn các kết nối đi ra ở connect-src \'self\', và tab Network của công cụ dành cho nhà phát triển của trình duyệt không hiển thị, trong khi sử dụng một công cụ, bất kỳ yêu cầu nào chứa tài liệu được xử lý.',
    utiliteText:
      'Xác nhận này có thể được đưa vào sổ đăng ký các hoạt động xử lý do đơn vị thụ hưởng lưu giữ theo luật liên bang Thụy Sĩ về bảo vệ dữ liệu (nLPD) hoặc quy định châu Âu về bảo vệ dữ liệu (GDPR), như một tài liệu chứng minh cách hoạt động của công cụ VellumPDF.',
    faitA: (date) => `Lập tại Carouge, ngày ${date} — DOGBE MULTISYSTEM`,
    refLicence: (ref) => `Mã giấy phép: ${ref}`,
    footer: 'Xác nhận được tạo cục bộ bằng VellumPDF — vellumpdf.ch',
  },
}

/** Nom de fichier de l'attestation Cabinet, dans la langue donnée. */
export function licenceAttestationFilename(lang: Lang): string {
  return LICENCE_ATTESTATION_COPY[lang].filename
}

/**
 * Douze premiers caractères de la signature d'une licence (troisième segment
 * de `VLC1.<payload>.<signature>`), utilisés comme référence courte et lisible
 * dans le document — jamais la licence entière, qui resterait secrète.
 */
function licenceRef(raw: string): string {
  const parts = raw.split('.')
  return (parts[2] ?? '').slice(0, 12)
}

/**
 * Construit l'attestation de traitement local, personnalisée au nom du
 * cabinet titulaire d'une licence VellumPDF Cabinet active. Une page A4, texte
 * uniquement, polices standard pdf-lib — aucune fausse signature manuscrite,
 * aucune mention de certification par un tiers.
 */
export async function buildLicenceAttestationPdf(
  licence: Licence,
  lang: Lang,
): Promise<Uint8Array> {
  const { PDFDocument } = await chargerPdfLib()
  const copy = LICENCE_ATTESTATION_COPY[lang]

  const doc = await PDFDocument.create()
  doc.setTitle(copy.docTitle)
  doc.setSubject(copy.docSubject)
  doc.setProducer('VellumPDF — vellumpdf.ch')
  doc.setCreator('VellumPDF')
  doc.setLanguage(lang)

  const generationDate = formatDate(todayIso(), lang)
  const validite = formatDate(licence.exp, lang)
  const ref = licenceRef(licence.raw)
  const r = await creerRedacteur(doc, lang, [JSON.stringify(copy), licence.n, generationDate, validite, ref])

  r.titre(copy.docTitle)
  r.note(copy.generatedOn(generationDate))
  r.filet()

  // 1. Émetteur
  r.rubrique(copy.headings.emetteur)
  r.paragraphe(copy.emetteurText)
  r.filet()

  // 2. Bénéficiaire
  r.rubrique(copy.headings.beneficiaire)
  r.champ(copy.fields.nom, licence.n)
  if (licence.t) r.champ(copy.fields.palier, copy.tierLabels[licence.t])
  r.champ(copy.fields.validite, validite)
  r.filet()

  // 3. Traitement des documents
  r.rubrique(copy.headings.traitement)
  r.paragraphe(copy.traitementText)
  r.filet()

  // 4. Utilité pour le registre
  r.rubrique(copy.headings.utilite)
  r.paragraphe(copy.utiliteText)
  r.filet()

  // Pied
  r.paragraphe(copy.faitA(generationDate), { espaceApres: 6 })
  r.note(copy.refLicence(ref), { espaceApres: 14 })
  r.note(copy.footer, { taille: 8 })

  return savePdf(doc)
}
