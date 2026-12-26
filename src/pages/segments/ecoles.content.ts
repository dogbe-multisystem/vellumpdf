/**
 * Contenu de la page, sorti du composant pour être importable par Node.
 *
 * scripts/prerender.mjs lit ce fichier pour écrire le corps de la page dans
 * le HTML statique. Tant que ce texte vivait dans le .tsx, Node ne pouvait
 * pas l'importer (le JSX n'est pas retiré par le retrait de types), et le
 * prérendu se limitait au titre et au résumé : 160 à 190 mots par page,
 * là où les pages d'outils en servaient 400 à 800.
 */
// Imports de type uniquement : Node les retire avant d'exécuter ce fichier,
// ce qui lui évite de résoudre un .tsx qu'il ne saurait pas analyser.
import type { SegmentContent } from '../../components/SegmentPage'
import type { Lang } from '../../lib/i18n'

export const content: Record<Lang, SegmentContent> = {
  fr: {
    eyebrow: 'Pour les écoles et les enseignants',
    title: 'Les copies de vos élèves n’ont pas à quitter l’établissement.',
    intro:
      'Des outils PDF qui s’exécutent dans le navigateur du poste, sans installation et sans téléversement. Aucune donnée d’élève ne sort de la machine : il n’y a donc pas de sous-traitant à inscrire à votre registre des traitements.',
    momentsEyebrow: 'Trois obstacles connus',
    momentsTitle: 'Pourquoi les outils habituels coincent.',
    moments: [
      {
        title: 'Rien à installer sur des postes verrouillés',
        body: 'Les machines d’établissement n’acceptent pas de logiciel supplémentaire. VellumPDF est un site : un navigateur à jour suffit, sur le poste enseignant comme en salle informatique.',
      },
      {
        title: 'Des documents d’élèves, donc des données sensibles',
        body: 'Bulletins, certificats médicaux, dossiers d’inscription, évaluations : téléverser ces documents chez un prestataire constitue un traitement à documenter. Ici, le fichier ne quitte pas le poste.',
      },
      {
        title: 'Un budget qui n’a pas de ligne pour ça',
        body: 'Les outils sont gratuits et sans quota, pour tout l’établissement. Ni licence à acheter, ni renouvellement à budgéter, ni procédure d’achat à lancer.',
      },
    ],
    change: {
      heading: 'Ce que le traitement local change pour un établissement',
      body: 'Une suite PDF en ligne classique fait de votre école un exportateur de données d’élèves vers un tiers, souvent hébergé hors de Suisse. En exécutant le traitement sur le poste, VellumPDF supprime purement et simplement ce transfert : aucun destinataire, aucune conservation, aucun transfert à l’étranger. La démonstration tient en dix secondes — ouvrez l’onglet Réseau du navigateur pendant un traitement, rien ne part — et la fiche correspondante peut être versée au registre de l’établissement.',
    },
    gestesEyebrow: 'Les six gestes du quotidien',
    gestesTitle: 'Ce que fait vraiment une équipe pédagogique.',
    gestes: [
      {
        title: 'Anonymiser une copie avant correction croisée',
        body: 'Supprimez le nom de l’élève du fichier lui-même : le passage caviardé n’est plus extractible, pas simplement masqué.',
      },
      {
        title: 'Diviser par deux la facture d’impression',
        body: 'Placez deux ou quatre pages par feuille avant d’imprimer un polycopié pour toute une classe.',
      },
      {
        title: 'Assembler un dossier d’élève',
        body: 'Réunissez bulletins, attestations et correspondance en un seul document, dans l’ordre voulu.',
      },
      {
        title: 'Remettre un support dans l’ordre',
        body: 'Réordonnez ou retirez des pages avec un aperçu visuel, avant distribution ou projection.',
      },
      {
        title: 'Remplir un formulaire administratif',
        body: 'Complétez les champs d’un formulaire PDF puis verrouillez les réponses, sans réimprimer ni rescanner.',
      },
      {
        title: 'Protéger un envoi sensible',
        body: 'Chiffrez un document en AES-256 avant de l’envoyer à un parent, un thérapeute ou une autorité scolaire.',
      },
    ],
    notDo: {
      heading: 'Ce que VellumPDF ne fait pas',
      body: 'VellumPDF n’est ni un conseil juridique ni une certification, et ne remplace ni votre registre des traitements ni l’analyse de votre délégué à la protection des données. Il ne corrige pas les copies, n’héberge aucun espace partagé et ne synchronise rien entre les postes. Ce qu’il apporte est plus modeste et vérifiable : la disparition d’un sous-traitant pour les opérations courantes sur vos PDF.',
    },
    final: {
      badge: 'Pour votre établissement',
      title: 'VellumPDF Cabinet, quand il faut le prouver par écrit.',
      body: 'La licence Cabinet ajoute une attestation écrite de traitement local à verser à votre registre, une version installable sur le réseau interne de l’établissement, votre charte graphique sur l’outil et un support par écrit. Les outils, eux, restent gratuits pour les élèves comme pour les enseignants.',
      ctaPrimary: 'Voir les tarifs',
      ctaSecondary: 'Générer une fiche de traitement',
    },
    mesh: {
      pre: 'VellumPDF en détail : voyez notre',
      privacyLabel: 'page Confidentialité',
      mid: ', ou le cas des',
      otherLabel: 'étudiantes et étudiants',
    },
  },
  de: {
    eyebrow: 'Für Schulen und Lehrpersonen',
    title: 'Die Arbeiten Ihrer Schülerinnen und Schüler müssen die Schule nicht verlassen.',
    intro:
      'PDF-Werkzeuge, die im Browser des Arbeitsplatzes laufen, ohne Installation und ohne Upload. Keine Schülerdaten verlassen das Gerät: Es gibt also keinen Auftragsbearbeiter, den Sie in Ihr Bearbeitungsverzeichnis eintragen müssten.',
    momentsEyebrow: 'Drei bekannte Hürden',
    momentsTitle: 'Warum die üblichen Werkzeuge scheitern.',
    moments: [
      {
        title: 'Nichts zu installieren auf gesperrten Geräten',
        body: 'Schulgeräte lassen keine zusätzliche Software zu. VellumPDF ist eine Website: Ein aktueller Browser genügt, am Lehrerarbeitsplatz wie im Informatikzimmer.',
      },
      {
        title: 'Schülerdokumente sind sensible Daten',
        body: 'Zeugnisse, Arztzeugnisse, Anmeldedossiers, Beurteilungen: Diese Dokumente zu einem Anbieter hochzuladen ist eine dokumentationspflichtige Bearbeitung. Hier verlässt die Datei das Gerät nicht.',
      },
      {
        title: 'Ein Budget ohne Position dafür',
        body: 'Die Werkzeuge sind kostenlos und ohne Limite, für die ganze Schule. Keine Lizenz zu kaufen, keine Verlängerung zu budgetieren, kein Beschaffungsverfahren.',
      },
    ],
    change: {
      heading: 'Was lokale Verarbeitung für eine Schule ändert',
      body: 'Eine klassische Online-PDF-Suite macht aus Ihrer Schule einen Exporteur von Schülerdaten zu einem Dritten, oft ausserhalb der Schweiz gehostet. Indem die Bearbeitung auf dem Gerät stattfindet, entfällt dieser Transfer vollständig: kein Empfänger, keine Aufbewahrung, keine Bekanntgabe ins Ausland. Der Nachweis dauert zehn Sekunden — öffnen Sie während einer Bearbeitung den Netzwerk-Tab des Browsers, es geht nichts hinaus — und das entsprechende Datenblatt kann ins Verzeichnis der Schule aufgenommen werden.',
    },
    gestesEyebrow: 'Die sechs täglichen Handgriffe',
    gestesTitle: 'Was ein Kollegium wirklich tut.',
    gestes: [
      {
        title: 'Eine Arbeit vor der Zweitkorrektur anonymisieren',
        body: 'Entfernen Sie den Namen der Schülerin oder des Schülers aus der Datei selbst: Die geschwärzte Stelle ist nicht mehr extrahierbar, nicht bloss verdeckt.',
      },
      {
        title: 'Die Druckkosten halbieren',
        body: 'Legen Sie zwei oder vier Seiten auf ein Blatt, bevor Sie ein Skript für eine ganze Klasse ausdrucken.',
      },
      {
        title: 'Ein Schülerdossier zusammenstellen',
        body: 'Fassen Sie Zeugnisse, Bescheinigungen und Korrespondenz in einem einzigen Dokument zusammen, in der gewünschten Reihenfolge.',
      },
      {
        title: 'Eine Unterlage neu ordnen',
        body: 'Ordnen Sie Seiten mit einer visuellen Vorschau neu oder entfernen Sie sie, vor der Abgabe oder der Projektion.',
      },
      {
        title: 'Ein Behördenformular ausfüllen',
        body: 'Füllen Sie die Felder eines PDF-Formulars aus und sperren Sie die Antworten, ohne neu zu drucken und zu scannen.',
      },
      {
        title: 'Einen sensiblen Versand schützen',
        body: 'Verschlüsseln Sie ein Dokument mit AES-256, bevor Sie es an Eltern, eine Therapeutin oder eine Schulbehörde senden.',
      },
    ],
    notDo: {
      heading: 'Was VellumPDF nicht tut',
      body: 'VellumPDF ist weder Rechtsberatung noch eine Zertifizierung und ersetzt weder Ihr Bearbeitungsverzeichnis noch die Beurteilung Ihres Datenschutzbeauftragten. Es korrigiert keine Arbeiten, betreibt keinen gemeinsamen Ablageort und synchronisiert nichts zwischen Geräten. Was es bringt, ist bescheidener und überprüfbar: das Verschwinden eines Auftragsbearbeiters für die alltäglichen Arbeiten an Ihren PDF.',
    },
    final: {
      badge: 'Für Ihre Schule',
      title: 'VellumPDF Cabinet, wenn es schriftlich belegt sein muss.',
      body: 'Die Cabinet-Lizenz ergänzt eine schriftliche Bestätigung der lokalen Verarbeitung für Ihr Verzeichnis, eine im internen Schulnetz installierbare Version, Ihr eigenes Erscheinungsbild auf dem Werkzeug und schriftlichen Support. Die Werkzeuge selbst bleiben für Lernende wie für Lehrpersonen kostenlos.',
      ctaPrimary: 'Preise ansehen',
      ctaSecondary: 'Bearbeitungsnachweis erstellen',
    },
    mesh: {
      pre: 'VellumPDF im Detail: siehe unsere',
      privacyLabel: 'Datenschutzseite',
      mid: ', oder der Fall der',
      otherLabel: 'Studentinnen und Studenten',
    },
  },
  it: {
    eyebrow: 'Per le scuole e gli insegnanti',
    title: 'I compiti dei Suoi allievi non devono lasciare l’istituto.',
    intro:
      'Strumenti PDF che funzionano nel browser della postazione, senza installazione e senza caricamento. Nessun dato degli allievi esce dalla macchina: non c’è quindi alcun responsabile del trattamento da iscrivere nel Suo registro.',
    momentsEyebrow: 'Tre ostacoli noti',
    momentsTitle: 'Perché gli strumenti abituali si bloccano.',
    moments: [
      {
        title: 'Nulla da installare su postazioni bloccate',
        body: 'Le macchine dell’istituto non accettano software aggiuntivo. VellumPDF è un sito: basta un browser aggiornato, sulla postazione dell’insegnante come in aula informatica.',
      },
      {
        title: 'Documenti degli allievi, quindi dati sensibili',
        body: 'Pagelle, certificati medici, dossier d’iscrizione, valutazioni: caricare questi documenti presso un fornitore costituisce un trattamento da documentare. Qui il file non lascia la postazione.',
      },
      {
        title: 'Un budget che non ha una voce per questo',
        body: 'Gli strumenti sono gratuiti e senza limiti, per tutto l’istituto. Nessuna licenza da acquistare, nessun rinnovo da preventivare, nessuna procedura d’acquisto da avviare.',
      },
    ],
    change: {
      heading: 'Ciò che il trattamento locale cambia per un istituto',
      body: 'Una suite PDF online classica trasforma la Sua scuola in un esportatore di dati degli allievi verso un terzo, spesso ospitato fuori dalla Svizzera. Eseguendo il trattamento sulla postazione, VellumPDF elimina semplicemente questo trasferimento: nessun destinatario, nessuna conservazione, nessun trasferimento all’estero. La dimostrazione dura dieci secondi — apra la scheda Rete del browser durante un trattamento, non parte nulla — e la scheda corrispondente può essere inserita nel registro dell’istituto.',
    },
    gestesEyebrow: 'I sei gesti quotidiani',
    gestesTitle: 'Ciò che fa davvero un corpo docente.',
    gestes: [
      {
        title: 'Anonimizzare un compito prima della correzione incrociata',
        body: 'Elimini il nome dell’allievo dal file stesso: il passaggio oscurato non è più estraibile, non è semplicemente coperto.',
      },
      {
        title: 'Dimezzare la spesa di stampa',
        body: 'Metta due o quattro pagine per foglio prima di stampare una dispensa per un’intera classe.',
      },
      {
        title: 'Comporre un dossier di un allievo',
        body: 'Riunisca pagelle, attestazioni e corrispondenza in un unico documento, nell’ordine voluto.',
      },
      {
        title: 'Rimettere in ordine un supporto',
        body: 'Riordini o rimuova pagine con un’anteprima visiva, prima della distribuzione o della proiezione.',
      },
      {
        title: 'Compilare un modulo amministrativo',
        body: 'Completi i campi di un modulo PDF e blocchi le risposte, senza ristampare né riscansionare.',
      },
      {
        title: 'Proteggere un invio sensibile',
        body: 'Cifri un documento in AES-256 prima di inviarlo a un genitore, a un terapeuta o a un’autorità scolastica.',
      },
    ],
    notDo: {
      heading: 'Ciò che VellumPDF non fa',
      body: 'VellumPDF non è né una consulenza giuridica né una certificazione, e non sostituisce il Suo registro dei trattamenti né l’analisi del Suo responsabile della protezione dei dati. Non corregge i compiti, non ospita alcuno spazio condiviso e non sincronizza nulla tra le postazioni. Ciò che apporta è più modesto e verificabile: la scomparsa di un responsabile del trattamento per le operazioni correnti sui Suoi PDF.',
    },
    final: {
      badge: 'Per il Suo istituto',
      title: 'VellumPDF Cabinet, quando bisogna dimostrarlo per iscritto.',
      body: 'La licenza Cabinet aggiunge un’attestazione scritta di trattamento locale da inserire nel Suo registro, una versione installabile sulla rete interna dell’istituto, la Sua immagine grafica sullo strumento e un supporto scritto. Gli strumenti restano invece gratuiti per gli allievi come per gli insegnanti.',
      ctaPrimary: 'Vedere i prezzi',
      ctaSecondary: 'Generare una scheda di trattamento',
    },
    mesh: {
      pre: 'VellumPDF nel dettaglio: veda la nostra',
      privacyLabel: 'pagina Privacy',
      mid: ', oppure il caso delle',
      otherLabel: 'studentesse e degli studenti',
    },
  },
  en: {
    eyebrow: 'For schools and teachers',
    title: 'Your students’ work does not have to leave the school.',
    intro:
      'PDF tools that run in the browser on the workstation, with nothing to install and nothing to upload. No student data leaves the machine, so there is no processor to add to your record of processing activities.',
    momentsEyebrow: 'Three familiar obstacles',
    momentsTitle: 'Why the usual tools get stuck.',
    moments: [
      {
        title: 'Nothing to install on locked-down machines',
        body: 'School computers do not accept extra software. VellumPDF is a website: an up-to-date browser is enough, on the teacher’s workstation as much as in the computer room.',
      },
      {
        title: 'Student documents are sensitive data',
        body: 'Report cards, medical certificates, enrollment files, assessments: uploading these to a provider is data processing you have to document. Here, the file never leaves the workstation.',
      },
      {
        title: 'A budget with no line for this',
        body: 'The tools are free and unlimited, for the whole school. No license to buy, no renewal to budget for, no procurement process to start.',
      },
    ],
    change: {
      heading: 'What local processing changes for a school',
      body: 'A conventional online PDF suite turns your school into an exporter of student data to a third party, often hosted outside Switzerland. By running the processing on the workstation, VellumPDF removes that transfer outright: no recipient, no retention, no transfer abroad. The proof takes ten seconds — open the browser’s Network tab during a job and watch nothing leave — and the matching record can be filed in the school’s register.',
    },
    gestesEyebrow: 'The six everyday moves',
    gestesTitle: 'What a teaching team actually does.',
    gestes: [
      {
        title: 'Anonymize a paper before blind marking',
        body: 'Remove the student’s name from the file itself: the redacted passage can no longer be extracted, not merely hidden.',
      },
      {
        title: 'Halve the printing bill',
        body: 'Put two or four pages on each sheet before printing a handout for a whole class.',
      },
      {
        title: 'Assemble a student file',
        body: 'Bring report cards, certificates and correspondence together into a single document, in the order you want.',
      },
      {
        title: 'Put teaching material back in order',
        body: 'Reorder or remove pages with a visual preview, before handing out or projecting them.',
      },
      {
        title: 'Fill in an administrative form',
        body: 'Complete the fields of a PDF form and lock the answers, with no reprinting and no rescanning.',
      },
      {
        title: 'Protect a sensitive email',
        body: 'Encrypt a document with AES-256 before sending it to a parent, a therapist or a school authority.',
      },
    ],
    notDo: {
      heading: 'What VellumPDF does not do',
      body: 'VellumPDF is neither legal advice nor a certification, and it replaces neither your record of processing activities nor your data protection officer’s assessment. It does not mark papers, hosts no shared space and syncs nothing between machines. What it offers is more modest and verifiable: the removal of one processor from the routine work you do on your PDFs.',
    },
    final: {
      badge: 'For your school',
      title: 'VellumPDF Cabinet, for when it has to be proven in writing.',
      body: 'The Cabinet license adds a written confirmation of local processing to file in your register, a version installable on the school’s internal network, your own visual identity on the tool, and written support. The tools themselves stay free, for students and teachers alike.',
      ctaPrimary: 'See pricing',
      ctaSecondary: 'Generate a processing record',
    },
    mesh: {
      pre: 'VellumPDF in detail: see our',
      privacyLabel: 'privacy page',
      mid: ', or the case of',
      otherLabel: 'students',
    },
  },
  es: {
    eyebrow: 'Para escuelas y docentes',
    title: 'Los trabajos de sus alumnos no tienen que salir del centro.',
    intro:
      'Herramientas PDF que se ejecutan en el navegador del equipo, sin instalación y sin subir nada. Ningún dato de alumnos sale del equipo: por tanto, no hay ningún encargado de tratamiento que inscribir en su registro de tratamientos.',
    momentsEyebrow: 'Tres obstáculos conocidos',
    momentsTitle: 'Por qué las herramientas habituales fallan.',
    moments: [
      {
        title: 'Nada que instalar en equipos bloqueados',
        body: 'Los equipos del centro no aceptan software adicional. VellumPDF es un sitio web: basta un navegador actualizado, tanto en el puesto del docente como en la sala de informática.',
      },
      {
        title: 'Documentos de alumnos, por tanto datos sensibles',
        body: 'Boletines, certificados médicos, expedientes de inscripción, evaluaciones: subir estos documentos a un proveedor constituye un tratamiento que hay que documentar. Aquí, el archivo no sale del equipo.',
      },
      {
        title: 'Un presupuesto que no tiene partida para esto',
        body: 'Las herramientas son gratuitas y sin límite, para todo el centro. Sin licencia que comprar, sin renovación que presupuestar, sin procedimiento de compra que iniciar.',
      },
    ],
    change: {
      heading: 'Lo que cambia el procesamiento local para un centro',
      body: 'Una suite PDF en línea clásica convierte a su escuela en un exportador de datos de alumnos hacia un tercero, a menudo alojado fuera de su país. Al ejecutar el procesamiento en el equipo, VellumPDF elimina sencillamente esa transferencia: sin destinatario, sin conservación, sin transferencia al extranjero. La demostración dura diez segundos — abra la pestaña Red del navegador durante un procesamiento, no sale nada — y la ficha correspondiente puede incorporarse al registro del centro.',
    },
    gestesEyebrow: 'Las seis tareas del día a día',
    gestesTitle: 'Lo que realmente hace un equipo docente.',
    gestes: [
      {
        title: 'Anonimizar un examen antes de la corrección cruzada',
        body: 'Elimine el nombre del alumno del propio archivo: el pasaje censurado ya no puede extraerse, no solo se oculta.',
      },
      {
        title: 'Reducir a la mitad la factura de impresión',
        body: 'Ponga dos o cuatro páginas por hoja antes de imprimir un material para toda una clase.',
      },
      {
        title: 'Componer un expediente de alumno',
        body: 'Reúna boletines, certificados y correspondencia en un único documento, en el orden deseado.',
      },
      {
        title: 'Reordenar un material',
        body: 'Reordene o quite páginas con una vista previa visual, antes de distribuirlas o proyectarlas.',
      },
      {
        title: 'Rellenar un formulario administrativo',
        body: 'Complete los campos de un formulario PDF y bloquee las respuestas, sin volver a imprimir ni escanear.',
      },
      {
        title: 'Proteger un envío sensible',
        body: 'Cifre un documento en AES-256 antes de enviarlo a un padre, un terapeuta o una autoridad escolar.',
      },
    ],
    notDo: {
      heading: 'Lo que VellumPDF no hace',
      body: 'VellumPDF no es un asesoramiento jurídico ni una certificación, y no sustituye ni su registro de tratamientos ni el análisis de su delegado de protección de datos. No corrige exámenes, no aloja ningún espacio compartido y no sincroniza nada entre los equipos. Lo que aporta es más modesto y verificable: la desaparición de un encargado de tratamiento para las operaciones habituales sobre sus PDF.',
    },
    final: {
      badge: 'Para su centro',
      title: 'VellumPDF Cabinet, cuando hay que demostrarlo por escrito.',
      body: 'La licencia Cabinet añade un certificado escrito de procesamiento local para incorporar a su registro, una versión instalable en la red interna del centro, su identidad gráfica en la herramienta y soporte por escrito. Las herramientas, por su parte, siguen siendo gratuitas tanto para alumnos como para docentes.',
      ctaPrimary: 'Ver las tarifas',
      ctaSecondary: 'Generar una ficha de tratamiento',
    },
    mesh: {
      pre: 'VellumPDF en detalle: vea nuestra',
      privacyLabel: 'página de Privacidad',
      mid: ', o el caso de los',
      otherLabel: 'estudiantes',
    },
  },
  pt: {
    eyebrow: 'Para escolas e professores',
    title: 'Os trabalhos dos seus alunos não precisam sair da escola.',
    intro:
      'Ferramentas PDF que rodam no navegador do computador, sem instalação e sem enviar nada. Nenhum dado de aluno sai do computador: portanto, não há nenhum operador a registrar no seu registro de tratamentos.',
    momentsEyebrow: 'Três obstáculos conhecidos',
    momentsTitle: 'Por que as ferramentas comuns falham.',
    moments: [
      {
        title: 'Nada a instalar em computadores bloqueados',
        body: 'Os computadores da escola não aceitam software adicional. O VellumPDF é um site: basta um navegador atualizado, tanto no computador do professor quanto no laboratório de informática.',
      },
      {
        title: 'Documentos de alunos, portanto dados sensíveis',
        body: 'Boletins, atestados médicos, fichas de matrícula, avaliações: enviar esses documentos a um fornecedor constitui um tratamento a documentar. Aqui, o arquivo não sai do computador.',
      },
      {
        title: 'Um orçamento que não tem rubrica para isso',
        body: 'As ferramentas são gratuitas e sem limite, para toda a escola. Sem licença a comprar, sem renovação a prever, sem processo de compra a abrir.',
      },
    ],
    change: {
      heading: 'O que o processamento local muda para uma escola',
      body: 'Uma suíte de PDF on-line clássica transforma a sua escola em exportadora de dados de alunos para um terceiro, muitas vezes hospedado fora do seu país. Ao executar o processamento no computador, o VellumPDF simplesmente elimina essa transferência: sem destinatário, sem armazenamento, sem transferência para o exterior. A demonstração leva dez segundos — abra a aba Rede do navegador durante um processamento, nada sai — e a ficha correspondente pode ser incluída no registro da escola.',
    },
    gestesEyebrow: 'As seis tarefas do dia a dia',
    gestesTitle: 'O que uma equipe de professores realmente faz.',
    gestes: [
      {
        title: 'Anonimizar uma prova antes da correção cruzada',
        body: 'Remova o nome do aluno do próprio arquivo: o trecho ocultado não pode mais ser extraído, não é apenas escondido.',
      },
      {
        title: 'Reduzir pela metade a conta de impressão',
        body: 'Coloque duas ou quatro páginas por folha antes de imprimir um material para uma turma inteira.',
      },
      {
        title: 'Montar a pasta de um aluno',
        body: 'Reúna boletins, atestados e correspondências em um único documento, na ordem desejada.',
      },
      {
        title: 'Reorganizar um material',
        body: 'Reordene ou remova páginas com uma pré-visualização, antes de distribuí-las ou projetá-las.',
      },
      {
        title: 'Preencher um formulário administrativo',
        body: 'Preencha os campos de um formulário PDF e bloqueie as respostas, sem reimprimir nem digitalizar de novo.',
      },
      {
        title: 'Proteger um envio sensível',
        body: 'Criptografe um documento em AES-256 antes de enviá-lo a um responsável, a um terapeuta ou a uma autoridade escolar.',
      },
    ],
    notDo: {
      heading: 'O que o VellumPDF não faz',
      body: 'O VellumPDF não é uma consultoria jurídica nem uma certificação, e não substitui nem o seu registro de tratamentos nem a análise do seu encarregado de proteção de dados. Ele não corrige provas, não hospeda nenhum espaço compartilhado e não sincroniza nada entre os computadores. O que ele traz é mais modesto e verificável: o desaparecimento de um operador para as operações comuns com os seus PDF.',
    },
    final: {
      badge: 'Para a sua escola',
      title: 'VellumPDF Cabinet, quando é preciso comprovar por escrito.',
      body: 'A licença Cabinet acrescenta uma declaração escrita de processamento local para incluir no seu registro, uma versão instalável na rede interna da escola, a sua identidade visual na ferramenta e suporte por escrito. As ferramentas, por sua vez, continuam gratuitas para alunos e professores.',
      ctaPrimary: 'Ver os preços',
      ctaSecondary: 'Gerar um registro de tratamento',
    },
    mesh: {
      pre: 'O VellumPDF em detalhe: veja a nossa',
      privacyLabel: 'página de Privacidade',
      mid: ', ou o caso dos',
      otherLabel: 'estudantes',
    },
  },
  hi: {
    eyebrow: 'स्कूलों और शिक्षकों के लिए',
    title: 'आपके विद्यार्थियों की कॉपियों को संस्था से बाहर जाने की ज़रूरत नहीं।',
    intro:
      'ऐसे PDF टूल जो कंप्यूटर के ब्राउज़र में चलते हैं, बिना इंस्टॉलेशन और बिना अपलोड के। किसी विद्यार्थी का कोई डेटा मशीन से बाहर नहीं जाता: इसलिए आपके प्रोसेसिंग रजिस्टर में दर्ज करने के लिए कोई उप-ठेकेदार ही नहीं है।',
    momentsEyebrow: 'तीन जानी-पहचानी बाधाएँ',
    momentsTitle: 'आम टूल क्यों अटकते हैं।',
    moments: [
      {
        title: 'ताले वाले कंप्यूटरों पर कुछ इंस्टॉल नहीं करना',
        body: 'संस्था की मशीनें कोई अतिरिक्त सॉफ़्टवेयर स्वीकार नहीं करतीं। VellumPDF एक साइट है: एक अद्यतन ब्राउज़र काफ़ी है, शिक्षक के कंप्यूटर पर भी और कंप्यूटर कक्ष में भी।',
      },
      {
        title: 'विद्यार्थियों के दस्तावेज़, यानी संवेदनशील डेटा',
        body: 'रिपोर्ट कार्ड, चिकित्सा प्रमाण पत्र, नामांकन फ़ाइलें, मूल्यांकन: इन दस्तावेज़ों को किसी सेवा-प्रदाता के यहाँ अपलोड करना एक ऐसी प्रोसेसिंग है जिसे दर्ज करना पड़ता है। यहाँ फ़ाइल कंप्यूटर से बाहर नहीं जाती।',
      },
      {
        title: 'एक बजट जिसमें इसके लिए कोई मद नहीं',
        body: 'टूल मुफ़्त हैं और पूरी संस्था के लिए बिना सीमा के हैं। न कोई लाइसेंस खरीदना, न कोई नवीनीकरण बजट में डालना, न कोई ख़रीद प्रक्रिया शुरू करनी।',
      },
    ],
    change: {
      heading: 'स्थानीय प्रोसेसिंग किसी संस्था के लिए क्या बदलती है',
      body: 'सामान्य ऑनलाइन PDF सूट आपके स्कूल को विद्यार्थियों के डेटा का एक तीसरे पक्ष को निर्यातक बना देता है, जो अक्सर स्विट्ज़रलैंड के बाहर होस्ट होता है। प्रोसेसिंग को कंप्यूटर पर चलाकर, VellumPDF इस ट्रांसफ़र को सीधे खत्म कर देता है: कोई प्राप्तकर्ता नहीं, कोई भंडारण नहीं, विदेश में कोई ट्रांसफ़र नहीं। डेमो दस सेकंड में हो जाता है — प्रोसेसिंग के दौरान ब्राउज़र का नेटवर्क टैब खोलें, कुछ नहीं जाता — और संबंधित पत्र संस्था के रजिस्टर में जोड़ा जा सकता है।',
    },
    gestesEyebrow: 'रोज़मर्रा के छह काम',
    gestesTitle: 'एक शैक्षिक टीम सचमुच क्या करती है।',
    gestes: [
      {
        title: 'आपसी जाँच से पहले कॉपी को गुमनाम करना',
        body: 'फ़ाइल से ही विद्यार्थी का नाम हटाएँ: रिडैक्ट किया गया अंश निकाला नहीं जा सकता, सिर्फ़ छिपा नहीं होता।',
      },
      {
        title: 'प्रिंट का बिल आधा करना',
        body: 'किसी पूरी कक्षा के हैंडआउट का प्रिंट लेने से पहले प्रति शीट दो या चार पृष्ठ रखें।',
      },
      {
        title: 'विद्यार्थी की फ़ाइल जोड़ना',
        body: 'रिपोर्ट कार्ड, प्रमाण पत्र और पत्राचार को एक ही दस्तावेज़ में, मनचाहे क्रम में इकट्ठा करें।',
      },
      {
        title: 'किसी सामग्री को क्रम में लाना',
        body: 'बाँटने या प्रोजेक्ट करने से पहले दृश्य प्रीव्यू के साथ पृष्ठों का क्रम बदलें या उन्हें हटाएँ।',
      },
      {
        title: 'प्रशासनिक फ़ॉर्म भरना',
        body: 'PDF फ़ॉर्म के फ़ील्ड भरें और फिर उत्तर लॉक करें, बिना दोबारा प्रिंट या स्कैन किए।',
      },
      {
        title: 'संवेदनशील भेजी जाने वाली चीज़ सुरक्षित करना',
        body: 'किसी अभिभावक, चिकित्सक या शैक्षिक प्राधिकरण को भेजने से पहले दस्तावेज़ को AES-256 में एन्क्रिप्ट करें।',
      },
    ],
    notDo: {
      heading: 'VellumPDF क्या नहीं करता',
      body: 'VellumPDF न क़ानूनी सलाह है न प्रमाणन, और न आपके प्रोसेसिंग रजिस्टर की जगह लेता है न आपके डेटा संरक्षण अधिकारी के विश्लेषण की। वह कॉपियाँ नहीं जाँचता, कोई साझा जगह होस्ट नहीं करता और कंप्यूटरों के बीच कुछ सिंक नहीं करता। वह जो देता है वह ज़्यादा विनम्र और जाँचने योग्य है: आपकी PDF पर रोज़मर्रा की क्रियाओं के लिए एक उप-ठेकेदार का न रहना।',
    },
    final: {
      badge: 'आपकी संस्था के लिए',
      title: 'VellumPDF Cabinet, जब उसे लिखित में साबित करना हो।',
      body: 'Cabinet लाइसेंस में आपके रजिस्टर में जोड़ने के लिए स्थानीय प्रोसेसिंग का लिखित सत्यापन पत्र, संस्था के आंतरिक नेटवर्क पर इंस्टॉल होने वाला संस्करण, टूल पर आपकी ग्राफ़िक पहचान और लिखित सहायता जुड़ती है। टूल खुद विद्यार्थियों और शिक्षकों, दोनों के लिए मुफ़्त रहते हैं।',
      ctaPrimary: 'कीमतें देखें',
      ctaSecondary: 'प्रोसेसिंग पत्र बनाएँ',
    },
    mesh: {
      pre: 'VellumPDF विस्तार से: देखें हमारा',
      privacyLabel: 'गोपनीयता पृष्ठ',
      mid: ', या',
      otherLabel: 'छात्र-छात्राओं का मामला',
    },
  },
  ar: {
    eyebrow: 'للمدارس والمعلمين',
    title: 'أوراق تلاميذك لا يلزم أن تغادر المؤسسة.',
    intro:
      'أدوات PDF تعمل في متصفح الجهاز، بلا تثبيت وبلا رفع. ولا تخرج أي بيانات عن تلميذ من الجهاز: فلا يوجد متعاقد من الباطن يلزم إدراجه في سجل معالجاتك.',
    momentsEyebrow: 'ثلاث عقبات معروفة',
    momentsTitle: 'لماذا تتعثر الأدوات المعتادة.',
    moments: [
      {
        title: 'لا شيء للتثبيت على أجهزة مقفلة',
        body: 'لا تقبل أجهزة المؤسسة برنامجًا إضافيًا. وVellumPDF موقع: يكفي متصفح محدّث، على جهاز المعلم كما في قاعة الحاسوب.',
      },
      {
        title: 'مستندات تلاميذ، أي بيانات حساسة',
        body: 'الشهادات المدرسية، والشهادات الطبية، وملفات التسجيل، والتقييمات: رفع هذه المستندات لدى مزوّد خدمة يُعدّ معالجة يجب توثيقها. أما هنا فلا يغادر الملف الجهاز.',
      },
      {
        title: 'ميزانية بلا بند لذلك',
        body: 'الأدوات مجانية وبلا حصص، للمؤسسة كلها. لا ترخيص يُشترى، ولا تجديد يُدرج في الميزانية، ولا إجراء شراء يُطلق.',
      },
    ],
    change: {
      heading: 'ما تغيّره المعالجة المحلية لمؤسسة',
      body: 'تجعل حزمة PDF تقليدية عبر الإنترنت من مدرستك مصدِّرة لبيانات التلاميذ إلى طرف ثالث، غالبًا ما يُستضاف خارج سويسرا. وبتنفيذ المعالجة على الجهاز، يزيل VellumPDF هذا النقل ببساطة: لا مستلم، ولا حفظ، ولا نقل إلى الخارج. والبرهان يقتضي عشر ثوانٍ — افتح علامة تبويب الشبكة في المتصفح أثناء المعالجة، فلا يخرج شيء — ويمكن ضم الورقة المقابلة إلى سجل المؤسسة.',
    },
    gestesEyebrow: 'العمليات الست اليومية',
    gestesTitle: 'ما يفعله فريق تربوي فعلًا.',
    gestes: [
      {
        title: 'إخفاء هوية ورقة قبل التصحيح المتقاطع',
        body: 'احذف اسم التلميذ من الملف نفسه: فالمقطع المسوَّد لم يعد قابلًا للاستخراج، ولا يكتفى بإخفائه.',
      },
      {
        title: 'تقسيم فاتورة الطباعة إلى النصف',
        body: 'ضع صفحتين أو أربعًا في الورقة قبل طباعة مذكرة لفصل كامل.',
      },
      {
        title: 'تجميع ملف تلميذ',
        body: 'اجمع الشهادات المدرسية والإفادات والمراسلات في مستند واحد، بالترتيب المطلوب.',
      },
      {
        title: 'إعادة ترتيب مادة تعليمية',
        body: 'أعد ترتيب الصفحات أو احذف بعضها بمعاينة مرئية، قبل التوزيع أو العرض.',
      },
      {
        title: 'تعبئة نموذج إداري',
        body: 'أكمل حقول نموذج PDF ثم أقفل الإجابات، دون إعادة طباعة ولا إعادة مسح.',
      },
      {
        title: 'حماية إرسال حساس',
        body: 'شفّر مستندًا بمعيار AES-256 قبل إرساله إلى ولي أمر أو معالج أو جهة تعليمية.',
      },
    ],
    notDo: {
      heading: 'ما لا يفعله VellumPDF',
      body: 'VellumPDF ليس مشورة قانونية ولا شهادة، ولا يحل محل سجل معالجاتك ولا تحليل مفوّض حماية البيانات لديك. ولا يصحح الأوراق، ولا يستضيف أي مساحة مشتركة، ولا يزامن شيئًا بين الأجهزة. وما يقدّمه أكثر تواضعًا وقابلية للتحقق: اختفاء متعاقد من الباطن في العمليات الجارية على ملفات PDF لديك.',
    },
    final: {
      badge: 'لمؤسستك',
      title: 'VellumPDF Cabinet، حين يلزم إثبات ذلك كتابةً.',
      body: 'يضيف ترخيص Cabinet شهادة مكتوبة بالمعالجة المحلية تُضم إلى سجلك، ونسخة قابلة للتثبيت على الشبكة الداخلية للمؤسسة، وهويتك البصرية على الأداة، ودعمًا مكتوبًا. أما الأدوات فتبقى مجانية للتلاميذ كما للمعلمين.',
      ctaPrimary: 'عرض الأسعار',
      ctaSecondary: 'إنشاء ورقة معالجة',
    },
    mesh: {
      pre: 'VellumPDF بالتفصيل: راجع',
      privacyLabel: 'صفحة الخصوصية',
      mid: '، أو حالة',
      otherLabel: 'الطالبات والطلاب',
    },
  },
  th: {
    eyebrow: 'สำหรับโรงเรียนและครู',
    title: 'งานของนักเรียนไม่จำเป็นต้องออกจากโรงเรียน',
    intro:
      'เครื่องมือ PDF ที่ทำงานในเบราว์เซอร์ของเครื่อง โดยไม่ต้องติดตั้งและไม่ต้องอัปโหลด ไม่มีข้อมูลนักเรียนออกจากเครื่อง จึงไม่มีผู้ประมวลผลข้อมูลช่วงที่ต้องลงทะเบียนในทะเบียนการประมวลผลของคุณ',
    momentsEyebrow: 'สามอุปสรรคที่รู้จักกันดี',
    momentsTitle: 'ทำไมเครื่องมือทั่วไปจึงติดขัด',
    moments: [
      {
        title: 'ไม่ต้องติดตั้งอะไรบนเครื่องที่ถูกล็อก',
        body: 'เครื่องของสถานศึกษาไม่รับซอฟต์แวร์เพิ่มเติม VellumPDF เป็นเว็บไซต์ เพียงมีเบราว์เซอร์เวอร์ชันล่าสุดก็พอ ทั้งบนเครื่องของครูและในห้องคอมพิวเตอร์',
      },
      {
        title: 'เอกสารของนักเรียน จึงเป็นข้อมูลที่ละเอียดอ่อน',
        body: 'ใบรายงานผล ใบรับรองแพทย์ แฟ้มลงทะเบียน การประเมินผล การอัปโหลดเอกสารเหล่านี้ไปยังผู้ให้บริการเป็นการประมวลผลที่ต้องบันทึก ที่นี่ ไฟล์ไม่ออกจากเครื่อง',
      },
      {
        title: 'งบประมาณที่ไม่มีบรรทัดสำหรับเรื่องนี้',
        body: 'เครื่องมือฟรีและไม่มีโควตา สำหรับทั้งสถานศึกษา ไม่ต้องซื้อใบอนุญาต ไม่ต้องตั้งงบต่ออายุ และไม่ต้องเริ่มขั้นตอนจัดซื้อ',
      },
    ],
    change: {
      heading: 'สิ่งที่การประมวลผลในเครื่องเปลี่ยนสำหรับสถานศึกษา',
      body: 'ชุดเครื่องมือ PDF ออนไลน์แบบทั่วไปทำให้โรงเรียนของคุณเป็นผู้ส่งข้อมูลนักเรียนออกไปให้บุคคลที่สาม ซึ่งมักโฮสต์อยู่นอกสวิตเซอร์แลนด์ เมื่อประมวลผลบนเครื่อง VellumPDF ตัดการโอนนี้ออกไปอย่างสิ้นเชิง ไม่มีผู้รับ ไม่มีการเก็บรักษา ไม่มีการโอนไปต่างประเทศ การสาธิตใช้เวลาสิบวินาที เปิดแท็บ Network ของเบราว์เซอร์ขณะประมวลผล จะไม่มีสิ่งใดออกไป และเอกสารที่เกี่ยวข้องนำไปเก็บในทะเบียนของสถานศึกษาได้',
    },
    gestesEyebrow: 'หกงานที่ทำทุกวัน',
    gestesTitle: 'สิ่งที่ทีมครูทำจริง ๆ',
    gestes: [
      {
        title: 'ทำให้งานของนักเรียนไม่ระบุตัวตนก่อนตรวจไขว้',
        body: 'ลบชื่อนักเรียนออกจากตัวไฟล์เอง ข้อความที่ปกปิดจะดึงออกไม่ได้อีก ไม่ใช่เพียงถูกซ่อน',
      },
      {
        title: 'ลดค่าพิมพ์ลงครึ่งหนึ่ง',
        body: 'วางสองหรือสี่หน้าต่อแผ่นก่อนพิมพ์เอกสารเรียนให้ทั้งห้อง',
      },
      {
        title: 'ประกอบแฟ้มนักเรียน',
        body: 'รวมใบรายงานผล หนังสือรับรอง และจดหมายโต้ตอบเป็นเอกสารเดียว ตามลำดับที่ต้องการ',
      },
      {
        title: 'จัดสื่อการสอนให้เข้าที่',
        body: 'เรียงลำดับใหม่หรือนำหน้าออกพร้อมตัวอย่างภาพ ก่อนแจกหรือฉาย',
      },
      {
        title: 'กรอกแบบฟอร์มทางธุรการ',
        body: 'กรอกช่องของแบบฟอร์ม PDF แล้วล็อกคำตอบ โดยไม่ต้องพิมพ์ใหม่หรือสแกนใหม่',
      },
      {
        title: 'ป้องกันการส่งเอกสารที่ละเอียดอ่อน',
        body: 'เข้ารหัสเอกสารด้วย AES-256 ก่อนส่งให้ผู้ปกครอง นักบำบัด หรือหน่วยงานทางการศึกษา',
      },
    ],
    notDo: {
      heading: 'สิ่งที่ VellumPDF ไม่ทำ',
      body: 'VellumPDF ไม่ใช่คำปรึกษาทางกฎหมายหรือการรับรอง และไม่ได้มาแทนทะเบียนการประมวลผลของคุณหรือการวิเคราะห์ของเจ้าหน้าที่คุ้มครองข้อมูลของคุณ ไม่ตรวจงานของนักเรียน ไม่โฮสต์พื้นที่ร่วม และไม่ซิงก์สิ่งใดระหว่างเครื่อง สิ่งที่ให้เรียบง่ายและตรวจสอบได้มากกว่า คือการไม่ต้องมีผู้ประมวลผลข้อมูลช่วงสำหรับการดำเนินการทั่วไปกับ PDF ของคุณ',
    },
    final: {
      badge: 'สำหรับสถานศึกษาของคุณ',
      title: 'VellumPDF Cabinet เมื่อต้องพิสูจน์เป็นลายลักษณ์อักษร',
      body: 'ใบอนุญาต Cabinet เพิ่มใบรับรองเป็นลายลักษณ์อักษรว่าประมวลผลในเครื่องสำหรับนำไปเก็บในทะเบียนของคุณ เวอร์ชันที่ติดตั้งบนเครือข่ายภายในของสถานศึกษา อัตลักษณ์ภาพของคุณบนเครื่องมือ และการสนับสนุนเป็นลายลักษณ์อักษร ส่วนเครื่องมือยังคงฟรีสำหรับทั้งนักเรียนและครู',
      ctaPrimary: 'ดูราคา',
      ctaSecondary: 'สร้างเอกสารบันทึกการประมวลผล',
    },
    mesh: {
      pre: 'VellumPDF โดยละเอียด: ดู',
      privacyLabel: 'หน้าความเป็นส่วนตัว',
      mid: ' ของเรา หรือกรณีของ',
      otherLabel: 'นักศึกษา',
    },
  },
  ja: {
    eyebrow: '学校と教員のために',
    title: '生徒の課題は、学校の外に出る必要がありません。',
    intro:
      'パソコンのブラウザー上で動くPDFツールです。インストールは不要で、何も送信しません。生徒のデータは、パソコンの外に出ません。したがって、処理記録に記載すべき委託先も、ありません。',
    momentsEyebrow: 'よく知られた3つの壁',
    momentsTitle: '一般的なツールがうまくいかない理由。',
    moments: [
      {
        title: 'ロックされたパソコンに、インストールするものはありません',
        body: '学校のパソコンには、追加のソフトを入れられません。VellumPDFはウェブサイトです。最新のブラウザーさえあれば、教員のパソコンでも、情報教室でも使えます。',
      },
      {
        title: '生徒の書類は、すなわち機密性の高いデータです',
        body: '成績表、診断書、入学の登録票、評価。これらの書類を事業者に送ることは、記録すべき処理にあたります。ここでは、ファイルはパソコンの外に出ません。',
      },
      {
        title: 'そのための項目が、予算にありません',
        body: 'ツールは無料で、学校全体で、利用に制限もありません。購入するライセンスも、予定すべき更新も、開くべき調達手続きもありません。',
      },
    ],
    change: {
      heading: 'ローカル処理が、学校にもたらす変化',
      body: '一般的なオンラインのPDFサービスは、学校を、生徒のデータを第三者に（しばしば国外でホスティングされている先に）送り出す存在にしてしまいます。VellumPDFは、処理をパソコン上で実行することで、その移転そのものをなくします。受領者も、保管も、国外への移転もありません。確認には10秒かかります。処理の最中にブラウザーのネットワークのタブを開いてみてください。何も出ていきません。対応する資料は、学校の記録に含めることができます。',
    },
    gestesEyebrow: '日常の6つの作業',
    gestesTitle: '教員チームが、実際に行うこと。',
    gestes: [
      {
        title: '相互採点の前に、答案を匿名にする',
        body: '生徒の名前を、ファイルそのものから取り除きます。墨消ししたところは、もう抽出できません。隠れているだけではないのです。',
      },
      {
        title: '印刷代を半分にする',
        body: 'クラス全員分の教材を印刷する前に、1枚に2ページまたは4ページを割り付けます。',
      },
      {
        title: '生徒1人分のファイルを作る',
        body: '成績表、診断書、書簡を、希望する順序で、1つのドキュメントにまとめます。',
      },
      {
        title: '教材を組み替える',
        body: '配布や投影の前に、プレビューを見ながら、ページを並べ替えたり取り除いたりします。',
      },
      {
        title: '事務書類のフォームに記入する',
        body: 'PDFフォームの項目に入力し、回答をロックします。再印刷も、再スキャンも不要です。',
      },
      {
        title: '機密性の高い送付を保護する',
        body: '保護者、セラピスト、学校の当局に送る前に、ドキュメントをAES-256で暗号化します。',
      },
    ],
    notDo: {
      heading: 'VellumPDFにできないこと',
      body: 'VellumPDFは、法律の助言でも、認証でもありません。処理記録や、データ保護責任者による分析の代わりにもなりません。答案の採点も、共有スペースのホスティングも、パソコン間の同期もしません。提供するのは、もっと控えめで、確認できることです。PDFを使った日常的な作業について、委託先が1つなくなる、ということです。',
    },
    final: {
      badge: '学校のために',
      title: '書面での証明が必要なときは、VellumPDF Cabinet。',
      body: 'Cabinetライセンスには、記録に含められる、ローカル処理の書面による宣言書、学校の社内ネットワークにインストールできる版、ツールに反映できる学校のビジュアルアイデンティティ、書面でのサポートが加わります。ツールそのものは、生徒と教員にとって、これまでどおり無料です。',
      ctaPrimary: '料金を見る',
      ctaSecondary: '処理記録の資料を作成',
    },
    mesh: {
      pre: 'VellumPDFについて詳しくは、',
      privacyLabel: 'プライバシーのページ',
      mid: 'または',
      otherLabel: '学生向けのページ',
    },
  },
  uk: {
    eyebrow: 'Для шкіл і вчителів',
    title: 'Роботи Ваших учнів не мусять залишати школу.',
    intro:
      'PDF-інструменти, що працюють у браузері компʼютера, без встановлення та без надсилання. Жодні дані учнів не залишають компʼютера: отже, у Вашому реєстрі обробки даних немає жодного оператора, якого треба було б вказати.',
    momentsEyebrow: 'Три відомі перешкоди',
    momentsTitle: 'Чому звичайні інструменти не справляються.',
    moments: [
      {
        title: 'Нічого встановлювати на заблокованих компʼютерах',
        body: 'Шкільні компʼютери не приймають додаткового програмного забезпечення. VellumPDF — це сайт: достатньо оновленого браузера, і на компʼютері вчителя, і в компʼютерному класі.',
      },
      {
        title: 'Документи учнів, а отже, чутливі дані',
        body: 'Табелі, медичні довідки, анкети зарахування, оцінювання: надсилання цих документів постачальникові є обробкою, яку треба задокументувати. Тут файл не залишає компʼютера.',
      },
      {
        title: 'Бюджет, у якому для цього немає статті',
        body: 'Інструменти безкоштовні й без обмежень, для всієї школи. Без ліцензії, яку треба купувати, без поновлення, яке треба передбачати, без закупівельної процедури, яку треба відкривати.',
      },
    ],
    change: {
      heading: 'Що локальна обробка змінює для школи',
      body: 'Класичний онлайн-набір PDF-інструментів робить із Вашої школи експортера даних учнів до третьої сторони, часто розміщеної за межами Вашої країни. Виконуючи обробку на компʼютері, VellumPDF просто усуває це передавання: без одержувача, без зберігання, без передавання за кордон. Демонстрація триває десять секунд (відкрийте вкладку «Мережа» браузера під час обробки: нічого не виходить), а відповідну довідку можна додати до реєстру школи.',
    },
    gestesEyebrow: 'Шість щоденних завдань',
    gestesTitle: 'Що насправді робить колектив учителів.',
    gestes: [
      {
        title: 'Анонімізувати контрольну роботу перед перехресною перевіркою',
        body: 'Видаліть імʼя учня із самого файлу: приховану ділянку вже не можна витягти, її не просто закрито.',
      },
      {
        title: 'Скоротити рахунок за друк удвічі',
        body: 'Розмістіть дві чи чотири сторінки на аркуші перед друком матеріалу для цілого класу.',
      },
      {
        title: 'Зібрати папку учня',
        body: 'Обʼєднайте табелі, довідки й листування в один документ, у бажаному порядку.',
      },
      {
        title: 'Переупорядкувати навчальний матеріал',
        body: 'Змініть порядок чи видаліть сторінки з попереднім переглядом, перш ніж їх роздавати чи проєктувати.',
      },
      {
        title: 'Заповнити адміністративну форму',
        body: 'Заповніть поля PDF-форми та заблокуйте відповіді, без повторного друку чи сканування.',
      },
      {
        title: 'Захистити чутливе відправлення',
        body: 'Зашифруйте документ в AES-256, перш ніж надсилати його батькам, терапевтові чи шкільній владі.',
      },
    ],
    notDo: {
      heading: 'Чого VellumPDF не робить',
      body: 'VellumPDF не є ні юридичною консультацією, ні сертифікацією, і не замінює ні Ваш реєстр обробки даних, ні аналіз Вашого відповідального за захист даних. Він не перевіряє контрольні роботи, не розміщує жодного спільного простору й нічого не синхронізує між компʼютерами. Те, що він дає, скромніше й піддається перевірці: зникнення оператора для щоденних операцій із Вашими PDF.',
    },
    final: {
      badge: 'Для Вашої школи',
      title: 'VellumPDF Cabinet, коли потрібно підтвердити письмово.',
      body: 'Ліцензія Cabinet додає письмову довідку про локальну обробку для Вашого реєстру, версію для встановлення у внутрішній мережі школи, Вашу візуальну ідентичність в інструменті та письмову підтримку. Самі інструменти, зі свого боку, залишаються безкоштовними для учнів і вчителів.',
      ctaPrimary: 'Переглянути ціни',
      ctaSecondary: 'Створити довідку про обробку даних',
    },
    mesh: {
      pre: 'VellumPDF докладно: перегляньте нашу',
      privacyLabel: 'сторінку конфіденційності',
      mid: ', або випадок',
      otherLabel: 'студентів',
    },
  },
  ko: {
    eyebrow: '학교와 교사를 위해',
    title: '학생들의 과제가 학교 밖으로 나갈 필요는 없습니다.',
    intro:
      '컴퓨터의 브라우저에서 실행되는 PDF 도구이며, 설치도, 전송도 필요 없습니다. 학생 데이터가 컴퓨터 밖으로 나가지 않으므로 처리 기록부에 등록해야 할 수탁자가 없습니다.',
    momentsEyebrow: '알려진 세 가지 장애물',
    momentsTitle: '일반 도구가 실패하는 이유.',
    moments: [
      {
        title: '잠긴 컴퓨터에는 설치할 것이 없습니다',
        body: '학교 컴퓨터는 추가 소프트웨어를 허용하지 않습니다. VellumPDF는 웹사이트이므로 교사의 컴퓨터에서도, 컴퓨터실에서도 최신 브라우저만 있으면 됩니다.',
      },
      {
        title: '학생 문서는 곧 민감한 데이터입니다',
        body: '성적표, 진단서, 등록 서류, 평가서: 이런 문서를 공급업체에 보내는 것은 기록해야 할 처리 행위입니다. 여기서는 파일이 컴퓨터를 떠나지 않습니다.',
      },
      {
        title: '이를 위한 항목이 없는 예산',
        body: '도구는 학교 전체가 무료로, 제한 없이 사용할 수 있습니다. 구매할 라이선스도, 갱신 일정도, 열어야 할 구매 절차도 없습니다.',
      },
    ],
    change: {
      heading: '로컬 처리가 학교에 가져오는 변화',
      body: '일반적인 온라인 PDF 도구는 학교를 학생 데이터를 제3자에게 내보내는 곳으로 만들며, 그 제3자는 종종 해외에 호스팅되어 있습니다. VellumPDF는 처리를 컴퓨터에서 실행함으로써 이러한 전송을 아예 없앱니다: 수신자도, 저장도, 해외 이전도 없습니다. 시연에는 10초면 됩니다. 처리하는 동안 브라우저의 네트워크 탭을 열어 보세요. 아무것도 나가지 않습니다. 이에 해당하는 확인서는 학교의 기록부에 포함할 수 있습니다.',
    },
    gestesEyebrow: '일상의 여섯 가지 작업',
    gestesTitle: '교사 팀이 실제로 하는 일.',
    gestes: [
      {
        title: '교차 채점 전에 시험지 익명화하기',
        body: '파일에서 학생의 이름을 직접 제거하세요. 가려진 부분은 더 이상 추출할 수 없으며, 단순히 숨겨진 것이 아닙니다.',
      },
      {
        title: '인쇄 비용 절반으로 줄이기',
        body: '학급 전체를 위한 자료를 인쇄하기 전에 한 장에 두 페이지 또는 네 페이지를 배치하세요.',
      },
      {
        title: '학생 서류철 만들기',
        body: '성적표, 증명서, 서신을 원하는 순서대로 하나의 문서로 모으세요.',
      },
      {
        title: '자료 재구성하기',
        body: '배포하거나 투사하기 전에 미리보기를 보면서 페이지 순서를 바꾸거나 제거하세요.',
      },
      {
        title: '행정 양식 작성하기',
        body: '다시 인쇄하거나 다시 스캔하지 않고 PDF 양식의 필드를 채우고 답변을 고정하세요.',
      },
      {
        title: '민감한 전송 보호하기',
        body: '보호자, 치료사 또는 교육 당국에 보내기 전에 문서를 AES-256으로 암호화하세요.',
      },
    ],
    notDo: {
      heading: 'VellumPDF가 하지 않는 일',
      body: 'VellumPDF는 법률 자문도 인증도 아니며, 처리 기록부나 개인정보 보호 담당자의 분석을 대신하지 않습니다. 시험을 채점하지 않고, 공유 공간을 호스팅하지 않으며, 컴퓨터 사이에 아무것도 동기화하지 않습니다. 이 도구가 가져오는 것은 더 소박하고 확인할 수 있는 것입니다: PDF를 다루는 일상적인 작업에서 수탁자가 사라진다는 점입니다.',
    },
    final: {
      badge: '학교를 위해',
      title: '서면으로 입증해야 할 때는 VellumPDF Cabinet.',
      body: 'Cabinet 라이선스는 기록부에 넣을 수 있는 로컬 처리 서면 확인서, 학교 내부 네트워크에 설치하는 버전, 도구에 적용되는 학교의 시각적 정체성, 서면 지원을 더해 줍니다. 도구 자체는 학생과 교사에게 계속 무료입니다.',
      ctaPrimary: '요금 보기',
      ctaSecondary: '처리 기록 확인서 만들기',
    },
    mesh: {
      pre: 'VellumPDF 자세히 보기:',
      privacyLabel: '개인정보 보호 페이지',
      mid: '또는 사례:',
      otherLabel: '학생',
    },
  },
  ru: {
    eyebrow: 'Для школ и преподавателей',
    title: 'Работы ваших учеников не должны покидать учебное заведение.',
    intro:
      'Инструменты для PDF, которые работают в браузере компьютера, без установки и без загрузки на сервер. Никакие данные учеников не покидают машину, поэтому не нужно вносить в ваш реестр обработки данных никакого субподрядчика.',
    momentsEyebrow: 'Три известных препятствия',
    momentsTitle: 'Почему привычные инструменты не справляются.',
    moments: [
      {
        title: 'Ничего не нужно устанавливать на заблокированные компьютеры',
        body: 'Компьютеры учебного заведения не допускают дополнительного программного обеспечения. VellumPDF — это сайт: достаточно обновлённого браузера, на компьютере учителя и в компьютерном классе.',
      },
      {
        title: 'Документы учеников — значит, чувствительные данные',
        body: 'Табели, медицинские справки, документы о зачислении, оценки: загрузка этих документов у стороннего поставщика — это обработка, которую нужно документировать. Здесь файл не покидает компьютер.',
      },
      {
        title: 'Бюджет, в котором нет статьи на это',
        body: 'Инструменты бесплатны и без квот, для всего учебного заведения. Не нужно ни покупать лицензию, ни закладывать в бюджет продление, ни запускать закупочную процедуру.',
      },
    ],
    change: {
      heading: 'Что локальная обработка меняет для учебного заведения',
      body: 'Обычный онлайн-сервис для PDF превращает вашу школу в экспортёра данных учеников третьей стороне, часто размещённой за пределами Швейцарии. Выполняя обработку на компьютере, VellumPDF попросту устраняет эту передачу: никакого получателя, никакого хранения, никакой передачи за границу. Демонстрация занимает десять секунд — откройте вкладку «Сеть» браузера во время обработки, ничего не уходит, — а соответствующую справку можно приобщить к реестру учебного заведения.',
    },
    gestesEyebrow: 'Шесть повседневных действий',
    gestesTitle: 'Что на самом деле делает педагогическая команда.',
    gestes: [
      {
        title: 'Обезличить работу перед перекрёстной проверкой',
        body: 'Удалите имя ученика из самого файла: скрытый фрагмент больше нельзя извлечь, он не просто закрыт.',
      },
      {
        title: 'Вдвое сократить расходы на печать',
        body: 'Размещайте по две или по четыре страницы на листе перед печатью раздаточного материала для всего класса.',
      },
      {
        title: 'Собрать дело ученика',
        body: 'Объедините табели, справки и переписку в один документ в нужном порядке.',
      },
      {
        title: 'Навести порядок в учебном материале',
        body: 'Меняйте порядок страниц или убирайте их с наглядным предварительным просмотром — до раздачи или показа.',
      },
      {
        title: 'Заполнить административную форму',
        body: 'Заполните поля PDF-формы, а затем зафиксируйте ответы, без повторной печати и повторного сканирования.',
      },
      {
        title: 'Защитить чувствительную отправку',
        body: 'Зашифруйте документ по стандарту AES-256 перед отправкой родителю, терапевту или школьным властям.',
      },
    ],
    notDo: {
      heading: 'Чего VellumPDF не делает',
      body: 'VellumPDF — это не юридическая консультация и не сертификация, и он не заменяет ни ваш реестр обработки данных, ни анализ вашего уполномоченного по защите данных. Он не проверяет работы, не размещает никакого общего пространства и ничего не синхронизирует между компьютерами. То, что он даёт, скромнее и проверяемо: исчезновение субподрядчика для повседневных операций с вашими PDF.',
    },
    final: {
      badge: 'Для вашего учебного заведения',
      title: 'VellumPDF Cabinet — когда это нужно доказать письменно.',
      body: 'Лицензия Cabinet добавляет письменное подтверждение локальной обработки для вашего реестра, версию для установки во внутренней сети учебного заведения, ваш фирменный стиль в инструменте и поддержку в письменном виде. Сами инструменты остаются бесплатными и для учеников, и для преподавателей.',
      ctaPrimary: 'Посмотреть тарифы',
      ctaSecondary: 'Создать справку об обработке',
    },
    mesh: {
      pre: 'VellumPDF подробнее: посмотрите нашу',
      privacyLabel: 'страницу «Конфиденциальность»',
      mid: ', или случай',
      otherLabel: 'студентов',
    },
  },
  zh: {
    eyebrow: '面向学校和教师',
    title: '您学生的作业，不必离开学校。',
    intro:
      '在电脑浏览器中运行的 PDF 工具，无需安装，也无需上传。没有任何学生数据会离开这台机器：因此，您的处理记录册中没有需要登记的分包商。',
    momentsEyebrow: '三个众所周知的障碍',
    momentsTitle: '为什么常用的工具会卡住。',
    moments: [
      {
        title: '被锁定的电脑上无需安装任何东西',
        body: '学校的机器不允许安装额外的软件。VellumPDF 是一个网站：只要有一个较新的浏览器就够了，教师的电脑和机房里的电脑都一样。',
      },
      {
        title: '学生的文档，也就是敏感的数据',
        body: '成绩单、医疗证明、报名材料、评估：把这些文档上传到某家服务商那里，就构成了需要记录的数据处理。在这里，文件不会离开这台电脑。',
      },
      {
        title: '预算里没有这一项',
        body: '这些工具免费且没有配额，供全校使用。无需购买许可证，无需编列续费预算，也无需启动采购程序。',
      },
    ],
    change: {
      heading: '本地处理对学校意味着什么',
      body: '传统的在线 PDF 套件，会让您的学校成为向第三方输出学生数据的一方，而这个第三方往往托管在瑞士境外。VellumPDF 在这台电脑上执行处理，干脆利落地消除了这种传输：没有接收方，没有保存，也没有向境外的传输。验证只需十秒钟——在处理期间打开浏览器的“网络”标签页，没有任何东西发出——相应的说明也可以归入学校的记录册。',
    },
    gestesEyebrow: '六项日常操作',
    gestesTitle: '教学团队真正会做的事。',
    gestes: [
      {
        title: '在交叉批改之前，让作业匿名',
        body: '把学生的姓名从文件本身中删除：被涂黑的部分不能再被提取，而不只是被遮住。',
      },
      {
        title: '让打印费用减半',
        body: '在为整个班级打印讲义之前，每张纸放两页或四页。',
      },
      {
        title: '整理一份学生档案',
        body: '把成绩单、证明和往来信函，按想要的顺序合并为一个文档。',
      },
      {
        title: '把教材的顺序理好',
        body: '在分发或投影之前，通过可视化的预览，重新排列页面或删除页面。',
      },
      {
        title: '填写行政表格',
        body: '填写 PDF 表单中的各个字段，然后锁定答案，无需重新打印，也无需重新扫描。',
      },
      {
        title: '保护敏感的发送内容',
        body: '在把文档发送给家长、治疗师或学校主管部门之前，用 AES-256 加密它。',
      },
    ],
    notDo: {
      heading: 'VellumPDF 不做的事',
      body: 'VellumPDF 既不是法律意见，也不是认证，不能取代您的处理记录册，也不能取代您的数据保护专员所做的分析。它不批改作业，不提供任何共享空间，也不在电脑之间同步任何内容。它带来的东西更为朴实，也更容易验证：对于您 PDF 上的日常操作，少了一个分包商。',
    },
    final: {
      badge: '面向您的学校',
      title: 'VellumPDF Cabinet，需要以书面方式证明的时候。',
      body: 'Cabinet 许可证增加了一份本地处理的书面证明，可归入您的记录册，一个可安装在学校内部网络上的版本，工具上您的视觉风格，以及书面支持。而这些工具本身，对学生和教师依然免费。',
      ctaPrimary: '查看资费',
      ctaSecondary: '生成处理说明',
    },
    mesh: {
      pre: '详细了解 VellumPDF：请看我们的',
      privacyLabel: '隐私页面',
      mid: '，或者了解',
      otherLabel: '大学生',
    },
  },
  pl: {
    eyebrow: 'Dla szkół i nauczycieli',
    title: 'Prace Twoich uczniów nie muszą opuszczać szkoły.',
    intro:
      'Narzędzia PDF działające w przeglądarce komputera, bez instalacji i bez wysyłania czegokolwiek. Żadne dane ucznia nie opuszczają komputera: nie ma więc żadnego podmiotu przetwarzającego do wpisania w rejestrze czynności przetwarzania.',
    momentsEyebrow: 'Trzy znane przeszkody',
    momentsTitle: 'Dlaczego zwykłe narzędzia zawodzą.',
    moments: [
      {
        title: 'Nic do zainstalowania na zablokowanych komputerach',
        body: 'Komputery szkolne nie akceptują dodatkowego oprogramowania. VellumPDF to strona internetowa: wystarczy zaktualizowana przeglądarka, zarówno na komputerze nauczyciela, jak i w pracowni informatycznej.',
      },
      {
        title: 'Dokumenty uczniów, czyli dane wrażliwe',
        body: 'Świadectwa, zaświadczenia lekarskie, karty zapisu, oceny: wysłanie tych dokumentów do dostawcy stanowi przetwarzanie wymagające udokumentowania. Tutaj plik nie opuszcza komputera.',
      },
      {
        title: 'Budżet bez pozycji na ten cel',
        body: 'Narzędzia są darmowe i bez limitu, dla całej szkoły. Bez licencji do kupienia, bez odnowienia do przewidzenia, bez procedury zakupowej do wszczęcia.',
      },
    ],
    change: {
      heading: 'Co lokalne przetwarzanie zmienia dla szkoły',
      body: 'Klasyczny pakiet PDF online zamienia Twoją szkołę w eksportera danych uczniów do zewnętrznego dostawcy, często hostowanego poza granicami kraju. Wykonując przetwarzanie na komputerze, VellumPDF po prostu eliminuje ten transfer: bez odbiorcy, bez przechowywania, bez przekazywania za granicę. Demonstracja zajmuje dziesięć sekund — otwórz kartę Sieć w przeglądarce podczas przetwarzania, nic nie wychodzi — a odpowiednią kartę można dołączyć do rejestru szkoły.',
    },
    gestesEyebrow: 'Sześć codziennych zadań',
    gestesTitle: 'Co naprawdę robi zespół nauczycieli.',
    gestes: [
      {
        title: 'Zanonimizować sprawdzian przed wzajemną oceną',
        body: 'Usuń nazwisko ucznia z samego pliku: zaczerniony fragment nie da się już wyodrębnić, nie jest tylko zakryty.',
      },
      {
        title: 'Zmniejszyć o połowę rachunek za druk',
        body: 'Umieść dwie lub cztery strony na arkuszu przed wydrukowaniem materiału dla całej klasy.',
      },
      {
        title: 'Zmontować teczkę ucznia',
        body: 'Zbierz świadectwa, zaświadczenia i korespondencję w jednym dokumencie, w wybranej kolejności.',
      },
      {
        title: 'Zreorganizować materiał',
        body: 'Zmień kolejność lub usuń strony z podglądem, przed ich rozdaniem lub wyświetleniem.',
      },
      {
        title: 'Wypełnić formularz urzędowy',
        body: 'Wypełnij pola formularza PDF i zablokuj odpowiedzi, bez ponownego drukowania i skanowania.',
      },
      {
        title: 'Zabezpieczyć wrażliwą wysyłkę',
        body: 'Zaszyfruj dokument w standardzie AES-256, zanim wyślesz go do opiekuna, terapeuty albo władz szkolnych.',
      },
    ],
    notDo: {
      heading: 'Czego VellumPDF nie robi',
      body: 'VellumPDF nie jest doradztwem prawnym ani certyfikacją i nie zastępuje ani rejestru czynności przetwarzania, ani analizy inspektora ochrony danych. Nie sprawdza sprawdzianów, nie hostuje żadnej przestrzeni współdzielonej i niczego nie synchronizuje między komputerami. To, co daje, jest skromniejsze i weryfikowalne: zniknięcie podmiotu przetwarzającego dla zwykłych operacji na plikach PDF.',
    },
    final: {
      badge: 'Dla Twojej szkoły',
      title: 'VellumPDF Cabinet, gdy trzeba to potwierdzić na piśmie.',
      body: 'Licencja Cabinet dodaje pisemne oświadczenie o lokalnym przetwarzaniu do włączenia w Twoim rejestrze, wersję instalowalną w sieci wewnętrznej szkoły, Twoją identyfikację wizualną w narzędziu oraz wsparcie na piśmie. Same narzędzia z kolei pozostają darmowe dla uczniów i nauczycieli.',
      ctaPrimary: 'Zobacz cennik',
      ctaSecondary: 'Wygeneruj rejestr czynności przetwarzania',
    },
    mesh: {
      pre: 'VellumPDF w szczegółach: zobacz naszą',
      privacyLabel: 'stronę Prywatność',
      mid: ', albo przypadek',
      otherLabel: 'studentów',
    },
  },
  tr: {
    eyebrow: 'Okullar ve öğretmenler için',
    title: 'Öğrencilerinizin ödevlerinin okuldan çıkmasına gerek yok.',
    intro:
      'Kurulum gerektirmeyen ve hiçbir şey göndermeyen, bilgisayarın tarayıcısında çalışan PDF araçları. Hiçbir öğrenci verisi bilgisayardan çıkmaz: dolayısıyla işleme kaydınıza kaydedilecek bir işleyen yoktur.',
    momentsEyebrow: 'Üç bilinen engel',
    momentsTitle: 'Sıradan araçlar neden başarısız olur.',
    moments: [
      {
        title: 'Kilitli bilgisayarlara kurulacak hiçbir şey yok',
        body: 'Okul bilgisayarları ek yazılım kabul etmiyor. VellumPDF bir site: gerek öğretmenin bilgisayarında gerek bilgisayar laboratuvarında, güncel bir tarayıcı yeterli.',
      },
      {
        title: 'Öğrenci belgeleri, dolayısıyla hassas veriler',
        body: 'Karneler, doktor raporları, kayıt formları, değerlendirmeler: bu belgeleri bir sağlayıcıya göndermek belgelenmesi gereken bir işleme oluşturur. Burada dosya bilgisayardan çıkmaz.',
      },
      {
        title: 'Bunun için kalemi olmayan bir bütçe',
        body: 'Araçlar ücretsizdir ve sınırsızdır, tüm okul için. Satın alınacak lisans yok, öngörülecek yenileme yok, açılacak bir satın alma süreci yok.',
      },
    ],
    change: {
      heading: 'Yerel işlemenin bir okul için değiştirdiği şey',
      body: 'Klasik bir çevrimiçi PDF paketi, okulunuzu, genellikle ülkeniz dışında barındırılan bir üçüncü tarafa öğrenci verisi ihraç eden bir kuruma dönüştürür. İşlemi bilgisayarda çalıştırarak VellumPDF bu aktarımı tamamen ortadan kaldırır: alıcı yok, depolama yok, yurt dışına aktarım yok. Gösterim on saniye sürer — bir işlem sırasında tarayıcının Ağ sekmesini açın, hiçbir şey çıkmaz — ve karşılık gelen belge okulun kaydına eklenebilir.',
    },
    gestesEyebrow: 'Günlük altı görev',
    gestesTitle: 'Bir öğretmen ekibinin gerçekte yaptığı.',
    gestes: [
      {
        title: 'Çapraz düzeltmeden önce bir sınavı anonimleştirin',
        body: 'Öğrencinin adını dosyanın kendisinden kaldırın: karartılan bölüm artık yalnızca gizlenmez, çıkarılamaz da.',
      },
      {
        title: 'Baskı maliyetini yarıya indirin',
        body: 'Bir sınıfın tamamı için bir materyali yazdırmadan önce yaprak başına iki veya dört sayfa yerleştirin.',
      },
      {
        title: 'Bir öğrencinin dosyasını oluşturun',
        body: 'Karneleri, raporları ve yazışmaları, istediğiniz sırayla, tek bir belgede birleştirin.',
      },
      {
        title: 'Bir materyali yeniden düzenleyin',
        body: 'Dağıtmadan veya yansıtmadan önce, bir önizlemeyle sayfaları yeniden sıralayın veya kaldırın.',
      },
      {
        title: 'İdari bir formu doldurun',
        body: 'Bir PDF formunun alanlarını doldurun ve yanıtları kilitleyin, yeniden yazdırmadan veya taramadan.',
      },
      {
        title: 'Hassas bir gönderimi koruyun',
        body: 'Bir veliye, bir terapiste veya bir okul yetkilisine göndermeden önce bir belgeyi AES-256 ile şifreleyin.',
      },
    ],
    notDo: {
      heading: 'VellumPDF’in yapmadığı şey',
      body: 'VellumPDF ne bir hukuki danışmanlık ne de bir sertifikadır ve ne işleme kaydınızın ne de veri koruma sorumlunuzun analizinin yerini tutar. Sınavları düzeltmez, hiçbir paylaşılan alanı barındırmaz ve bilgisayarlar arasında hiçbir şeyi senkronize etmez. Getirdiği şey daha mütevazı ve doğrulanabilir: PDF’lerinizle yapılan sıradan işlemler için bir işleyenin ortadan kalkması.',
    },
    final: {
      badge: 'Okulunuz için',
      title: 'Yazılı olarak kanıtlamanız gerektiğinde VellumPDF Cabinet.',
      body: 'Cabinet lisansı, kaydınıza ekleyeceğiniz yazılı bir yerel işleme beyanı, okulun iç ağına kurulabilen bir sürüm, araçta kendi görsel kimliğiniz ve yazılı destek ekler. Araçlar ise öğrenciler ve öğretmenler için ücretsiz kalmaya devam eder.',
      ctaPrimary: 'Fiyatlara bakın',
      ctaSecondary: 'Bir işleme kaydı oluştur',
    },
    mesh: {
      pre: 'Daha fazla bilgi için',
      privacyLabel: 'gizlilik sayfamıza',
      mid: ' veya',
      otherLabel: 'öğrenciler sayfasına bakın',
    },
  },
  id: {
    eyebrow: 'Untuk sekolah dan guru',
    title: 'Tugas siswa Anda tidak perlu keluar dari sekolah.',
    intro:
      'Alat PDF yang berjalan di peramban komputer, tanpa instalasi dan tanpa mengirim apa pun. Tidak ada data siswa yang meninggalkan komputer: sehingga tidak ada pemroses pihak ketiga yang perlu dicatat dalam registrasi pemrosesan Anda.',
    momentsEyebrow: 'Tiga hambatan yang dikenal',
    momentsTitle: 'Mengapa alat biasa gagal.',
    moments: [
      {
        title: 'Tidak ada yang perlu dipasang di komputer yang dikunci',
        body: 'Komputer sekolah tidak menerima perangkat lunak tambahan. VellumPDF adalah sebuah situs: cukup peramban terbaru, baik di komputer guru maupun di laboratorium komputer.',
      },
      {
        title: 'Dokumen siswa, karenanya data sensitif',
        body: 'Rapor, surat keterangan dokter, formulir pendaftaran, penilaian: mengirim dokumen ini ke penyedia layanan merupakan pemrosesan yang perlu didokumentasikan. Di sini, berkas tidak meninggalkan komputer.',
      },
      {
        title: 'Anggaran yang tidak memiliki pos untuk ini',
        body: 'Alat-alat ini gratis dan tanpa batas, untuk seluruh sekolah. Tanpa lisensi yang harus dibeli, tanpa perpanjangan yang harus direncanakan, tanpa proses pembelian yang harus dibuka.',
      },
    ],
    change: {
      heading: 'Apa yang diubah oleh pemrosesan lokal bagi sebuah sekolah',
      body: 'Paket PDF daring biasa mengubah sekolah Anda menjadi pengekspor data siswa ke pihak ketiga, yang sering kali dihosting di luar negara Anda. Dengan menjalankan pemrosesan di komputer, VellumPDF sekadar menghilangkan transfer tersebut: tanpa penerima, tanpa penyimpanan, tanpa transfer ke luar negeri. Demonstrasinya hanya butuh sepuluh detik — buka tab Jaringan peramban selama pemrosesan, tidak ada yang keluar — dan lembar fakta ini dapat dimasukkan ke dalam registrasi sekolah.',
    },
    gestesEyebrow: 'Enam tugas sehari-hari',
    gestesTitle: 'Apa yang benar-benar dilakukan tim guru.',
    gestes: [
      {
        title: 'Menganonimkan ujian sebelum koreksi silang',
        body: 'Hapus nama siswa dari berkasnya sendiri: bagian yang disensor tidak dapat lagi diekstrak, bukan sekadar disembunyikan.',
      },
      {
        title: 'Mengurangi separuh biaya pencetakan',
        body: 'Tempatkan dua atau empat halaman per lembar sebelum mencetak materi untuk satu kelas penuh.',
      },
      {
        title: 'Menyusun berkas seorang siswa',
        body: 'Gabungkan rapor, surat keterangan, dan korespondensi menjadi satu dokumen, sesuai urutan yang diinginkan.',
      },
      {
        title: 'Menyusun ulang sebuah materi',
        body: 'Susun ulang atau hapus halaman dengan pratinjau, sebelum membagikan atau memproyeksikannya.',
      },
      {
        title: 'Mengisi formulir administratif',
        body: 'Isi kolom formulir PDF dan kunci jawabannya, tanpa perlu mencetak ulang maupun memindai lagi.',
      },
      {
        title: 'Melindungi pengiriman yang sensitif',
        body: 'Enkripsi dokumen dengan AES-256 sebelum mengirimkannya kepada wali murid, terapis, atau otoritas sekolah.',
      },
    ],
    notDo: {
      heading: 'Apa yang tidak dilakukan VellumPDF',
      body: 'VellumPDF bukan konsultasi hukum maupun sertifikasi, dan tidak menggantikan registrasi pemrosesan Anda maupun analisis dari petugas perlindungan data Anda. Alat ini tidak mengoreksi ujian, tidak menghosting ruang bersama apa pun, dan tidak menyinkronkan apa pun antar komputer. Yang dihadirkannya lebih sederhana dan dapat diverifikasi: hilangnya satu pemroses pihak ketiga untuk operasi umum pada PDF Anda.',
    },
    final: {
      badge: 'Untuk sekolah Anda',
      title: 'VellumPDF Cabinet, ketika perlu dibuktikan secara tertulis.',
      body: 'Lisensi Cabinet menambahkan pernyataan tertulis pemrosesan lokal untuk dimasukkan ke dalam registrasi Anda, versi yang dapat dipasang di jaringan internal sekolah, identitas visual Anda sendiri pada alat, dan dukungan tertulis. Alat-alatnya sendiri tetap gratis untuk siswa dan guru.',
      ctaPrimary: 'Lihat harga',
      ctaSecondary: 'Buat registrasi pemrosesan',
    },
    mesh: {
      pre: 'VellumPDF secara rinci: lihat',
      privacyLabel: 'halaman Privasi kami',
      mid: ', atau kasus',
      otherLabel: 'siswa',
    },
  },
  nl: {
    eyebrow: 'Voor scholen en docenten',
    title: 'Het werk van uw leerlingen hoeft de school niet te verlaten.',
    intro:
      'PDF-tools die in de browser van de computer draaien, zonder installatie en zonder iets te versturen. Geen enkel leerlingengegeven verlaat de computer: er is dus geen enkele verwerker om in uw verwerkingsregister op te nemen.',
    momentsEyebrow: 'Drie bekende obstakels',
    momentsTitle: 'Waarom gewone tools tekortschieten.',
    moments: [
      {
        title: 'Niets te installeren op afgeschermde computers',
        body: 'De computers van de school aanvaarden geen extra software. VellumPDF is een website: een bijgewerkte browser volstaat, zowel op de computer van de docent als in het computerlokaal.',
      },
      {
        title: 'Documenten van leerlingen, dus gevoelige gegevens',
        body: 'Rapporten, medische attesten, inschrijvingsformulieren, beoordelingen: het versturen van deze documenten naar een leverancier vormt een te documenteren verwerking. Hier verlaat het bestand de computer niet.',
      },
      {
        title: 'Een budget zonder post daarvoor',
        body: 'De tools zijn gratis en zonder limiet, voor de hele school. Geen licentie om aan te schaffen, geen verlenging om rekening mee te houden, geen inkoopprocedure om op te starten.',
      },
    ],
    change: {
      heading: 'Wat lokale verwerking verandert voor een school',
      body: 'Een klassieke online-PDF-suite maakt van uw school een exporteur van leerlingengegevens naar een derde partij, vaak gehost buiten uw land. Door de verwerking op de computer zelf te laten plaatsvinden, elimineert VellumPDF die overdracht simpelweg: geen ontvanger, geen opslag, geen overdracht naar het buitenland. De demonstratie duurt tien seconden — open het tabblad Netwerk van de browser tijdens een verwerking, er gaat niets uit — en de bijbehorende fiche kan worden opgenomen in het register van de school.',
    },
    gestesEyebrow: 'De zes dagelijkse taken',
    gestesTitle: 'Wat een docententeam daadwerkelijk doet.',
    gestes: [
      {
        title: 'Een toets anonimiseren vóór kruiscorrectie',
        body: 'Verwijder de naam van de leerling uit het bestand zelf: het weggelakte fragment kan niet meer worden opgehaald, het is niet alleen verborgen.',
      },
      {
        title: 'De afdrukkosten halveren',
        body: 'Zet twee of vier pagina’s per blad vóór het afdrukken van materiaal voor een hele klas.',
      },
      {
        title: 'Het dossier van een leerling samenstellen',
        body: 'Voeg rapporten, attesten en correspondentie samen tot één document, in de gewenste volgorde.',
      },
      {
        title: 'Lesmateriaal herschikken',
        body: 'Herorden of verwijder pagina’s met een voorvertoning, vóór het verspreiden of projecteren ervan.',
      },
      {
        title: 'Een administratief formulier invullen',
        body: 'Vul de velden van een PDF-formulier in en vergrendel de antwoorden, zonder opnieuw af te drukken of te scannen.',
      },
      {
        title: 'Een gevoelige verzending beveiligen',
        body: 'Versleutel een document met AES-256 vóór verzending naar een ouder, een therapeut of een schoolinstantie.',
      },
    ],
    notDo: {
      heading: 'Wat VellumPDF niet doet',
      body: 'VellumPDF is geen juridisch advies en geen certificering, en vervangt noch uw verwerkingsregister noch de analyse van uw functionaris voor gegevensbescherming. Het corrigeert geen toetsen, host geen gedeelde ruimte en synchroniseert niets tussen computers. Wat het wél biedt, is bescheidener en verifieerbaar: het verdwijnen van een verwerker voor de gangbare bewerkingen met uw PDF’s.',
    },
    final: {
      badge: 'Voor uw school',
      title: 'VellumPDF Cabinet, wanneer u het schriftelijk moet kunnen aantonen.',
      body: 'De Cabinet-licentie voegt een schriftelijke verklaring van lokale verwerking toe voor uw register, een installeerbare versie voor het interne netwerk van de school, uw eigen visuele identiteit in de tool en schriftelijke ondersteuning. De tools zelf blijven gratis voor leerlingen en docenten.',
      ctaPrimary: 'Bekijk de prijzen',
      ctaSecondary: 'Een verwerkingsregister genereren',
    },
    mesh: {
      pre: 'VellumPDF in detail: bekijk onze',
      privacyLabel: 'privacypagina',
      mid: ', of het geval van',
      otherLabel: 'studenten',
    },
  },
  vi: {
    eyebrow: 'Dành cho trường học và giáo viên',
    title: 'Bài làm của học sinh không cần phải rời khỏi trường học.',
    intro:
      'Các công cụ PDF chạy ngay trong trình duyệt của máy tính, không cần cài đặt và không cần tải lên. Không có dữ liệu học sinh nào rời khỏi máy: do đó không có bên xử lý dữ liệu nào cần ghi vào sổ đăng ký xử lý dữ liệu của trường.',
    momentsEyebrow: 'Ba trở ngại quen thuộc',
    momentsTitle: 'Vì sao các công cụ thông thường không dùng được.',
    moments: [
      {
        title: 'Không cần cài đặt gì trên các máy bị khóa',
        body: 'Các máy tính của trường không cho phép cài thêm phần mềm. VellumPDF là một trang web: chỉ cần một trình duyệt được cập nhật là đủ, dù trên máy của giáo viên hay trong phòng máy tính.',
      },
      {
        title: 'Tài liệu của học sinh, do đó là dữ liệu nhạy cảm',
        body: 'Học bạ, giấy chứng nhận y tế, hồ sơ nhập học, bài kiểm tra: việc tải các tài liệu này lên một nhà cung cấp dịch vụ là một hoạt động xử lý dữ liệu cần được ghi nhận. Ở đây, tệp không rời khỏi máy tính.',
      },
      {
        title: 'Một ngân sách không có mục dành cho việc này',
        body: 'Các công cụ này miễn phí và không giới hạn số lượt, dành cho toàn bộ trường học. Không cần mua giấy phép, không cần dự trù chi phí gia hạn, không cần khởi động quy trình mua sắm.',
      },
    ],
    change: {
      heading: 'Việc xử lý cục bộ thay đổi điều gì đối với một trường học',
      body: 'Một bộ công cụ PDF trực tuyến thông thường biến trường học của bạn thành nơi xuất dữ liệu học sinh sang bên thứ ba, thường được lưu trữ ngoài Thụy Sĩ. Bằng cách thực hiện xử lý ngay trên máy tính, VellumPDF loại bỏ hoàn toàn việc chuyển giao đó: không người nhận, không lưu trữ, không chuyển ra nước ngoài. Việc chứng minh chỉ mất mười giây — mở tab Mạng của trình duyệt trong khi xử lý, không có gì được gửi đi — và bản ghi tương ứng có thể được đưa vào sổ đăng ký của trường.',
    },
    gestesEyebrow: 'Sáu thao tác hằng ngày',
    gestesTitle: 'Những gì một đội ngũ giảng dạy thực sự làm.',
    gestes: [
      {
        title: 'Ẩn danh một bài làm trước khi chấm chéo',
        body: 'Xóa tên học sinh khỏi chính tệp tài liệu: đoạn đã bôi đen không còn có thể trích xuất được nữa, chứ không chỉ đơn thuần bị che đi.',
      },
      {
        title: 'Giảm một nửa chi phí in ấn',
        body: 'Đặt hai hoặc bốn trang trên một tờ giấy trước khi in tài liệu phát cho cả lớp.',
      },
      {
        title: 'Gộp hồ sơ của một học sinh',
        body: 'Gộp học bạ, giấy chứng nhận và thư từ trao đổi thành một tài liệu duy nhất, theo đúng thứ tự mong muốn.',
      },
      {
        title: 'Sắp xếp lại một tài liệu giảng dạy',
        body: 'Sắp xếp lại thứ tự hoặc xóa bớt các trang bằng chế độ xem trước trực quan, trước khi phát cho học sinh hoặc trình chiếu.',
      },
      {
        title: 'Điền một biểu mẫu hành chính',
        body: 'Điền các trường của một biểu mẫu PDF rồi khóa lại các câu trả lời, mà không cần in lại hay scan lại.',
      },
      {
        title: 'Bảo vệ một tài liệu nhạy cảm khi gửi đi',
        body: 'Mã hóa một tài liệu bằng AES-256 trước khi gửi cho phụ huynh, một nhà trị liệu hoặc một cơ quan giáo dục.',
      },
    ],
    notDo: {
      heading: 'Những gì VellumPDF không làm',
      body: 'VellumPDF không phải là tư vấn pháp lý cũng không phải là một chứng nhận, và không thay thế sổ đăng ký xử lý dữ liệu của trường cũng như đánh giá của cán bộ phụ trách bảo vệ dữ liệu. VellumPDF không chấm bài, không lưu trữ bất kỳ không gian chia sẻ nào và không đồng bộ hóa gì giữa các máy tính. Điều nó mang lại khiêm tốn hơn nhưng có thể kiểm chứng: sự biến mất của một bên xử lý dữ liệu cho các thao tác PDF thường ngày của bạn.',
    },
    final: {
      badge: 'Dành cho trường của bạn',
      title: 'VellumPDF Cabinet, khi cần chứng minh bằng văn bản.',
      body: 'Giấy phép Cabinet bổ sung một bản xác nhận bằng văn bản về việc xử lý cục bộ để đưa vào sổ đăng ký của trường, một phiên bản có thể cài đặt trên mạng nội bộ của trường, bộ nhận diện hình ảnh riêng của trường trên công cụ, và hỗ trợ bằng văn bản. Còn các công cụ vẫn miễn phí cho cả học sinh lẫn giáo viên.',
      ctaPrimary: 'Xem bảng giá',
      ctaSecondary: 'Tạo bản ghi xử lý dữ liệu',
    },
    mesh: {
      pre: 'VellumPDF chi tiết hơn: xem',
      privacyLabel: 'trang Quyền riêng tư',
      mid: ', hoặc trường hợp của',
      otherLabel: 'sinh viên và học viên',
    },
  },
}
