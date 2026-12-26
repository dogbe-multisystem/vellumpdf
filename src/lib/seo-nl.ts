/**
 * Metadata van de pagina's in het Nederlands (title, description, h1, resume),
 * zelfde volgorde en dezelfde Franse canonieke paden als de blokken in
 * seo.ts. Apart gehouden zodat seo.ts leesbaar blijft.
 */
import type { PageSeoDraft } from './seo.ts'

export const pagesSeoNlDraft: PageSeoDraft[] = [
  {
    path: '/mentions-legales',
    title: 'Colofon van VellumPDF — uitgever, hosting, recht',
    description:
      'Wie VellumPDF uitgeeft, waar de site wordt gehost, wat er met uw documenten gebeurt en welk recht van toepassing is. Uitgever gevestigd in Carouge, Genève.',
    h1: 'Colofon',
    resume:
      'VellumPDF wordt uitgegeven door DOGBE MULTISYSTEM, een eenmanszaak gevestigd in Carouge, kanton Genève. Deze pagina vermeldt de volledige identiteit van de uitgever, het postadres, het contactadres, de hostingprovider van de site en het toepasselijke recht. Documenten die met VellumPDF worden verwerkt, worden niet verzonden of opgeslagen: alleen de bestanden van de site zelf worden gehost.',
  },
  {
    path: '/conditions',
    title: 'Algemene voorwaarden VellumPDF — Cabinet-licentie, Zwitserland',
    description:
      'Wat de jaarlijkse VellumPDF Cabinet-licentie omvat, hoe ze wordt verlengd en opgezegd, en wat de uitgever garandeert. Zwitsers recht, bevoegde rechtbank Genève.',
    h1: 'Algemene voorwaarden',
    resume:
      'De algemene voorwaarden van vellumpdf.ch regelen het gratis gebruik van de PDF-tools en de jaarlijkse VellumPDF Cabinet-licentie: inhoud van de licentie, prijs in Zwitserse frank via Stripe, jaarlijkse verlenging met de mogelijkheid om op elk moment vóór de vervaldatum kosteloos op te zeggen, elektronische levering, aansprakelijkheid beperkt tot het bedrag van de licentie en bevoegde rechtbank in Genève. De uitgever is DOGBE MULTISYSTEM, een eenmanszaak gevestigd in Carouge.',
  },
  {
    path: '',
    title: 'VellumPDF — Gratis PDF, 100% privé',
    description:
      'Gratis en onbeperkte PDF-tools in uw browser: samenvoegen, zwart maken, ondertekenen, OCR. Uw documenten verlaten nooit uw apparaat.',
    h1: 'Gratis PDF-tools',
    resume:
      'VellumPDF is een verzameling PDF-tools waarvan de verwerking volledig in de browser van de gebruiker plaatsvindt. Samenvoegen, splitsen, converteren, tekst herkennen, zwart maken, ondertekenen, versleutelen en bestaande tekst wijzigen gebeurt lokaal: er wordt geen enkel bestand verzonden, opgeslagen of geraadpleegd door een server. De tools zijn gratis, zonder groottelimiet en zonder dat u een account hoeft aan te maken.',
  },
  {
    path: '/outils',
    title: 'Gratis en lokale PDF-tools — VellumPDF',
    description:
      'Organiseer, converteer, bewerk, beveilig en optimaliseer uw PDF’s. Elke tool werkt in uw browser: geen upload, geen wachttijd, geen account.',
    h1: 'Alle tools, geen concessies.',
    resume:
      'Het aanbod dekt het ordenen van pagina’s, conversie, bewerking, beveiliging en optimalisatie van PDF-documenten. Elke tool draait lokaal in de browser, zonder bestanden te uploaden of u te registreren.',
  },
  {
    path: '/tarifs',
    title: 'Prijzen: gratis voor iedereen, optionele licentie — VellumPDF',
    description:
      'Gratis en onbeperkte tools. VellumPDF Cabinet voegt de verklaring van lokale verwerking toe, installatie op het interne netwerk en ondersteuning per e-mail.',
    h1: 'Gratis voor u. Betaald voor wie het moet aantonen.',
    resume:
      'Alle tools van VellumPDF zijn gratis, zonder quotum en zonder account, omdat de verwerking op het apparaat van de gebruiker plaatsvindt en dus geen serverkosten met zich meebrengt. Het betaalde aanbod, bedoeld voor organisaties die aan een beroepsgeheim gebonden zijn, biedt een schriftelijke verklaring van lokale verwerking voor het verwerkingsregister (AVG/nFADP), een installeerbare versie op het interne netwerk, de huisstijl van de klant en ondersteuning per e-mail.',
  },
  {
    path: '/confidentialite',
    title: 'Privacy: uw bestanden blijven bij u — VellumPDF',
    description:
      'VellumPDF verwerkt PDF’s in uw browser. Geen upload, geen server, geen bewaring. Binnen tien seconden te controleren via het tabblad Netwerk.',
    h1: 'Uw documenten gaan ons niets aan.',
    resume:
      'De tools van VellumPDF zijn geschreven in JavaScript en WebAssembly en draaien in de browser van de gebruiker. Het programma reist naar de gebruiker toe, nooit andersom: het document blijft op zijn apparaat. Deze architectuur sluit elke gegevensoverdracht aan een derde uit en is te controleren door tijdens een verwerking het tabblad Netwerk van de ontwikkelaarstools te bekijken.',
  },
  {
    path: '/attestation',
    title: 'Verwerkingsverklaring voor PDF, voor uw AVG-register — VellumPDF',
    description:
      'Genereer gratis een verklaring die de lokale verwerking van uw PDF’s beschrijft, op te nemen in uw register. In seconden gemaakt in uw browser.',
    h1: 'Een register vraagt om een antwoord.',
    resume:
      'Deze pagina genereert een verwerkingsverklaring die het gebruik van VellumPDF beschrijft: lokaal uitgevoerde bewerkingen, geen ontvangers, geen overdracht buiten Zwitserland, geen bewaring. Het document wordt in de browser gegenereerd en kan worden opgenomen in het verwerkingsregister. Het beschrijft de werking van de tool en vormt geen juridisch advies en geen certificering.',
  },
  {
    path: '/faq',
    title: 'Veelgestelde vragen — VellumPDF',
    description:
      'Worden uw bestanden naar een server verstuurd? Is het echt gratis? Is het zwart maken definitief? De antwoorden, zonder omwegen.',
    h1: 'Alles wat u zich afvraagt.',
    resume:
      'Antwoorden op veelgestelde vragen over lokale verwerking, gratis gebruik, groottelimieten, offline werken, definitief zwart maken en tekstherkenning zonder externe diensten.',
  },
  {
    path: '/metiers/avocats',
    title: 'PDF-tools voor advocaten en notarissen — VellumPDF',
    description:
      'Maak een document zwart, vergelijk twee contracten, onderteken een akte zonder dat er iets het kantoor verlaat. Lokale verwerking, verenigbaar met het beroepsgeheim.',
    h1: 'Het beroepsgeheim wordt niet uitbesteed.',
    resume:
      'Kantoren die een gewone online PDF-suite gebruiken, vertrouwen de documenten van hun cliënten toe aan een externe leverancier, wat een verwerking van gegevens vormt die gedocumenteerd moet worden. VellumPDF voert het zwart maken, het samenvoegen van dossiers, het vergelijken van versies en het ondertekenen rechtstreeks op de werkplek uit, waardoor deze verwerking door een derde wegvalt. VellumPDF is geen juridisch advies en geen certificering en vervangt het register van het kantoor niet.',
  },
  {
    path: '/metiers/fiduciaires',
    title: 'PDF-tools voor accountants en boekhouders — VellumPDF',
    description:
      'Verwerk vijftig facturen tegelijk, herken tekst op gescande bonnetjes, archiveer — zonder dat financiële gegevens het kantoor verlaten.',
    h1: 'De cijfers van uw klanten blijven thuis.',
    resume:
      'Accountantskantoren werken met grote hoeveelheden persoonlijke en financiële documenten. VellumPDF maakt batchverwerking, tekstherkenning, compressie en het extraheren van pagina’s op de werkplek mogelijk, zonder bestanden naar een leverancier te sturen. VellumPDF biedt geen juridisch advies en geen certificering.',
  },
  {
    path: '/metiers/ressources-humaines',
    title: 'PDF-tools voor HR en loonadministratie — VellumPDF',
    description:
      'Loonstroken, arbeidsverklaringen, sollicitatiedossiers: maak zwart, corrigeer en beveilig zonder deze persoonsgegevens naar een online dienst te sturen.',
    h1: 'Het discreetste HR-dossier is dat wat nergens naartoe gaat.',
    resume:
      'HR-afdelingen werken met gevoelige persoonsgegevens. VellumPDF maakt het mogelijk een dossier zwart te maken, een arbeidsverklaring te corrigeren, een reeks loonstroken te splitsen en een verzending te beveiligen, allemaal op de werkplek, zonder verzending naar een externe leverancier.',
  },
  {
    path: '/metiers/sante',
    title: 'PDF-tools voor praktijken en verzekeraars — VellumPDF',
    description:
      'Maak een verslag zwart voordat u het verstuurt, maak een gescand verslag doorzoekbaar, stel een dossier samen — zonder dat gezondheidsgegevens de praktijk verlaten.',
    h1: 'Het medisch geheim stopt niet bij de praktijkdeur.',
    resume:
      'Gezondheidsgegevens behoren tot de meest gevoelige gegevens. VellumPDF voert het zwart maken, de tekstherkenning, de samenstelling en de beveiliging van documenten uit op het apparaat van de zorgverlener, zonder verzending naar een externe dienst. VellumPDF biedt geen medisch advies en geen certificering.',
  },
  {
    path: '/etude',
    title: 'Waar gaan uw PDF’s naartoe? Netwerkmeting — VellumPDF',
    description:
      'We uploadden dezelfde PDF naar iLovePDF, PDF2Go en PDF24 en registreerden het netwerkverkeer: het bestand vertrekt al bij het uploaden, naar Duitse servers.',
    h1: 'Waar gaan uw PDF’s naartoe?',
    resume:
      'Netwerkmeting uitgevoerd op 29 augustus 2026 vanuit Zwitserland. Eenzelfde synthetisch testbestand werd geüpload naar de compressietool van verschillende online PDF-diensten, in een browser die elk uitgaand verzoek registreerde. Resultaten: iLovePDF stuurt het bestand naar api110.ilovepdf.com (OVH, Duitsland) al bij het uploaden, vóór elke klik; PDF2Go naar www12.pdf2go.com (Hetzner, Neurenberg) met een gelijktijdig verzoek naar Microsoft Clarity; PDF24 naar filetools14.pdf24.org (Hetzner, Neurenberg) ondanks de weergegeven melding „Secure”. Smallpdf kon met deze methode niet worden gemeten en telt niet mee in de conclusie. VellumPDF stuurt in dezelfde test geen enkel netwerkverzoek: de verwerking gebeurt op het apparaat zelf. De verwijdering die deze diensten aankondigen, vindt plaats ná de verzending, niet in plaats ervan.',
  },
  {
    path: '/alternatives',
    title: 'Alternatief voor iLovePDF, Smallpdf en Adobe — VellumPDF',
    description:
      'Samenvoegen, comprimeren, converteren, ondertekenen zoals altijd — maar uw bestanden verlaten nooit uw apparaat. Eerlijke vergelijking met de online suites.',
    h1: 'Dezelfde tools. Een andere weg voor uw bestanden.',
    resume:
      'Deze pagina vergelijkt VellumPDF met online PDF-suites — iLovePDF, Smallpdf, Adobe Acrobat online, PDF24. Het verschil zit niet in de kwaliteit maar in de architectuur: die diensten sturen het bestand naar hun servers en verwijderen het pas na een bepaalde termijn, terwijl VellumPDF de verwerking in de browser uitvoert, op het apparaat, zonder verzending. Gevolgen: geen account, geen quotum, geen watermerk, offline werken en een controle die simpelweg mogelijk is door de verbinding te verbreken.',
  },
  {
    path: '/bourse',
    title: 'Studiebeursdossier in PDF: zwart maken, samenvoegen, indienen — VellumPDF',
    description:
      'Een bankafschrift zegt meer dan het gevraagde saldo. Maak zwart wat niet gevraagd wordt, bundel de documenten van iedereen in één PDF, haal de deadline. Gratis.',
    h1: 'Voor een beurs moet u eerst uw bankrekening tonen.',
    resume:
      'Studiebeurs, huurtoeslag, provinciale steun: het formulier vraagt slechts één saldo of één regel, maar ter onderbouwing wordt een volledig bankafschrift geëist, de belastingaangifte van de ouders, soms een echtscheidingsvonnis. De documenten komen van verschillende personen, in verschillende formaten, met een deadline die niet verlengd wordt. Deze drie situaties worden opgelost in de browser, zonder account en zonder quotum — en niets daarvan verlaat uw apparaat.',
  },
  {
    path: '/memoire',
    title: 'Scriptie in PDF/A: samenvoegen, nummeren, converteren — VellumPDF',
    description:
      'Hoofdtekst, bijlagen, ondertekende verklaring: één bestand, doorlopende paginering, een kloppende inhoudsopgave en het PDF/A dat de bibliotheek eist. Gratis.',
    h1: 'De scriptie moet morgenochtend binnen zijn, als één PDF/A.',
    resume:
      'De hoofdtekst, de bijlagen, de ondertekende verklaring van authenticiteit en het gescande stagecertificaat: vier documenten die op verschillende momenten zijn opgesteld en die vóór inlevering in één bestand moeten worden samengevoegd. De secretariaat of de bibliotheek vraagt vaak om een PDF/A voor archivering, een doorlopende paginering en een inhoudsopgave die overeenkomt met de werkelijke pagina’s — drie eisen waar een tekstverwerker alleen niet mee overweg kan. Dit alles gebeurt hier in de browser, zonder account en zonder iets naar een server te sturen.',
  },
  {
    path: '/logement',
    title: 'Huurdossier in PDF, klaar om te versturen — VellumPDF',
    description:
      'Scheef gefotografeerd identiteitsbewijs, tien makelaars, een maximale bijlagegrootte per e-mail. Recht zetten, bundelen, overtollige gegevens verbergen. Gratis.',
    h1: 'Een huurdossier stelt u één keer samen en verstuurt u tien keer.',
    resume:
      'In Zwitserland wordt hetzelfde huurdossier binnen enkele dagen naar meerdere makelaars gestuurd: identiteitsbewijs, loonstroken, uittreksel uit het beslagregister, soms een werkgeversverklaring. Deze documenten zijn gevoelig, moeten in één PDF passen onder een precieze grootte, en worden één keer voor altijd voorbereid in plaats van bij elke verzending opnieuw. Drie concrete situaties, opgelost in de browser — uw documenten gaan nergens naartoe.',
  },
  {
    path: '/candidature',
    title: 'Sollicitatiedossier in PDF: geweigerd, samen te voegen — VellumPDF',
    description:
      'Weigert het portaal uw dossier? Comprimeer, splits onder de limiet, bundel de documenten in één PDF en verberg overtollige gegevens. Gratis, zonder account.',
    h1: 'Het portaal weigert uw dossier om 23.40 uur.',
    resume:
      'Sollicitatie, studiebeurs, toelating, stage- of huuraanvraag: drie weigeringen komen steeds terug op indieningsplatforms — het bestand is te groot, er wordt slechts één PDF geaccepteerd terwijl er meerdere documenten zijn, of er wordt gevraagd bepaalde niet-gevraagde informatie te verbergen. VellumPDF lost alle drie op in de browser, zonder account en zonder quotum: compressie, splitsen onder een gemeten en niet geschatte limiet, samenvoegen in de vereiste volgorde, paginanummering, zwart maken dat de tekst echt uit het geproduceerde bestand verwijdert en conversie naar PDF/A wanneer de indiening dat vereist. De documenten verlaten het apparaat niet.',
  },
  {
    path: '/etudiants',
    title: 'Gratis PDF voor studenten, zonder account of quotum — VellumPDF',
    description:
      'Comprimeer een zwaar werkstuk, een scriptie met bijlagen, maak een gescand dictaat doorzoekbaar. Gratis, zonder registratie, en niets verlaat uw apparaat.',
    h1: 'De inlevering om middernacht zou niet van een server moeten afhangen.',
    resume:
      'VellumPDF bundelt gratis PDF-tools, zonder account, zonder dagelijks quotum en zonder watermerk, ontworpen voor de werkelijke situaties van een student: een inleversysteem dat een te zwaar bestand weigert, bijlagen die aan de vooravond van een deadline samengevoegd moeten worden, een gescand dictaat waarin zoeken niet werkt. De verwerking gebeurt in de browser, wat het ontbreken van limieten verklaart: er is geen server te bekostigen. De scriptie, de dictaten en het stagecontract blijven op het apparaat van de student.',
  },
  {
    path: '/ecoles',
    title: 'PDF voor scholen en docenten, zonder bestanden te uploaden — VellumPDF',
    description:
      'Anonimiseer een toets, druk twee pagina’s per blad af, stel het dossier van een leerling samen. Niets te installeren: geen enkel leerlinggegeven verlaat de computer.',
    h1: 'De toetsen van uw leerlingen hoeven de school niet te verlaten.',
    resume:
      'VellumPDF stelt PDF-tools beschikbaar voor een school zonder iets op de computers te installeren: een bijgewerkte browser volstaat, zelfs op vergrendelde apparaten. De documenten van leerlingen — rapporten, verklaringen, inschrijfformulieren, toetsen — worden lokaal verwerkt, waardoor overdracht naar een leverancier wegvalt, en dus ook de verwerker die in het verwerkingsregister opgenomen zou moeten worden. De tools zijn gratis en zonder quotum; de Cabinet-licentie voegt een schriftelijke verklaring en een installatie op het interne netwerk toe.',
  },
  {
    path: '/outils/lire',
    title: 'Gratis een PDF openen, zonder te uploaden — VellumPDF',
    description:
      'Gratis PDF-lezer die uw documenten in de browser opent: zoomen, draaien, zoeken, afdrukken, wachtwoord. Geen enkel bestand wordt naar een server gestuurd.',
    h1: 'Een PDF lezen',
    resume:
      'VellumPDF opent een PDF-document rechtstreeks in de browser, zonder programma te installeren en zonder account aan te maken: pagina’s worden één voor één weergegeven, met miniaturen om te navigeren, zoomen, aanpassen aan breedte of volledige pagina, de weergave draaien en tekst zoeken in het hele document. Met een wachtwoord beveiligde bestanden opent u door het wachtwoord in te typen, en het originele document kan worden afgedrukt of gedownload zoals het is. Het openen en weergeven wordt berekend door uw apparaat: het bestand wordt niet verzonden, opgeslagen of geraadpleegd door een server.',
  },
  {
    path: '/outils/formulaire',
    title: 'Gratis een PDF-formulier invullen, zonder te uploaden — VellumPDF',
    description:
      'Vul de velden van een PDF-formulier in uw browser in en vergrendel daarna de antwoorden. Uw persoonsgegevens verlaten nooit uw apparaat.',
    h1: 'Een PDF-formulier invullen',
    resume:
      'VellumPDF opent de velden van een PDF-formulier — tekst, vakjes, keuzerondjes, keuzelijsten — en laat u deze rechtstreeks in de browser invullen. Een optie vergrendelt daarna de antwoorden, zodat het verzonden document niet meer gewijzigd kan worden. Administratieve formulieren, contracten, HR-vragenlijsten: de ingevoerde gegevens blijven op uw apparaat, geen enkele server ziet ze voorbijkomen.',
  },
  {
    path: '/outils/modifier-texte',
    title: 'Gratis tekst in een PDF bewerken, zonder te uploaden — VellumPDF',
    description:
      'Corrigeer bestaande tekst in een PDF: klik op een tekst en herschrijf die. De oorspronkelijke tekst wordt echt uit het bestand verwijderd. Gratis, in uw browser.',
    h1: 'Tekst in een PDF bewerken',
    resume:
      'VellumPDF laat u bestaande tekst in een PDF-document corrigeren zonder programma te installeren. Elk gedetecteerd tekstblok wordt bewerkbaar: u klikt erop, herschrijft het, en de oorspronkelijke tekst wordt uit het geproduceerde bestand verwijderd in plaats van simpelweg bedekt. De verwerking gebeurt volledig in uw browser: het document wordt nooit naar een server verzonden.',
  },
  {
    path: '/outils/caviarder',
    title: 'Tekst in een PDF echt zwart maken, gratis — VellumPDF',
    description:
      'Zwartlakken in een PDF betekent de tekst uit het bestand verwijderen, niet bedekken met een zwart vlak. VellumPDF doet dit in uw browser, zonder upload of account.',
    h1: 'Tekst in een PDF zwart maken',
    resume:
      'Tekst in een PDF zwart maken houdt in dat een stuk tekst verwijderd wordt, niet dat het bedekt wordt met een zwart vlak: dat is wat VellumPDF doet, volledig in de browser. Op de voorbeeldweergave van elke pagina tekent u een vlak over de te verbergen zone en bevestigt u: de aangegeven tekst verdwijnt uit het geproduceerde bestand, wat u eenvoudig kunt controleren door de tekst onder het zwarte vlak te kopiëren en te plakken. Een standaardmodus stelt ook voor om in één keer IBAN’s, burgerservicenummers, e-mailadressen, telefoonnummers of data te detecteren en te verbergen, met controle vóór bevestiging. Een gescand document wordt op dezelfde manier zwart gemaakt; de automatische detectie heeft echter een tekstlaag nodig, indien nodig verkregen via tekstherkenning. Het bestand verlaat nooit uw apparaat.',
  },
  {
    path: '/outils/ocr',
    title: 'Gratis PDF-OCR, zonder het bestand te uploaden — VellumPDF',
    description:
      'PDF-OCR: tekstherkenning maakt het document doorzoekbaar en kopieerbaar, in meer dan honderd talen, inclusief Grieks, Cyrillisch, Arabisch en Chinees.',
    h1: 'Tekstherkenning (OCR)',
    resume:
      'Een document van OCR voorzien betekent er tekst aan teruggeven die doorzoekbaar en kopieerbaar is: VellumPDF doet dit vanaf een gescande PDF of een simpele foto in JPG- of PNG-formaat. De herkenningsmotor draait in de browser, waarbij uw bestanden gehost worden op het domein van VellumPDF in plaats van bij een externe AI-dienst, en levert een doorzoekbare PDF op die de oorspronkelijke opmaak behoudt. Er worden meer dan honderd talen aangeboden: Frans, Duits, Italiaans, Engels, Spaans en Portugees worden door VellumPDF zelf geleverd, de overige (Pools, Grieks, Russisch, Arabisch, Chinees, Japans…) downloaden het model één keer, bij het eerste gebruik, van de openbare repository van het Tesseract-project; de tekstlaag van de doorzoekbare PDF geldt voor alle schriften, en een betrouwbaarheidspercentage begeleidt het resultaat, om een scheve of slechte scan te signaleren. De verwerking gebeurt document voor document; het bestand verlaat uw apparaat niet.',
  },
  {
    path: '/outils/deverrouiller',
    title: 'Gratis een beveiligde PDF ontgrendelen — VellumPDF',
    description:
      'Verwijder het wachtwoord en de beperkingen van een PDF waartoe u rechtmatig toegang heeft. Lokale verwerking, zonder het bestand te uploaden.',
    h1: 'Een PDF ontgrendelen',
    resume:
      'Deze tool verwijdert de versleuteling en de beperkingen van een PDF-document waarvan u het wachtwoord kent of waarvan u de rechtmatige eigenaar bent. De bewerking gebeurt in uw browser, zonder dat het bestand naar een server wordt verzonden.',
  },
  {
    path: '/outils/fusionner',
    title: 'Gratis PDF samenvoegen, zonder bestanden te uploaden — VellumPDF',
    description:
      'Voeg PDF’s, JPG- of PNG-afbeeldingen en Word- of Excel-bestanden samen in één PDF, in de gekozen volgorde. Gratis en onbeperkt, zonder dat iets uw apparaat verlaat.',
    h1: 'PDF samenvoegen',
    resume:
      'PDF’s samenvoegen, combineren of bundelen tot één document is handig om een sollicitatiedossier, facturen of losse scans te bundelen. Bij VellumPDF plaatst u uw bestanden, herschikt u ze met de pijltjes in de lijst — of sorteert u ze automatisch op naam of datum — en krijgt u één PDF in die volgorde. Er is geen opgelegde groottelimiet, geen wachtrij en geen account nodig, omdat de samenstelling berekend wordt door uw eigen apparaat in plaats van een externe server. Het resulterende bestand behoudt niet de metadata of de bladwijzers van de oorspronkelijke documenten; maak die opnieuw aan als u ze nodig heeft.',
  },
  {
    path: '/outils/pdf-a',
    title: 'Gratis een PDF omzetten naar PDF/A, lokaal — VellumPDF',
    description:
      'PDF/A-2B-conversie voor langdurige archivering, in twee modi: conform (ISO 19005-2-norm, gevalideerd met veraPDF) of getrouw, met behoud van de tekst.',
    h1: 'Omzetten naar PDF/A',
    resume:
      'VellumPDF bereidt een document voor op langdurige archivering in PDF/A-2B-formaat, naar keuze in de modus conform — gerasteriseerde pagina’s, ISO 19005-2-conformiteit gevalideerd met veraPDF — of de modus getrouw, die de tekst behoudt zonder conformiteit te garanderen. De conversie gebeurt op uw apparaat, zonder dat er een bestand naar een server wordt verzonden.',
  },
  {
    path: '/outils/monter-un-dossier',
    title: 'Gratis een dossier samenstellen in PDF, lokaal — VellumPDF',
    description:
      'Bundel uw documenten in één PDF: titelpagina, inhoudsopgave, paginering, bladwijzers en de maximale grootte van het portaal. Niets verlaat uw apparaat.',
    h1: 'Een dossier samenstellen',
    resume:
      'VellumPDF stelt de documenten van een sollicitatie-, beurs- of huurdossier samen tot één document: elk onderdeel wordt omgezet naar PDF — PDF, foto van de telefoon, Word-, Excel- of PowerPoint-bestand — en in de gekozen volgorde geplaatst, na een titelpagina en, vanaf twee onderdelen, een inhoudsopgave die de werkelijke paginanummer van elk onderdeel geeft. De pagina’s worden genummerd, er komt één bladwijzer per document, en de titel wordt in de metadata geschreven. Een portaalprofiel past daarna zijn eigen beperking toe: overschrijdt het bestand de geregistreerde maximale grootte, dan comprimeert VellumPDF het in niveaus en geeft aan welk niveau gekozen is; ontbreekt een verplicht document, dan weigert het bestand te genereren totdat u dat uitdrukkelijk vraagt. Bij elke weergegeven portaalvereiste staat het adres van de pagina waar deze is opgehaald, plus de datum van raadpleging. Alles gebeurt in uw browser: geen enkel document wordt naar een server verzonden.',
  },
  {
    path: '/outils/couper-en-deux',
    title: 'Gratis de pagina’s van een PDF middendoor splitsen — VellumPDF',
    description:
      'Scheid de dubbele pagina’s van een gescand boek of schrift in enkele pagina’s. Links/rechts of boven/onder, tekst intact, zonder iets te uploaden.',
    h1: 'Pagina’s middendoor splitsen',
    resume:
      'Een opengeslagen gescand boek of schrift levert één PDF-pagina op die er in werkelijkheid twee bevat. VellumPDF snijdt elke pagina in twee helften, links en rechts of boven en onder, in de gekozen leesvolgorde, en kan alleen de liggende pagina’s snijden om een alleenstaande gescande omslag heel te laten. Er wordt geen enkele afbeelding herberekend: elke helft behoudt de originele inhoud, de tekst blijft selecteerbaar en het bestand verlaat uw apparaat niet.',
  },
  {
    path: '/outils/optimiser-web',
    title: 'Gratis een PDF optimaliseren voor het web (lineariseren) — VellumPDF',
    description:
      'Lineariseer een PDF zodat de eerste pagina op een website verschijnt vóór het einde van de download. Zonder kwaliteitsverlies en zonder het bestand te uploaden.',
    h1: 'Een PDF optimaliseren voor het web',
    resume:
      'Een PDF die op een website wordt gepubliceerd, wordt vaak volledig gedownload voordat de eerste pagina verschijnt. Linearisatie, ook wel „Fast Web View” genoemd, herschikt het bestand zodat de viewer de eerste pagina al vanaf de eerste bytes toont. VellumPDF past dit toe met qpdf, dat in uw browser draait, en comprimeert het bestand zonder de inhoud, de tekst of de bladwijzers te wijzigen.',
  },
  {
    path: '/outils/compresser',
    title: 'Gratis een PDF comprimeren, zonder het bestand te uploaden — VellumPDF',
    description:
      'Comprimeer een PDF en verklein het bestand, op het kwaliteitsniveau dat u kiest. Lokale en gratis verwerking: uw bestanden verlaten het apparaat niet.',
    h1: 'Een PDF comprimeren',
    resume:
      'Het bestandsformaat van een PDF verkleinen dient meestal om het per e-mail te versturen of om aan de limiet van een online formulier te voldoen. VellumPDF biedt vier niveaus: „Aanbevolen”, de standaardinstelling, comprimeert alleen te zware afbeeldingen opnieuw en houdt de tekst selecteerbaar; „Licht” herschrijft het bestand zonder kwaliteitsverlies; „Gebalanceerd” en „Maximaal” rasteriseren elke pagina als JPEG-afbeelding, wat het formaat sterker verkleint maar de tekst niet meer selecteerbaar maakt — nuttig voor een scan, minder voor een tekstdocument. In tegenstelling tot gewone online tools wordt geen enkel bestand naar een server verzonden: een PDF gratis comprimeren gebeurt volledig in uw browser, zonder account en zonder opgelegde groottelimiet.',
  },
  {
    path: '/outils/diviser',
    title: 'Gratis een PDF splitsen, per paginabereik — VellumPDF',
    description:
      'Splits een PDF per paginabereik, pagina voor pagina, in vaste blokken of in even en oneven pagina’s. Lokale verwerking, gratis en onbeperkt.',
    h1: 'Een PDF splitsen',
    resume:
      'VellumPDF splitst een PDF-document in meerdere afzonderlijke bestanden volgens de paginabereiken die u opgeeft, bijvoorbeeld pagina’s 1 tot 3 in één bestand en 4 tot 10 in een ander. Elk bereik levert een schoon PDF-bestand op, klaar om direct te downloaden. Het splitsen gebeurt in uw browser, zonder het document naar een server te sturen.',
  },
  {
    path: '/outils/extraire-pages',
    title: 'Gratis pagina’s uit een PDF halen — VellumPDF',
    description:
      'Selecteer de pagina’s die u wilt behouden in een lange PDF en exporteer ze naar een nieuw document. Volledig lokaal: geen enkel bestand gaat via een server.',
    h1: 'Pagina’s uit een PDF halen',
    resume:
      'Met deze tool kiest u in een soms omvangrijk PDF-document alleen de nuttige pagina’s en exporteert u ze naar een nieuw bestand. De selectie gebeurt door de pagina’s aan te geven vóór het exporteren. De extractie wordt berekend door uw browser, zonder het originele document vooraf te uploaden.',
  },
  {
    path: '/outils/supprimer-pages',
    title: 'Gratis pagina’s uit een PDF verwijderen — VellumPDF',
    description:
      'Kies de pagina’s die u uit een PDF wilt halen; de overige blijven in volgorde behouden. Lokale verwerking, gratis en onbeperkt, zonder het bestand te uploaden.',
    h1: 'Pagina’s uit een PDF verwijderen',
    resume:
      'Met deze tool geeft u de pagina’s aan van een PDF-document die u wilt verwijderen, of het nu om één pagina of meerdere bereiken gaat. De overblijvende pagina’s behouden hun oorspronkelijke volgorde in het geproduceerde bestand. Het verwijderen wordt berekend in uw browser, zonder het document vooraf te uploaden.',
  },
  {
    path: '/outils/organiser',
    title: 'Gratis pagina’s van een PDF ordenen — VellumPDF',
    description:
      'Orden een PDF: herschik of verwijder pagina’s aan de hand van miniaturen en exporteer daarna. Gratis, in uw browser, zonder het bestand te uploaden.',
    h1: 'Pagina’s van een PDF ordenen',
    resume:
      'Een PDF ordenen betekent bij VellumPDF pagina’s herschikken of verwijderen aan de hand van miniaturen in plaats van blindelings op paginanummer. Elke pagina verschijnt als voorbeeld; u sleept haar naar de nieuwe plek of verplaatst haar met twee pijltjes, een knop draait haar een kwartslag, een andere voegt een lege pagina in en een laatste verwijdert haar, waarbij een verwijderde pagina grijs zichtbaar blijft tot aan het exporteren, waarna ze nog hersteld kan worden. Deze visuele ordening voorkomt dat u de inhoud van een pagina alleen op basis van de positie in het document moet raden. Alleen een pagina dupliceren vereist een andere tool. De herschikking wordt lokaal berekend, in uw browser, zonder het bestand te uploaden of een account aan te maken.',
  },
  {
    path: '/outils/pivoter',
    title: 'Gratis pagina’s van een PDF draaien — VellumPDF',
    description:
      'Zet een scheve scan recht of een ondersteboven pagina goed: draai het hele document of alleen de gekozen pagina’s. Gratis, lokaal, in enkele seconden.',
    h1: 'Een PDF draaien',
    resume:
      'Deze tool draait de pagina’s van een PDF met 90°, 180° of 270°, in het hele document of alleen in een selectie van pagina’s — handig na een verkeerd georiënteerde scan. De draaiing wordt direct in de browser toegepast en het geproduceerde bestand staat klaar om te downloaden. Er wordt niets naar een server verzonden.',
  },
  {
    path: '/outils/redimensionner',
    title: 'Gratis een PDF herformatteren naar A4 — VellumPDF',
    description:
      'Zet een PDF van A3 om naar A4, of standaardiseer alle pagina’s op hetzelfde formaat — van A0 tot A6, Letter of op maat. Gratis, in uw browser.',
    h1: 'Een PDF herformatteren',
    resume:
      'Een PDF herformatteren schaalt alle pagina’s zodat ze hetzelfde formaat delen — van A0 tot A6, Letter, een formaat op maat of een aangepaste schaal —, waardoor u bijvoorbeeld een PDF van A3 naar A4 kunt omzetten voordat u die op een kantoorprinter afdrukt. De inhoud van elke pagina wordt in dezelfde verhouding geschaald en vervolgens gecentreerd met gelijke marges, zonder uitgerekt of afgesneden te worden; de staande of liggende oriëntatie volgt standaard die van elke pagina, of wordt aan allemaal opgelegd. Deze tool is bijzonder nuttig om een document met verschillende paginaformaten te standaardiseren voordat u het afdrukt. De berekening gebeurt volledig in uw browser, gratis en zonder verzending naar een server.',
  },
  {
    path: '/outils/livret',
    title: 'Gratis een boekje maken van een PDF, online — VellumPDF',
    description:
      'Plaats twee of vier pagina’s van een PDF op elk vel, om een document met minder papier af te drukken. Lokale verwerking, gratis en onbeperkt.',
    h1: 'Een boekje maken',
    resume:
      'Deze tool groepeert twee of vier pagina’s van een PDF-document op elk afgedrukt vel, in de juiste volgorde voor een boekjesinbinding. Het aantal benodigde vellen voor het afdrukken neemt daarmee evenredig af. De opmaak wordt berekend in uw browser, zonder het document naar een server te sturen.',
  },
  {
    path: '/outils/poster',
    title: 'Gratis een PDF afdrukken als poster — VellumPDF',
    description:
      'Verdeel een PDF-pagina over een raster van A4-, A3- of Letter-vellen om af te drukken en aan elkaar te plakken, met overlap en snijmarkeringen. Lokaal, gratis.',
    h1: 'Afdrukken als poster',
    resume:
      'VellumPDF vergroot een PDF-pagina en verdeelt haar over meerdere A4-, A3- of Letter-vellen, die na het afdrukken aan elkaar worden gemonteerd tot een groot formaat poster — handig zonder een grootformaatprinter bij de hand. Een instelbare overlap tussen de vellen vergemakkelijkt het plakken, en optionele snijmarkeringen geven aan waar te snijden en hoe elk vel te oriënteren. De berekening gebeurt in uw browser, zonder het document naar een server te sturen.',
  },
  {
    path: '/outils/imprimerie',
    title: 'Gratis een PDF voorbereiden voor de drukker — VellumPDF',
    description:
      'Voeg afloop, snij- en registermarkeringen toe aan een PDF voordat u die naar de drukker stuurt. TrimBox en BleedBox automatisch aangepast. Lokaal, gratis.',
    h1: 'Voorbereiden voor de drukker',
    resume:
      'Deze tool voegt aan een PDF-document de elementen toe die een professionele drukker verwacht: een afloop van de gekozen breedte, snijmarkeringen in elke hoek van de pagina en, optioneel, registermarkeringen en een kleurenbalk. De TrimBox- en BleedBox-zones van het bestand worden automatisch ingesteld, naast de vergrote MediaBox. De hele berekening gebeurt in uw browser, zonder het document naar een online dienst te sturen.',
  },
  {
    path: '/outils/pdf-vers-images',
    title: 'Gratis PDF omzetten naar PNG- of JPG-afbeeldingen — VellumPDF',
    description:
      'Exporteer elke pagina van een PDF als PNG- of JPG-afbeelding, op het kwaliteitsniveau dat u kiest, gebundeld in een ZIP-bestand. Lokale en gratis conversie.',
    h1: 'PDF naar afbeeldingen',
    resume:
      'VellumPDF zet elke pagina van een PDF om in een PNG- of JPG-afbeeldingsbestand, met drie beschikbare kwaliteitsniveaus afhankelijk van het beoogde gebruik, van snel versturen tot afdrukken. Het resultaat wordt geleverd in een ZIP-bestand, klaar om te downloaden. De conversie gebeurt in uw browser, zonder een online conversiedienst te gebruiken.',
  },
  {
    path: '/outils/extraire-images',
    title: 'Gratis de afbeeldingen uit een PDF halen — VellumPDF',
    description:
      'Haal alle in een PDF ingebedde afbeeldingen op, elk geëxporteerd als afzonderlijk bestand in een ZIP. Lokale verwerking, gratis en onbeperkt.',
    h1: 'De afbeeldingen uit een PDF halen',
    resume:
      'Deze tool doorloopt een PDF-document en haalt elke ingebedde afbeelding eruit, om die als afzonderlijk bestand te exporteren in plaats van vastgeplakt te laten aan het document. De opgehaalde afbeeldingen worden gebundeld in een ZIP-bestand, klaar om te downloaden. De extractie gebeurt in uw browser, zonder de PDF naar een server te sturen.',
  },
  {
    path: '/outils/images-vers-pdf',
    title: 'Gratis JPG en PNG omzetten naar PDF — VellumPDF',
    description:
      'Bundel meerdere foto’s of scans in JPG en PNG in één PDF-document, in de volgorde die u kiest. Gratis, onbeperkt, lokaal verwerkt.',
    h1: 'Afbeelding naar PDF',
    resume:
      'Deze tool bundelt meerdere afbeeldingsbestanden, JPG of PNG, tot één goed geordend PDF-document — handig om een reeks foto’s of scans als één bestand te versturen. U sleept de afbeeldingen, past de volgorde aan en krijgt de PDF. Alles gebeurt in uw browser, zonder verzending naar een externe dienst.',
  },
  {
    path: '/outils/pdf-vers-texte',
    title: 'Gratis tekst uit een PDF halen als .txt — VellumPDF',
    description:
      'Haal alle tekst uit een PDF op, per pagina, in een herbruikbaar .txt-bestand. Lokale extractie, zonder het document online te versturen.',
    h1: 'PDF naar tekst',
    resume:
      'VellumPDF haalt de tekst uit een PDF-document en levert die in een .txt-bestand, per pagina geordend, om te hergebruiken in een teksteditor of een andere tool. De extractie is gebaseerd op de tekst die daadwerkelijk in het bestand aanwezig is, zonder gebruik te maken van een externe AI-dienst. De verwerking gebeurt volledig in uw browser.',
  },
  {
    path: '/outils/compter-mots',
    title: 'Woorden tellen in een PDF, gratis online — VellumPDF',
    description:
      'Tel de woorden en tekens (met of zonder spaties) van een PDF, per pagina of binnen een paginabereik. Gratis, zonder account, er wordt niets verstuurd.',
    h1: 'Woorden tellen in een PDF',
    resume:
      'VellumPDF telt de woorden van een PDF, de tekens met en zonder spaties en de pagina’s, en schat de leestijd en de spreektijd. De telling wordt per pagina getoond en kan worden beperkt tot een bereik, om de titelpagina of de literatuurlijst van een scriptie buiten beschouwing te laten. Een woord wordt geteld zoals in een tekstverwerker, en Chinese, Japanse of Thaise tekst wordt door het woordenboek van de browser in woorden opgedeeld. De PDF wordt in uw browser gelezen en nergens naartoe gestuurd.',
  },
  {
    path: '/outils/pdf-vers-markdown',
    title: 'Gratis een PDF omzetten naar Markdown — VellumPDF',
    description:
      'Zet een PDF om in een gestructureerd Markdown-bestand: koppen worden afgeleid uit de tekengrootte van het document. Lokale verwerking, gratis, zonder upload.',
    h1: 'PDF naar Markdown',
    resume:
      'VellumPDF analyseert de opmaak van een PDF — lettergrootte, visuele hiërarchie — om een kopstructuur af te leiden en een goed georganiseerd Markdown-bestand te produceren, in plaats van een simpel blok tekst. Het resultaat wordt rechtstreeks hergebruikt in een documentatie-editor of een generator voor statische sites. De conversie gebeurt volledig in uw browser.',
  },
  {
    path: '/outils/assistant',
    title: 'Gratis een PDF samenvatten, lokaal — VellumPDF',
    description:
      'Vat een PDF samen, stel er een vraag over of vertaal een passage: een klein taalmodel dat op uw apparaat draait, zonder het document te versturen.',
    h1: 'Lokale PDF-assistent',
    resume:
      'VellumPDF downloadt eenmalig, in uw browser, een klein taalmodel dat vervolgens volledig op uw apparaat antwoordt: samenvatting, antwoord op een vraag, extractie van data en bedragen, vertaling van een passage. Het document wordt nooit naar een server gestuurd; alleen het model, waarvan de grootte wordt vermeld vóór de klik die het downloadt, komt van elders. De kwaliteit blijft die van een klein model, niet die van een jurist.',
  },
  {
    path: '/outils/transfert-appareils',
    title: 'Van telefoon naar computer: een PDF overzetten — VellumPDF',
    description:
      'Stuur een PDF of scan van uw telefoon naar de computer via een QR-code: het bestand gaat rechtstreeks van apparaat naar apparaat, zonder server of e-mail.',
    h1: 'Van telefoon naar computer',
    resume:
      'VellumPDF toont een QR-code op het ene apparaat; het andere leest die met de camera, en de twee browsers openen een rechtstreekse verbinding (WebRTC) waarlangs de bestanden in beide richtingen gaan. Alleen twee kleine koppelingsberichten, versleuteld met een sleutel die onze server nooit ziet, gaan via vellumpdf.ch. Elk ontvangen bestand wordt gecontroleerd met een SHA-256-vingerafdruk. Hetzelfde wifinetwerk wordt aanbevolen: sommige netwerken blokkeren rechtstreekse verbindingen.',
  },
  {
    path: '/outils/editer',
    title: 'Gratis een PDF annoteren, online — VellumPDF',
    description:
      'Voeg tekst toe, markeer een passage, teken vrij of stempel een afbeelding op een PDF, rechtstreeks in de browser. Gratis, zonder installatie.',
    h1: 'Een PDF annoteren',
    resume:
      'Met deze tool schrijft u op een PDF alsof u een pen gebruikt: tekst toevoegen op een precieze plaats, een passage markeren, vrij tekenen of een afbeelding als stempel plaatsen. Er is geen programma te installeren, de annotatie gebeurt op het scherm. Het geannoteerde document wordt in uw browser gegenereerd, zonder via een server te gaan.',
  },
  {
    path: '/outils/filigrane',
    title: 'Gratis een watermerk op een PDF plaatsen — VellumPDF',
    description:
      'Plaats een tekst- of afbeeldingswatermerk op de pagina’s van een PDF: positie, mozaïek, grootte, dekking, hoek, kleur en lettertype instelbaar. Lokaal, gratis.',
    h1: 'Een watermerk plaatsen',
    resume:
      'VellumPDF plaatst een tekst- of afbeeldingswatermerk (een logo, een stempel) op alle pagina’s van een PDF-document of op de pagina’s die u kiest, met volledige controle over de positie of het mozaïek, de grootte, de dekking, de hoek, de kleur, het lettertype en de laag, boven of onder de inhoud. Handig om een concept of een vertrouwelijk document te markeren voordat u het verspreidt. Het watermerk wordt in uw browser in het bestand verwerkt, zonder het document te versturen.',
  },
  {
    path: '/outils/superposer',
    title: 'Gratis twee PDF’s over elkaar leggen, online — VellumPDF',
    description:
      'Plaats een tweede PDF boven of onder elke pagina van de eerste: briefpapier, paginaonderlaag of kader. Lokale verwerking, gratis.',
    h1: 'Twee PDF’s over elkaar leggen',
    resume:
      'Twee PDF’s over elkaar leggen past het tweede document toe op elke pagina van het eerste, naar keuze boven of onder, om het effect te reproduceren van voorbedrukt briefpapier, een paginaonderlaag of een decoratief kader. In de modus „eerste pagina herhalen” wordt dezelfde laag toegepast op het hele document, ongeacht het aantal pagina’s; in de modus „pagina per pagina” volgt de laag pagina voor pagina. Een onderlaag past beter onder, een kader of een vermelding beter boven, om zichtbaar te blijven. Beide PDF-bestanden worden volledig in uw browser verwerkt, gratis en zonder verzending naar een server.',
  },
  {
    path: '/outils/numeroter',
    title: 'Gratis paginanummers toevoegen aan een PDF — VellumPDF',
    description:
      'Voeg een paginanummering toe aan een PDF: zes posities, aangepast formaat, lettertype, kleur, marge en pagina’s tegenover elkaar. Gratis, lokaal.',
    h1: 'Pagina’s nummeren',
    resume:
      'Deze tool voegt paginanummers toe aan een PDF-document, met zes posities boven of onder, een aanpasbaar formaat, lettertype, kleur, marge, een instelbare eerste en laatste pagina en de modus tegenoverliggende pagina’s — zoals een professionele drukker dat zou doen. De nummering wordt rechtstreeks in uw browser berekend en ingevoegd. Geen enkel bestand wordt naar een server gestuurd.',
  },
  {
    path: '/outils/signer',
    title: 'Gratis een PDF ondertekenen, zonder af te drukken — VellumPDF',
    description:
      'Teken uw handtekening met de muis of uw vinger en plaats haar nauwkeurig op de pagina van een PDF, zonder af te drukken of te scannen. Gratis, lokaal verwerkt.',
    h1: 'Een PDF ondertekenen',
    resume:
      'Een PDF online ondertekenen vereist bij VellumPDF geen afdrukken of scannen: u tekent uw handtekening op het scherm, met de muis, uw vinger of een pen, en plaatst haar vervolgens nauwkeurig op de pagina. De handtekening wordt rechtstreeks in de browser in het bestand verwerkt, pagina voor pagina, en het document gaat nooit via een externe server. De achtergrond van het scherm waarop u tekent, verschijnt niet in de uiteindelijke PDF: alleen de lijn blijft, met een transparante achtergrond. Deze handgeschreven handtekening heeft niet de waarde van een gekwalificeerde elektronische handtekening; gebruik daarvoor „Ondertekenen met certificaat”.',
  },
  {
    path: '/outils/qr-facture',
    title: 'Gratis Zwitserse QR-factuur, zonder iets te versturen — VellumPDF',
    description:
      'Maak een Zwitserse QR-factuur of voeg het betalingsgedeelte toe aan uw PDF-factuur: IBAN, QR-IBAN, QR-referentie of RF. Gratis en zonder iets te versturen.',
    h1: 'Zwitserse QR-factuur',
    resume:
      'VellumPDF maakt het betalingsgedeelte van een Zwitserse QR-factuur, met kwitantie en QR-code, volgens de Swiss Payment Standards: gestructureerde adressen, geverifieerde IBAN of QR-IBAN, QR-referentie van 27 cijfers of crediteurreferentie „RF” berekend op basis van uw factuurnummer, en optioneel bedrag in CHF of EUR. Deze wordt toegevoegd aan uw PDF-factuur of vormt een aparte pagina. Uw bankgegevens verlaten uw apparaat niet.',
  },
  {
    path: '/outils/creer-facture',
    title: 'Zwitserse factuur maken met QR-factuur, gratis — VellumPDF',
    description:
      'Maak online een Zwitserse factuur: regels, 8.1 % btw, totaal en het betalingsgedeelte van de QR-factuur onderaan de pagina. Gratis, zonder account, niets verzonden.',
    h1: 'Zwitserse factuur maken met QR-factuur',
    resume:
      'VellumPDF maakt een complete Zwitserse factuur als PDF: uw gegevens in de kop, het adres van de klant in het venster van een C5-envelop, een tabel met regels, btw berekend per tarief (8.1 %, 3.8 %, 2.6 % of 0 %), het totaal desgewenst afgerond op 5 rappen en het betalingsgedeelte van de QR-factuur onderaan de laatste pagina, conform de Swiss Payment Standards. De referentie wordt afgeleid van het factuurnummer. De factuur kan in het Engels, Frans, Duits of Italiaans worden opgesteld, en alles wordt in uw browser berekend.',
  },
  {
    path: '/outils/creer-formulaire',
    title: 'Gratis een invulbaar PDF-formulier maken — VellumPDF',
    description:
      'Zet een PDF om in een invulbaar formulier: tekst, vakjes, lijsten, data, handtekening. Automatische velddetectie, zonder het bestand te uploaden.',
    h1: 'Een PDF-formulier maken',
    resume:
      'VellumPDF zet een PDF, of een lege pagina, om in een op het scherm ingevuld formulier: tekstvelden met één of meerdere regels, selectievakjes, keuzerondjes, keuzelijsten, datumvelden en handtekeningvakken. Een knop vindt zelf de reeksen onderstrepingstekens of puntjes, lijnen, vakjes en lege kaders van een af te drukken formulier, en geeft elk veld de naam van het bijbehorende label. Elk veld kan worden aangepast: naam, verplicht, hint, standaardwaarde, tekstgrootte, maximum aantal tekens, één teken per vakje. Het resultaat is een standaard PDF-formulier, in te vullen in Acrobat Reader, in de voorvertoning van macOS of in browsers; het document verlaat het apparaat niet.',
  },
  {
    path: '/outils/metadonnees',
    title: 'Gratis de metadata van een PDF wijzigen — VellumPDF',
    description:
      'Bekijk, wijzig of verwijder de titel, auteur, onderwerp, trefwoorden en XMP-metadata van een PDF voordat u het verspreidt. Lokaal, gratis.',
    h1: 'Metadata van een PDF',
    resume:
      'Deze tool toont de metadata van een PDF-document — titel, auteur, onderwerp, trefwoorden — en laat u die corrigeren of verwijderen voordat u het bestand deelt, bijvoorbeeld om de naam van een auteur of een programma te verwijderen die daar per ongeluk in bleef staan. De wijziging gebeurt in uw browser, zonder het document naar een derde te versturen.',
  },
  {
    path: '/outils/proteger',
    title: 'Gratis een PDF beveiligen met wachtwoord — VellumPDF',
    description:
      'Versleutel een PDF met AES-256 met een wachtwoord en beperk zo nodig het afdrukken, kopiëren of bewerken. Lokaal, zonder het bestand te uploaden.',
    h1: 'Een PDF beveiligen',
    resume:
      'VellumPDF versleutelt een PDF-document met een wachtwoord, volgens de AES-256-standaard, en toont in real time de sterkte van het gekozen wachtwoord terwijl u typt. Eenmaal beveiligd, opent het bestand niet meer zonder dat wachtwoord. De versleuteling wordt in uw browser berekend: noch het document, noch het wachtwoord wordt naar een server verzonden.',
  },
  {
    path: '/outils/nettoyer',
    title: 'Gratis een PDF opschonen, zonder te uploaden — VellumPDF',
    description:
      'Verwijdert ingebedde JavaScript, automatische acties bij het openen en acties gekoppeld aan links in een PDF. Lokale verwerking, gratis, zonder upload.',
    h1: 'Een PDF opschonen',
    resume:
      'VellumPDF onderzoekt een PDF-document en verwijdert ingebedde JavaScript-code, acties die geprogrammeerd zijn om bij het openen uit te voeren en acties gekoppeld aan klikbare links — mechanismen die soms met kwaadaardige bedoelingen worden gebruikt. De zichtbare inhoud van het document wordt niet gewijzigd, alleen deze actieve elementen worden verwijderd. De analyse en opschoning gebeuren rechtstreeks in uw browser.',
  },
  {
    path: '/outils/comparer',
    title: 'Gratis twee PDF’s vergelijken, online — VellumPDF',
    description:
      'Upload twee versies van hetzelfde document en zie wat er veranderd is, woord voor woord in tekstmodus of afbeelding voor afbeelding in visuele modus.',
    h1: 'Twee PDF’s vergelijken',
    resume:
      'Deze tool vergelijkt twee versies van een PDF-document en geeft aan wat is toegevoegd, gewijzigd of verwijderd, met twee leesmodi: een woord-voor-woordvergelijking voor de tekst, een afbeelding-voor-afbeeldingvergelijking voor de opmaak. De verschillen worden rechtstreeks op de pagina’s gemarkeerd. Beide bestanden worden in uw browser verwerkt, zonder verzending naar een server.',
  },
  {
    path: '/outils/lot',
    title: 'Gratis meerdere PDF’s verwerken, in batch — VellumPDF',
    description:
      'Pas hetzelfde watermerk, dezelfde draaiing of compressie toe op een hele batch PDF’s en download het resultaat in één bestand. Lokale verwerking.',
    h1: 'Batchverwerking',
    resume:
      'VellumPDF past dezelfde bewerking — watermerk, draaiing of compressie — toe op meerdere PDF-documenten tegelijk, waardoor u de handeling niet per bestand hoeft te herhalen. Het resultaat wordt geleverd in één gecomprimeerd bestand, klaar om te downloaden. Zelfs met tientallen bestanden blijft de verwerking lokaal, in uw browser.',
  },
  {
    path: '/outils/chaine',
    title: 'Gratis een verwerkingsketen voor PDF maken — VellumPDF',
    description:
      'Stel een reeks stappen samen (recht zetten, comprimeren, nummeren, PDF/A…) en pas ze toe op tientallen bestanden. Opgeslagen, exporteerbaar. Lokale verwerking.',
    h1: 'Verwerkingsketen',
    resume:
      'VellumPDF laat u een recept samenstellen, een geordende lijst van stappen gekozen uit de bewerkingen van de applicatie, en die vervolgens toepassen op meerdere PDF-documenten tegelijk, in plaats van één enkele bewerking zoals bij batchverwerking. Het recept wordt in de browser opgeslagen, hernoemd, geëxporteerd naar een klein deelbaar tekstbestand en elders weer geïmporteerd. Elk mislukt bestand wordt gesignaleerd met de naam en de stap die mislukte, nooit vermengd met de geslaagde bestanden. De verwerking, zelfs met honderd bestanden, blijft lokaal, in uw browser.',
  },
  {
    path: '/outils/rogner',
    title: 'Gratis de marges van een PDF bijsnijden — VellumPDF',
    description:
      'Snij de marges van een PDF bij op alle pagina’s, met een live voorvertoning van het resultaat vóór het exporteren. Gratis, onbeperkt, in uw browser.',
    h1: 'Een PDF bijsnijden',
    resume:
      'Deze tool snijdt de marges van een PDF-document bij op alle pagina’s, met een live voorvertoning die het resultaat toont vóór bevestiging — handig om een nutteloze scanrand te verwijderen of een opmaak aan te passen. Het bijsnijden wordt in uw browser berekend. Er wordt geen enkel bestand naar een server gestuurd tijdens de bewerking.',
  },
  {
    path: '/outils/aplatir',
    title: 'Gratis een PDF platmaken, online en zonder upload — VellumPDF',
    description:
      'Een PDF platmaken versmelt formulieren en annotaties met de pagina: niets kan meer worden bewerkt en alles verschijnt overal hetzelfde. Gratis, in uw browser.',
    h1: 'Een PDF platmaken',
    resume:
      'Een PDF platmaken versmelt de ingevulde formuliervelden en de annotaties met de inhoud van elke pagina, om een vast document te produceren waarin niets meer per ongeluk gewijzigd, uitgevinkt of verplaatst kan worden — het klassieke gebruik van het platmaken van een PDF voordat een volledig formulier wordt gearchiveerd. De bewerking wordt in één keer op het hele bestand toegepast en gebeurt volledig in uw browser, zonder verzending naar een server; een met wachtwoord beveiligde PDF moet eerst worden ontgrendeld. Een PDF platmaken is niet hetzelfde als hem beveiligen: tekst kopiëren en afdrukken blijven mogelijk. Het resultaat is niet omkeerbaar, bewaar het origineel als het formulier nog gewijzigd moet kunnen worden.',
  },
  {
    path: '/outils/reparer',
    title: 'Gratis een beschadigde PDF repareren, online — VellumPDF',
    description:
      'Bouwt de interne structuur van een beschadigde PDF opnieuw op — verwijzingstabel hersteld — zodat hij weer opent. Lokale verwerking, gratis.',
    h1: 'Een PDF repareren',
    resume:
      'VellumPDF analyseert een PDF die niet meer opent of een foutmelding geeft, en bouwt de interne verwijzingstabel ervan opnieuw op om weer een geldig bestand te produceren. De herstelbare inhoud — tekst en afbeeldingen — wordt zo veel mogelijk behouden tijdens de bewerking. De reparatie gebeurt volledig in uw browser, zonder het beschadigde document naar een server te sturen.',
  },
  {
    path: '/outils/ameliorer-scan',
    title: 'PDF-kwaliteit verbeteren, scan leesbaar maken — VellumPDF',
    description:
      'Maak een wazige scan of foto van een document leesbaar: geen schaduwen, witte achtergrond, scherpere tekst, rechte pagina. Gratis, zonder upload.',
    h1: 'Kwaliteit van een gescande PDF verbeteren',
    resume:
      'Een pagina die in de schaduw is gefotografeerd, een wazige scan of een bleke fotokopie wordt weer leesbaar, en u ziet het resultaat voordat u het genereert. De tool schat de kleur van het papier zone per zone en brengt elke zone terug naar wit, terwijl een gewone contrastinstelling het donkere deel juist zwarter maakt. Foto’s en kleurvlakken die op de pagina zijn gedrukt, blijven behouden. De verwerking gebeurt volledig in uw browser, zonder dat een enkele pagina naar een server wordt gestuurd.',
  },
  {
    path: '/outils/pages-blanches',
    title: 'Gratis lege pagina’s uit een PDF verwijderen — VellumPDF',
    description:
      'Detecteer de lege pagina’s van een gescande PDF en verwijder ze in één keer. Instelbare gevoeligheid om scannerruis te negeren. Gratis en lokaal.',
    h1: 'Lege pagina’s verwijderen',
    resume:
      'VellumPDF onderzoekt elke pagina van een gescande PDF, meet het aandeel werkelijk bedrukt oppervlak met negatie van een strook aan de randen — waar een invoer een schaduw of een donkere rand achterlaat — en toont de lege pagina’s al gemarkeerd in een raster van miniaturen. Een gevoeligheidsregelaar verschuift de grens tussen „lege pagina” en „bijna lege pagina”, en elk vakje kan handmatig worden aangepast voordat u exporteert. De behouden pagina’s worden gekopieerd zoals ze zijn, zonder rasterisatie of hercompressie: de originele tekst, kwaliteit en grootte blijven intact. Alles wordt berekend door uw browser, geen enkele pagina wordt naar een server gestuurd.',
  },
  {
    path: '/outils/pages-en-double',
    title: 'Gratis dubbele pagina’s in een PDF detecteren — VellumPDF',
    description:
      'Vind pagina’s die twee keer gescand zijn in een PDF en behoud slechts één exemplaar. Visuele en tekstuele vergelijking, instelbare tolerantie. Gratis, zonder upload.',
    h1: 'Dubbele pagina’s detecteren',
    resume:
      'VellumPDF berekent een visuele vingerafdruk van elke pagina — een 64-bits handtekening afgeleid uit de lage frequenties van de afbeelding, ongevoelig voor scannerruis en een verschuiving van enkele millimeters — en groepeert vervolgens de pagina’s waarvan de vingerafdrukken overeenkomen. Wanneer het document een tekstlaag heeft, wordt die eveneens vergeleken, wat voorkomt dat twee verschillend ingevulde exemplaren van hetzelfde formulier verward worden. De groepen worden naast elkaar getoond: het eerste exemplaar wordt behouden, de volgende worden voorgesteld voor verwijdering en kunnen nog worden uitgevinkt. Het geproduceerde bestand behoudt de originele pagina’s zonder ze opnieuw te comprimeren, en de analyse gebeurt volledig in uw browser.',
  },
  {
    path: '/outils/redresser',
    title: 'Gratis een gescande PDF recht zetten — VellumPDF',
    description:
      'Zet scheve of ondersteboven gescande pagina’s recht: rotatie per pagina gedetecteerd, met één klik te corrigeren. Gratis, lokaal, zonder kwaliteitsverlies.',
    h1: 'De oriëntatie van scans rechtzetten',
    resume:
      'VellumPDF bepaalt de leesrichting van elke pagina van een scan: de verdeling van de tekstregels geeft eerst aan of de pagina liggend of staand is; om de juiste richting van de omgekeerde te onderscheiden, leest de tekstherkenning een strook van de pagina in beide richtingen en houdt het meest zekere oordeel aan. De voorgestelde rotatie verschijnt op elke miniatuur, al toegepast in de voorvertoning, en één klik draait haar nog een kwartslag verder. De correctie wordt vastgelegd in de PDF als weergave-instructie: er wordt niets gerasteriseerd, er is geen kwaliteitsverlies en de bewerking blijft omkeerbaar. Een pagina zonder tekst — foto, illustratie, lege pagina — biedt geen regels om te meten en blijft ongewijzigd. De herkenningsmotor wordt door VellumPDF zelf geleverd en draait op uw apparaat: het document wordt nooit verzonden.',
  },
  {
    path: '/outils/scanner',
    title: 'Gratis scannen naar PDF met de telefoon — VellumPDF',
    description:
      'Fotografeer uw pagina’s met de camera van uw telefoon en krijg een PDF met meerdere pagina’s, zonder app en zonder het bestand naar een server te sturen.',
    h1: 'Scannen met de camera',
    resume:
      'VellumPDF zet de camera van uw telefoon of computer om in een scanner: elke gefotografeerde pagina wordt toegevoegd aan een lijst die u kunt herschikken of bijwerken voordat u de PDF genereert. Een optie maakt de achtergrond en het contrast van de foto’s automatisch schoon, zoals een echte scanner. Als de camera niet beschikbaar is, vervangt het rechtstreeks importeren van een foto dit. Geen enkele afbeelding verlaat uw apparaat: alle verwerking gebeurt in de browser.',
  },
  {
    path: '/outils/rechercher',
    title: 'Gratis een woord zoeken in meerdere PDF’s — VellumPDF',
    description:
      'Indexeer een map met PDF’s in uw browser en zoek een naam, een bedrag of een datum in alle bestanden tegelijk. Er wordt niets verzonden, gratis.',
    h1: 'Zoeken in meerdere PDF’s',
    resume:
      'VellumPDF leest de tekst van elke pagina van een map met PDF’s die in de browser is geplaatst, en organiseert die in een IndexedDB-index, eigen aan dit apparaat. Een zoekopdracht die hoofdletters en accenten negeert, vindt vervolgens een naam, een bedrag of een datum in alle documenten tegelijk, met een gemarkeerd fragment per pagina. De index bevat alleen de tekst: de bestanden zelf worden nooit gekopieerd, laat staan naar een server gestuurd, en een knop wist de index volledig wanneer u dat wilt. Een pagina zonder tekst — een niet-herkende scan — wordt geteld en gesignaleerd in plaats van stilzwijgend genegeerd.',
  },
  {
    path: '/outils/pdf-vers-word',
    title: 'Gratis PDF omzetten naar Word, zonder te uploaden — VellumPDF',
    description:
      'Zet een PDF om in bewerkbaar Word: koppen, alinea’s, vet en cursief afgeleid uit de tekst. Lokale en gratis conversie, zonder het bestand te uploaden.',
    h1: 'PDF naar Word',
    resume:
      'VellumPDF zet een PDF-document om in een Word-bestand (.docx) dat rechtstreeks bewerkbaar is in Word, LibreOffice of Pages. De tool haalt de tekst van het document op en leidt daar een structuur uit af — kopniveaus gedetecteerd op basis van de tekengrootte, opnieuw samengestelde alinea’s, behouden vet en cursief — en scheidt elke PDF-pagina met een pagina-einde. Het gaat om een export van de inhoud en niet om een kopie van de opmaak: kolommen, tabellen, afbeeldingen en exacte positionering worden niet gereproduceerd. De conversie wordt door uw browser berekend, het bestand wordt niet verzonden of opgeslagen.',
  },
  {
    path: '/outils/pdf-vers-excel',
    title: 'Gratis PDF omzetten naar Excel, lokaal — VellumPDF',
    description:
      'Haal de tabellen uit een PDF naar een Excel-bestand (.xlsx) of CSV, één werkblad per pagina, scheidingsteken naar keuze. Lokale en gratis detectie, zonder upload.',
    h1: 'PDF naar Excel',
    resume:
      'VellumPDF lokaliseert de tabellen van een PDF-document aan de hand van de positie van de tekst op de pagina — de spaties die zich van regel tot regel herhalen, tekenen de kolommen — en reproduceert die in een Excel-werkmap (.xlsx), één werkblad per pagina, of in een CSV-bestand met het scheidingsteken dat Excel verwacht. Waarden geschreven in het Zwitserse formaat, zoals 1’234.50, worden herkend als getallen; dubbelzinnige waarden blijven tekst in plaats van fout geconverteerd te worden. Een voorvertoning toont de gedetecteerde rijen vóór het downloaden, en een document zonder regelmatig raster kan regel voor regel worden geëxporteerd. Alles wordt op uw apparaat berekend.',
  },
  {
    path: '/outils/pdf-vers-powerpoint',
    title: 'Gratis PDF naar PowerPoint, zonder iets te uploaden — VellumPDF',
    description:
      'Zet een PDF om in PowerPoint (.pptx): één getrouwe dia per pagina, met de tekst in de notities. Gratis en zonder het bestand te uploaden.',
    h1: 'PDF naar PowerPoint',
    resume:
      'VellumPDF zet elke gekozen pagina van een PDF om in een PowerPoint-dia in het formaat van de pagina, als scherpe afbeelding: lettertypen, grafieken en opmaak blijven identiek. De tekst is niet bewerkbaar op de dia, maar wordt gekopieerd naar de sprekersnotities, waar hij leesbaar en doorzoekbaar blijft. Alles wordt in uw browser berekend, zonder server.',
  },
  {
    path: '/outils/office-vers-pdf',
    title: 'Gratis Word of Excel omzetten naar PDF — VellumPDF',
    description:
      'Zet uw .docx-, .xlsx- en .pptx-bestanden om in PDF met selecteerbare tekst, in uw browser. Gratis, zonder account, zonder het document te uploaden.',
    h1: 'Office naar PDF',
    resume:
      'VellumPDF zet een Word-document (.docx), een Excel-werkmap (.xlsx) of een PowerPoint-presentatie (.pptx) om in PDF zonder via een server te gaan. Het bestand wordt gelezen zoals het geschreven is — alinea’s, koppen, vet en cursief, lijsten, tabellen, afbeeldingen, werkbladen, dia’s — en opnieuw samengesteld in een PDF met echte tekst: selecteerbaar, doorzoekbaar en licht, nooit een schermafbeelding van de pagina’s. De opmaak wordt gereconstrueerd, niet gekopieerd: een brief, een verslag, een eenvoudig werkblad of een simpele presentatie komen er getrouw uit, een complex sjabloon verschuift. Kop- en voetteksten verschijnen op elke pagina, met paginanummers; de voetnoten worden aan het eind gebundeld; wat niet behouden blijft — grafieken, zwevende vormen — wordt na de conversie vermeld in plaats van weggelaten. De oude formaten .doc, .xls en .ppt worden niet ondersteund: sla ze eerst op in het huidige formaat. Meerdere bestanden kunnen tegelijk worden geconverteerd en worden teruggegeven in een ZIP. Ook de OpenDocument-formaten van LibreOffice (.odt, .ods, .odp), Markdown en gewone tekst worden geaccepteerd.',
  },
  {
    path: '/outils/odt-vers-pdf',
    title: 'Gratis ODT omzetten naar PDF (LibreOffice) — VellumPDF',
    description:
      'Zet .odt-, .ods- en .odp-bestanden om in PDF met selecteerbare tekst, inclusief kop- en voetteksten en bladwijzers. Gratis, zonder iets te uploaden.',
    h1: 'ODT naar PDF',
    resume:
      'VellumPDF zet een tekstdocument (.odt), een werkblad (.ods) of een presentatie (.odp) in het OpenDocument-formaat, dat van LibreOffice, OpenOffice en Collabora, om in PDF, zonder programma’s te installeren of het bestand te uploaden. Stijlen, koppen, genummerde lijsten, tabellen, afbeeldingen en links worden in het document gelezen en opnieuw samengesteld in een PDF met echte, selecteerbare en doorzoekbare tekst. Kop- en voetteksten, met paginanummers, blijven behouden; voetnoten worden aan het eind gebundeld; koppen worden bladwijzers. Grafieken, formules en getekende vormen blijven niet behouden: wat ontbreekt, wordt na de conversie vermeld.',
  },
  {
    path: '/outils/markdown-vers-pdf',
    title: 'Gratis Markdown omzetten naar PDF — VellumPDF',
    description:
      'Zet een .md-bestand of geplakte Markdown om in PDF: koppen als bladwijzers, tabellen, code, taaklijsten, klikbare links. Zonder iets te uploaden.',
    h1: 'Markdown naar PDF',
    resume:
      'VellumPDF maakt de opmaak van een Markdown-bestand (.md), of geplakte tekst, in PDF, rechtstreeks in de browser. De GitHub-syntaxis wordt begrepen: koppen, lijsten en taaklijsten, uitgelijnde tabellen, citaten, codeblokken in een monospace-lettertype, doorgehaalde tekst, klikbare links. U kiest het papierformaat (A4, Letter, A5), de oriëntatie, de marges, het lettertype (Helvetica, Times, Courier), de tekstgrootte en de paginanummering; koppen worden de bladwijzers van de PDF. Afbeeldingen waarnaar met een pad wordt verwezen, worden opgenomen als u ze samen met het bestand aanlevert; online afbeeldingen worden niet gedownload.',
  },
  {
    path: '/outils/nettoyer-texte-ia',
    title: 'ChatGPT- of AI-tekst gratis opschonen — VellumPDF',
    description:
      'Verwijder onzichtbare tekens, Markdown-resten, utm-trackers en chatbotzinnen uit een AI-tekst. Elke correctie is ongedaan te maken. Gratis, niets verzonden.',
    h1: 'AI-tekst opschonen',
    resume:
      'VellumPDF schoont een tekst op die uit ChatGPT, Claude, Gemini of Copilot is gekopieerd, rechtstreeks in de browser. Het verwijdert onzichtbare tekens (spaties zonder breedte, zachte afbreekstreepjes, richtingtekens), vervangt misplaatste speciale spaties en Cyrillische of Griekse letters die in Latijnse woorden zijn geglipt, en wist achtergebleven Markdown (#, **, opsommingstekens), losse bronverwijzingen zoals 【4:0†source】 of [1], trackingparameters zoals utm_source=chatgpt.com, bronlabels die met het antwoord zijn meegekopieerd en de openings- of slotzinnen van de chatbot. Elke correctie wordt vermeld en kan met één klik ongedaan worden gemaakt. Formuleringen die vaak in AI-teksten voorkomen worden als aanwijzingen gemarkeerd, zonder score: er wordt geen percentage “door AI geschreven” getoond, omdat zulke detectors zich te vaak vergissen.',
  },
  {
    path: '/outils/epub-vers-pdf',
    title: 'Gratis EPUB omzetten naar PDF — VellumPDF',
    description:
      'Zet een EPUB-e-book om in een gepagineerde PDF: hoofdstukken, afbeeldingen, inhoudsopgave als bladwijzers. Gratis, zonder het boek te uploaden.',
    h1: 'EPUB naar PDF',
    resume:
      'VellumPDF zet een e-book in EPUB-formaat om in een gepagineerde PDF, rechtstreeks in de browser. De hoofdstukken blijven in leesvolgorde, met koppen, alinea’s, lijsten, tabellen, afbeeldingen en links; de inhoudsopgave van het boek wordt de klikbare inhoudsopgave van de PDF. U kiest het formaat (standaard A5, zoals een pocketboek, of A4 en Letter), de oriëntatie, de marges, het lettertype (Times, Helvetica, Courier), de tekstgrootte en de paginanummering. De eigen opmaak van de uitgever blijft niet behouden, en een met DRM beveiligd boek kan niet worden geconverteerd. Het bestand verlaat uw apparaat niet.',
  },
  {
    path: '/outils/rtf-vers-pdf',
    title: 'Gratis RTF omzetten naar PDF — VellumPDF',
    description:
      'Zet een RTF-document uit WordPad, TextEdit of Word om in een PDF met echte tekst: opmaak, tabellen, afbeeldingen. Gratis, zonder te uploaden.',
    h1: 'RTF naar PDF',
    resume:
      'VellumPDF zet een document in RTF-formaat (Rich Text Format), dat van WordPad, TextEdit en veel beheersoftware, om in PDF, zonder programma’s te installeren of het bestand te uploaden. Het document wordt gelezen zoals het geschreven is — lettertypen, vet, cursief, onderstreping, kleuren, uitlijningen, inspringingen, lijsten, eenvoudige tabellen, afbeeldingen en links — en opnieuw samengesteld in een PDF met echte, selecteerbare en doorzoekbare tekst. De opmaak wordt gereconstrueerd: een brief of een notitie komt er getrouw uit, een uitgebreide opmaak verschuift. Meerdere bestanden kunnen tegelijk worden geconverteerd.',
  },
  {
    path: '/outils/numerotation-bates',
    title: 'Gratis Bates-nummering voor uw PDF’s — VellumPDF',
    description:
      'Breng een doorlopend Bates-stempel (voorvoegsel + teller) aan op één of meerdere PDF’s, voor de productie van documenten. Lokale verwerking, gratis, zonder upload.',
    h1: 'Bates-nummering',
    resume:
      'VellumPDF brengt een doorlopend Bates-kenmerk aan — voorvoegsel, teller met vast aantal cijfers, optioneel achtervoegsel — op elke pagina van één of meerdere PDF’s, in de volgorde waarin u uw documenten rangschikt. De teller loopt zonder onderbreking door van het ene bestand naar het volgende, zoals vereist bij de productie van documenten in een advocatenkantoor, en een voorvertoning toont het eerste en het laatste nummer van elk bestand vóór bevestiging. De nummering wordt rechtstreeks in uw browser berekend: uw soms vertrouwelijke documenten gaan nooit via een server.',
  },
  {
    path: '/outils/diviser-par-taille',
    title: 'Gratis een PDF splitsen op grootte (MB) — VellumPDF',
    description:
      'Splits een PDF in meerdere delen onder een maximale grootte (5, 10, 20, 25 MB), om de limieten van bijlagen te omzeilen. Lokale verwerking.',
    h1: 'Een PDF splitsen op grootte',
    resume:
      'VellumPDF splitst een omvangrijke PDF in meerdere bestanden, elk onder de maximale grootte die u kiest, in MB — standaard 10 MB, de meest gangbare limiet voor een e-mailbijlage. Elk deel wordt gemeten op het werkelijk geëxporteerde bestand, niet geschat, en geleverd in een ZIP-bestand met het aantal pagina’s en de grootte van elk deel. Een afzonderlijke pagina die te zwaar is om alleen onder de limiet te passen, vormt haar eigen deel en wordt gesignaleerd. Het splitsen wordt in uw browser berekend, zonder dat het document uw apparaat verlaat.',
  },
  {
    path: '/outils/signets',
    title: 'Gratis PDF-bladwijzers: klikbare inhoudsopgave — VellumPDF',
    description:
      'Lees, hernoem en herschik de bladwijzers van een PDF, of maak een inhoudsopgave vanaf nul. Gratis, in uw browser, zonder enige upload.',
    h1: 'Bladwijzers en inhoudsopgave van een PDF',
    resume:
      'VellumPDF opent de inhoudsopgave van een PDF-document en maakt die bewerkbaar: elke bladwijzer kan hernoemd worden, naar een andere pagina verwijzen, een niveau terugspringen, verplaatst of verwijderd worden. Een document zonder inhoudsopgave begint met een lege lijst, waaraan u zelf uw eigen items toevoegt om een klikbaar overzicht te krijgen — handig bij een verslag, een scriptie of een contract van tientallen pagina’s. Het opgeslagen bestand behoudt de tekst, de afbeeldingen en de lettertypen: alleen de bladwijzerboom wordt herschreven. Zowel het lezen als het schrijven gebeurt op uw apparaat, het document wordt nooit naar een server verzonden.',
  },
  {
    path: '/outils/table-des-matieres',
    title: 'Gratis een inhoudsopgave voor PDF maken — VellumPDF',
    description:
      'Detecteert de koppen van een PDF op tekengrootte en nummering, stelt een bewerkbare hiërarchie voor en schrijft die als bladwijzers en afgedrukte pagina. Gratis.',
    h1: 'Een inhoudsopgave maken',
    resume:
      'VellumPDF analyseert de tekstlaag van een PDF om de koppen te detecteren: een grotere lettergrootte dan de hoofdtekst, vet, nummering („1.”, „1.2”, „Artikel 3”), positie boven op de pagina. Daaruit ontstaat een hiërarchie van twee of drie niveaus, volledig bewerkbaar — hernoemen, van niveau wisselen, verwijderen, een item toevoegen — voordat die in het document als klikbare bladwijzers wordt vastgelegd. Een optie voegt bovendien, aan het begin van het bestand, een afgedrukte inhoudsopgavepagina toe met elke titel en het paginanummer, verschoven naargelang de ingevoegde pagina’s. De analyse en het vastleggen gebeuren volledig in uw browser.',
  },
  {
    path: '/outils/pieces-jointes',
    title: 'Gratis de bijlagen van een PDF beheren — VellumPDF',
    description:
      'Bekijk, haal op, voeg toe of verwijder de bestanden die in een PDF zijn ingebed (naam, grootte, type, beschrijving). Volledig lokale verwerking, zonder upload.',
    h1: 'Bijlagen van de PDF',
    resume:
      'VellumPDF leest het bijlagenmechanisme van een PDF (dat wat e-facturen of juridische dossiers gebruiken om hun bijlagen in te bedden) en stelt de lijst samen: naam, grootte, type en beschrijving van elk bestand. Elk document wordt afzonderlijk opgehaald of allemaal samen in een ZIP; nieuwe bestanden, van elk type, worden toegevoegd door ze simpelweg te plaatsen, en een bestaande bijlage wordt met één klik verwijderd. Er wordt niets naar een server verzonden: zowel het lezen als het schrijven van de PDF gebeurt op uw apparaat.',
  },
  {
    path: '/outils/inspecter',
    title: 'Gratis een PDF controleren voor het verzenden — VellumPDF',
    description:
      'Mislukte zwartlakking, eerdere versies, metadata, trackers in links, AI-resten, scripts: één rapport voor u een PDF verstuurt. Niets verlaat uw apparaat.',
    h1: 'Controle voor het verzenden',
    resume:
      'Voordat u een PDF verstuurt, zegt VellumPDF u in één rapport wat het document prijsgeeft zonder dat de auteur het weet, zonder iets te wijzigen: tekst die nog leesbaar is onder een zwarte rechthoek, eerdere versies die door een incrementele opslag zijn bewaard en de tekst die ze bevatten, metadata (auteur, software, data), links met trackers (campagneparameters, klik-ID’s, links die door een e-mailfilter zijn herschreven), technische resten van een AI-assistent, JavaScript en automatische acties, onzichtbare tekst of tekst buiten de pagina, bijlagen, formuliervelden, optionele lagen, annotaties en hun auteurs, versleuteling. Er wordt geen score “geschreven door een AI” berekend. Elk punt verwijst naar de VellumPDF-tool die het corrigeert, en het rapport wordt als PDF gedownload met de SHA-256-vingerafdruk van het gecontroleerde bestand. De controle gebeurt volledig in uw browser: het document wordt nooit verstuurd.',
  },
  {
    path: '/outils/accessibilite',
    title: 'Gratis de toegankelijkheid van een PDF controleren — VellumPDF',
    description:
      'Rapport punt voor punt: titel, taal, echte tekst of scan, labels, alternatieve teksten, contrast, beperkingen. Er wordt niets gewijzigd of verstuurd.',
    h1: 'Toegankelijkheidscontrole',
    resume:
      'VellumPDF leest een PDF en vertelt wat een blinde persoon ervan zal merken: of het document een titel heeft en vraagt die weer te geven, of de taal is opgegeven, of het echte tekst bevat of alleen de afbeelding van een scan, of het gelabeld is voor een schermlezer, of afbeeldingen alternatieve tekst hebben, of koppen hiërarchisch zijn opgebouwd, of formuliervelden een beschrijving hebben, of het contrast de door WCAG 2.1 vereiste verhouding van 4,5:1 haalt en of de beperkingen tekstextractie voor toegankelijkheidsdoeleinden toestaan. Elk rood punt leidt naar de tool van VellumPDF die het corrigeert wanneer die bestaat; het rapport eindigt met de lijst van wat niet gecontroleerd is en wordt gedownload als tekstbestand. De analyse gebeurt volledig in uw browser: het document wordt nooit naar een server gestuurd.',
  },
  {
    path: '/outils/inventaire',
    title: 'Gratis PDF-inventaris, CSV en Excel exporteren — VellumPDF',
    description:
      'Upload meerdere PDF’s en krijg een overzichtstabel (pagina’s, grootte, formaat, auteur, versleuteling, tekst, bijlagen), exporteerbaar naar CSV of Excel. Lokaal.',
    h1: 'PDF-inventaris',
    resume:
      'VellumPDF analyseert meerdere PDF’s tegelijk en haalt er een tabel uit: aantal pagina’s, gewicht, paginaformaat, titel, auteur, aanmaakdatum, aanwezigheid van versleuteling, aanwezigheid van een tekstlaag en aantal bijlagen. De tabel wordt geëxporteerd naar CSV of naar een Excel-werkmap, handig om een batch ontvangen of gearchiveerde documenten te ordenen. Elk bestand wordt rechtstreeks door uw browser gelezen, zonder overdracht naar een server.',
  },
  {
    path: '/outils/niveaux-de-gris',
    title: 'Gratis een PDF omzetten naar grijstinten — VellumPDF',
    description:
      'Zet een gekleurde PDF om in grijstinten en druk goedkoper af: resolutie naar keuze, voor/na-voorvertoning. Lokale verwerking, zonder upload.',
    h1: 'Een PDF omzetten naar grijstinten',
    resume:
      'VellumPDF haalt de kleur uit een PDF-document door de waargenomen helderheid van elke pixel te berekenen, de methode die de originele contrasten behoudt — een groen logo en een blauwe achtergrond eindigen niet in hetzelfde grijs. Er worden drie resoluties aangeboden, van 150 dpi voor het lezen op het scherm tot 300 dpi voor professioneel afdrukken, met een voor/na-voorvertoning van de eerste pagina. Het geproduceerde document bestaat uit afbeeldingen: de tekst is niet meer selecteerbaar, en tekstherkenning maakt het weer doorzoekbaar. De conversie wordt door uw browser berekend, zonder het bestand naar een server te sturen.',
  },
  {
    path: '/outils/retirer-filigrane',
    title: 'Gratis het watermerk van een PDF verwijderen — VellumPDF',
    description:
      'Verwijder een watermerk dat over een PDF is gelegd — stempels, „CONCEPT”-meldingen, herhaalde blokken — zonder iets te uploaden. Gratis en lokaal.',
    h1: 'Het watermerk van een PDF verwijderen',
    resume:
      'Het watermerk van een PDF verwijderen houdt bij VellumPDF in dat wat over het document is gelegd wordt gelokaliseerd — stempels, lagen genaamd „Concept” of „Watermerk”, blokken die op vrijwel identieke wijze op bijna alle pagina’s herhaald worden — en vervolgens uit de inhoudsstroom wordt verwijderd. Elk gedetecteerd element verschijnt met de tekst en de betrokken pagina’s: u vinkt aan wat verwijderd moet worden, en een voor/na-voorvertoning bevestigt het resultaat vóór het downloaden. Een watermerk dat versmolten is met de afbeelding van een gescand document kan niet meer worden gescheiden of verwijderd. De analyse wordt in uw browser berekend, zonder verzending naar een server, voor documenten waarvan u de rechten heeft.',
  },
  {
    path: '/outils/signer-certificat',
    title: 'Gratis ondertekenen met digitaal certificaat — VellumPDF',
    description:
      'Onderteken een PDF met uw certificaat (.p12/.pfx): PAdES-handtekening berekend in de browser. Geavanceerde handtekening, niet gekwalificeerd ZertES/eIDAS.',
    h1: 'Ondertekenen met certificaat',
    resume:
      'Deze tool ondertekent een PDF met het certificaat dat u zelf aanlevert — een met wachtwoord beveiligd .p12- of .pfx-bestand — volledig geanalyseerd in uw browser dankzij WebCrypto; de privésleutel en het wachtwoord verlaten de pagina nooit en worden uit het geheugen gewist nadat de handtekening is toegepast. Het resultaat is een echte cryptografische PAdES-B-B-handtekening, een losstaande CMS/SignedData in SHA-256 die in de PDF is ingebed, met een optionele zichtbare weergave op de pagina die u kiest (naam, datum, reden, plaats). Een RFC 3161-tijdstempel (PAdES-B-T) is als optie beschikbaar, standaard uitgeschakeld: alleen een samenvatting van 32 bytes van de handtekening gaat dan naar een tijdstempelautoriteit, doorgestuurd via vellumpdf.ch — nooit het document zelf. Met uw eigen certificaat is het resultaat een geavanceerde elektronische handtekening, en geen gekwalificeerde handtekening in de zin van de Zwitserse wet op de elektronische handtekening (ZertES) of de Europese eIDAS-verordening: een gekwalificeerde handtekening vereist een gekwalificeerd certificaat gehost op een beveiligd apparaat — chipkaart, HSM of een gekwalificeerde vertrouwensdienstverlener zoals Swisscom, SwissSign of QuoVadis — dat een browser niet kan produceren vanuit een .p12-bestand. Deze tool is geschikt voor interne documenten, correspondentie of contracten zonder specifieke vormvereiste, niet voor akten die onder de schriftelijke vormvereiste van het Zwitserse recht vallen.',
  },
  {
    path: '/outils/verifier-signature',
    title: 'Gratis de handtekening van een PDF controleren — VellumPDF',
    description:
      'Leest elke handtekening van een PDF: ondertekenaar, data, algoritme, integriteit van de ondertekende inhoud — zonder validatie van de certificaatketen. Lokaal.',
    h1: 'Een handtekening controleren',
    resume:
      'VellumPDF lokaliseert elk handtekeningveld van een PDF en geeft voor elk ervan aan: de naam en organisatie van de ondertekenaar zoals in het certificaat vermeld, de uitgevende autoriteit, de geldigheidsperiode van het certificaat, het in het document vermelde ondertekeningstijdstip en, indien aanwezig, de RFC 3161-tijdstempel met de naam van de tijdstempelautoriteit, plus het gebruikte vingerafdrukalgoritme. De tool controleert of de cryptografische handtekening werkelijk overeenkomt met het ondertekende bytebereik — met andere woorden, of het document voor die handtekening intact is gebleven — en geeft aan of er bytes zijn toegevoegd na dat bereik, wat wijst op een document dat na ondertekening is gewijzigd door incrementele update, zonder ooit over vervalsing te spreken. Het profiel van de handtekening wordt vermeld: PAdES of het oudere PKCS#7-formaat. Aangenomen beperking: een browser beschikt niet over een register van vertrouwde autoriteiten, waardoor de certificeringsketen niet kan worden gevalideerd tegen een lijst van erkende autoriteiten — de tool geeft dan aan dat de keten niet geverifieerd kon worden, nooit dat die ongeldig is. De hele berekening gebeurt op uw apparaat, zonder het document te versturen.',
  },
  {
    path: '/rectangle-noir',
    title: 'Het zwarte vlak verbergt niets — VellumPDF',
    description:
      'Open een PDF die met een zwart vlak is zwartgemaakt: VellumPDF toont in uw browser de tekst die er nog onder te lezen valt. Gratis, zonder account, zonder upload.',
    h1: 'Het zwarte vlak verbergt niets.',
    resume:
      'Een zwart vlak over een naam, een cijfer of een bedrag verwijdert de tekst niet uit het bestand: het is een tekening die erbovenop is toegevoegd, aangebracht na de tekst, die eronder selecteerbaar en kopieerbaar blijft. Deze pagina toont dat aan de hand van uw eigen document: ze detecteert de donkere zones, controleert bij de weergave dat ze werkelijk ondoorzichtig zijn en toont vervolgens de tekst die er nog onder verborgen zit. De analyse wordt door de browser berekend, zonder verzending naar een server, en het resultaat leidt naar de zwartmaking die de tekstlaag echt verwijdert.',
  },
]
