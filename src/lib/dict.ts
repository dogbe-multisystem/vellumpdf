/**
 * Dictionnaire d'interface partagé (navigation, pied de page, boutons
 * communs, libellés des catégories d'outils, badge de confidentialité).
 *
 * Les quatre langues sont rédigées ici : français (référence), allemand
 * (Schweizer Hochdeutsch), italien et anglais international.
 */
import type { Lang } from './i18n'
import type { ToolCategory } from './tools'

export interface NavDict {
  tools: string
  pricing: string
  privacy: string
  faq: string
  /** Libellé du bouton d'appel à l'action vers l'offre professionnelle. */
  cabinets: string
}

export interface FooterMetierLinksDict {
  etudiants: string
  ecoles: string
  /** Pages de situation : le moment où l'on monte un dossier, pas le métier. */
  candidature: string
  bourse: string
  memoire: string
  logement: string
  /** Démonstration « ce que cache votre PDF », reliée depuis le pied de page. */
  rectangleNoir: string
  avocats: string
  fiduciaires: string
  ressourcesHumaines: string
  sante: string
  attestation: string
}

export interface FooterDict {
  tagline: string
  organizeOptimize: string
  convertEditProtect: string
  forCabinets: string
  metiers: FooterMetierLinksDict
  vellumSection: string
  /** Lien vers la mesure réseau (/etude) : la preuve doit être à un clic de toute page. */
  study: string
  /** Lien vers la page des comparatifs (/alternatives). */
  alternatives: string
  copyright: string
  localProcessing: string
  /** Lien vers les mentions légales — exigé pour accepter TWINT. */
  legalNotice: string
  /** Lien vers les conditions générales, aux côtés des mentions légales. */
  terms: string
  /** Appel au don, volontairement discret et sans contrepartie. */
  support: string
  /** Lien vers le dépôt public du moteur (MIT). */
  sourceCode: string
}

export interface CommonDict {
  /** aria-label du logo/lien vers l'accueil. */
  homeAria: string
  /** Premier lien de la page, visible seulement au clavier (WCAG 2.4.1). */
  skipToContent: string
  loading: string
  openMenu: string
  closeMenu: string
  /** aria-label du sélecteur de langue. */
  languageLabel: string
  privacyBadge: string
  categories: Record<ToolCategory, string>
}

/**
 * Encart de soutien affiché après un téléchargement (voir SupportNudge.tsx).
 * Discret et jamais culpabilisant : le don est présenté comme un choix, pas
 * une contrepartie attendue.
 */
export interface SupportNudgeDict {
  title: string
  body: string
  cta: string
  /** Lien discret vers un retour par e-mail. */
  feedback: string
  /** Objet du mailto déclenché par `feedback`. */
  feedbackSubject: string
  /** aria-label du bouton de fermeture. */
  close: string
}

/**
 * Toast « nouvelle version disponible » (voir UpdateToast.tsx). Deux issues,
 * jamais de blocage : recharger maintenant ou plus tard.
 */
export interface PwaUpdateDict {
  title: string
  body: string
  reload: string
  /** Libellé du bouton pendant l'activation, juste avant le rechargement. */
  reloading: string
  later: string
}

/**
 * Encart d'appel au don, affiché en pleine largeur sur l'accueil et sur
 * l'index des outils (voir SoutienEncart.tsx).
 *
 * Il dit ce que personne ne devine en arrivant : que le site n'a ni publicité,
 * ni compte, ni contrepartie, et qu'il est tenu par une personne qui en paie
 * le domaine et l'hébergement. Le ton reste factuel — on explique une
 * dépense, on ne fait pas la manche.
 */
export interface SoutienEncartDict {
  title: string
  body: string
  cta: string
  /** Précision sous le bouton : versement libre, aucune contrepartie. */
  note: string
}

export interface Dict {
  nav: NavDict
  footer: FooterDict
  common: CommonDict
  supportNudge: SupportNudgeDict
  soutienEncart: SoutienEncartDict
  pwaUpdate: PwaUpdateDict
}

const fr: Dict = {
  nav: {
    tools: 'Outils',
    pricing: 'Tarifs',
    privacy: 'Confidentialité',
    faq: 'FAQ',
    cabinets: 'Pour les cabinets',
  },
  footer: {
    tagline:
      'La suite PDF gratuite, 100 % privée. Vos documents ne quittent jamais votre appareil.',
    organizeOptimize: 'Organiser & optimiser',
    convertEditProtect: 'Convertir, éditer & protéger',
    forCabinets: 'Pour qui c’est fait',
    metiers: {
      etudiants: 'Étudiantes et étudiants',
      ecoles: 'Écoles et enseignants',
      candidature: 'Dossier de candidature',
      bourse: 'Dossier de bourse',
      memoire: 'Dépôt du mémoire',
      logement: 'Dossier de location',
      rectangleNoir: 'Ce que cache votre PDF',
      avocats: 'Avocats et notaires',
      fiduciaires: 'Fiduciaires',
      ressourcesHumaines: 'Ressources humaines',
      sante: 'Santé et assurances',
      attestation: 'Fiche de traitement',
    },
    vellumSection: 'VellumPDF',
    study: 'Où passent vos PDF ?',
    alternatives: 'Alternative à iLovePDF, Smallpdf et Adobe',
    copyright: '© 2026 DOGBE MULTISYSTEM — VellumPDF. Conçu en Suisse.',
    localProcessing: 'Traitement 100 % local — aucun fichier envoyé sur un serveur.',
    legalNotice: 'Mentions légales',
    terms: 'Conditions générales',
    support: 'Soutenir VellumPDF',
    sourceCode: 'Code source du moteur',
  },
  common: {
    homeAria: 'VellumPDF — accueil',
    skipToContent: 'Aller au contenu principal',
    loading: 'Chargement…',
    openMenu: 'Ouvrir le menu',
    closeMenu: 'Fermer le menu',
    languageLabel: 'Langue',
    privacyBadge: 'Vos fichiers ne quittent jamais votre appareil',
    categories: {
      organiser: 'Organiser',
      convertir: 'Convertir',
      editer: 'Éditer & signer',
      securiser: 'Protéger',
      optimiser: 'Optimiser',
    },
  },
  supportNudge: {
    title: 'Votre fichier est prêt.',
    body: 'VellumPDF est gratuit et le restera : aucun compte, aucun fichier envoyé. Si l’outil vous a rendu service, un don, même petit, finance son entretien.',
    cta: 'Soutenir VellumPDF',
    feedback: 'Un avis ?',
    feedbackSubject: 'Avis sur VellumPDF',
    close: 'Fermer',
  },
  soutienEncart: {
    title: 'VellumPDF est gratuit. Le faire tourner ne l’est pas.',
    body:
      'Aucun fichier envoyé, aucun compte, aucune publicité, aucune limite : personne ne paie avec ses données et il n’y a rien à vendre derrière. Le site est écrit et entretenu à Carouge en Suisse, par les personnes qui l’ont construit ; le nom de domaine, les certificats, d’autres outils et l’hébergement se règlent chaque année. Un don, selon la capacité de tout un chacun, aide à payer cet entretien et garde tous les outils ouverts à tout le monde.',
    cta: 'Soutenir le développement',
    note: 'Versement libre et unique, par Stripe. Rien ne se débloque en échange : tout est déjà gratuit, pour tout le monde.',
  },
  pwaUpdate: {
    title: 'Une nouvelle version est prête.',
    body: 'Rechargez quand vous le souhaitez : un traitement en cours n’est jamais interrompu.',
    reload: 'Recharger',
    reloading: 'Rechargement…',
    later: 'Plus tard',
  },
}

// Allemand (Schweizer Hochdeutsch, vouvoiement Sie ; « ss », jamais « ß »).
const de: Dict = {
  nav: {
    tools: 'Werkzeuge',
    pricing: 'Preise',
    privacy: 'Datenschutz',
    faq: 'FAQ',
    cabinets: 'Für Berufsgeheimnisträger',
  },
  footer: {
    tagline:
      'Die kostenlose PDF-Suite, 100 % privat. Ihre Dokumente verlassen nie Ihr Gerät.',
    organizeOptimize: 'Organisieren & optimieren',
    convertEditProtect: 'Konvertieren, bearbeiten & schützen',
    forCabinets: 'Für wen es gemacht ist',
    metiers: {
      etudiants: 'Studentinnen und Studenten',
      ecoles: 'Schulen und Lehrpersonen',
      candidature: 'Bewerbungsdossier',
      bourse: 'Stipendiendossier',
      memoire: 'Abgabe der Abschlussarbeit',
      logement: 'Wohnungsdossier',
      rectangleNoir: 'Was Ihr PDF verbirgt',
      avocats: 'Anwaltskanzleien und Notariate',
      fiduciaires: 'Treuhand- und Buchhaltungsbüros',
      ressourcesHumaines: 'Personalwesen und Lohnbuchhaltung',
      sante: 'Arztpraxen und Versicherungen',
      attestation: 'Bearbeitungsnachweis',
    },
    vellumSection: 'VellumPDF',
    study: 'Wohin gehen Ihre PDF?',
    alternatives: 'Alternative zu iLovePDF, Smallpdf und Adobe',
    copyright: '© 2026 DOGBE MULTISYSTEM — VellumPDF. Entwickelt in der Schweiz.',
    localProcessing: '100 % lokale Verarbeitung — keine Datei wird an einen Server gesendet.',
    legalNotice: 'Impressum',
    terms: 'AGB',
    support: 'VellumPDF unterstützen',
    sourceCode: 'Quellcode der Engine',
  },
  common: {
    homeAria: 'VellumPDF — Startseite',
    skipToContent: 'Zum Hauptinhalt springen',
    loading: 'Wird geladen…',
    openMenu: 'Menü öffnen',
    closeMenu: 'Menü schliessen',
    languageLabel: 'Sprache',
    privacyBadge: 'Ihre Dateien verlassen nie Ihr Gerät',
    categories: {
      organiser: 'Organisieren',
      convertir: 'Konvertieren',
      editer: 'Bearbeiten & signieren',
      securiser: 'Schützen',
      optimiser: 'Optimieren',
    },
  },
  supportNudge: {
    title: 'Ihre Datei ist bereit.',
    body: 'VellumPDF ist kostenlos und bleibt es: kein Konto, keine Datei wird versendet. Wenn Ihnen das Werkzeug geholfen hat, finanziert eine Spende — auch eine kleine — seinen Unterhalt.',
    cta: 'VellumPDF unterstützen',
    feedback: 'Rückmeldung?',
    feedbackSubject: 'Rückmeldung zu VellumPDF',
    close: 'Schliessen',
  },
  soutienEncart: {
    title: 'VellumPDF ist kostenlos. Der Betrieb ist es nicht.',
    body:
      'Keine Datei wird hochgeladen, kein Konto, keine Werbung, kein Tageslimit: Niemand bezahlt mit seinen Daten, und dahinter gibt es nichts zu verkaufen. Die Seite wird in Carouge in der Schweiz von den Personen geschrieben und gepflegt, die sie gebaut haben; Domain, Zertifikate, weitere Werkzeuge und Hosting werden jedes Jahr bezahlt. Eine Spende, nach den Möglichkeiten jeder und jedes Einzelnen, hilft diesen Unterhalt zu decken und hält alle Werkzeuge für alle offen.',
    cta: 'Die Entwicklung unterstützen',
    note: 'Einmalige Zahlung in frei gewählter Höhe, über Stripe. Dafür wird nichts freigeschaltet: Es ist bereits alles kostenlos, für alle.',
  },
  pwaUpdate: {
    title: 'Eine neue Version ist bereit.',
    body: 'Laden Sie neu, wann es Ihnen passt: eine laufende Verarbeitung wird nie unterbrochen.',
    reload: 'Neu laden',
    reloading: 'Wird neu geladen…',
    later: 'Später',
  },
}

