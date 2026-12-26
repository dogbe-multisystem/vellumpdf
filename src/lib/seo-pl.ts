/**
 * Métadonnées des pages en polonais (title, description, h1, resume), même
 * ordre et mêmes chemins canoniques français que les blocs de seo.ts. Tenu à
 * part pour que seo.ts ne dépasse pas une taille lisible.
 */
import type { PageSeoDraft } from './seo.ts'

export const pagesSeoPlDraft: PageSeoDraft[] = [
  {
    path: '/mentions-legales',
    title: 'Nota prawna VellumPDF — wydawca, hosting, prawo właściwe',
    description:
      'Kto wydaje VellumPDF, gdzie jest hostowana strona, co dzieje się z dokumentami i jakie prawo obowiązuje. Wydawca z siedzibą w Carouge, Genewa.',
    h1: 'Nota prawna',
    resume:
      'VellumPDF wydaje DOGBE MULTISYSTEM, jednoosobowa działalność gospodarcza z siedzibą w Carouge, w kantonie Genewa. Ta strona podaje pełną tożsamość wydawcy, adres pocztowy, adres kontaktowy, dostawcę hostingu strony oraz prawo właściwe. Dokumenty przetwarzane w VellumPDF nie są przesyłane ani przechowywane: hostowane są wyłącznie pliki samej strony.',
  },
  {
    path: '/conditions',
    title: 'Regulamin VellumPDF — licencja Cabinet, Szwajcaria',
    description:
      'Co obejmuje roczna licencja VellumPDF Cabinet, jak jest odnawiana i rozwiązywana, czego gwarantuje wydawca. Prawo szwajcarskie, sąd właściwy w Genewie.',
    h1: 'Regulamin',
    resume:
      'Regulamin vellumpdf.ch reguluje bezpłatne korzystanie z narzędzi PDF oraz roczną licencję VellumPDF Cabinet: zakres licencji, cena we frankach szwajcarskich pobierana przez Stripe, coroczne odnowienie z możliwością rozwiązania w dowolnym momencie przed terminem i bez kosztów, dostawa drogą elektroniczną, ograniczenie odpowiedzialności do wartości licencji oraz sąd właściwy w Genewie. Wydawcą jest DOGBE MULTISYSTEM, jednoosobowa działalność gospodarcza z siedzibą w Carouge.',
  },
  {
    path: '',
    title: 'VellumPDF — bezpłatny PDF, w 100% prywatny',
    description:
      'Bezpłatne i nieograniczone narzędzia PDF w przeglądarce: łączenie, zaczernianie, podpis, OCR. Dokumenty nigdy nie opuszczają urządzenia.',
    h1: 'Darmowe narzędzia PDF',
    resume:
      'VellumPDF to zestaw narzędzi PDF, których przetwarzanie odbywa się wyłącznie w przeglądarce użytkownika. Łączenie, dzielenie, konwersja, rozpoznawanie tekstu, zaczernianie, podpisywanie, szyfrowanie i edycja istniejącego tekstu są wykonywane lokalnie: żaden plik nie jest przesyłany, zapisywany ani przeglądany przez serwer. Narzędzia są bezpłatne, bez limitu rozmiaru i bez konieczności zakładania konta.',
  },
  {
    path: '/outils',
    title: 'Bezpłatne, lokalne narzędzia PDF — VellumPDF',
    description:
      'Organizuj, konwertuj, edytuj, zabezpieczaj i optymalizuj pliki PDF. Każde narzędzie działa w przeglądarce: bez wysyłania plików, bez czekania, bez konta.',
    h1: 'Wszystkie narzędzia, żadnych kompromisów.',
    resume:
      'Zestaw obejmuje organizowanie stron, konwersję, edycję, zabezpieczanie i optymalizację dokumentów PDF. Każde narzędzie działa lokalnie w przeglądarce, bez wysyłania plików i bez rejestracji.',
  },
  {
    path: '/tarifs',
    title: 'Cennik: bezpłatnie dla wszystkich, licencja opcjonalna — VellumPDF',
    description:
      'Narzędzia bezpłatne i nieograniczone. VellumPDF Cabinet dodaje zaświadczenie o lokalnym przetwarzaniu, instalację w sieci wewnętrznej i wsparcie pisemne.',
    h1: 'Bezpłatnie dla Ciebie. Płatnie dla tych, którzy muszą to udowodnić.',
    resume:
      'Wszystkie narzędzia VellumPDF są bezpłatne, bez limitu i bez konta, ponieważ przetwarzanie odbywa się na urządzeniu użytkownika i nie generuje żadnych kosztów serwera. Płatna oferta, przeznaczona dla organizacji objętych tajemnicą zawodową, obejmuje pisemne zaświadczenie o lokalnym przetwarzaniu do rejestru czynności przetwarzania (nLPD/RODO), wersję instalowaną w sieci wewnętrznej, identyfikację wizualną klienta oraz wsparcie pisemne.',
  },
  {
    path: '/confidentialite',
    title: 'Prywatność: Twoje pliki zostają u Ciebie — VellumPDF',
    description:
      'VellumPDF przetwarza pliki PDF w przeglądarce. Bez wysyłania plików, bez serwera, bez przechowywania. Możliwe do sprawdzenia w dziesięć sekund w karcie Sieć.',
    h1: 'Twoje dokumenty nas nie dotyczą.',
    resume:
      'Narzędzia VellumPDF są napisane w JavaScript i WebAssembly i uruchamiane przez przeglądarkę użytkownika. To program przemieszcza się do użytkownika, nigdy odwrotnie: dokument pozostaje na jego urządzeniu. Taka architektura eliminuje jakikolwiek transfer danych do osoby trzeciej i można ją zweryfikować, obserwując kartę Sieć narzędzi deweloperskich podczas przetwarzania.',
  },
  {
    path: '/attestation',
    title: 'Zaświadczenie o przetwarzaniu PDF do rejestru RODO — VellumPDF',
    description:
      'Wygeneruj bezpłatnie zaświadczenie opisujące lokalne przetwarzanie Twoich PDF-ów, do wpisania w rejestrze. Utworzone w przeglądarce, w kilka sekund.',
    h1: 'Rejestr wymaga odpowiedzi.',
    resume:
      'Ta strona generuje zaświadczenie o przetwarzaniu opisujące korzystanie z VellumPDF: operacje wykonywane lokalnie, brak odbiorców, brak przekazywania danych poza Szwajcarię, brak przechowywania. Dokument jest generowany w przeglądarce i można go dołączyć do rejestru czynności przetwarzania. Opisuje on działanie narzędzia i nie stanowi ani porady prawnej, ani certyfikacji.',
  },
  {
    path: '/faq',
    title: 'Najczęściej zadawane pytania — VellumPDF',
    description:
      'Czy Twoje pliki są wysyłane na serwer? Czy to naprawdę bezpłatne? Czy zaczernianie jest trwałe? Odpowiedzi bez owijania w bawełnę.',
    h1: 'Wszystko, co chcesz wiedzieć.',
    resume:
      'Odpowiedzi na częste pytania dotyczące lokalnego przetwarzania, bezpłatności, limitów rozmiaru, działania offline, trwałego zaczerniania i rozpoznawania tekstu bez usług zewnętrznych.',
  },
  {
    path: '/metiers/avocats',
    title: 'Narzędzia PDF dla kancelarii prawnych i notarialnych — VellumPDF',
    description:
      'Zaczerń dokument, porównaj dwie umowy, podpisz akt, a nic nie opuści kancelarii. Przetwarzanie lokalne, zgodne z tajemnicą zawodową.',
    h1: 'Tajemnicy zawodowej nie zleca się na zewnątrz.',
    resume:
      'Kancelarie korzystające ze zwykłego internetowego pakietu PDF powierzają dokumenty klientów zewnętrznemu dostawcy, co stanowi przetwarzanie danych wymagające udokumentowania. VellumPDF wykonuje zaczernianie, łączenie akt, porównywanie wersji i podpisywanie bezpośrednio na stanowisku pracy, co eliminuje to przetwarzanie przez osobę trzecią. VellumPDF nie stanowi porady prawnej ani certyfikacji i nie zastępuje rejestru kancelarii.',
  },
  {
    path: '/metiers/fiduciaires',
    title: 'Narzędzia PDF dla biur rachunkowych — VellumPDF',
    description:
      'Przetwórz pięćdziesiąt faktur naraz, rozpoznaj tekst na zeskanowanych dowodach, zarchiwizuj — a dane finansowe nie opuszczą biura.',
    h1: 'Rachunki Twoich klientów zostają w domu.',
    resume:
      'Biura rachunkowe przetwarzają duże ilości dokumentów imiennych i finansowych. VellumPDF umożliwia przetwarzanie wsadowe, rozpoznawanie tekstu, kompresję i wyodrębnianie stron na stanowisku pracy, bez wysyłania plików do dostawcy zewnętrznego. VellumPDF nie oferuje porady prawnej ani certyfikacji.',
  },
  {
    path: '/metiers/ressources-humaines',
    title: 'Narzędzia PDF dla działów kadr i płac — VellumPDF',
    description:
      'Odcinki wypłat, zaświadczenia o zatrudnieniu, dokumenty aplikacyjne: zaczerń, popraw i zabezpiecz bez wysyłania tych danych osobowych do usługi online.',
    h1: 'Najbardziej dyskretna dokumentacja kadrowa to ta, która nigdzie nie wychodzi.',
    resume:
      'Działy kadr przetwarzają wrażliwe dane osobowe. VellumPDF pozwala zaczernić akta, poprawić zaświadczenie o zatrudnieniu, podzielić partię odcinków wypłat i zabezpieczyć wysyłkę — wszystko na stanowisku pracy, bez przekazywania danych zewnętrznemu dostawcy.',
  },
  {
    path: '/metiers/sante',
    title: 'Narzędzia PDF dla placówek medycznych i ubezpieczeń — VellumPDF',
    description:
      'Zaczerń wynik badania przed wysłaniem, spraw, by zeskanowany wynik dało się przeszukać, złóż dokumentację — a żadne dane medyczne nie opuszczą placówki.',
    h1: 'Tajemnica lekarska nie kończy się za drzwiami gabinetu.',
    resume:
      'Dane medyczne należą do najbardziej wrażliwych. VellumPDF wykonuje zaczernianie, rozpoznawanie tekstu, składanie dokumentacji i zabezpieczanie dokumentów na urządzeniu pracownika, bez przekazywania danych do usługi zewnętrznej. VellumPDF nie udziela żadnej porady medycznej ani certyfikacji.',
  },
  {
    path: '/etude',
    title: 'Dokąd trafiają Twoje PDF-y? Pomiar sieciowy — VellumPDF',
    description:
      'Wgraliśmy ten sam PDF do iLovePDF, PDF2Go i PDF24, rejestrując ruch sieciowy: plik wychodzi już przy wgraniu, na niemieckie serwery.',
    h1: 'Dokąd trafiają Twoje PDF-y?',
    resume:
      'Badanie pomiaru sieciowego przeprowadzone 29 sierpnia 2026 roku ze Szwajcarii. Ten sam syntetyczny testowy PDF został wgrany do narzędzia kompresji kilku internetowych serwisów PDF, w przeglądarce z instrumentacją rejestrującą każde żądanie wychodzące. Wyniki: iLovePDF przesyła plik do api110.ilovepdf.com (OVH, Niemcy) już przy wgraniu, przed jakimkolwiek kliknięciem; PDF2Go do www12.pdf2go.com (Hetzner, Norymberga), z równoczesnym żądaniem do Microsoft Clarity; PDF24 do filetools14.pdf24.org (Hetzner, Norymberga), mimo wyświetlanego oznaczenia „Secure”. Smallpdf nie udało się zmierzyć tą metodą i nie wchodzi do wniosku. VellumPDF w tym samym teście nie wysyła żadnego żądania sieciowego: przetwarzanie odbywa się na urządzeniu. Zapowiadane przez te serwisy usuwanie danych następuje po przesłaniu, a nie zamiast niego.',
  },
  {
    path: '/alternatives',
    title: 'Alternatywa dla iLovePDF, Smallpdf i Adobe — VellumPDF',
    description:
      'Te same czynności — łączenie, kompresja, konwersja, podpis — ale pliki nigdy nie opuszczają urządzenia. Rzetelne porównanie z serwisami online.',
    h1: 'Te same narzędzia. Inna droga dla Twoich plików.',
    resume:
      'Ta strona porównuje VellumPDF z internetowymi pakietami PDF — iLovePDF, Smallpdf, Adobe Acrobat online, PDF24. Różnica nie dotyczy jakości, lecz architektury: te serwisy wysyłają plik na swoje serwery, a następnie usuwają go po pewnym czasie, podczas gdy VellumPDF wykonuje przetwarzanie w przeglądarce, na urządzeniu, bez przesyłania. Konsekwencje: bez konta, bez limitu, bez znaku wodnego, działanie offline i weryfikacja możliwa po prostu przez odłączenie od sieci.',
  },
  {
    path: '/bourse',
    title: 'Dokumenty o stypendium w PDF: zaczernij, połącz, złóż — VellumPDF',
    description:
      'Wyciąg z konta mówi więcej niż wymagane saldo. Zaczerń to, o co nie proszono, połącz dokumenty każdej osoby w jeden PDF, dotrzymaj terminu. Bezpłatnie.',
    h1: 'Do stypendium trzeba najpierw pokazać konto bankowe.',
    resume:
      'Stypendium, dodatek mieszkaniowy, zasiłek gminny: formularz prosi tylko o saldo lub jedną pozycję, a jako dowód wymaga pełnego wyciągu bankowego, zeznania podatkowego rodziców, czasem wyroku rozwodowego. Dokumenty pochodzą od kilku osób, w różnych formatach, z terminem gminnym, którego nie da się przedłużyć. Te trzy sytuacje rozwiązuje się w przeglądarce, bez konta i bez limitu — a nic z tego nie opuszcza Państwa urządzenia.',
  },
  {
    path: '/memoire',
    title: 'Praca dyplomowa w PDF/A: połącz, ponumeruj, skonwertuj — VellumPDF',
    description:
      'Treść, załączniki, podpisane oświadczenie: jeden plik, ciągła numeracja stron, poprawny spis treści i format PDF/A wymagany przez bibliotekę. Bezpłatnie.',
    h1: 'Termin złożenia pracy jest jutro rano, w jednym pliku PDF/A.',
    resume:
      'Treść pracy, załączniki, podpisane oświadczenie o samodzielności i zeskanowane zaświadczenie o praktyce: cztery dokumenty powstałe w różnym czasie, które trzeba połączyć w jeden plik przed wysłaniem. Dziekanat lub biblioteka zwykle wymaga formatu PDF/A do archiwizacji, ciągłej numeracji stron i spisu treści zgodnego z rzeczywistymi stronami — trzy wymagania, których zwykły edytor tekstu sam nie spełni. Wszystko to dzieje się tutaj, w przeglądarce, bez konta i bez wysyłania niczego na serwer.',
  },
  {
    path: '/logement',
    title: 'Dokumenty najmu w PDF, gotowe do wysłania — VellumPDF',
    description:
      'Krzywo sfotografowany dowód tożsamości, dziesięć biur nieruchomości do obsłużenia, maksymalny rozmiar załącznika e-mail. Wyprostuj, połącz, zaczerń resztę.',
    h1: 'Dokumenty najmu przygotowuje się raz, a wysyła dziesięć razy.',
    resume:
      'W Szwajcarii ta sama dokumentacja najmu trafia w ciągu kilku dni do kilku biur nieruchomości: dowód tożsamości, odcinki wypłat, zaświadczenie z rejestru egzekucji, czasem zaświadczenie od pracodawcy. Te dokumenty są wrażliwe, muszą zmieścić się w jednym PDF poniżej określonego rozmiaru i warto przygotować je raz, zamiast za każdym razem od nowa. Trzy konkretne sytuacje, rozwiązane w przeglądarce — Państwa dokumenty nigdzie nie wychodzą.',
  },
  {
    path: '/candidature',
    title: 'Dokumenty aplikacyjne w PDF: odrzucone, do połączenia — VellumPDF',
    description:
      'Portal odrzuca Twoje dokumenty? Skompresuj, podziel poniżej limitu, połącz dokumenty w jeden PDF i zaczerń resztę. Bezpłatnie, bez konta.',
    h1: 'Portal odrzuca Twoje dokumenty o 23:40.',
    resume:
      'Aplikacja o pracę, stypendium, przyjęcie na studia, wniosek o praktykę lub o mieszkanie: na platformach do przesyłania dokumentów wciąż powtarzają się te same trzy odmowy — plik jest zbyt duży, akceptowany jest tylko jeden PDF mimo kilku dokumentów, albo trzeba zaczernić informacje, o które nikt nie prosił. VellumPDF rozwiązuje wszystkie trzy w przeglądarce, bez konta i bez limitu: kompresja, dzielenie poniżej zmierzonego (nie szacowanego) limitu, łączenie w wymaganej kolejności, numeracja stron, zaczernianie, które naprawdę usuwa tekst z powstałego pliku, oraz konwersja do PDF/A, gdy wymaga tego formularz. Dokumenty nie opuszczają urządzenia.',
  },
  {
    path: '/etudiants',
    title: 'Bezpłatny PDF dla studentów, bez konta i bez limitu — VellumPDF',
    description:
      'Skompresuj ciężką pracę, pracę dyplomową z załącznikami, spraw, by zeskanowane materiały dało się przeszukać. Bezpłatnie, bez rejestracji, bez wysyłania plików.',
    h1: 'Termin o północy nie powinien zależeć od serwera.',
    resume:
      'VellumPDF gromadzi bezpłatne narzędzia PDF, bez konta, bez dziennego limitu i bez znaku wodnego, pomyślane pod kątem realnych sytuacji studenta: system nie przyjmuje zbyt dużego pliku, załączniki trzeba połączyć tuż przed terminem, wyszukiwanie nie działa w zeskanowanych materiałach. Przetwarzanie odbywa się w przeglądarce, co tłumaczy brak limitów: nie ma tu żadnego serwera do finansowania. Praca dyplomowa, materiały i umowa o praktykę zostają na urządzeniu studenta.',
  },
  {
    path: '/ecoles',
    title: 'PDF dla szkół i nauczycieli, bez wysyłania plików — VellumPDF',
    description:
      'Zanonimizuj sprawdzian, wydrukuj dwie strony na kartkę, złóż dokumentację ucznia. Nic do instalowania: żadne dane ucznia nie opuszczają komputera.',
    h1: 'Sprawdziany uczniów nie muszą opuszczać szkoły.',
    resume:
      'VellumPDF udostępnia szkole narzędzia PDF bez instalowania czegokolwiek na komputerach: wystarczy aktualna przeglądarka, nawet na zablokowanych maszynach. Dokumenty uczniów — świadectwa, zaświadczenia, karty zapisu, oceny — są przetwarzane lokalnie, co eliminuje przekazywanie danych dostawcy zewnętrznemu, a więc i operatora, którego trzeba by wpisać do rejestru czynności przetwarzania. Narzędzia są bezpłatne i bez limitu; licencja Cabinet dodaje pisemne zaświadczenie i instalację w sieci wewnętrznej.',
  },
  {
    path: '/outils/lire',
    title: 'Otwórz PDF za darmo, bez wysyłania — VellumPDF',
    description:
      'Bezpłatna przeglądarka PDF, która otwiera dokumenty w przeglądarce internetowej: powiększenie, obrót, wyszukiwanie, druk, hasło. Żaden plik nie trafia na serwer.',
    h1: 'Czytaj PDF',
    resume:
      'VellumPDF otwiera dokument PDF bezpośrednio w przeglądarce, bez programu do zainstalowania i bez zakładania konta: strony wyświetlane pojedynczo, miniatury do nawigacji, powiększenie, dopasowanie do szerokości lub całej strony, obrót widoku i wyszukiwanie tekstu w całym dokumencie. Pliki zabezpieczone hasłem otwiera się po jego wpisaniu, a oryginalny dokument można wydrukować lub pobrać w niezmienionej postaci. Otwieranie i wyświetlanie obliczane są przez Państwa urządzenie: plik nie jest wysyłany, zapisywany ani przeglądany przez serwer.',
  },
  {
    path: '/outils/formulaire',
    title: 'Wypełnij formularz PDF za darmo, bez wysyłania — VellumPDF',
    description:
      'Uzupełnij pola formularza PDF w przeglądarce, a potem zablokuj odpowiedzi. Dane osobowe nigdy nie opuszczają urządzenia.',
    h1: 'Wypełnij formularz PDF',
    resume:
      'VellumPDF otwiera pola formularza PDF — tekst, pola wyboru, przyciski opcji, listy rozwijane — i pozwala je uzupełnić bezpośrednio w przeglądarce. Opcja pozwala następnie zablokować odpowiedzi, tak aby wysłanego dokumentu nie dało się już zmienić. Formularze urzędowe, umowy, ankiety kadrowe: wpisane dane pozostają na urządzeniu, żaden serwer ich nie widzi.',
  },
  {
    path: '/outils/modifier-texte',
    title: 'Edytuj tekst PDF za darmo, bez wysyłania — VellumPDF',
    description:
      'Popraw już zapisany tekst w PDF: kliknij fragment i przepisz go. Poprzedni tekst zostaje naprawdę usunięty z pliku. Bezpłatnie, w przeglądarce.',
    h1: 'Edytuj tekst PDF',
    resume:
      'VellumPDF pozwala poprawić istniejący tekst dokumentu PDF bez instalowania programu. Każdy wykryty fragment staje się edytowalny: klika Pan/Pani na niego, wpisuje nowy tekst, a oryginalny tekst zostaje usunięty z powstałego pliku, a nie po prostu zakryty. Przetwarzanie odbywa się w całości w przeglądarce: dokument nigdy nie trafia na serwer.',
  },
  {
    path: '/outils/caviarder',
    title: 'Naprawdę zaczerń tekst w PDF, za darmo — VellumPDF',
    description:
      'Zaczernianie tekstu w PDF oznacza usunięcie go z pliku, a nie zakrycie czarnym prostokątem. VellumPDF robi to w przeglądarce, bez wysyłania i bez konta.',
    h1: 'Zaczerń tekst w PDF',
    resume:
      'Zaczernianie tekstu w PDF polega na usunięciu fragmentu, a nie na zakryciu go czarnym prostokątem: dokładnie to robi VellumPDF, całkowicie w przeglądarce. Na podglądzie każdej strony rysuje Pan/Pani prostokąt nad obszarem do ukrycia i zatwierdza: wskazany tekst znika z powstałego pliku, co łatwo sprawdzić zwykłym zaznaczeniem i skopiowaniem zaczernionego miejsca. Domyślny tryb pozwala też jednym kliknięciem wykryć numery IBAN, numer AVS/ZUS, adresy e-mail, telefony czy daty do zaczernienia, z podglądem przed zatwierdzeniem. Zeskanowany dokument zaczernia się w ten sam sposób; automatyczne wykrywanie wymaga jednak warstwy tekstu, uzyskanej w razie potrzeby przez rozpoznawanie znaków. Plik nigdy nie opuszcza Państwa urządzenia.',
  },
  {
    path: '/outils/ocr',
    title: 'Darmowy OCR PDF, bez wysyłania pliku — VellumPDF',
    description:
      'OCR PDF: rozpoznawanie tekstu czyni dokument przeszukiwalnym i gotowym do kopiowania, w ponad stu językach, w tym greckim, cyrylicy, arabskim i chińskim. Lokalnie.',
    h1: 'Rozpoznawanie tekstu (OCR)',
    resume:
      'Wykonanie OCR dokumentu oznacza przywrócenie mu tekstu, który można przeszukiwać i kopiować: VellumPDF robi to na podstawie zeskanowanego PDF lub zwykłego zdjęcia w formacie JPG czy PNG. Silnik rozpoznawania działa w przeglądarce, a pliki są hostowane na domenie VellumPDF zamiast w zewnętrznej usłudze sztucznej inteligencji, i tworzy przeszukiwalny PDF zachowujący oryginalny układ. Dostępnych jest ponad sto języków: francuski, niemiecki, włoski, angielski, hiszpański, portugalski i polski są obsługiwane bezpośrednio przez VellumPDF, pozostałe (grecki, rosyjski, arabski, chiński, japoński…) pobierają model jednorazowo, przy pierwszym użyciu, z publicznego repozytorium projektu Tesseract; warstwa tekstu przeszukiwalnego PDF działa dla wszystkich pism, a wynikowi towarzyszy procent pewności, sygnalizujący krzywy lub słabej jakości skan. Przetwarzanie odbywa się dokument po dokumencie; plik nie opuszcza Państwa urządzenia.',
  },
  {
    path: '/outils/deverrouiller',
    title: 'Odblokuj zabezpieczony PDF, za darmo — VellumPDF',
    description:
      'Usuń hasło i ograniczenia z PDF, do którego masz uprawniony dostęp. Przetwarzanie lokalne, bez wysyłania pliku.',
    h1: 'Odblokuj PDF',
    resume:
      'To narzędzie usuwa szyfrowanie i ograniczenia dokumentu PDF, do którego znają Państwo hasło lub którego są Państwo uprawnionym właścicielem. Operacja odbywa się w przeglądarce, bez przesyłania pliku na serwer.',
  },
  {
    path: '/outils/fusionner',
    title: 'Połącz PDF za darmo, bez wysyłania plików — VellumPDF',
    description:
      'Połącz pliki PDF, obrazy JPG lub PNG oraz pliki Word czy Excel w jeden PDF, w wybranej kolejności. Bezpłatnie i bez limitu, wszystko zostaje na urządzeniu.',
    h1: 'Połącz PDF',
    resume:
      'Łączenie, czyli scalanie kilku plików PDF w jeden dokument, przydaje się przy tworzeniu dokumentacji aplikacyjnej, zestawu faktur czy rozproszonych skanów. W VellumPDF wgrywa Pan/Pani pliki, zmienia ich kolejność strzałkami na liście — albo sortuje automatycznie według nazwy lub daty — i otrzymuje jeden PDF w tej kolejności. Nie ma narzuconego limitu rozmiaru, kolejki ani konta do założenia, ponieważ scalanie obliczane jest przez samo urządzenie, a nie przez zdalny serwer. Powstały plik nie zachowuje metadanych ani zakładek oryginalnych dokumentów; w razie potrzeby trzeba je odtworzyć.',
  },
  {
    path: '/outils/pdf-a',
    title: 'Skonwertuj PDF do PDF/A za darmo, lokalnie — VellumPDF',
    description:
      'Konwersja do PDF/A-2B do archiwizacji długoterminowej, w dwóch trybach: zgodnym (ISO 19005-2, walidacja veraPDF) lub wiernym, z zachowanym tekstem. W pełni lokalnie.',
    h1: 'Skonwertuj do PDF/A',
    resume:
      'VellumPDF przygotowuje dokument do długoterminowej archiwizacji w formacie PDF/A-2B, do wyboru między trybem zgodnym — strony rasteryzowane, zgodność z ISO 19005-2 zwalidowana przez veraPDF — a trybem wiernym, który zachowuje tekst bez gwarancji zgodności. Konwersja odbywa się na Państwa urządzeniu, bez wysyłania jakiegokolwiek pliku na serwer.',
  },
  {
    path: '/outils/monter-un-dossier',
    title: 'Złóż dokumentację w PDF za darmo, lokalnie — VellumPDF',
    description:
      'Połącz dokumenty w jeden PDF: strona tytułowa, spis treści, numeracja, zakładki i maksymalny rozmiar wymagany przez portal. Nic nie opuszcza urządzenia.',
    h1: 'Złóż dokumentację',
    resume:
      'VellumPDF składa dokumenty dokumentacji aplikacyjnej, stypendialnej czy mieszkaniowej w jeden plik: każdy element jest konwertowany do PDF — plik PDF, zdjęcie z telefonu, dokument Word, Excel lub PowerPoint — i umieszczany w wybranej kolejności, po stronie tytułowej oraz, od dwóch elementów wzwyż, po spisie treści z rzeczywistym numerem strony każdego z nich. Strony są numerowane, dla każdego dokumentu dodawana jest zakładka, a tytuł wpisywany jest w metadanych. Profil portalu nakłada następnie swoje ograniczenie: jeśli plik przekroczy zapisany maksymalny rozmiar, VellumPDF kompresuje go stopniowo i wskazuje wybrany poziom; jeśli brakuje wymaganego dokumentu, narzędzie odmawia utworzenia pliku, dopóki wyraźnie Pan/Pani tego nie zażąda. Każdy wyświetlony wymóg portalu podaje adres strony, z której go odczytano, oraz datę sprawdzenia. Wszystko dzieje się w przeglądarce: żaden dokument nie trafia na serwer.',
  },
  {
    path: '/outils/couper-en-deux',
    title: 'Podziel strony PDF na pół, za darmo — VellumPDF',
    description:
      'Rozdziel podwójne strony zeskanowanej książki lub zeszytu na pojedyncze strony. Lewo/prawo lub góra/dół, tekst bez zmian, bez wysyłania niczego.',
    h1: 'Podziel strony na pół',
    resume:
      'Otwarta zeskanowana książka lub zeszyt tworzy jedną stronę PDF zawierającą dwie strony. VellumPDF przecina każdą stronę na dwie połowy, lewą i prawą lub górną i dolną, w wybranej kolejności czytania, i może dzielić tylko strony w orientacji poziomej, by pozostawić w całości samodzielną okładkę. Żaden obraz nie jest przeliczany na nowo: każda połowa zachowuje oryginalną treść, tekst pozostaje zaznaczalny, a plik nie opuszcza urządzenia.',
  },
  {
    path: '/outils/optimiser-web',
    title: 'Zoptymalizuj PDF pod kątem sieci (linearyzacja), za darmo — VellumPDF',
    description:
      'Zlinearyzuj PDF, aby pierwsza strona pojawiała się na stronie internetowej przed końcem pobierania. Bez utraty jakości i bez wysyłania pliku.',
    h1: 'Zoptymalizuj PDF pod kątem sieci',
    resume:
      'PDF opublikowany na stronie internetowej zwykle pobiera się w całości, zanim pojawi się pierwsza strona. Linearyzacja, zwana też „Fast Web View”, porządkuje plik tak, aby przeglądarka pokazała pierwszą stronę już od pierwszych bajtów. VellumPDF wykonuje ją za pomocą narzędzia qpdf, uruchamianego w przeglądarce, i kompaktuje plik bez ingerencji w treść, tekst czy zakładki.',
  },
  {
    path: '/outils/compresser',
    title: 'Skompresuj PDF za darmo, bez wysyłania pliku — VellumPDF',
    description:
      'Skompresuj PDF i zmniejsz jego rozmiar, na wybranym poziomie jakości. Przetwarzanie lokalne i bezpłatne: pliki nie opuszczają urządzenia.',
    h1: 'Skompresuj PDF',
    resume:
      'Zmniejszenie rozmiaru PDF zwykle służy do wysłania go e-mailem lub zmieszczenia się w limicie formularza online. VellumPDF oferuje cztery poziomy: „Zalecany”, ustawienie domyślne, ponownie kompresuje tylko zbyt ciężkie obrazy i zachowuje zaznaczalny tekst; „Lekki” przepisuje plik bez utraty jakości; „Zrównoważony” i „Maksymalny” rasteryzują każdą stronę jako obraz JPEG, co bardziej zmniejsza wagę pliku, ale sprawia, że tekst nie jest już zaznaczalny — przydatne przy skanie, mniej przy dokumencie tekstowym. W przeciwieństwie do zwykłych narzędzi internetowych, żaden plik nie jest wysyłany na serwer: bezpłatna kompresja PDF odbywa się w całości w przeglądarce, bez konta i bez narzuconego limitu rozmiaru.',
  },
  {
    path: '/outils/diviser',
    title: 'Podziel PDF za darmo, według zakresów stron — VellumPDF',
    description:
      'Podziel PDF według zakresów stron, strona po stronie, na równe części albo na strony parzyste i nieparzyste. Przetwarzanie lokalne, bezpłatne i bez limitu.',
    h1: 'Podziel PDF',
    resume:
      'VellumPDF dzieli dokument PDF na kilka odrębnych plików według wskazanych przez Pana/Panią zakresów stron, na przykład strony 1–3 w jednym pliku, a 4–10 w drugim. Każdy zakres tworzy czysty PDF, gotowy do natychmiastowego pobrania. Podział odbywa się w przeglądarce, bez przesyłania dokumentu na serwer.',
  },
  {
    path: '/outils/extraire-pages',
    title: 'Wyodrębnij strony z PDF za darmo — VellumPDF',
    description:
      'Wybierz strony do zachowania w długim PDF i wyeksportuj je do nowego dokumentu. Przetwarzanie w pełni lokalne: żaden plik nie trafia na serwer.',
    h1: 'Wyodrębnij strony z PDF',
    resume:
      'To narzędzie pozwala wybrać z czasem obszernego dokumentu PDF tylko potrzebne strony i wyeksportować je do nowego pliku. Wybór polega na wskazaniu stron przed eksportem. Wyodrębnianie obliczane jest przez przeglądarkę, bez wcześniejszego wysyłania oryginalnego dokumentu.',
  },
  {
    path: '/outils/supprimer-pages',
    title: 'Usuń strony z PDF za darmo — VellumPDF',
    description:
      'Wybierz strony do usunięcia z PDF; pozostałe zachowują swoją kolejność. Przetwarzanie lokalne, bezpłatne i bez limitu, bez przesyłania pliku.',
    h1: 'Usuń strony z PDF',
    resume:
      'To narzędzie pozwala wskazać strony dokumentu PDF, które chce Pan/Pani usunąć — pojedynczą stronę lub kilka zakresów. Pozostałe strony zachowują oryginalną kolejność w powstałym pliku. Usuwanie obliczane jest w przeglądarce, bez wcześniejszego wysyłania dokumentu.',
  },
  {
    path: '/outils/organiser',
    title: 'Uporządkuj strony PDF za darmo — VellumPDF',
    description:
      'Uporządkuj PDF: zmień kolejność lub usuń strony na podstawie miniatur, a potem wyeksportuj. Bezpłatnie, w przeglądarce, bez wysyłania pliku.',
    h1: 'Uporządkuj strony PDF',
    resume:
      'Porządkowanie PDF w VellumPDF oznacza zmianę kolejności lub usuwanie stron na podstawie miniatur, zamiast na oślep, po samym numerze strony. Każda strona pojawia się w podglądzie; przeciąga się ją na nowe miejsce lub przesuwa dwiema strzałkami, jeden przycisk obraca ją o ćwierć obrotu, drugi wstawia pustą stronę, a kolejny ją usuwa — usunięta strona pozostaje widoczna na szaro aż do eksportu, gdzie wciąż można ją przywrócić. Taki wizualny sposób porządkowania eliminuje zgadywanie zawartości strony po samej pozycji w dokumencie. Samo powielenie strony wymaga innego narzędzia. Zmiana kolejności obliczana jest lokalnie, w przeglądarce, bez przesyłania pliku i bez zakładania konta.',
  },
  {
    path: '/outils/pivoter',
    title: 'Obróć strony PDF za darmo — VellumPDF',
    description:
      'Wyprostuj krzywy skan albo stronę do góry nogami: obróć cały dokument albo tylko wybrane strony. Bezpłatnie, lokalnie, w kilka sekund.',
    h1: 'Obróć PDF',
    resume:
      'To narzędzie obraca strony PDF o 90°, 180° lub 270°, w całym dokumencie albo tylko w wybranym zakresie stron — przydatne po źle zorientowanym skanie. Obrót stosowany jest od razu w przeglądarce, a powstały plik jest gotowy do pobrania. Nic nie trafia na serwer.',
  },
  {
    path: '/outils/redimensionner',
    title: 'Zmień rozmiar PDF za darmo, do formatu A4 — VellumPDF',
    description:
      'Przekonwertuj PDF A3 na A4 albo ujednolić format wszystkich stron — od A0 do A6, Letter lub na wymiar. Bezpłatnie, w przeglądarce.',
    h1: 'Zmień rozmiar PDF',
    resume:
      'Zmiana rozmiaru PDF skaluje wszystkie strony do wspólnego formatu — od A0 do A6, Letter, formatu na wymiar lub własnej skali — co pozwala na przykład przekonwertować PDF A3 na A4 przed wydrukiem na zwykłej drukarce biurowej. Treść każdej strony jest skalowana proporcjonalnie, a następnie wyśrodkowana z równymi marginesami, bez rozciągania i przycinania; orientacja pionowa lub pozioma domyślnie podąża za każdą stroną albo zostaje narzucona wszystkim. To narzędzie jest szczególnie przydatne do ujednolicenia dokumentu o niejednorodnych stronach przed drukiem. Obliczenia wykonywane są w całości w przeglądarce, bezpłatnie i bez przesyłania danych na serwer.',
  },
  {
    path: '/outils/livret',
    title: 'Utwórz broszurę z PDF za darmo, online — VellumPDF',
    description:
      'Umieść dwie lub cztery strony PDF na każdej kartce, by wydrukować dokument, zużywając mniej papieru. Przetwarzanie lokalne, bezpłatne i bez limitu.',
    h1: 'Utwórz broszurę',
    resume:
      'To narzędzie grupuje dwie lub cztery strony dokumentu PDF na każdej drukowanej kartce, w kolejności odpowiedniej do oprawy broszurowej. Liczba potrzebnych do druku kartek maleje w tej samej proporcji. Układ obliczany jest w przeglądarce, bez wysyłania dokumentu na serwer.',
  },
  {
    path: '/outils/poster',
    title: 'Wydrukuj PDF jako plakat, za darmo — VellumPDF',
    description:
      'Rozłóż stronę PDF na siatkę kartek A4, A3 lub Letter do wydruku i sklejenia, z zakładką i znacznikami cięcia. Lokalnie, bezpłatnie.',
    h1: 'Wydrukuj jako plakat',
    resume:
      'VellumPDF powiększa stronę PDF i rozkłada ją na kilka kartek A4, A3 lub Letter, które po wydrukowaniu składa się w plakat dużego formatu — przydatne bez dostępu do drukarki wielkoformatowej. Regulowana zakładka między kartkami ułatwia sklejanie, a opcjonalne znaczniki cięcia wskazują, gdzie przyciąć i jak zorientować każdą kartkę. Obliczenia wykonywane są w przeglądarce, bez wysyłania dokumentu na serwer.',
  },
  {
    path: '/outils/imprimerie',
    title: 'Przygotuj PDF do druku offsetowego, za darmo — VellumPDF',
    description:
      'Dodaj spad, znaczniki cięcia i pasery do PDF przed wysłaniem do drukarni. TrimBox i BleedBox ustawiane automatycznie. Lokalnie, bezpłatnie.',
    h1: 'Przygotuj do druku',
    resume:
      'To narzędzie dodaje do dokumentu PDF elementy oczekiwane przez profesjonalną drukarnię: spad o wybranej szerokości, znaczniki cięcia w każdym rogu strony oraz opcjonalnie pasery i pasek kolorów. Obszary TrimBox i BleedBox pliku ustawiane są automatycznie, podobnie jak powiększony MediaBox. Wszystkie obliczenia odbywają się w przeglądarce, bez przesyłania dokumentu do usługi internetowej.',
  },
  {
    path: '/outils/pdf-vers-images',
    title: 'Skonwertuj PDF na obrazy PNG lub JPG, za darmo — VellumPDF',
    description:
      'Wyeksportuj każdą stronę PDF jako obraz PNG lub JPG, na wybranym poziomie jakości, spakowane w plik ZIP. Konwersja lokalna i bezpłatna.',
    h1: 'PDF na obrazy',
    resume:
      'VellumPDF zamienia każdą stronę PDF w plik obrazu PNG lub JPG, z trzema poziomami jakości dostępnymi w zależności od przewidzianego zastosowania, od szybkiej wysyłki po druk. Wynik dostarczany jest w pliku ZIP gotowym do pobrania. Konwersja odbywa się w przeglądarce, bez pośrednictwa internetowej usługi konwersji.',
  },
  {
    path: '/outils/extraire-images',
    title: 'Wyodrębnij obrazy z PDF za darmo — VellumPDF',
    description:
      'Odzyskaj wszystkie obrazy osadzone w PDF, każdy wyeksportowany jako osobny plik w archiwum ZIP. Przetwarzanie lokalne, bezpłatne i bez limitu.',
    h1: 'Wyodrębnij obrazy z PDF',
    resume:
      'To narzędzie przegląda dokument PDF i odzyskuje każdy osadzony w nim obraz, aby wyeksportować go jako osobny plik zamiast pozostawiać uwięziony w dokumencie. Wyodrębnione obrazy trafiają do pliku ZIP gotowego do pobrania. Wyodrębnianie odbywa się w przeglądarce, bez przesyłania PDF na serwer.',
  },
  {
    path: '/outils/images-vers-pdf',
    title: 'Skonwertuj JPG i PNG na PDF za darmo — VellumPDF',
    description:
      'Połącz kilka zdjęć lub skanów JPG i PNG w jeden dokument PDF, w wybranej kolejności. Bezpłatnie, bez limitu, przetwarzane lokalnie.',
    h1: 'Obrazy na PDF',
    resume:
      'To narzędzie łączy kilka plików obrazów, JPG lub PNG, w jeden uporządkowany dokument PDF — przydatne przy wysyłaniu serii zdjęć lub skanów jako jednego pliku. Przeciąga Pan/Pani obrazy, ustala kolejność i otrzymuje PDF. Wszystko odbywa się w przeglądarce, bez przesyłania danych do usługi zewnętrznej.',
  },
  {
    path: '/outils/pdf-vers-texte',
    title: 'Wyodrębnij tekst z PDF do pliku .txt, za darmo — VellumPDF',
    description:
      'Odzyskaj cały tekst zawarty w PDF, strona po stronie, w gotowym do ponownego wykorzystania pliku .txt. Wyodrębnianie lokalne, bez wysyłania dokumentu online.',
    h1: 'PDF na tekst',
    resume:
      'VellumPDF wyodrębnia tekst z dokumentu PDF i dostarcza go w pliku .txt, uporządkowanym strona po stronie, do ponownego wykorzystania w edytorze tekstu lub innym narzędziu. Wyodrębnianie opiera się na tekście rzeczywiście zawartym w pliku, bez korzystania z zewnętrznej usługi sztucznej inteligencji. Przetwarzanie odbywa się w całości w przeglądarce.',
  },
  {
    path: '/outils/compter-mots',
    title: 'Licznik słów PDF: policz słowa online za darmo — VellumPDF',
    description:
      'Policz słowa i znaki (ze spacjami lub bez) w pliku PDF, strona po stronie lub w wybranym zakresie stron. Za darmo, bez rejestracji, nic nie jest wysyłane.',
    h1: 'Licznik słów w PDF',
    resume:
      'VellumPDF liczy słowa w pliku PDF, jego znaki ze spacjami i bez oraz strony, a także szacuje czas czytania i czas wystąpienia. Wynik jest pokazywany strona po stronie i można go ograniczyć do wybranego zakresu, aby pominąć stronę tytułową lub bibliografię pracy dyplomowej. Słowo jest liczone tak jak w edytorze tekstu, a tekst chiński, japoński lub tajski jest dzielony na słowa za pomocą słownika przeglądarki. Plik PDF jest odczytywany w przeglądarce i nigdzie nie jest wysyłany.',
  },
  {
    path: '/outils/pdf-vers-markdown',
    title: 'Skonwertuj PDF na Markdown, za darmo — VellumPDF',
    description:
      'Zamień PDF w uporządkowany plik Markdown: nagłówki są wnioskowane z rozmiaru czcionki dokumentu. Przetwarzanie lokalne, bezpłatne, bez wysyłania.',
    h1: 'PDF na Markdown',
    resume:
      'VellumPDF analizuje formatowanie PDF — rozmiar czcionek, hierarchię wizualną — aby wywnioskować strukturę nagłówków i utworzyć dobrze zorganizowany plik Markdown zamiast zwykłego bloku tekstu. Wynik można od razu wykorzystać w edytorze dokumentacji lub generatorze stron statycznych. Konwersja odbywa się w całości w przeglądarce.',
  },
  {
    path: '/outils/assistant',
    title: 'Streść PDF za darmo, lokalnie — VellumPDF',
    description:
      'Streść PDF, zadaj mu pytanie albo przetłumacz fragment: niewielki model językowy działający na Twoim urządzeniu, bez wysyłania dokumentu.',
    h1: 'Lokalny asystent PDF',
    resume:
      'VellumPDF jednorazowo pobiera do przeglądarki niewielki model językowy, który następnie odpowiada w całości na Państwa urządzeniu: streszczenie, odpowiedź na pytanie, wyodrębnianie dat i kwot, tłumaczenie fragmentu. Dokument nigdy nie jest wysyłany na serwer; skądinąd pochodzi tylko sam model, którego rozmiar podawany jest przed kliknięciem rozpoczynającym pobieranie. Jakość pozostaje jakością niewielkiego modelu, a nie prawnika.',
  },
  {
    path: '/outils/transfert-appareils',
    title: 'Z telefonu na komputer: prześlij PDF — VellumPDF',
    description:
      'Wyślij PDF lub skan z telefonu na komputer, skanując kod QR: plik przechodzi bezpośrednio z jednego urządzenia na drugie, bez serwera i bez e-maila.',
    h1: 'Z telefonu na komputer',
    resume:
      'VellumPDF wyświetla kod QR na jednym urządzeniu; drugie odczytuje go kamerą, a obie przeglądarki nawiązują bezpośrednie połączenie (WebRTC), którym pliki przechodzą w obie strony. Przez vellumpdf.ch przechodzą jedynie dwie krótkie wiadomości parujące, zaszyfrowane kluczem, którego nasz serwer nigdy nie widzi. Każdy odebrany plik jest sprawdzany odciskiem SHA-256. Zaleca się tę samą sieć Wi-Fi: niektóre sieci blokują połączenia bezpośrednie.',
  },
  {
    path: '/outils/editer',
    title: 'Zaznacz i opisz PDF za darmo, online — VellumPDF',
    description:
      'Dodaj tekst, podświetl fragment, narysuj coś odręcznie albo wklej obraz jako pieczątkę na PDF, bezpośrednio w przeglądarce. Bezpłatnie, bez instalacji.',
    h1: 'Opisz PDF',
    resume:
      'To narzędzie pozwala pisać po PDF jak długopisem: dodać tekst w wybranym miejscu, podświetlić fragment, narysować coś odręcznie albo umieścić obraz jako pieczątkę. Nie ma nic do zainstalowania, opisywanie odbywa się na ekranie. Opisany dokument tworzony jest w przeglądarce, bez pośrednictwa serwera.',
  },
  {
    path: '/outils/filigrane',
    title: 'Dodaj znak wodny do PDF za darmo — VellumPDF',
    description:
      'Dodaj tekstowy lub graficzny znak wodny na stronach PDF: pozycja, mozaika, rozmiar, przezroczystość, kąt, kolor i czcionka do wyboru. Lokalnie, bezpłatnie.',
    h1: 'Dodaj znak wodny',
    resume:
      'VellumPDF umieszcza tekstowy lub graficzny znak wodny (logo, pieczątkę) na wszystkich stronach dokumentu PDF albo tylko na wybranych, z pełną kontrolą nad pozycją lub mozaiką, rozmiarem, przezroczystością, kątem, kolorem, czcionką oraz warstwą — nad lub pod treścią. Przydatne do oznaczenia szkicu albo poufnego dokumentu przed jego udostępnieniem. Znak wodny dodawany jest w przeglądarce, bez wysyłania dokumentu.',
  },
  {
    path: '/outils/superposer',
    title: 'Nałóż dwa PDF-y na siebie za darmo, online — VellumPDF',
    description:
      'Nałóż drugi PDF nad lub pod każdą stroną pierwszego: papier firmowy, tło strony albo ramka. Przetwarzanie lokalne, bezpłatne.',
    h1: 'Nałóż dwa PDF-y na siebie',
    resume:
      'Nakładanie dwóch PDF-ów polega na zastosowaniu drugiego dokumentu na każdej stronie pierwszego, nad lub pod treścią do wyboru, aby odtworzyć efekt gotowego papieru firmowego, tła strony albo ozdobnej ramki. W trybie „powtórz pierwszą stronę” ta sama warstwa nakładana jest na cały dokument, niezależnie od liczby stron; w trybie „strona po stronie” warstwa podąża strona po stronie. Tło lepiej sprawdza się pod spodem, ramka lub dopisek — nad treścią, aby pozostać widoczne. Oba pliki PDF przetwarzane są w całości w przeglądarce, bezpłatnie i bez wysyłania na serwer.',
  },
  {
    path: '/outils/numeroter',
    title: 'Ponumeruj strony PDF za darmo — VellumPDF',
    description:
      'Dodaj numerację stron do PDF: sześć pozycji, własny format, czcionka, kolor, margines i strony naprzeciwlegle. Bezpłatnie, lokalnie.',
    h1: 'Numeruj strony',
    resume:
      'To narzędzie dodaje numery stron do dokumentu PDF, z sześcioma pozycjami u góry lub u dołu, formatem do własnego dostosowania, czcionką, kolorem, marginesem, regulowaną pierwszą i ostatnią stroną oraz trybem stron naprzeciwległych — tak jak zrobiłaby to profesjonalna drukarnia. Numeracja jest obliczana i wstawiana bezpośrednio w przeglądarce. Żaden plik nie jest wysyłany na serwer.',
  },
  {
    path: '/outils/signer',
    title: 'Podpisz PDF za darmo, bez drukowania — VellumPDF',
    description:
      'Narysuj swój podpis myszą lub palcem i umieść go precyzyjnie na stronie PDF, bez drukowania i skanowania. Bezpłatnie, przetwarzane lokalnie.',
    h1: 'Podpisz PDF',
    resume:
      'Podpisanie PDF online, za pomocą VellumPDF, nie wymaga ani drukowania, ani skanowania: rysuje Pan/Pani swój podpis na ekranie, myszą, palcem lub rysikiem, a następnie umieszcza go precyzyjnie na stronie. Podpis dodawany jest do pliku bezpośrednio w przeglądarce, strona po stronie, a dokument nigdy nie trafia na zewnętrzny serwer. Tło ekranu, na którym Pan/Pani rysuje, nie pojawia się w końcowym PDF: zachowywana jest tylko sama linia, na przezroczystym tle. Ten odręczny podpis nie ma wartości kwalifikowanego podpisu elektronicznego; do tego służy narzędzie „Podpisz certyfikatem”.',
  },
  {
    path: '/outils/qr-facture',
    title: 'Szwajcarska faktura QR za darmo, bez wysyłania niczego — VellumPDF',
    description:
      'Utwórz szwajcarską fakturę QR albo dodaj sekcję płatności do faktury PDF: IBAN, QR-IBAN, referencja QR lub RF. Bezpłatnie i bez wysyłania niczego.',
    h1: 'Szwajcarska faktura QR',
    resume:
      'VellumPDF tworzy sekcję płatności szwajcarskiej faktury QR, z potwierdzeniem odbioru i kodem QR, zgodnie ze standardami Swiss Payment Standards: adresy strukturalne, zweryfikowany IBAN lub QR-IBAN, 27-cyfrowa referencja QR lub referencja wierzyciela „RF” obliczona z numeru faktury oraz opcjonalna kwota w CHF lub EUR. Sekcja dodawana jest do faktury PDF albo tworzy osobną stronę. Dane bankowe nie opuszczają Państwa urządzenia.',
  },
  {
    path: '/outils/creer-facture',
    title: 'Utwórz szwajcarską fakturę z kodem QR za darmo — VellumPDF',
    description:
      'Utwórz szwajcarską fakturę online: pozycje, VAT 8.1 %, suma i sekcja płatności z kodem QR na dole strony. Za darmo, bez rejestracji, nic nie jest wysyłane.',
    h1: 'Utwórz szwajcarską fakturę z kodem QR',
    resume:
      'VellumPDF tworzy kompletną szwajcarską fakturę jako PDF: Twoje dane w nagłówku, adres klienta w okienku koperty C5, tabelę pozycji, VAT liczony według stawek (8.1 %, 3.8 %, 2.6 % lub 0 %), sumę zaokrągloną w razie potrzeby do 5 centymów oraz sekcję płatności faktury QR na dole ostatniej strony, zgodną ze Swiss Payment Standards. Numer referencyjny wynika z numeru faktury. Fakturę można wystawić po angielsku, francusku, niemiecku lub włosku, a wszystkie obliczenia odbywają się w Twojej przeglądarce.',
  },
  {
    path: '/outils/creer-formulaire',
    title: 'Utwórz wypełnialny formularz PDF za darmo — VellumPDF',
    description:
      'Zamień PDF w wypełnialny formularz: tekst, pola wyboru, listy, daty, podpis. Automatyczne wykrywanie pól, bez wysyłania pliku.',
    h1: 'Utwórz formularz PDF',
    resume:
      'VellumPDF zamienia PDF lub pustą stronę w formularz wypełniany na ekranie: pola tekstowe jedno- lub wielowierszowe, pola wyboru, przyciski jednokrotnego wyboru, listy rozwijane, pola daty i obszary podpisu. Jeden przycisk sam odnajduje ciągi podkreśleń lub kropek, linie, kwadraciki i puste ramki formularza przeznaczonego do druku i nadaje każdemu polu nazwę jego etykiety. Każde pole można dostosować: nazwa, wymagalność, podpowiedź, wartość domyślna, rozmiar tekstu, maksymalna liczba znaków, jeden znak na pole. Wynikiem jest standardowy formularz PDF, wypełnialny w Acrobat Reader, w podglądzie macOS lub w przeglądarkach; dokument nigdy nie opuszcza urządzenia.',
  },
  {
    path: '/outils/metadonnees',
    title: 'Zmień metadane PDF za darmo — VellumPDF',
    description:
      'Sprawdź, zmień lub usuń tytuł, autora, temat, słowa kluczowe i metadane XMP PDF przed jego udostępnieniem. Lokalnie, bezpłatnie.',
    h1: 'Metadane PDF',
    resume:
      'To narzędzie pokazuje metadane dokumentu PDF — tytuł, autor, temat, słowa kluczowe — i pozwala je poprawić lub usunąć przed udostępnieniem pliku, na przykład aby usunąć nazwisko autora albo programu, które przypadkowo tam pozostało. Zmiana odbywa się w przeglądarce, bez przekazywania dokumentu osobie trzeciej.',
  },
  {
    path: '/outils/proteger',
    title: 'Zabezpiecz PDF hasłem, za darmo — VellumPDF',
    description:
      'Zaszyfruj PDF w AES-256 hasłem i w razie potrzeby ogranicz drukowanie, kopiowanie lub edycję. Lokalnie, bez wysyłania pliku.',
    h1: 'Zabezpiecz PDF',
    resume:
      'VellumPDF szyfruje dokument PDF hasłem, zgodnie ze standardem AES-256, i pokazuje na bieżąco siłę wybieranego hasła w trakcie pisania. Po zabezpieczeniu plik nie otwiera się już bez tego hasła. Szyfrowanie obliczane jest w przeglądarce: ani dokument, ani hasło nie są przesyłane na serwer.',
  },
  {
    path: '/outils/nettoyer',
    title: 'Wyczyść PDF za darmo, bez wysyłania — VellumPDF',
    description:
      'Usuwa osadzony JavaScript, akcje automatyczne przy otwarciu oraz te powiązane z linkami w PDF. Przetwarzanie lokalne, bezpłatne, bez wysyłania.',
    h1: 'Wyczyść PDF',
    resume:
      'VellumPDF sprawdza dokument PDF i usuwa osadzony kod JavaScript, akcje zaprogramowane do wykonania przy otwarciu oraz te powiązane z klikalnymi linkami — mechanizmy czasem wykorzystywane w złych zamiarach. Widoczna treść dokumentu nie ulega zmianie, usuwane są tylko te aktywne elementy. Analiza i czyszczenie odbywają się bezpośrednio w przeglądarce.',
  },
  {
    path: '/outils/comparer',
    title: 'Porównaj dwa PDF-y za darmo, online — VellumPDF',
    description:
      'Wgraj dwie wersje tego samego dokumentu i zobacz, co się zmieniło, słowo po słowie w trybie tekstowym albo obraz po obrazie w trybie wizualnym.',
    h1: 'Porównaj dwa PDF-y',
    resume:
      'To narzędzie porównuje dwie wersje dokumentu PDF i wskazuje, co zostało dodane, zmienione lub usunięte, w dwóch trybach: porównanie słowo po słowie dla tekstu oraz porównanie obraz po obrazie dla układu strony. Różnice są podświetlane bezpośrednio na stronach. Oba pliki przetwarzane są w przeglądarce, bez wysyłania na serwer.',
  },
  {
    path: '/outils/lot',
    title: 'Przetwórz kilka PDF-ów za darmo, wsadowo — VellumPDF',
    description:
      'Zastosuj ten sam znak wodny, obrót lub kompresję do całej partii PDF-ów i pobierz wynik w jednym pliku. Przetwarzanie lokalne.',
    h1: 'Przetwarzanie wsadowe',
    resume:
      'VellumPDF stosuje tę samą operację — znak wodny, obrót lub kompresję — do kilku dokumentów PDF naraz, co pozwala uniknąć powtarzania czynności dla każdego pliku z osobna. Wynik dostarczany jest w jednym skompresowanym pliku, gotowym do pobrania. Nawet przy kilkudziesięciu plikach przetwarzanie pozostaje lokalne, w przeglądarce.',
  },
  {
    path: '/outils/chaine',
    title: 'Utwórz łańcuch przetwarzania PDF, za darmo — VellumPDF',
    description:
      'Ułóż przepis z etapów (wyprostuj, skompresuj, ponumeruj, PDF/A…) i zastosuj go do dziesiątek plików. Zapisany, eksportowalny przepis. Przetwarzanie lokalne.',
    h1: 'Łańcuch przetwarzania',
    resume:
      'VellumPDF pozwala ułożyć przepis, czyli uporządkowaną listę etapów wybranych spośród operacji aplikacji, a następnie zastosować go od razu do kilku dokumentów PDF, zamiast pojedynczej operacji jak w przetwarzaniu wsadowym. Przepis zapisywany jest w przeglądarce, można go zmienić nazwę, wyeksportować do niewielkiego, łatwego do udostępnienia pliku tekstowego i ponownie zaimportować gdzie indziej. Każdy plik, dla którego wystąpił błąd, jest sygnalizowany z nazwą i etapem, na którym się nie powiódł, nigdy nie mieszany z tymi, które się udały. Przetwarzanie, nawet setki plików, pozostaje lokalne, w przeglądarce.',
  },
  {
    path: '/outils/rogner',
    title: 'Przytnij marginesy PDF za darmo — VellumPDF',
    description:
      'Przytnij marginesy PDF na wszystkich stronach, z podglądem wyniku na żywo przed eksportem. Bezpłatnie, bez limitu, w przeglądarce.',
    h1: 'Przytnij PDF',
    resume:
      'To narzędzie przycina marginesy dokumentu PDF na wszystkich stronach, z podglądem na żywo pokazującym wynik przed zatwierdzeniem — przydatne do usunięcia zbędnego brzegu skanu albo poprawienia układu. Przycinanie obliczane jest w przeglądarce. Żaden plik nie jest wysyłany na serwer podczas tej operacji.',
  },
  {
    path: '/outils/aplatir',
    title: 'Spłaszcz PDF online, za darmo i bez wysyłania — VellumPDF',
    description:
      'Spłaszczenie PDF scala formularze i adnotacje ze stroną: nic już nie da się edytować, a wszystko wygląda tak samo wszędzie. Bezpłatnie, w przeglądarce.',
    h1: 'Spłaszcz PDF',
    resume:
      'Spłaszczenie PDF scala wypełnione pola formularza i adnotacje z treścią każdej strony, tworząc dokument utrwalony, w którym nic nie da się już przypadkowo zmienić, odznaczyć ani przesunąć — klasyczne zastosowanie spłaszczania PDF przed zarchiwizowaniem wypełnionego formularza. Operacja wykonywana jest od razu na całym pliku, w całości w przeglądarce, bez wysyłania na serwer; PDF zabezpieczony hasłem trzeba wcześniej odblokować. Spłaszczenie PDF to nie to samo co jego zabezpieczenie: kopiowanie tekstu i drukowanie wciąż pozostają możliwe. Wynik jest nieodwracalny — proszę zachować oryginał, jeśli formularz może jeszcze wymagać zmian.',
  },
  {
    path: '/outils/reparer',
    title: 'Napraw uszkodzony PDF, za darmo, online — VellumPDF',
    description:
      'Odbudowuje wewnętrzną strukturę uszkodzonego PDF — na nowo tworzy tabelę odniesień — aby dokument znów się otwierał. Przetwarzanie lokalne, bezpłatne.',
    h1: 'Napraw PDF',
    resume:
      'VellumPDF analizuje PDF, który przestał się otwierać lub wyświetla błąd, i odbudowuje jego wewnętrzną tabelę odniesień, aby ponownie uzyskać prawidłowy plik. Treść możliwa do odzyskania — tekst i obrazy — jest w miarę możliwości zachowywana podczas tej operacji. Naprawa odbywa się w całości w przeglądarce, bez wysyłania uszkodzonego dokumentu na serwer.',
  },
  {
    path: '/outils/ameliorer-scan',
    title: 'Popraw jakość PDF i czytelność skanu za darmo — VellumPDF',
    description:
      'Popraw czytelność rozmazanego skanu lub zdjęcia dokumentu: bez cieni, białe tło, ostrzejszy tekst, prosta strona. Za darmo, bez wysyłania pliku.',
    h1: 'Popraw jakość zeskanowanego PDF',
    resume:
      'Strona sfotografowana w cieniu, rozmazany skan albo blada kserokopia znów są czytelne, a wynik widzisz, zanim go utworzysz. Narzędzie szacuje kolor papieru obszar po obszarze i przywraca każdemu biel, podczas gdy zwykła regulacja kontrastu jeszcze bardziej zaczernia ciemną część. Wydrukowane na stronie zdjęcia i kolorowe pola zostają zachowane. Przetwarzanie odbywa się w całości w przeglądarce, bez wysyłania jakiejkolwiek strony na serwer.',
  },
  {
    path: '/outils/pages-blanches',
    title: 'Usuń puste strony z PDF, za darmo — VellumPDF',
    description:
      'Wykryj puste strony zeskanowanego PDF i usuń je jednym kliknięciem. Regulowana czułość, aby pominąć szum skanera. Bezpłatnie i lokalnie.',
    h1: 'Usuń puste strony',
    resume:
      'VellumPDF sprawdza każdą stronę zeskanowanego PDF, mierzy odsetek rzeczywiście zadrukowanej powierzchni, pomijając pas przy brzegach — gdzie podajnik zostawia cień lub ciemną krawędź — i przedstawia puste strony już zaznaczone w siatce miniatur. Suwak czułości przesuwa granicę między „stroną pustą” a „stroną prawie pustą”, a każde zaznaczenie można ręcznie zmienić przed eksportem. Zachowane strony kopiowane są bez zmian, bez rasteryzacji ani ponownej kompresji: oryginalny tekst, jakość i rozmiar pozostają nienaruszone. Wszystko obliczane jest przez przeglądarkę, żadna strona nie jest wysyłana na serwer.',
  },
  {
    path: '/outils/pages-en-double',
    title: 'Wykryj zduplikowane strony w PDF, za darmo — VellumPDF',
    description:
      'Znajdź strony zeskanowane dwukrotnie w PDF i zachowaj tylko jeden egzemplarz. Porównanie wizualne i tekstowe, regulowana tolerancja. Bezpłatnie, bez wysyłania.',
    h1: 'Wykryj zduplikowane strony',
    resume:
      'VellumPDF oblicza wizualny odcisk każdej strony — 64-bitową sygnaturę wyprowadzoną z niskich częstotliwości obrazu, niewrażliwą na szum skanera i przesunięcie o kilka milimetrów — a następnie grupuje strony, których odciski się pokrywają. Gdy dokument ma warstwę tekstu, jest ona również porównywana, co pozwala nie pomylić dwóch różnie wypełnionych egzemplarzy tego samego formularza. Grupy wyświetlane są obok siebie: pierwsze wystąpienie zostaje zachowane, kolejne są proponowane do usunięcia i wciąż można je odznaczyć. Powstały plik zachowuje oryginalne strony bez ponownej kompresji, a analiza odbywa się w całości w przeglądarce.',
  },
  {
    path: '/outils/redresser',
    title: 'Wyprostuj zeskanowany PDF, za darmo — VellumPDF',
    description:
      'Wyprostuj krzywe lub odwrócone zeskanowane strony: obrót wykrywany strona po stronie, poprawialny jednym kliknięciem. Bezpłatnie, lokalnie, bez utraty jakości.',
    h1: 'Wyprostuj orientację skanów',
    resume:
      'VellumPDF określa kierunek czytania każdej strony skanu: układ linii tekstu wskazuje najpierw, czy strona leży poziomo, czy pionowo; aby odróżnić właściwy kierunek od odwróconego, rozpoznawanie tekstu odczytuje pas strony w obu kierunkach i wybiera pewniejszy wynik. Proponowany obrót pojawia się na każdej miniaturze, od razu zastosowany w podglądzie, a jedno kliknięcie obraca go o kolejną ćwiartkę. Poprawka zapisywana jest w PDF jako instrukcja wyświetlania: nic nie jest rasteryzowane, nie ma utraty jakości, a operację można cofnąć. Strona bez tekstu — zdjęcie, ilustracja, pusta strona — nie ma żadnej linii do zmierzenia i pozostaje bez zmian. Silnik rozpoznawania obsługiwany jest przez sam VellumPDF i uruchamiany na Państwa urządzeniu: dokument nigdy nie jest przesyłany.',
  },
  {
    path: '/outils/scanner',
    title: 'Skanuj do PDF za darmo telefonem — VellumPDF',
    description:
      'Sfotografuj strony kamerą telefonu i uzyskaj wielostronicowy PDF, bez aplikacji i bez wysyłania pliku na serwer.',
    h1: 'Skanuj kamerą',
    resume:
      'VellumPDF zamienia kamerę telefonu lub komputera w skaner: każda sfotografowana strona trafia na listę, którą można zmienić kolejność lub poprawić przed utworzeniem PDF. Opcja automatycznie czyści tło i kontrast zdjęć, jak prawdziwy skaner. Jeśli kamera nie jest dostępna, zastępuje ją bezpośrednie zaimportowanie zdjęcia. Żaden obraz nie opuszcza urządzenia: całe przetwarzanie odbywa się w przeglądarce.',
  },
  {
    path: '/outils/rechercher',
    title: 'Przeszukaj wiele PDF-ów naraz, za darmo — VellumPDF',
    description:
      'Zaindeksuj folder PDF-ów w przeglądarce i znajdź nazwisko, kwotę lub datę we wszystkich plikach naraz. Nic nie jest wysyłane, bezpłatnie.',
    h1: 'Przeszukaj wiele PDF-ów',
    resume:
      'VellumPDF odczytuje tekst każdej strony folderu PDF wgranego do przeglądarki i porządkuje go w indeksie IndexedDB, właściwym dla tego urządzenia. Wyszukiwanie ignorujące wielkość liter i znaki diakrytyczne pozwala potem znaleźć nazwisko, kwotę lub datę we wszystkich dokumentach naraz, z podświetlonym fragmentem przy każdej stronie. Indeks zawiera wyłącznie tekst: same pliki nigdy nie są kopiowane, a tym bardziej wysyłane na serwer, a jeden przycisk pozwala go w każdej chwili całkowicie usunąć. Strona bez tekstu — nierozpoznany skan — jest liczona i sygnalizowana, a nie po cichu pomijana.',
  },
  {
    path: '/outils/pdf-vers-word',
    title: 'Skonwertuj PDF na Word za darmo, bez wysyłania — VellumPDF',
    description:
      'Skonwertuj PDF na edytowalny plik Word: nagłówki, akapity, pogrubienie i kursywa wnioskowane z tekstu. Konwersja lokalna i bezpłatna, bez wysyłania pliku.',
    h1: 'PDF na Word',
    resume:
      'VellumPDF konwertuje dokument PDF na plik Word (.docx), edytowalny bezpośrednio w Wordzie, LibreOffice czy Pages. Narzędzie odzyskuje tekst dokumentu i wyprowadza z niego strukturę — poziomy nagłówków wykryte po rozmiarze czcionki, odtworzone akapity, zachowane pogrubienie i kursywę — a każdą stronę PDF oddziela podziałem strony. To eksport treści, a nie kopia układu: kolumny, tabele, obrazy i dokładne pozycjonowanie nie są odtwarzane. Konwersja obliczana jest przez przeglądarkę, plik nie jest wysyłany ani zapisywany na serwerze.',
  },
  {
    path: '/outils/pdf-vers-excel',
    title: 'Skonwertuj PDF na Excel za darmo, lokalnie — VellumPDF',
    description:
      'Wyodrębnij tabele z PDF do pliku Excel (.xlsx) lub CSV, jeden arkusz na stronę, separator do wyboru. Wykrywanie lokalne i bezpłatne, bez wysyłania.',
    h1: 'PDF na Excel',
    resume:
      'VellumPDF odnajduje tabele w dokumencie PDF na podstawie pozycji tekstu na stronie — powtarzające się z wiersza na wiersz odstępy wyznaczają kolumny — i odtwarza je w skoroszycie Excel (.xlsx), jeden arkusz na stronę, albo w pliku CSV z separatorem oczekiwanym przez Excela. Wartości zapisane w szwajcarskim standardzie, jak 1’234.50, rozpoznawane są jako liczby; wartości niejednoznaczne pozostają tekstem, zamiast zostać źle przekonwertowane. Podgląd pokazuje wykryte wiersze przed pobraniem, a dokument bez regularnej siatki można wyeksportować wiersz po wierszu. Wszystko obliczane jest na Państwa urządzeniu.',
  },
  {
    path: '/outils/pdf-vers-powerpoint',
    title: 'PDF na PowerPoint za darmo, bez wysyłania niczego — VellumPDF',
    description:
      'Skonwertuj PDF na PowerPoint (.pptx): jeden wierny slajd na stronę, z tekstem w notatkach. Bezpłatnie i bez wysyłania pliku.',
    h1: 'PDF na PowerPoint',
    resume:
      'VellumPDF zamienia każdą wybraną stronę PDF w slajd PowerPoint o formacie strony, jako ostry obraz: czcionki, wykresy i układ pozostają identyczne. Tekst nie jest edytowalny na slajdzie, ale kopiowany do notatek prelegenta, gdzie pozostaje czytelny i przeszukiwalny. Wszystko obliczane jest w przeglądarce, bez serwera.',
  },
  {
    path: '/outils/office-vers-pdf',
    title: 'Skonwertuj Word lub Excel na PDF za darmo — VellumPDF',
    description:
      'Zamień pliki .docx, .xlsx i .pptx na PDF z zaznaczalnym tekstem, w przeglądarce. Bezpłatnie, bez konta, bez wysyłania dokumentu.',
    h1: 'Office na PDF',
    resume:
      'VellumPDF konwertuje dokument Word (.docx), skoroszyt Excel (.xlsx) lub prezentację PowerPoint (.pptx) na PDF bez pośrednictwa serwera. Plik odczytywany jest dokładnie tak, jak został napisany — akapity, nagłówki, pogrubienie i kursywa, listy, tabele, obrazy, arkusze, slajdy — i odtwarzany w PDF z prawdziwym tekstem: zaznaczalnym, przeszukiwalnym i lekkim, nigdy zrzutem ekranu stron. Układ jest odbudowywany, a nie kopiowany: list, raport, prosty arkusz lub prezentacja wychodzą wiernie, złożony szablon może się przesunąć. Nagłówki i stopki pojawiają się na każdej stronie, wraz z numerami stron; przypisy zebrane są na końcu; to, co nie zostało zachowane — wykresy, pływające kształty — jest wymienione po konwersji zamiast pominięte w milczeniu. Starsze formaty .doc, .xls i .ppt nie są obsługiwane: trzeba je najpierw zapisać w aktualnym formacie. Kilka plików można skonwertować naraz i odebrać w archiwum ZIP. Obsługiwane są też formaty OpenDocument z LibreOffice (.odt, .ods, .odp), Markdown i zwykły tekst.',
  },
  {
    path: '/outils/odt-vers-pdf',
    title: 'Skonwertuj ODT na PDF za darmo (LibreOffice) — VellumPDF',
    description:
      'Skonwertuj pliki .odt, .ods i .odp na PDF z zaznaczalnym tekstem, z zachowanymi nagłówkami, stopkami i zakładkami. Bezpłatnie, bez wysyłania niczego.',
    h1: 'ODT na PDF',
    resume:
      'VellumPDF konwertuje dokument tekstowy (.odt), arkusz kalkulacyjny (.ods) lub prezentację (.odp) w formacie OpenDocument, używanym przez LibreOffice, OpenOffice i Collabora, na PDF, bez instalowania programów i bez wysyłania pliku. Style, nagłówki, listy numerowane, tabele, obrazy i linki są odczytywane z dokumentu i odtwarzane w PDF z prawdziwym, zaznaczalnym i przeszukiwalnym tekstem. Nagłówki i stopki, wraz z numerami stron, są zachowywane; przypisy dolne zbierane są na końcu; nagłówki stają się zakładkami. Wykresy, formuły i narysowane kształty nie są zachowywane: to, czego brakuje, wymienione jest po konwersji.',
  },
  {
    path: '/outils/markdown-vers-pdf',
    title: 'Skonwertuj Markdown na PDF za darmo — VellumPDF',
    description:
      'Skonwertuj plik .md lub wklejony Markdown na PDF: nagłówki jako zakładki, tabele, kod, listy zadań, klikalne linki. Bez wysyłania niczego.',
    h1: 'Markdown na PDF',
    resume:
      'VellumPDF formatuje plik Markdown (.md), lub wklejony tekst, w PDF wprost w przeglądarce. Rozpoznawana jest składnia GitHub: nagłówki, listy i listy zadań, wyrównane tabele, cytaty, bloki kodu czcionką o stałej szerokości, przekreślony tekst, klikalne linki. Wybiera Pan/Pani rozmiar papieru (A4, Letter, A5), orientację, marginesy, czcionkę (Helvetica, Times, Courier), rozmiar tekstu i numerację stron; nagłówki stają się zakładkami PDF. Obrazy wskazane przez ścieżkę są dołączane, jeśli zostaną wgrane razem z plikiem; obrazy z internetu nie są pobierane.',
  },
  {
    path: '/outils/nettoyer-texte-ia',
    title: 'Wyczyść tekst z ChatGPT lub AI za darmo — VellumPDF',
    description:
      'Usuń niewidoczne znaki, resztki Markdown, znaczniki utm i zdania chatbota z tekstu AI. Każdą poprawkę można cofnąć. Za darmo, bez wysyłania.',
    h1: 'Wyczyść tekst z AI',
    resume:
      'VellumPDF czyści tekst skopiowany z ChatGPT, Claude, Gemini lub Copilota, bezpośrednio w przeglądarce. Usuwa niewidoczne znaki (spacje o zerowej szerokości, miękkie łączniki, znaki kierunku pisma), zamienia źle umieszczone spacje specjalne oraz litery cyrylicy lub greckie wsunięte w łacińskie słowa, kasuje resztki Markdown (#, **, punktory), osierocone odwołania do źródeł, takie jak 【4:0†source】 lub [1], parametry śledzące, takie jak utm_source=chatgpt.com, plakietki źródeł skopiowane razem z odpowiedzią oraz zdania powitalne i końcowe chatbota. Każda poprawka jest wypisana i można ją cofnąć jednym kliknięciem. Sformułowania częste u AI są podświetlane jako wskazówki, bez wyniku: nie pokazujemy żadnego procentu „napisane przez AI”, ponieważ takie detektory zbyt często się mylą.',
  },
  {
    path: '/outils/epub-vers-pdf',
    title: 'Skonwertuj EPUB na PDF za darmo — VellumPDF',
    description:
      'Skonwertuj e-book EPUB na spaginowany PDF: rozdziały, obrazy, spis treści jako zakładki. Bezpłatnie, bez wysyłania książki.',
    h1: 'EPUB na PDF',
    resume:
      'VellumPDF konwertuje e-book w formacie EPUB na spaginowany PDF, bezpośrednio w przeglądarce. Rozdziały zachowują kolejność czytania, wraz z nagłówkami, akapitami, listami, tabelami, obrazami i linkami; spis treści książki staje się klikalnym spisem treści PDF. Wybiera Pan/Pani format (domyślnie A5, jak książka kieszonkowa, albo A4 i Letter), orientację, marginesy, czcionkę (Times, Helvetica, Courier), rozmiar tekstu i numerację stron. Oryginalny układ wydawcy nie jest zachowywany, a książki zabezpieczonej DRM nie da się skonwertować. Plik nie opuszcza Państwa urządzenia.',
  },
  {
    path: '/outils/rtf-vers-pdf',
    title: 'Skonwertuj RTF na PDF za darmo — VellumPDF',
    description:
      'Skonwertuj dokument RTF z WordPada, TextEdit lub Worda na PDF z prawdziwym tekstem: formatowanie, tabele, obrazy. Bezpłatnie, bez wysyłania.',
    h1: 'RTF na PDF',
    resume:
      'VellumPDF konwertuje dokument w formacie RTF (Rich Text Format), używanym przez WordPada, TextEdit i wiele programów zarządzających, na PDF, bez instalowania programów i bez wysyłania pliku. Dokument odczytywany jest dokładnie tak, jak został napisany — czcionki, pogrubienie, kursywa, podkreślenie, kolory, wyrównania, wcięcia, listy, proste tabele, obrazy i linki — i odtwarzany w PDF z prawdziwym, zaznaczalnym i przeszukiwalnym tekstem. Układ jest odbudowywany: list lub notatka wychodzą wiernie, złożony układ może się przesunąć. Kilka plików można skonwertować naraz.',
  },
  {
    path: '/outils/numerotation-bates',
    title: 'Bezpłatna numeracja Bates dla Twoich PDF-ów — VellumPDF',
    description:
      'Zastosuj ciągłą pieczątkę Bates (prefiks + licznik) do jednego lub kilku PDF-ów, na potrzeby przygotowania dokumentacji. Przetwarzanie lokalne, bezpłatne.',
    h1: 'Numeracja Bates',
    resume:
      'VellumPDF stosuje ciągły identyfikator Bates — prefiks, licznik o stałej liczbie cyfr, opcjonalny sufiks — na każdej stronie jednego lub kilku PDF-ów, w kolejności, w jakiej organizuje Pan/Pani swoje dokumenty. Licznik biegnie bez przerwy z jednego pliku do następnego, tak jak wymaga tego przygotowanie dokumentacji w kancelarii prawnej, a podgląd pokazuje pierwszy i ostatni numer każdego pliku przed zatwierdzeniem. Numeracja obliczana jest bezpośrednio w przeglądarce: Państwa dokumenty, czasem poufne, nigdy nie trafiają na serwer.',
  },
  {
    path: '/outils/diviser-par-taille',
    title: 'Podziel PDF według rozmiaru (MB), za darmo — VellumPDF',
    description:
      'Podziel PDF na kilka części poniżej maksymalnego rozmiaru (5, 10, 20, 25 MB), by ominąć limity załączników. Przetwarzanie lokalne.',
    h1: 'Podziel PDF według rozmiaru',
    resume:
      'VellumPDF dzieli obszerny PDF na kilka plików, z których każdy jest poniżej wybranego maksymalnego rozmiaru w MB — domyślnie 10 MB, najczęstszego limitu załącznika e-mail. Każda część mierzona jest na podstawie faktycznie wyeksportowanego pliku, a nie szacowana, i dostarczana w archiwum ZIP z liczbą stron i wagą każdej części. Pojedyncza strona zbyt ciężka, by zmieścić się samodzielnie poniżej limitu, tworzy własną część i jest sygnalizowana. Podział obliczany jest w przeglądarce, bez wysyłania dokumentu z Państwa urządzenia.',
  },
  {
    path: '/outils/signets',
    title: 'Bezpłatne zakładki PDF: klikalny spis treści — VellumPDF',
    description:
      'Odczytaj, zmień nazwę i uporządkuj zakładki PDF albo utwórz spis treści od zera. Bezpłatnie, w przeglądarce, bez żadnego wysyłania.',
    h1: 'Zakładki i spis treści PDF',
    resume:
      'VellumPDF otwiera spis treści dokumentu PDF i sprawia, że staje się on edytowalny: każdą zakładkę można zmienić nazwę, przekierować na inną stronę, przesunąć o jeden poziom, przenieść lub usunąć. Dokument bez spisu treści zaczyna od pustej listy, do której dodaje Pan/Pani własne wpisy, by uzyskać klikalny schemat — przydatne w raporcie, pracy dyplomowej czy umowie liczącej kilkadziesiąt stron. Zapisany plik zachowuje tekst, obrazy i czcionki: przepisywane jest tylko drzewo zakładek. Zarówno odczyt, jak i zapis odbywają się na Państwa urządzeniu, dokument nigdy nie jest przesyłany na serwer.',
  },
  {
    path: '/outils/table-des-matieres',
    title: 'Utwórz spis treści PDF za darmo — VellumPDF',
    description:
      'VellumPDF wykrywa nagłówki PDF po rozmiarze czcionki i numeracji, proponuje edytowalną hierarchię i zapisuje ją jako zakładki oraz wydrukowaną stronę.',
    h1: 'Utwórz spis treści',
    resume:
      'VellumPDF analizuje warstwę tekstu PDF, aby wykryć nagłówki: rozmiar czcionki większy niż treść tekstu, pogrubienie, numerację („1.”, „1.2”, „Artykuł 3”), pozycję u góry strony. Powstaje z tego dwu- lub trzypoziomowa hierarchia, w pełni edytowalna — zmiana nazwy, poziomu, usunięcie, dodanie wpisu — zanim zostanie zapisana w dokumencie jako klikalne zakładki. Opcja dodaje ponadto, na początku pliku, wydrukowaną stronę spisu treści z każdym tytułem i numerem strony, przesuniętym o wstawione strony. Analiza i zapis odbywają się w całości w przeglądarce.',
  },
  {
    path: '/outils/pieces-jointes',
    title: 'Zarządzaj załącznikami PDF, za darmo — VellumPDF',
    description:
      'Wyświetl listę, wyodrębnij, dodaj lub usuń pliki osadzone w PDF (nazwa, waga, typ, opis). Przetwarzanie w pełni lokalne, bez wysyłania.',
    h1: 'Załączniki PDF',
    resume:
      'VellumPDF odczytuje mechanizm załączników PDF (wykorzystywany przez faktury elektroniczne czy akta prawne do osadzania załączników) i tworzy ich listę: nazwa, waga, typ i opis każdego pliku. Każdy dokument wyodrębniany jest pojedynczo albo wszystkie razem w archiwum ZIP; nowe pliki, dowolnego typu, dodaje się po prostu, wgrywając je, a istniejący załącznik usuwa się jednym kliknięciem. Nic nie jest wysyłane na serwer: zarówno odczyt, jak i zapis PDF odbywają się na Państwa urządzeniu.',
  },
  {
    path: '/outils/inspecter',
    title: 'Kontrola PDF przed wysłaniem, za darmo — VellumPDF',
    description:
      'Źle wykonane zaczernienie, wcześniejsze wersje, metadane, linki śledzące, ślady AI, skrypty: jeden raport przed wysłaniem PDF. Nic nie opuszcza urządzenia.',
    h1: 'Kontrola przed wysłaniem',
    resume:
      'Przed wysłaniem PDF VellumPDF mówi w jednym raporcie, co dokument ujawnia bez wiedzy autora, niczego nie zmieniając: tekst nadal czytelny pod czarnym prostokątem, wcześniejsze wersje zachowane przez zapis przyrostowy i tekst, który zawierały, metadane (autor, oprogramowanie, daty), linki z elementami śledzącymi (parametry kampanii, identyfikatory kliknięć, linki przepisane przez filtr poczty), techniczne pozostałości po asystencie AI, JavaScript i akcje automatyczne, tekst niewidoczny lub poza stroną, załączniki, pola formularza, warstwy opcjonalne, adnotacje i ich autorów, szyfrowanie. Żadna ocena „napisane przez AI” nie jest obliczana. Każdy punkt prowadzi do narzędzia VellumPDF, które go poprawia, a raport można pobrać w PDF wraz z odciskiem SHA-256 kontrolowanego pliku. Kontrola odbywa się w całości w przeglądarce: dokument nigdy nie jest wysyłany.',
  },
  {
    path: '/outils/accessibilite',
    title: 'Sprawdź dostępność PDF, za darmo — VellumPDF',
    description:
      'Raport punkt po punkcie: tytuł, język, prawdziwy tekst czy skan, etykiety, teksty alternatywne, kontrast, ograniczenia. Nic nie jest zmieniane ani wysyłane.',
    h1: 'Sprawdzenie dostępności',
    resume:
      'VellumPDF odczytuje PDF i mówi, co dostrzeże z niego osoba niewidoma: czy dokument ma tytuł i każe go wyświetlić, czy deklaruje język, czy zawiera prawdziwy tekst czy tylko obraz skanu, czy jest otagowany dla czytnika ekranu, czy obrazy mają tekst alternatywny, czy nagłówki są uporządkowane hierarchicznie, czy pola formularza mają opis, czy kontrast osiąga wymagany przez WCAG 2.1 współczynnik 4,5:1 oraz czy ograniczenia pozwalają na wyodrębnianie tekstu do celów dostępności. Każdy czerwony punkt prowadzi do narzędzia VellumPDF, które go poprawia, jeśli takie istnieje; raport kończy się listą tego, co nie zostało zweryfikowane, i pobierany jest jako plik tekstowy. Analiza odbywa się w całości w przeglądarce: dokument nigdy nie jest przesyłany na serwer.',
  },
  {
    path: '/outils/inventaire',
    title: 'Bezpłatny inwentarz PDF, eksport do CSV i Excela — VellumPDF',
    description:
      'Wgraj kilka PDF-ów i uzyskaj tabelę zbiorczą (strony, rozmiar, format, autor, szyfrowanie, tekst, załączniki), eksportowalną do CSV lub Excela. Lokalnie.',
    h1: 'Inwentarz PDF',
    resume:
      'VellumPDF analizuje kilka PDF-ów naraz i wyodrębnia tabelę: liczba stron, waga, format strony, tytuł, autor, data utworzenia, obecność szyfrowania, obecność warstwy tekstu oraz liczba załączników. Tabela eksportowana jest do CSV lub skoroszytu Excel, przydatna do uporządkowania partii otrzymanych lub zarchiwizowanych dokumentów. Każdy plik odczytywany jest bezpośrednio przez przeglądarkę, bez przesyłania na serwer.',
  },
  {
    path: '/outils/niveaux-de-gris',
    title: 'Skonwertuj PDF na odcienie szarości, za darmo — VellumPDF',
    description:
      'Zamień kolorowy PDF na odcienie szarości i drukuj taniej: rozdzielczość do wyboru, podgląd przed/po. Przetwarzanie lokalne, bez wysyłania.',
    h1: 'Skonwertuj PDF na odcienie szarości',
    resume:
      'VellumPDF usuwa kolor z dokumentu PDF, obliczając postrzeganą jasność każdego piksela — metodę zachowującą oryginalne kontrasty, dzięki której zielone logo i niebieskie tło nie kończą w tym samym szarym odcieniu. Dostępne są trzy rozdzielczości, od 150 dpi do czytania na ekranie po 300 dpi do profesjonalnego druku, z podglądem przed/po pierwszej strony. Powstały dokument składa się z obrazów: tekst przestaje być zaznaczalny, a rozpoznawanie znaków pozwala ponownie uczynić go przeszukiwalnym. Konwersja obliczana jest przez przeglądarkę, bez wysyłania pliku na serwer.',
  },
  {
    path: '/outils/retirer-filigrane',
    title: 'Usuń znak wodny z PDF, za darmo — VellumPDF',
    description:
      'Usuń znak wodny nałożony na PDF — pieczątki, dopiski „SZKIC”, powtarzające się bloki — bez wysyłania niczego. Bezpłatnie i lokalnie.',
    h1: 'Usuń znak wodny z PDF',
    resume:
      'Usuwanie znaku wodnego z PDF za pomocą VellumPDF polega na zlokalizowaniu tego, co jest nałożone na dokument — pieczątek, warstw nazwanych „Szkic” lub „Znak wodny”, bloków powtórzonych w niemal identyczny sposób na większości stron — a następnie usunięciu tego z zawartości. Każdy wykryty element pojawia się wraz z tekstem i stronami, których dotyczy: zaznacza Pan/Pani to, co ma zostać usunięte, a podgląd przed/po potwierdza wynik przed pobraniem. Znaku wodnego wtopionego w obraz zeskanowanego dokumentu nie da się już oddzielić ani usunąć. Analiza obliczana jest w przeglądarce, bez wysyłania na serwer, dla dokumentów, do których posiada Pan/Pani prawa.',
  },
  {
    path: '/outils/signer-certificat',
    title: 'Podpisz certyfikatem cyfrowym, za darmo — VellumPDF',
    description:
      'Podpisz PDF własnym certyfikatem (.p12/.pfx): podpis PAdES obliczany w przeglądarce. Zaawansowany podpis elektroniczny — nigdy kwalifikowany ZertES/eIDAS.',
    h1: 'Podpisz certyfikatem',
    resume:
      'To narzędzie podpisuje PDF certyfikatem dostarczonym samodzielnie przez Pana/Panią — plikiem .p12 lub .pfx zabezpieczonym hasłem — analizowanym w całości w przeglądarce dzięki WebCrypto; klucz prywatny i hasło nigdy nie opuszczają strony i są usuwane z pamięci zaraz po zastosowaniu podpisu. Wynikiem jest prawdziwy podpis kryptograficzny PAdES-B-B, odłączony CMS/SignedData w SHA-256, osadzony w PDF, z opcjonalnym widocznym wyglądem na wybranej stronie (imię i nazwisko, data, powód, miejsce). Znacznik czasu RFC 3161 (PAdES-B-T) jest dostępny jako opcja, domyślnie wyłączona: do urzędu znacznika czasu trafia wtedy jedynie 32-bajtowy skrót podpisu, przekazywany przez vellumpdf.ch — nigdy sam dokument. Przy własnym certyfikacie wynikiem jest zaawansowany podpis elektroniczny, a nie podpis kwalifikowany w rozumieniu szwajcarskiej ustawy o podpisie elektronicznym (ZertES) czy europejskiego rozporządzenia eIDAS: podpis kwalifikowany wymaga kwalifikowanego certyfikatu przechowywanego na bezpiecznym urządzeniu — karcie chipowej, module HSM lub u kwalifikowanego dostawcy zaufania, takiego jak Swisscom, SwissSign czy QuoVadis — czego przeglądarka nie jest w stanie odtworzyć z pliku .p12. To narzędzie nadaje się do dokumentów wewnętrznych, korespondencji lub umów bez wymogu szczególnej formy, nie do czynności wymagających formy pisemnej w rozumieniu prawa szwajcarskiego.',
  },
  {
    path: '/outils/verifier-signature',
    title: 'Zweryfikuj podpis PDF, za darmo — VellumPDF',
    description:
      'VellumPDF odczytuje każdy podpis w PDF: sygnatariusz, daty, algorytm, integralność podpisanej treści — bez walidacji łańcucha certyfikacji. Lokalnie.',
    h1: 'Zweryfikuj podpis',
    resume:
      'VellumPDF odnajduje każde pole podpisu w PDF i podaje dla każdego z nich: imię i nazwisko oraz organizację sygnatariusza odczytane z certyfikatu, urząd wystawiający, okres ważności certyfikatu, godzinę podpisania wskazaną w dokumencie oraz, jeśli jest obecny, znacznik czasu RFC 3161 z nazwą urzędu znacznika, a także użyty algorytm odcisku. Narzędzie sprawdza, czy podpis kryptograficzny rzeczywiście odpowiada podpisanemu zakresowi bajtów — czyli czy dokument pozostał nienaruszony dla tego podpisu — i wskazuje, czy po tym zakresie dodano bajty, co sygnalizuje dokument zmieniony po podpisaniu przez aktualizację przyrostową, nigdy nie mówiąc o fałszerstwie. Podawany jest profil podpisu: PAdES lub starszy format PKCS#7. Przyjęte ograniczenie: przeglądarka nie dysponuje repozytorium zaufanych urzędów, dlatego łańcucha certyfikacji nie da się zweryfikować względem listy uznanych urzędów — narzędzie wskazuje wtedy, że łańcucha nie udało się zweryfikować, nigdy że jest nieważny. Wszystkie obliczenia wykonywane są na Państwa urządzeniu, bez wysyłania dokumentu.',
  },
  {
    path: '/rectangle-noir',
    title: 'Czarny prostokąt niczego nie ukrywa — VellumPDF',
    description:
      'Wgraj PDF zaczerniony czarnym prostokątem: VellumPDF pokazuje, w przeglądarce, wciąż czytelny tekst pod spodem. Bezpłatnie, bez konta, bez wysyłania niczego.',
    h1: 'Czarny prostokąt niczego nie ukrywa.',
    resume:
      'Czarny prostokąt umieszczony nad nazwiskiem, notatką czy kwotą nie usuwa tekstu z pliku: to rysunek dodany na wierzchu, naniesiony po tekście, który wciąż pozostaje pod spodem zaznaczalny i możliwy do skopiowania. Ta strona demonstruje to na Państwa własnym dokumencie: wykrywa ciemne obszary, sprawdza w renderowaniu, że są rzeczywiście nieprzezroczyste, a następnie pokazuje tekst, który wciąż się pod nimi ukrywa. Analiza obliczana jest przez przeglądarkę, bez wysyłania na serwer, a wynik prowadzi do narzędzia zaczerniania, które naprawdę usuwa warstwę tekstu.',
  },
]