const it: Dict = {
  nav: {
    tools: 'Strumenti',
    pricing: 'Prezzi',
    privacy: 'Privacy',
    faq: 'FAQ',
    cabinets: 'Per gli studi professionali',
  },
  footer: {
    tagline:
      'La suite PDF gratuita, riservata al 100%. I Suoi documenti non lasciano mai il Suo dispositivo.',
    organizeOptimize: 'Organizzare e ottimizzare',
    convertEditProtect: 'Convertire, modificare e proteggere',
    forCabinets: 'Per chi è pensato',
    metiers: {
      etudiants: 'Studentesse e studenti',
      ecoles: 'Scuole e insegnanti',
      candidature: 'Dossier di candidatura',
      bourse: 'Dossier per borsa di studio',
      memoire: 'Deposito della tesi',
      logement: 'Dossier di locazione',
      rectangleNoir: 'Che cosa nasconde il Suo PDF',
      avocats: 'Studi legali e notarili',
      fiduciaires: 'Fiduciarie e studi contabili',
      ressourcesHumaines: 'Risorse umane',
      sante: 'Sanità e assicurazioni',
      attestation: 'Scheda di trattamento',
    },
    vellumSection: 'VellumPDF',
    study: 'Dove vanno i vostri PDF?',
    alternatives: 'Alternativa a iLovePDF, Smallpdf e Adobe',
    copyright: '© 2026 DOGBE MULTISYSTEM — VellumPDF. Ideato in Svizzera.',
    localProcessing: 'Trattamento 100% locale — nessun file inviato a un server.',
    legalNotice: 'Note legali',
    terms: 'Condizioni generali',
    support: 'Sostenere VellumPDF',
    sourceCode: 'Codice sorgente del motore',
  },
  common: {
    homeAria: 'VellumPDF — home',
    skipToContent: 'Passare al contenuto principale',
    loading: 'Caricamento…',
    openMenu: 'Apri il menu',
    closeMenu: 'Chiudi il menu',
    languageLabel: 'Lingua',
    privacyBadge: 'I Suoi file non lasciano mai il Suo dispositivo',
    categories: {
      organiser: 'Organizzare',
      convertir: 'Convertire',
      editer: 'Modificare e firmare',
      securiser: 'Proteggere',
      optimiser: 'Ottimizzare',
    },
  },
  supportNudge: {
    title: 'Il Suo file è pronto.',
    body: 'VellumPDF è gratuito e lo rimarrà: nessun account, nessun file inviato. Se lo strumento Le è stato utile, una donazione, anche minima, ne finanzia la manutenzione.',
    cta: 'Sostenere VellumPDF',
    feedback: 'Un parere?',
    feedbackSubject: 'Parere su VellumPDF',
    close: 'Chiudi',
  },
  soutienEncart: {
    title: 'VellumPDF è gratuito. Farlo funzionare non lo è.',
    body:
      'Nessun file inviato, nessun account, nessuna pubblicità, nessun limite: nessuno paga con i propri dati e non c’è nulla da vendere. Il sito è scritto e mantenuto a Carouge, in Svizzera, dalle persone che l’hanno costruito; il nome a dominio, i certificati, altri strumenti e l’hosting si pagano ogni anno. Una donazione, secondo le possibilità di ciascuno, aiuta a pagare questa manutenzione e tiene tutti gli strumenti aperti a tutti.',
    cta: 'Sostenere lo sviluppo',
    note: 'Versamento libero e unico, tramite Stripe. In cambio non si sblocca nulla: è già tutto gratuito, per tutti.',
  },
  pwaUpdate: {
    title: 'È pronta una nuova versione.',
    body: 'Ricarichi quando preferisce: un’elaborazione in corso non viene mai interrotta.',
    reload: 'Ricarica',
    reloading: 'Ricaricamento…',
    later: 'Più tardi',
  },
}

// Anglais international (pas d'orthographe régionale marquée ; « organise »
// et « organize » coexistent — on garde l'orthographe américaine, majoritaire
// dans les recherches PDF).
const en: Dict = {
  nav: {
    tools: 'Tools',
    pricing: 'Pricing',
    privacy: 'Privacy',
    faq: 'FAQ',
    cabinets: 'For firms',
  },
  footer: {
    tagline:
      'The free PDF suite, 100% private. Your documents never leave your device.',
    organizeOptimize: 'Organize & optimize',
    convertEditProtect: 'Convert, edit & protect',
    forCabinets: 'Who it’s for',
    metiers: {
      etudiants: 'Students',
      ecoles: 'Schools and teachers',
      candidature: 'Application file',
      bourse: 'Scholarship file',
      memoire: 'Thesis submission',
      logement: 'Rental application',
      rectangleNoir: 'What your PDF hides',
      avocats: 'Law firms and notaries',
      fiduciaires: 'Accountants and trustees',
      ressourcesHumaines: 'Human resources',
      sante: 'Healthcare and insurance',
      attestation: 'Processing record',
    },
    vellumSection: 'VellumPDF',
    study: 'Where do your PDFs go?',
    alternatives: 'iLovePDF, Smallpdf & Adobe alternative',
    copyright: '© 2026 DOGBE MULTISYSTEM — VellumPDF. Made in Switzerland.',
    localProcessing: '100% local processing — no file is ever sent to a server.',
    legalNotice: 'Legal notice',
    terms: 'Terms & Conditions',
    support: 'Support VellumPDF',
    sourceCode: 'Engine source code',
  },
  common: {
    homeAria: 'VellumPDF — home',
    skipToContent: 'Skip to main content',
    loading: 'Loading…',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    languageLabel: 'Language',
    privacyBadge: 'Your files never leave your device',
    categories: {
      organiser: 'Organize',
      convertir: 'Convert',
      editer: 'Edit & sign',
      securiser: 'Protect',
      optimiser: 'Optimize',
    },
  },
  supportNudge: {
    title: 'Your file is ready.',
    body: 'VellumPDF is free and will stay that way: no account, no file ever uploaded. If this tool was useful to you, a donation — even a small one — helps keep it running.',
    cta: 'Support VellumPDF',
    feedback: 'Feedback?',
    feedbackSubject: 'Feedback on VellumPDF',
    close: 'Close',
  },
  soutienEncart: {
    title: 'VellumPDF is free. Running it is not.',
    body:
      'No file is uploaded, no account, no advertising, no daily limit: nobody pays with their data, and there is nothing to sell behind it. The site is written and maintained in Carouge, Switzerland, by the people who built it; the domain name, the certificates, other tools and the hosting are paid for every year. A donation, whatever each person can afford, helps pay for that upkeep and keeps every tool open to everyone.',
    cta: 'Support the development',
    note: 'A one-off amount of your choosing, through Stripe. Nothing is unlocked in return: it is already free, for everyone.',
  },
  pwaUpdate: {
    title: 'A new version is ready.',
    body: 'Reload whenever you like: a task in progress is never interrupted.',
    reload: 'Reload',
    reloading: 'Reloading…',
    later: 'Later',
  },
}

// Espagnol neutre international (vouvoiement « usted » partout).
const es: Dict = {
  nav: {
    tools: 'Herramientas',
    pricing: 'Precios',
    privacy: 'Privacidad',
    faq: 'Preguntas frecuentes',
    cabinets: 'Para asesorías',
  },
  footer: {
    tagline:
      'La suite PDF gratuita, 100 % privada. Sus documentos nunca salen de su dispositivo.',
    organizeOptimize: 'Organizar y optimizar',
    convertEditProtect: 'Convertir, editar y proteger',
    forCabinets: 'Para quién está pensado',
    metiers: {
      etudiants: 'Estudiantes',
      ecoles: 'Escuelas y docentes',
      candidature: 'Expediente de candidatura',
      bourse: 'Expediente de beca',
      memoire: 'Entrega del trabajo de fin de estudios',
      logement: 'Expediente de alquiler',
      rectangleNoir: 'Lo que esconde su PDF',
      avocats: 'Despachos de abogados y notarías',
      fiduciaires: 'Despachos contables y asesorías',
      ressourcesHumaines: 'Recursos humanos',
      sante: 'Salud y seguros',
      attestation: 'Ficha de tratamiento',
    },
    vellumSection: 'VellumPDF',
    study: '¿Adónde van sus PDF?',
    alternatives: 'Alternativa a iLovePDF, Smallpdf y Adobe',
    copyright: '© 2026 DOGBE MULTISYSTEM — VellumPDF. Diseñado en Suiza.',
    localProcessing: 'Tratamiento 100 % local — ningún archivo se envía a un servidor.',
    legalNotice: 'Aviso legal',
    terms: 'Condiciones generales',
    support: 'Apoyar a VellumPDF',
    sourceCode: 'Código fuente del motor',
  },
  common: {
    homeAria: 'VellumPDF — inicio',
    skipToContent: 'Ir al contenido principal',
    loading: 'Cargando…',
    openMenu: 'Abrir el menú',
    closeMenu: 'Cerrar el menú',
    languageLabel: 'Idioma',
    privacyBadge: 'Sus archivos nunca salen de su dispositivo',
    categories: {
      organiser: 'Organizar',
      convertir: 'Convertir',
      editer: 'Editar y firmar',
      securiser: 'Proteger',
      optimiser: 'Optimizar',
    },
  },
  supportNudge: {
    title: 'Su archivo está listo.',
    body: 'VellumPDF es gratuito y lo seguirá siendo: sin cuenta, sin ningún archivo enviado. Si esta herramienta le ha sido útil, una donación, aunque sea pequeña, financia su mantenimiento.',
    cta: 'Apoyar a VellumPDF',
    feedback: '¿Algún comentario?',
    feedbackSubject: 'Comentario sobre VellumPDF',
    close: 'Cerrar',
  },
  soutienEncart: {
    title: 'VellumPDF es gratuito. Mantenerlo en marcha no lo es.',
    body:
      'Ningún archivo se envía, sin cuenta, sin publicidad, sin límite alguno: nadie paga con sus datos y no hay nada que vender detrás. El sitio se escribe y se mantiene en Carouge, Suiza, por las personas que lo han construido; el nombre de dominio, los certificados, otras herramientas y el alojamiento se pagan cada año. Una donación, según las posibilidades de cada persona, ayuda a cubrir este mantenimiento y mantiene todas las herramientas abiertas para todos.',
    cta: 'Apoyar el desarrollo',
    note: 'Aportación libre y única, mediante Stripe. Nada se desbloquea a cambio: todo es ya gratuito, para todos.',
  },
  pwaUpdate: {
    title: 'Hay una nueva versión disponible.',
    body: 'Recargue cuando lo desee: un tratamiento en curso nunca se interrumpe.',
    reload: 'Recargar',
    reloading: 'Recargando…',
    later: 'Más tarde',
  },
}

const pt: Dict = {
  nav: {
    tools: 'Ferramentas',
    pricing: 'Preços',
    privacy: 'Privacidade',
    faq: 'Perguntas frequentes',
    cabinets: 'Para escritórios',
  },
  footer: {
    tagline:
      'A suíte PDF gratuita, 100 % privada. Seus documentos nunca saem do seu dispositivo.',
    organizeOptimize: 'Organizar e otimizar',
    convertEditProtect: 'Converter, editar e proteger',
    forCabinets: 'Para quem foi pensado',
    metiers: {
      etudiants: 'Estudantes',
      ecoles: 'Escolas e professores',
      candidature: 'Dossiê de candidatura',
      bourse: 'Dossiê de bolsa de estudos',
      memoire: 'Entrega do TCC ou da dissertação',
      logement: 'Dossiê de aluguel',
      rectangleNoir: 'O que o seu PDF esconde',
      avocats: 'Escritórios de advocacia e cartórios',
      fiduciaires: 'Escritórios de contabilidade',
      ressourcesHumaines: 'Recursos humanos',
      sante: 'Saúde e seguros',
      attestation: 'Registro de tratamento',
    },
    vellumSection: 'VellumPDF',
    study: 'Para onde vão os seus PDF?',
    alternatives: 'Alternativa ao iLovePDF, Smallpdf e Adobe',
    copyright: '© 2026 DOGBE MULTISYSTEM — VellumPDF. Criado na Suíça.',
    localProcessing: 'Processamento 100 % local — nenhum arquivo é enviado a um servidor.',
    legalNotice: 'Aviso legal',
    terms: 'Termos de uso',
    support: 'Apoiar o VellumPDF',
    sourceCode: 'Código-fonte do motor',
  },
  common: {
    homeAria: 'VellumPDF — início',
    skipToContent: 'Ir para o conteúdo principal',
    loading: 'Carregando…',
    openMenu: 'Abrir o menu',
    closeMenu: 'Fechar o menu',
    languageLabel: 'Idioma',
    privacyBadge: 'Seus arquivos nunca saem do seu dispositivo',
    categories: {
      organiser: 'Organizar',
      convertir: 'Converter',
      editer: 'Editar e assinar',
      securiser: 'Proteger',
      optimiser: 'Otimizar',
    },
  },
  supportNudge: {
    title: 'Seu arquivo está pronto.',
    body: 'O VellumPDF é gratuito e continuará sendo: sem conta, nenhum arquivo enviado. Se esta ferramenta foi útil, uma doação, mesmo pequena, financia a sua manutenção.',
    cta: 'Apoiar o VellumPDF',
    feedback: 'Algum comentário?',
    feedbackSubject: 'Comentário sobre o VellumPDF',
    close: 'Fechar',
  },
  soutienEncart: {
    title: 'O VellumPDF é gratuito. Mantê-lo funcionando não é.',
    body:
      'Nenhum arquivo é enviado, sem conta, sem publicidade, sem limite algum: ninguém paga com seus dados e não há nada para vender por trás. O site é escrito e mantido em Carouge, na Suíça, pelas pessoas que o construíram; o nome de domínio, os certificados, outras ferramentas e a hospedagem são pagos todos os anos. Uma doação, de acordo com as possibilidades de cada um, ajuda a cobrir essa manutenção e mantém todas as ferramentas abertas para todos.',
    cta: 'Apoiar o desenvolvimento',
    note: 'Contribuição livre e única, via Stripe. Nada é desbloqueado em troca: tudo já é gratuito, para todos.',
  },
  pwaUpdate: {
    title: 'Uma nova versão está disponível.',
    body: 'Recarregue quando quiser: um processamento em andamento nunca é interrompido.',
    reload: 'Recarregar',
    reloading: 'Recarregando…',
    later: 'Mais tarde',
  },
}

const vi: Dict = {
  nav: {
    tools: 'Công cụ',
    pricing: 'Bảng giá',
    privacy: 'Quyền riêng tư',
    faq: 'Câu hỏi thường gặp',
    cabinets: 'Dành cho văn phòng',
  },
  footer: {
    tagline:
      'Bộ công cụ PDF miễn phí, 100% riêng tư. Tài liệu của bạn không bao giờ rời khỏi thiết bị của bạn.',
    organizeOptimize: 'Sắp xếp & tối ưu hóa',
    convertEditProtect: 'Chuyển đổi, chỉnh sửa & bảo vệ',
    forCabinets: 'Dành cho ai',
    metiers: {
      etudiants: 'Sinh viên',
      ecoles: 'Trường học và giáo viên',
      candidature: 'Hồ sơ ứng tuyển',
      bourse: 'Hồ sơ học bổng',
      memoire: 'Nộp luận văn',
      logement: 'Hồ sơ thuê nhà',
      rectangleNoir: 'Những gì PDF của bạn đang che giấu',
      avocats: 'Luật sư và công chứng viên',
      fiduciaires: 'Văn phòng kế toán',
      ressourcesHumaines: 'Nhân sự',
      sante: 'Y tế và bảo hiểm',
      attestation: 'Phiếu xử lý',
    },
    vellumSection: 'VellumPDF',
    study: 'Tệp PDF của bạn đi đâu?',
    alternatives: 'Lựa chọn thay thế iLovePDF, Smallpdf và Adobe',
    copyright: '© 2026 DOGBE MULTISYSTEM — VellumPDF. Thiết kế tại Thụy Sĩ.',
    localProcessing: 'Xử lý 100% cục bộ — không tệp nào được gửi đến máy chủ.',
    legalNotice: 'Thông tin pháp lý',
    terms: 'Điều khoản sử dụng',
    support: 'Ủng hộ VellumPDF',
    sourceCode: 'Mã nguồn của bộ máy xử lý',
  },
  common: {
    homeAria: 'VellumPDF — trang chủ',
    skipToContent: 'Đi đến nội dung chính',
    loading: 'Đang tải…',
    openMenu: 'Mở menu',
    closeMenu: 'Đóng menu',
    languageLabel: 'Ngôn ngữ',
    privacyBadge: 'Tệp của bạn không bao giờ rời khỏi thiết bị của bạn',
    categories: {
      organiser: 'Sắp xếp',
      convertir: 'Chuyển đổi',
      editer: 'Chỉnh sửa & ký',
      securiser: 'Bảo vệ',
      optimiser: 'Tối ưu hóa',
    },
  },
  supportNudge: {
    title: 'Tệp của bạn đã sẵn sàng.',
    body: 'VellumPDF miễn phí và sẽ luôn như vậy: không cần tài khoản, không tệp nào được gửi đi. Nếu công cụ này đã giúp ích cho bạn, một khoản đóng góp, dù nhỏ, cũng giúp duy trì nó.',
    cta: 'Ủng hộ VellumPDF',
    feedback: 'Có ý kiến gì không?',
    feedbackSubject: 'Ý kiến về VellumPDF',
    close: 'Đóng',
  },
  soutienEncart: {
    title: 'VellumPDF miễn phí. Nhưng vận hành nó thì không.',
    body:
      'Không tệp nào được gửi đi, không tài khoản, không quảng cáo, không giới hạn nào cả: không ai phải trả bằng dữ liệu của mình và không có gì để bán đằng sau. Trang web này được viết và duy trì tại Carouge, Thụy Sĩ, bởi chính những người đã xây dựng nó; tên miền, chứng chỉ, các công cụ khác và dịch vụ lưu trữ đều phải trả tiền hằng năm. Một khoản đóng góp, tùy theo khả năng của mỗi người, giúp trang trải chi phí duy trì này và giữ cho mọi công cụ luôn mở cho tất cả mọi người.',
    cta: 'Ủng hộ việc phát triển',
    note: 'Đóng góp tự nguyện và một lần, qua Stripe. Không có gì được mở khóa để đổi lại: mọi thứ đã miễn phí sẵn, cho tất cả mọi người.',
  },
  pwaUpdate: {
    title: 'Có một phiên bản mới đã sẵn sàng.',
    body: 'Hãy tải lại khi bạn muốn: một quá trình xử lý đang diễn ra sẽ không bao giờ bị gián đoạn.',
    reload: 'Tải lại',
    reloading: 'Đang tải lại…',
    later: 'Để sau',
  },
}

const nl: Dict = {
  nav: {
    tools: 'Tools',
    pricing: 'Prijzen',
    privacy: 'Privacy',
    faq: 'Veelgestelde vragen',
    cabinets: 'Voor kantoren',
  },
  footer: {
    tagline:
      'De gratis PDF-suite, 100 % privé. Uw documenten verlaten nooit uw apparaat.',
    organizeOptimize: 'Organiseren en optimaliseren',
    convertEditProtect: 'Converteren, bewerken en beveiligen',
    forCabinets: 'Voor wie dit is bedoeld',
    metiers: {
      etudiants: 'Studenten',
      ecoles: 'Scholen en docenten',
      candidature: 'Sollicitatiedossier',
      bourse: 'Beursaanvraagdossier',
      memoire: 'Inleveren van scriptie of proefschrift',
      logement: 'Huurdossier',
      rectangleNoir: 'Wat uw pdf verbergt',
      avocats: 'Advocatenkantoren en notarissen',
      fiduciaires: 'Accountantskantoren',
      ressourcesHumaines: 'Human resources',
      sante: 'Zorg en verzekeringen',
      attestation: 'Verwerkingsregister',
    },
    vellumSection: 'VellumPDF',
    study: 'Waar gaan uw PDF’s naartoe?',
    alternatives: 'Alternatief voor iLovePDF, Smallpdf en Adobe',
    copyright: '© 2026 DOGBE MULTISYSTEM — VellumPDF. Gemaakt in Zwitserland.',
    localProcessing: '100 % lokale verwerking — er wordt geen enkel bestand naar een server verzonden.',
    legalNotice: 'Juridische vermeldingen',
    terms: 'Gebruiksvoorwaarden',
    support: 'Steun VellumPDF',
    sourceCode: 'Broncode van de motor',
  },
  common: {
    homeAria: 'VellumPDF — startpagina',
    skipToContent: 'Naar de hoofdinhoud',
    loading: 'Laden…',
    openMenu: 'Menu openen',
    closeMenu: 'Menu sluiten',
    languageLabel: 'Taal',
    privacyBadge: 'Uw bestanden verlaten nooit uw apparaat',
    categories: {
      organiser: 'Organiseren',
      convertir: 'Converteren',
      editer: 'Bewerken en ondertekenen',
      securiser: 'Beveiligen',
      optimiser: 'Optimaliseren',
    },
  },
  supportNudge: {
    title: 'Uw bestand is klaar.',
    body: 'VellumPDF is gratis en blijft dat ook: geen account, geen enkel bestand verzonden. Als deze tool nuttig voor u was, financiert een donatie, hoe klein ook, het onderhoud ervan.',
    cta: 'Steun VellumPDF',
    feedback: 'Opmerkingen?',
    feedbackSubject: 'Opmerking over VellumPDF',
    close: 'Sluiten',
  },
  soutienEncart: {
    title: 'VellumPDF is gratis. Het draaiend houden niet.',
    body:
      'Er wordt geen enkel bestand verzonden, geen account, geen advertenties, geen enkele limiet: niemand betaalt met zijn gegevens en er is niets te verkopen op de achtergrond. De site wordt geschreven en onderhouden in Carouge, Zwitserland, door de mensen die hem hebben gebouwd; de domeinnaam, de certificaten, andere tools en de hosting worden elk jaar betaald. Een donatie, naar ieders eigen mogelijkheden, helpt dit onderhoud te dekken en houdt alle tools voor iedereen open.',
    cta: 'Steun de ontwikkeling',
    note: 'Vrije en eenmalige bijdrage, via Stripe. Er wordt niets ontgrendeld in ruil: alles is al gratis, voor iedereen.',
  },
  pwaUpdate: {
    title: 'Er is een nieuwe versie beschikbaar.',
    body: 'Herlaad wanneer u wilt: een lopende verwerking wordt nooit onderbroken.',
    reload: 'Herladen',
    reloading: 'Herladen…',
    later: 'Later',
  },
}

const id: Dict = {
  nav: {
    tools: 'Alat',
    pricing: 'Harga',
    privacy: 'Privasi',
    faq: 'Tanya Jawab',
    cabinets: 'Untuk kantor profesional',
  },
  footer: {
    tagline:
      'Paket PDF gratis, 100% privat. Dokumen Anda tidak pernah keluar dari perangkat Anda.',
    organizeOptimize: 'Atur & optimalkan',
    convertEditProtect: 'Ubah, edit & lindungi',
    forCabinets: 'Untuk siapa ini dibuat',
    metiers: {
      etudiants: 'Mahasiswa',
      ecoles: 'Sekolah dan guru',
      candidature: 'Berkas lamaran',
      bourse: 'Berkas beasiswa',
      memoire: 'Pengiriman skripsi atau tesis',
      logement: 'Berkas sewa',
      rectangleNoir: 'Apa yang disembunyikan PDF Anda',
      avocats: 'Kantor advokat dan notaris',
      fiduciaires: 'Kantor akuntan',
      ressourcesHumaines: 'Sumber daya manusia',
      sante: 'Kesehatan dan asuransi',
      attestation: 'Catatan pemrosesan',
    },
    vellumSection: 'VellumPDF',
    study: 'Ke mana perginya PDF Anda?',
    alternatives: 'Alternatif untuk iLovePDF, Smallpdf, dan Adobe',
    copyright: '© 2026 DOGBE MULTISYSTEM — VellumPDF. Dibuat di Swiss.',
    localProcessing: 'Pemrosesan 100% lokal — tidak ada berkas yang dikirim ke server.',
    legalNotice: 'Ketentuan hukum',
    terms: 'Syarat dan ketentuan',
    support: 'Dukung VellumPDF',
    sourceCode: 'Kode sumber mesin',
  },
  common: {
    homeAria: 'VellumPDF — beranda',
    skipToContent: 'Langsung ke konten utama',
    loading: 'Memuat…',
    openMenu: 'Buka menu',
    closeMenu: 'Tutup menu',
    languageLabel: 'Bahasa',
    privacyBadge: 'Berkas Anda tidak pernah keluar dari perangkat Anda',
    categories: {
      organiser: 'Atur',
      convertir: 'Ubah',
      editer: 'Edit & tanda tangani',
      securiser: 'Lindungi',
      optimiser: 'Optimalkan',
    },
  },
  supportNudge: {
    title: 'Berkas Anda sudah siap.',
    body: 'VellumPDF gratis dan akan tetap begitu: tanpa akun, tanpa berkas yang dikirim. Jika alat ini bermanfaat bagi Anda, donasi, bahkan yang kecil, membantu membiayai pemeliharaannya.',
    cta: 'Dukung VellumPDF',
    feedback: 'Ada masukan?',
    feedbackSubject: 'Masukan tentang VellumPDF',
    close: 'Tutup',
  },
  soutienEncart: {
    title: 'VellumPDF gratis. Menjalankannya tidak.',
    body:
      'Tidak ada berkas yang dikirim, tanpa akun, tanpa iklan, tanpa batas apa pun: tidak ada yang membayar dengan data mereka dan tidak ada apa pun yang dijual di baliknya. Situs ini ditulis dan dipelihara di Carouge, Swiss, oleh orang-orang yang membangunnya; nama domain, sertifikat, alat lain, dan hosting dibayar setiap tahun. Donasi, sesuai kemampuan masing-masing, membantu menutupi pemeliharaan ini dan menjaga semua alat tetap terbuka untuk semua orang.',
    cta: 'Dukung pengembangan',
    note: 'Sumbangan bebas dan satu kali, melalui Stripe. Tidak ada yang dibuka sebagai imbalan: semuanya sudah gratis, untuk semua orang.',
  },
  pwaUpdate: {
    title: 'Versi baru sudah siap.',
    body: 'Muat ulang kapan pun Anda mau: proses yang sedang berjalan tidak akan pernah terganggu.',
    reload: 'Muat ulang',
    reloading: 'Memuat ulang…',
    later: 'Nanti',
  },
}

const tr: Dict = {
  nav: {
    tools: 'Araçlar',
    pricing: 'Fiyatlandırma',
    privacy: 'Gizlilik',
    faq: 'Sıkça sorulan sorular',
    cabinets: 'Kurumlar için',
  },
  footer: {
    tagline:
      'Ücretsiz, %100 gizli PDF paketi. Belgeleriniz cihazınızdan asla çıkmaz.',
    organizeOptimize: 'Düzenleyin ve optimize edin',
    convertEditProtect: 'Dönüştürün, düzenleyin ve koruyun',
    forCabinets: 'Kimler için tasarlandı',
    metiers: {
      etudiants: 'Öğrenciler',
      ecoles: 'Okullar ve öğretmenler',
      candidature: 'Başvuru dosyası',
      bourse: 'Burs dosyası',
      memoire: 'Tez veya bitirme projesi teslimi',
      logement: 'Kira dosyası',
      rectangleNoir: 'PDF’inizin sakladığı şey',
      avocats: 'Hukuk büroları ve noterler',
      fiduciaires: 'Mali müşavirlik büroları',
      ressourcesHumaines: 'İnsan kaynakları',
      sante: 'Sağlık ve sigorta',
      attestation: 'İşleme kaydı',
    },
    vellumSection: 'VellumPDF',
    study: 'PDF’leriniz nereye gidiyor?',
    alternatives: 'iLovePDF, Smallpdf ve Adobe’ye alternatif',
    copyright: '© 2026 DOGBE MULTISYSTEM — VellumPDF. İsviçre’de üretildi.',
    localProcessing: '%100 yerel işleme — hiçbir dosya bir sunucuya gönderilmez.',
    legalNotice: 'Yasal uyarı',
    terms: 'Kullanım koşulları',
    support: 'VellumPDF’i destekleyin',
    sourceCode: 'Motorun kaynak kodu',
  },
  common: {
    homeAria: 'VellumPDF — ana sayfa',
    skipToContent: 'Ana içeriğe geçin',
    loading: 'Yükleniyor…',
    openMenu: 'Menüyü açın',
    closeMenu: 'Menüyü kapatın',
    languageLabel: 'Dil',
    privacyBadge: 'Dosyalarınız cihazınızdan asla çıkmaz',
    categories: {
      organiser: 'Düzenle',
      convertir: 'Dönüştür',
      editer: 'Düzenle ve imzala',
      securiser: 'Koru',
      optimiser: 'Optimize et',
    },
  },
  supportNudge: {
    title: 'Dosyanız hazır.',
    body: 'VellumPDF ücretsizdir ve öyle kalacaktır: hesap yok, gönderilen dosya yok. Bu araç işinize yaradıysa, küçük bir bağış bile bakımını finanse eder.',
    cta: 'VellumPDF’i destekleyin',
    feedback: 'Bir yorumunuz mu var?',
    feedbackSubject: 'VellumPDF hakkında yorum',
    close: 'Kapat',
  },
  soutienEncart: {
    title: 'VellumPDF ücretsizdir. Çalışır durumda tutmak değil.',
    body:
      'Hiçbir dosya gönderilmez, hesap yok, reklam yok, hiçbir sınır yok: kimse verileriyle ödeme yapmaz ve arkasında satılacak bir şey yoktur. Site, İsviçre’nin Carouge kentinde, onu inşa eden kişiler tarafından yazılır ve bakımı yapılır; alan adı, sertifikalar, diğer araçlar ve barındırma her yıl ödenir. Herkesin imkânına göre yapacağı bir bağış bu bakımın karşılanmasına yardımcı olur ve tüm araçları herkese açık tutar.',
    cta: 'Geliştirmeyi destekleyin',
    note: 'Stripe üzerinden özgür ve tek seferlik katkı. Karşılığında hiçbir şeyin kilidi açılmaz: her şey zaten herkes için ücretsizdir.',
  },
  pwaUpdate: {
    title: 'Yeni bir sürüm mevcut.',
    body: 'İstediğiniz zaman yeniden yükleyin: devam eden bir işlem asla kesilmez.',
    reload: 'Yeniden yükle',
    reloading: 'Yeniden yükleniyor…',
    later: 'Daha sonra',
  },
}

const pl: Dict = {
  nav: {
    tools: 'Narzędzia',
    pricing: 'Cennik',
    privacy: 'Prywatność',
    faq: 'FAQ',
    cabinets: 'Dla kancelarii',
  },
  footer: {
    tagline:
      'Bezpłatny pakiet PDF, w 100% prywatny. Dokumenty nigdy nie opuszczają urządzenia.',
    organizeOptimize: 'Organizowanie i optymalizacja',
    convertEditProtect: 'Konwersja, edycja i zabezpieczanie',
    forCabinets: 'Dla kogo to jest',
    metiers: {
      etudiants: 'Studentki i studenci',
      ecoles: 'Szkoły i nauczyciele',
      candidature: 'Dokumenty aplikacyjne',
      bourse: 'Dokumenty o stypendium',
      memoire: 'Złożenie pracy dyplomowej',
      logement: 'Dokumenty najmu',
      rectangleNoir: 'Co ukrywa Twój PDF',
      avocats: 'Kancelarie prawne i notarialne',
      fiduciaires: 'Biura rachunkowe',
      ressourcesHumaines: 'Dział kadr',
      sante: 'Ochrona zdrowia i ubezpieczenia',
      attestation: 'Rejestr czynności przetwarzania',
    },
    vellumSection: 'VellumPDF',
    study: 'Dokąd trafiają Twoje PDF-y?',
    alternatives: 'Alternatywa dla iLovePDF, Smallpdf i Adobe',
    copyright: '© 2026 DOGBE MULTISYSTEM — VellumPDF. Stworzone w Szwajcarii.',
    localProcessing: 'Przetwarzanie w 100% lokalne — żaden plik nie trafia na serwer.',
    legalNotice: 'Nota prawna',
    terms: 'Regulamin',
    support: 'Wesprzyj VellumPDF',
    sourceCode: 'Kod źródłowy silnika',
  },
  common: {
    homeAria: 'VellumPDF — strona główna',
    skipToContent: 'Przejdź do treści głównej',
    loading: 'Wczytywanie…',
    openMenu: 'Otwórz menu',
    closeMenu: 'Zamknij menu',
    languageLabel: 'Język',
    privacyBadge: 'Pliki nigdy nie opuszczają urządzenia',
    categories: {
      organiser: 'Organizowanie',
      convertir: 'Konwersja',
      editer: 'Edycja i podpis',
      securiser: 'Zabezpieczanie',
      optimiser: 'Optymalizacja',
    },
  },
  supportNudge: {
    title: 'Plik jest gotowy.',
    body: 'VellumPDF jest i pozostanie bezpłatny: bez konta, bez wysyłania pliku. Jeśli to narzędzie się przydało, nawet niewielka wpłata pomaga pokryć koszty jego utrzymania.',
    cta: 'Wesprzyj VellumPDF',
    feedback: 'Masz uwagi?',
    feedbackSubject: 'Uwagi na temat VellumPDF',
    close: 'Zamknij',
  },
  soutienEncart: {
    title: 'VellumPDF jest bezpłatny. Jego utrzymanie już nie.',
    body:
      'Żaden plik nie jest wysyłany, bez konta, bez reklam, bez żadnego limitu: nikt nie płaci swoimi danymi i nie ma tu nic do sprzedania. Strona jest pisana i utrzymywana w Carouge, w Szwajcarii, przez osoby, które ją zbudowały; nazwa domeny, certyfikaty, inne narzędzia i hosting są opłacane co roku. Wpłata, według możliwości każdej osoby, pomaga pokryć te koszty i utrzymuje wszystkie narzędzia otwarte dla wszystkich.',
    cta: 'Wesprzyj rozwój',
    note: 'Dobrowolna, jednorazowa wpłata przez Stripe. W zamian nic się nie odblokowuje: wszystko jest już bezpłatne, dla wszystkich.',
  },
  pwaUpdate: {
    title: 'Dostępna jest nowa wersja.',
    body: 'Odśwież, kiedy chcesz: trwające przetwarzanie nigdy nie zostaje przerwane.',
    reload: 'Odśwież',
    reloading: 'Odświeżanie…',
    later: 'Później',
  },
}

const zh: Dict = {
  nav: {
    tools: '工具',
    pricing: '资费',
    privacy: '隐私',
    faq: '常见问题',
    cabinets: '面向事务所',
  },
  footer: {
    tagline: '免费、100% 私密的 PDF 工具套件。您的文档始终不会离开您的设备。',
    organizeOptimize: '整理与优化',
    convertEditProtect: '转换、编辑与保护',
    forCabinets: '适用人群',
    metiers: {
      etudiants: '大学生',
      ecoles: '学校与教师',
      candidature: '申请材料',
      bourse: '奖学金材料',
      memoire: '提交毕业论文',
      logement: '租房材料',
      rectangleNoir: '您的 PDF 里藏着什么',
      avocats: '律师与公证人',
      fiduciaires: '会计与审计事务所',
      ressourcesHumaines: '人力资源',
      sante: '医疗与保险',
      attestation: '数据处理说明',
    },
    vellumSection: 'VellumPDF',
    study: '您的 PDF 去了哪里？',
    alternatives: 'iLovePDF、Smallpdf 和 Adobe 的替代方案',
    copyright: '© 2026 DOGBE MULTISYSTEM — VellumPDF。瑞士设计。',
    localProcessing: '100% 本地处理——不会向任何服务器发送文件。',
    legalNotice: '法律声明',
    terms: '使用条款',
    support: '支持 VellumPDF',
    sourceCode: '引擎源代码',
  },
  common: {
    homeAria: 'VellumPDF——首页',
    skipToContent: '跳转到主要内容',
    loading: '正在加载…',
    openMenu: '打开菜单',
    closeMenu: '关闭菜单',
    languageLabel: '语言',
    privacyBadge: '您的文件始终不会离开您的设备',
    categories: {
      organiser: '整理',
      convertir: '转换',
      editer: '编辑与签名',
      securiser: '保护',
      optimiser: '优化',
    },
  },
  supportNudge: {
    title: '您的文件已经准备好了。',
    body: 'VellumPDF 免费，并将一直免费：无需账号，不上传任何文件。如果这个工具帮到了您，哪怕只是一笔小额捐赠，也能为它的维护出一份力。',
    cta: '支持 VellumPDF',
    feedback: '想说点什么？',
    feedbackSubject: '关于 VellumPDF 的反馈',
    close: '关闭',
  },
  soutienEncart: {
    title: 'VellumPDF 免费，但让它运转并不免费。',
    body:
      '不上传文件，无需账号，没有广告，没有限制：没有人需要用自己的数据来付费，背后也没有什么可出售的东西。本站由制作它的人在瑞士卡鲁日编写和维护；域名、证书、其他工具以及托管服务，每年都需要付费。每个人量力而行的捐赠，有助于支付这些维护费用，让所有工具对所有人保持开放。',
    cta: '支持开发',
    note: '自由金额，一次性支付，通过 Stripe 完成。不会因此解锁任何内容：一切本来就对所有人免费。',
  },
  pwaUpdate: {
    title: '新版本已准备就绪。',
    body: '请在方便的时候刷新：正在进行的处理不会被中断。',
    reload: '刷新',
    reloading: '正在刷新…',
    later: '稍后',
  },
}

const ru: Dict = {
  nav: {
    tools: 'Инструменты',
    pricing: 'Тарифы',
    privacy: 'Конфиденциальность',
    faq: 'Вопросы и ответы',
    cabinets: 'Для кабинетов и контор',
  },
  footer: {
    tagline:
      'Бесплатный набор инструментов для PDF, на 100 % приватный. Ваши документы никогда не покидают ваше устройство.',
    organizeOptimize: 'Упорядочить и оптимизировать',
    convertEditProtect: 'Преобразовать, редактировать и защитить',
    forCabinets: 'Для кого это сделано',
    metiers: {
      etudiants: 'Студенты',
      ecoles: 'Школы и преподаватели',
      candidature: 'Досье кандидата',
      bourse: 'Досье для стипендии',
      memoire: 'Сдача дипломной работы',
      logement: 'Досье для аренды жилья',
      rectangleNoir: 'Что скрывает ваш PDF',
      avocats: 'Адвокаты и нотариусы',
      fiduciaires: 'Бухгалтерские и аудиторские фирмы',
      ressourcesHumaines: 'Управление персоналом',
      sante: 'Здравоохранение и страхование',
      attestation: 'Справка об обработке',
    },
    vellumSection: 'VellumPDF',
    study: 'Куда попадают ваши PDF?',
    alternatives: 'Альтернатива iLovePDF, Smallpdf и Adobe',
    copyright: '© 2026 DOGBE MULTISYSTEM — VellumPDF. Создано в Швейцарии.',
    localProcessing: '100 % локальная обработка — ни один файл не отправляется на сервер.',
    legalNotice: 'Правовая информация',
    terms: 'Общие условия',
    support: 'Поддержать VellumPDF',
    sourceCode: 'Исходный код движка',
  },
  common: {
    homeAria: 'VellumPDF — главная страница',
    skipToContent: 'Перейти к основному содержимому',
    loading: 'Загрузка…',
    openMenu: 'Открыть меню',
    closeMenu: 'Закрыть меню',
    languageLabel: 'Язык',
    privacyBadge: 'ваши файлы никогда не покидают ваше устройство',
    categories: {
      organiser: 'Упорядочить',
      convertir: 'Преобразовать',
      editer: 'Редактировать и подписать',
      securiser: 'Защитить',
      optimiser: 'Оптимизировать',
    },
  },
  supportNudge: {
    title: 'ваш файл готов.',
    body: 'VellumPDF бесплатен и останется таким: никаких аккаунтов, ни один файл не отправляется. Если инструмент вам помог, пожертвование, пусть даже небольшое, оплачивает его поддержку.',
    cta: 'Поддержать VellumPDF',
    feedback: 'Есть отзыв?',
    feedbackSubject: 'Отзыв о VellumPDF',
    close: 'Закрыть',
  },
  soutienEncart: {
    title: 'VellumPDF бесплатен. А вот содержать его бесплатно не получается.',
    body:
      'Ни один файл не отправляется, нет аккаунтов, нет рекламы, нет ограничений: никто не платит своими данными, и за этим не стоит ничего, что продаётся. Сайт пишется и поддерживается в Каруже (Швейцария) теми, кто его создал; доменное имя, сертификаты, другие инструменты и хостинг оплачиваются каждый год. Пожертвование по возможностям каждого помогает оплачивать эту поддержку и оставляет все инструменты открытыми для всех.',
    cta: 'Поддержать разработку',
    note: 'Свободный разовый платёж через Stripe. Взамен ничего не открывается: всё уже бесплатно, для всех.',
  },
  pwaUpdate: {
    title: 'Новая версия готова.',
    body: 'Перезагрузите страницу, когда вам удобно: текущая обработка никогда не прерывается.',
    reload: 'Перезагрузить',
    reloading: 'Перезагрузка…',
    later: 'Позже',
  },
}

const ko: Dict = {
  nav: {
    tools: '도구',
    pricing: '요금',
    privacy: '개인정보 보호',
    faq: '자주 묻는 질문',
    cabinets: '전문 사무소용',
  },
  footer: {
    tagline:
      '무료이며 100 % 비공개인 PDF 도구 모음입니다. 문서는 사용자의 기기 밖으로 나가지 않습니다.',
    organizeOptimize: '정리 및 최적화',
    convertEditProtect: '변환, 편집, 보호',
    forCabinets: '이런 분들을 위해',
    metiers: {
      etudiants: '학생',
      ecoles: '학교 및 교사',
      candidature: '지원 서류',
      bourse: '장학금 신청 서류',
      memoire: '학위 논문 제출',
      logement: '임대 신청 서류',
      rectangleNoir: 'PDF가 숨기고 있는 것',
      avocats: '법률사무소 및 공증인 사무소',
      fiduciaires: '회계 사무소',
      ressourcesHumaines: '인사 담당',
      sante: '의료 및 보험',
      attestation: '처리 기록부',
    },
    vellumSection: 'VellumPDF',
    study: 'PDF는 어디로 가나요?',
    alternatives: 'iLovePDF, Smallpdf, Adobe 대안',
    copyright: '© 2026 DOGBE MULTISYSTEM — VellumPDF. 스위스에서 제작되었습니다.',
    localProcessing: '100 % 로컬 처리 — 어떤 파일도 서버로 전송되지 않습니다.',
    legalNotice: '법적 고지',
    terms: '이용 약관',
    support: 'VellumPDF 후원하기',
    sourceCode: '엔진 소스 코드',
  },
  common: {
    homeAria: 'VellumPDF — 홈',
    skipToContent: '본문으로 건너뛰기',
    loading: '불러오는 중…',
    openMenu: '메뉴 열기',
    closeMenu: '메뉴 닫기',
    languageLabel: '언어',
    privacyBadge: '파일은 기기 밖으로 나가지 않습니다',
    categories: {
      organiser: '정리',
      convertir: '변환',
      editer: '편집 및 서명',
      securiser: '보호',
      optimiser: '최적화',
    },
  },
  supportNudge: {
    title: '파일이 준비되었습니다.',
    body: 'VellumPDF는 무료이며 앞으로도 그렇게 유지됩니다. 계정도, 전송되는 파일도 없습니다. 이 도구가 도움이 되었다면 소액의 후원도 유지 비용에 큰 보탬이 됩니다.',
    cta: 'VellumPDF 후원하기',
    feedback: '의견이 있으신가요?',
    feedbackSubject: 'VellumPDF에 대한 의견',
    close: '닫기',
  },
  soutienEncart: {
    title: 'VellumPDF는 무료입니다. 하지만 운영에는 비용이 듭니다.',
    body:
      '전송되는 파일도, 계정도, 광고도, 어떤 제한도 없습니다. 누구도 자신의 데이터로 값을 치르지 않으며, 뒤에서 팔 것도 없습니다. 이 사이트는 스위스 카루주에서 만든 사람들이 직접 작성하고 관리합니다. 도메인 이름, 인증서, 기타 도구, 호스팅 비용은 매년 지불하고 있습니다. 각자 형편에 맞는 후원은 이 운영 비용을 충당하는 데 도움이 되며, 모든 도구를 모든 분께 열어 두게 해 줍니다.',
    cta: '개발 후원하기',
    note: '자유롭고 일회성인 후원이며 Stripe로 처리됩니다. 후원한다고 해서 새로 열리는 기능은 없습니다. 모든 것이 이미 모두에게 무료입니다.',
  },
  pwaUpdate: {
    title: '새 버전을 사용할 수 있습니다.',
    body: '원하실 때 다시 불러오세요. 진행 중인 작업은 중단되지 않습니다.',
    reload: '다시 불러오기',
    reloading: '다시 불러오는 중…',
    later: '나중에',
  },
}

const uk: Dict = {
  nav: {
    tools: 'Інструменти',
    pricing: 'Ціни',
    privacy: 'Конфіденційність',
    faq: 'Поширені запитання',
    cabinets: 'Для бюро',
  },
  footer: {
    tagline:
      'Безкоштовний набір PDF-інструментів, 100 % приватний. Ваші документи ніколи не залишають Вашого пристрою.',
    organizeOptimize: 'Упорядкування та оптимізація',
    convertEditProtect: 'Конвертація, редагування та захист',
    forCabinets: 'Для кого створено',
    metiers: {
      etudiants: 'Студенти',
      ecoles: 'Школи та вчителі',
      candidature: 'Досьє кандидата',
      bourse: 'Досьє на стипендію',
      memoire: 'Здача дипломної чи магістерської роботи',
      logement: 'Досьє на оренду',
      rectangleNoir: 'Що приховує Ваш PDF',
      avocats: 'Адвокатські бюро та нотаріальні контори',
      fiduciaires: 'Бухгалтерські бюро',
      ressourcesHumaines: 'Кадри',
      sante: 'Охорона здоровʼя та страхування',
      attestation: 'Реєстр обробки даних',
    },
    vellumSection: 'VellumPDF',
    study: 'Куди потрапляють Ваші PDF?',
    alternatives: 'Альтернатива iLovePDF, Smallpdf та Adobe',
    copyright: '© 2026 DOGBE MULTISYSTEM — VellumPDF. Створено у Швейцарії.',
    localProcessing: 'Обробка на 100 % локально: жоден файл не надсилається на сервер.',
    legalNotice: 'Правова інформація',
    terms: 'Умови використання',
    support: 'Підтримати VellumPDF',
    sourceCode: 'Вихідний код рушія',
  },
  common: {
    homeAria: 'VellumPDF — на головну',
    skipToContent: 'Перейти до основного вмісту',
    loading: 'Завантаження…',
    openMenu: 'Відкрити меню',
    closeMenu: 'Закрити меню',
    languageLabel: 'Мова',
    privacyBadge: 'Ваші файли ніколи не залишають Вашого пристрою',
    categories: {
      organiser: 'Упорядкування',
      convertir: 'Конвертація',
      editer: 'Редагування та підпис',
      securiser: 'Захист',
      optimiser: 'Оптимізація',
    },
  },
  supportNudge: {
    title: 'Ваш файл готовий.',
    body: 'VellumPDF безкоштовний і залишиться таким: без облікового запису, жоден файл не надсилається. Якщо цей інструмент став Вам у пригоді, пожертва, навіть невелика, фінансує його підтримку.',
    cta: 'Підтримати VellumPDF',
    feedback: 'Є зауваження?',
    feedbackSubject: 'Відгук про VellumPDF',
    close: 'Закрити',
  },
  soutienEncart: {
    title: 'VellumPDF безкоштовний. Підтримувати його роботу — ні.',
    body:
      'Жоден файл не надсилається, без облікового запису, без реклами, без жодних обмежень: ніхто не платить своїми даними, і за цим не стоїть нічого, що продається. Сайт створюють і підтримують у Каружі, у Швейцарії, люди, які його збудували; доменне імʼя, сертифікати, інші інструменти та хостинг оплачують щороку. Пожертва, відповідно до можливостей кожного, допомагає покрити цю підтримку й залишає всі інструменти відкритими для всіх.',
    cta: 'Підтримати розвиток',
    note: 'Вільний одноразовий внесок через Stripe. Натомість нічого не розблоковується: усе вже безкоштовне, для всіх.',
  },
  pwaUpdate: {
    title: 'Доступна нова версія.',
    body: 'Перезавантажте, коли Вам зручно: обробка, що триває, ніколи не переривається.',
    reload: 'Перезавантажити',
    reloading: 'Перезавантаження…',
    later: 'Пізніше',
  },
}

const ja: Dict = {
  nav: {
    tools: 'ツール',
    pricing: '料金',
    privacy: 'プライバシー',
    faq: 'よくある質問',
    cabinets: '事務所向け',
  },
  footer: {
    tagline:
      '無料で、100％プライベートなPDFツール群。ドキュメントがお使いのデバイスの外に出ることはありません。',
    organizeOptimize: '整理と最適化',
    convertEditProtect: '変換、編集、保護',
    forCabinets: '想定しているご利用の方々',
    metiers: {
      etudiants: '学生',
      ecoles: '学校と教員',
      candidature: '応募書類一式',
      bourse: '奨学金の申請書類',
      memoire: '卒業論文・学位論文の提出',
      logement: '賃貸の申込書類',
      rectangleNoir: 'PDFが隠しているもの',
      avocats: '法律事務所と公証人事務所',
      fiduciaires: '会計事務所',
      ressourcesHumaines: '人事',
      sante: '医療と保険',
      attestation: '処理記録',
    },
    vellumSection: 'VellumPDF',
    study: 'あなたのPDFはどこへ行く？',
    alternatives: 'iLovePDF、Smallpdf、Adobeの代わりに',
    copyright: '© 2026 DOGBE MULTISYSTEM — VellumPDF。スイスで開発。',
    localProcessing: '100％ローカル処理 — ファイルはサーバーに送信されません。',
    legalNotice: '法的表示',
    terms: '利用規約',
    support: 'VellumPDFを応援する',
    sourceCode: 'エンジンのソースコード',
  },
  common: {
    homeAria: 'VellumPDF — ホーム',
    skipToContent: 'メインコンテンツへ移動',
    loading: '読み込み中…',
    openMenu: 'メニューを開く',
    closeMenu: 'メニューを閉じる',
    languageLabel: '言語',
    privacyBadge: 'ファイルがお使いのデバイスの外に出ることはありません',
    categories: {
      organiser: '整理',
      convertir: '変換',
      editer: '編集と署名',
      securiser: '保護',
      optimiser: '最適化',
    },
  },
  supportNudge: {
    title: 'ファイルの準備ができました。',
    body: 'VellumPDFは無料で、これからも無料です。アカウントは不要で、ファイルが送信されることもありません。このツールが役に立ったなら、少額でも寄付をいただけると、維持の助けになります。',
    cta: 'VellumPDFを応援する',
    feedback: 'ご意見はありますか？',
    feedbackSubject: 'VellumPDFについてのご意見',
    close: '閉じる',
  },
  soutienEncart: {
    title: 'VellumPDFは無料です。でも、運営を続けるには費用がかかります。',
    body:
      'ファイルは送信されず、アカウントも、広告も、利用制限もありません。誰もデータで代金を払うことはなく、裏で売るものもありません。このサイトは、スイスのカルージュで、作り手たちが書き、運営しています。ドメイン名、証明書、その他のツール、ホスティングの費用は、毎年支払っています。無理のない範囲での寄付は、この維持費をまかない、すべてのツールをすべての人に開かれたものに保つ助けになります。',
    cta: '開発を応援する',
    note: 'Stripe経由の、自由な金額での1回限りの寄付です。見返りに何かが解除されることはありません。すべてがすでに、すべての人に無料です。',
  },
  pwaUpdate: {
    title: '新しいバージョンがあります。',
    body: 'ご都合のよいときに再読み込みしてください。実行中の処理が中断されることはありません。',
    reload: '再読み込み',
    reloading: '再読み込み中…',
    later: '後で',
  },
}

const th: Dict = {
  nav: {
    tools: 'เครื่องมือ',
    pricing: 'ราคา',
    privacy: 'ความเป็นส่วนตัว',
    faq: 'คำถามที่พบบ่อย',
    cabinets: 'สำหรับสำนักงาน',
  },
  footer: {
    tagline: 'ชุดเครื่องมือ PDF ฟรี เป็นส่วนตัว 100% เอกสารของคุณไม่เคยออกจากอุปกรณ์',
    organizeOptimize: 'จัดระเบียบและปรับแต่ง',
    convertEditProtect: 'แปลง แก้ไข และป้องกัน',
    forCabinets: 'สร้างมาเพื่อใคร',
    metiers: {
      etudiants: 'นักศึกษา',
      ecoles: 'โรงเรียนและครู',
      candidature: 'แฟ้มสมัครงาน',
      bourse: 'แฟ้มสมัครทุนการศึกษา',
      memoire: 'การยื่นวิทยานิพนธ์',
      logement: 'แฟ้มสมัครเช่าที่พัก',
      rectangleNoir: 'PDF ของคุณซ่อนอะไรไว้',
      avocats: 'ทนายความและโนตารี',
      fiduciaires: 'สำนักงานบัญชี',
      ressourcesHumaines: 'ทรัพยากรบุคคล',
      sante: 'สุขภาพและประกันภัย',
      attestation: 'เอกสารบันทึกการประมวลผล',
    },
    vellumSection: 'VellumPDF',
    study: 'PDF ของคุณไปที่ไหน',
    alternatives: 'ทางเลือกแทน iLovePDF, Smallpdf และ Adobe',
    copyright: '© 2026 DOGBE MULTISYSTEM — VellumPDF ออกแบบในสวิตเซอร์แลนด์',
    localProcessing: 'ประมวลผลในเครื่อง 100% ไม่มีไฟล์ใดถูกส่งไปยังเซิร์ฟเวอร์',
    legalNotice: 'ข้อมูลทางกฎหมาย',
    terms: 'ข้อกำหนดและเงื่อนไข',
    support: 'สนับสนุน VellumPDF',
    sourceCode: 'ซอร์สโค้ดของเอนจิน',
  },
  common: {
    homeAria: 'VellumPDF — หน้าแรก',
    skipToContent: 'ข้ามไปยังเนื้อหาหลัก',
    loading: 'กำลังโหลด…',
    openMenu: 'เปิดเมนู',
    closeMenu: 'ปิดเมนู',
    languageLabel: 'ภาษา',
    privacyBadge: 'ไฟล์ของคุณไม่เคยออกจากอุปกรณ์',
    categories: {
      organiser: 'จัดระเบียบ',
      convertir: 'แปลง',
      editer: 'แก้ไขและลงนาม',
      securiser: 'ป้องกัน',
      optimiser: 'ปรับแต่ง',
    },
  },
  supportNudge: {
    title: 'ไฟล์ของคุณพร้อมแล้ว',
    body: 'VellumPDF ฟรีและจะฟรีต่อไป ไม่ต้องมีบัญชี ไม่มีไฟล์ใดถูกส่งออกไป หากเครื่องมือนี้เป็นประโยชน์กับคุณ เงินบริจาคเพียงเล็กน้อยก็ช่วยดูแลรักษาเครื่องมือได้',
    cta: 'สนับสนุน VellumPDF',
    feedback: 'ติชมได้ที่นี่',
    feedbackSubject: 'ความคิดเห็นเกี่ยวกับ VellumPDF',
    close: 'ปิด',
  },
  soutienEncart: {
    title: 'VellumPDF ฟรี แต่การทำให้มันทำงานได้ไม่ฟรี',
    body:
      'ไม่มีไฟล์ถูกส่งออกไป ไม่มีบัญชี ไม่มีโฆษณา ไม่มีข้อจำกัด ไม่มีใครต้องจ่ายด้วยข้อมูลของตน และไม่มีอะไรให้ขายอยู่เบื้องหลัง เว็บไซต์นี้เขียนและดูแลที่การูจ ประเทศสวิตเซอร์แลนด์ โดยผู้ที่สร้างมันขึ้นมา ชื่อโดเมน ใบรับรอง เครื่องมืออื่น ๆ และโฮสติ้งต้องชำระทุกปี เงินบริจาคตามกำลังของแต่ละคนช่วยจ่ายค่าดูแลรักษานี้ และทำให้ทุกเครื่องมือเปิดให้ทุกคนใช้ได้ต่อไป',
    cta: 'สนับสนุนการพัฒนา',
    note: 'บริจาคครั้งเดียวตามจำนวนที่คุณเลือก ผ่าน Stripe ไม่มีสิ่งใดถูกปลดล็อกเป็นการตอบแทน เพราะทุกอย่างฟรีอยู่แล้วสำหรับทุกคน',
  },
  pwaUpdate: {
    title: 'เวอร์ชันใหม่พร้อมแล้ว',
    body: 'โหลดใหม่เมื่อคุณสะดวก การประมวลผลที่กำลังทำอยู่จะไม่ถูกขัดจังหวะ',
    reload: 'โหลดใหม่',
    reloading: 'กำลังโหลดใหม่…',
    later: 'ไว้ทีหลัง',
  },
}

const ar: Dict = {
  nav: {
    tools: 'الأدوات',
    pricing: 'الأسعار',
    privacy: 'الخصوصية',
    faq: 'الأسئلة الشائعة',
    cabinets: 'للمكاتب والمؤسسات',
  },
  footer: {
    tagline:
      'مجموعة أدوات PDF مجانية وخاصة 100%. لا تغادر مستنداتك جهازك أبدًا.',
    organizeOptimize: 'تنظيم وتحسين',
    convertEditProtect: 'تحويل وتحرير وحماية',
    forCabinets: 'لمن صُمّم',
    metiers: {
      etudiants: 'الطالبات والطلاب',
      ecoles: 'المدارس والمعلمون',
      candidature: 'ملف طلب التحاق',
      bourse: 'ملف منحة',
      memoire: 'إيداع رسالة التخرج',
      logement: 'ملف إيجار',
      rectangleNoir: 'ما يخفيه ملف PDF الخاص بك',
      avocats: 'المحامون وكتّاب العدل',
      fiduciaires: 'الشركات المالية',
      ressourcesHumaines: 'الموارد البشرية',
      sante: 'الصحة والتأمين',
      attestation: 'ورقة المعالجة',
    },
    vellumSection: 'VellumPDF',
    study: 'إلى أين تذهب ملفات PDF الخاصة بك؟',
    alternatives: 'بديل لـ iLovePDF وSmallpdf وAdobe',
    copyright: '© 2026 DOGBE MULTISYSTEM — VellumPDF. صُمّم في سويسرا.',
    localProcessing: 'معالجة محلية 100% — لا يُرسل أي ملف إلى خادم.',
    legalNotice: 'الإشعارات القانونية',
    terms: 'الشروط العامة',
    support: 'ادعم VellumPDF',
    sourceCode: 'الشيفرة المصدرية للمحرك',
  },
  common: {
    homeAria: 'VellumPDF — الرئيسية',
    skipToContent: 'انتقل إلى المحتوى الرئيسي',
    loading: 'جارٍ التحميل…',
    openMenu: 'فتح القائمة',
    closeMenu: 'إغلاق القائمة',
    languageLabel: 'اللغة',
    privacyBadge: 'لا تغادر ملفاتك جهازك أبدًا',
    categories: {
      organiser: 'تنظيم',
      convertir: 'تحويل',
      editer: 'تحرير وتوقيع',
      securiser: 'حماية',
      optimiser: 'تحسين',
    },
  },
  supportNudge: {
    title: 'ملفك جاهز.',
    body: 'VellumPDF مجاني وسيبقى كذلك: بلا حساب، وبلا ملفات تُرسل. وإذا أفادتك الأداة، فإن تبرعًا، ولو صغيرًا، يموّل صيانتها.',
    cta: 'ادعم VellumPDF',
    feedback: 'هل لديك رأي؟',
    feedbackSubject: 'رأي في VellumPDF',
    close: 'إغلاق',
  },
  soutienEncart: {
    title: 'VellumPDF مجاني. أما تشغيله فليس كذلك.',
    body:
      'لا ملفات تُرسل، ولا حساب، ولا إعلانات، ولا حدود: لا أحد يدفع ببياناته، ولا شيء يُباع وراء ذلك. يُكتب الموقع ويُصان في كاروج بسويسرا، على يد من بنوه؛ ويُسدَّد كل عام اسم النطاق والشهادات وأدوات أخرى والاستضافة. وإن التبرع، بحسب قدرة كل شخص، يساعد في دفع هذه الصيانة ويُبقي كل الأدوات مفتوحة للجميع.',
    cta: 'ادعم التطوير',
    note: 'مساهمة حرة ومرة واحدة، عبر Stripe. ولا يُفتح شيء في المقابل: فكل شيء مجاني أصلًا، للجميع.',
  },
  pwaUpdate: {
    title: 'إصدار جديد جاهز.',
    body: 'أعد التحميل متى شئت: فلا تُقطع معالجة جارية أبدًا.',
    reload: 'إعادة التحميل',
    reloading: 'جارٍ إعادة التحميل…',
    later: 'لاحقًا',
  },
}

const hi: Dict = {
  nav: {
    tools: 'टूल',
    pricing: 'क़ीमतें',
    privacy: 'गोपनीयता',
    faq: 'सवाल-जवाब',
    cabinets: 'कैबिनेटों के लिए',
  },
  footer: {
    tagline:
      'मुफ़्त और 100 % निजी PDF समूह। आपके दस्तावेज़ आपके डिवाइस से कभी बाहर नहीं जाते।',
    organizeOptimize: 'व्यवस्थित करें और अनुकूलित करें',
    convertEditProtect: 'बदलें, संपादित करें और सुरक्षित करें',
    forCabinets: 'यह किनके लिए है',
    metiers: {
      etudiants: 'विद्यार्थी',
      ecoles: 'विद्यालय और शिक्षक',
      candidature: 'आवेदन फ़ाइल',
      bourse: 'छात्रवृत्ति की फ़ाइल',
      memoire: 'शोध-प्रबंध जमा करना',
      logement: 'किराये की फ़ाइल',
      rectangleNoir: 'आपकी PDF क्या छिपाती है',
      avocats: 'वकील और नोटरी',
      fiduciaires: 'फ़िडूशियरी',
      ressourcesHumaines: 'मानव संसाधन',
      sante: 'स्वास्थ्य और बीमा',
      attestation: 'प्रक्रिया पत्र',
    },
    vellumSection: 'VellumPDF',
    study: 'आपकी PDF कहाँ से गुज़रती हैं?',
    alternatives: 'iLovePDF, Smallpdf और Adobe का विकल्प',
    copyright: '© 2026 DOGBE MULTISYSTEM — VellumPDF. स्विट्ज़रलैंड में बना।',
    localProcessing: '100 % स्थानीय प्रक्रिया — कोई फ़ाइल किसी सर्वर को नहीं भेजी जाती।',
    legalNotice: 'क़ानूनी सूचना',
    terms: 'सामान्य शर्तें',
    support: 'VellumPDF का समर्थन करें',
    sourceCode: 'इंजन का सोर्स कोड',
  },
  common: {
    homeAria: 'VellumPDF — मुखपृष्ठ',
    skipToContent: 'मुख्य सामग्री पर जाएँ',
    loading: 'लोड हो रहा है…',
    openMenu: 'मेन्यू खोलें',
    closeMenu: 'मेन्यू बंद करें',
    languageLabel: 'भाषा',
    privacyBadge: 'आपकी फ़ाइलें आपके डिवाइस से कभी बाहर नहीं जातीं',
    categories: {
      organiser: 'व्यवस्थित करें',
      convertir: 'बदलें',
      editer: 'संपादित करें और हस्ताक्षर करें',
      securiser: 'सुरक्षित करें',
      optimiser: 'अनुकूलित करें',
    },
  },
  supportNudge: {
    title: 'आपकी फ़ाइल तैयार है।',
    body: 'VellumPDF मुफ़्त है और मुफ़्त ही रहेगा: कोई खाता नहीं, कोई फ़ाइल नहीं भेजी जाती। अगर टूल आपके काम आया हो तो एक छोटा-सा दान भी इसके रखरखाव का ख़र्च उठाता है।',
    cta: 'VellumPDF का समर्थन करें',
    feedback: 'कोई राय?',
    feedbackSubject: 'VellumPDF पर राय',
    close: 'बंद करें',
  },
  soutienEncart: {
    title: 'VellumPDF मुफ़्त है। इसे चलाना मुफ़्त नहीं।',
    body:
      'कोई फ़ाइल नहीं भेजी जाती, कोई खाता नहीं, कोई विज्ञापन नहीं, कोई सीमा नहीं: कोई अपने डेटा से भुगतान नहीं करता और पीछे बेचने को कुछ नहीं है। साइट स्विट्ज़रलैंड के कारूज में उन लोगों द्वारा लिखी और सँभाली जाती है जिन्होंने इसे बनाया; डोमेन नाम, प्रमाणपत्र, दूसरे टूल और होस्टिंग का ख़र्च हर साल चुकाना पड़ता है। हर किसी की क्षमता के अनुसार दिया गया दान इस रखरखाव का ख़र्च उठाने में मदद करता है और सारे टूल सबके लिए खुले रखता है।',
    cta: 'विकास का समर्थन करें',
    note: 'Stripe से स्वैच्छिक एकमुश्त भुगतान। बदले में कुछ अनलॉक नहीं होता: सब कुछ पहले से ही सबके लिए मुफ़्त है।',
  },
  pwaUpdate: {
    title: 'नया संस्करण तैयार है।',
    body: 'जब आपको सुविधा हो तब दोबारा लोड करें: चल रही प्रक्रिया कभी बीच में नहीं रोकी जाती।',
    reload: 'दोबारा लोड करें',
    reloading: 'दोबारा लोड हो रहा है…',
    later: 'बाद में',
  },
}

export const dict: Record<Lang, Dict> = { fr, de, it, en, es, pt, hi, ar, th, ja, uk, ko, ru, zh, pl, tr, id, nl, vi }
