const Core = window.MOKCore;
const I18n = window.MOKI18n;
const Studio = window.MOKStudio;

const lessons = [
  { title: "Rząd podstawowy", subtitle: "Zacznij spokojnie. Palce wracają na klawisze bazowe.", label: "ASDF JKL", text: "asdf jkl; asdf jkl; sad fall ask dad; flask salad; jak las; sad jak las" },
  { title: "Lewa ręka", subtitle: "Budujemy precyzję lewej dłoni bez spoglądania w dół.", label: "LEWA", text: "asdf fdsa sad fad das; rasa data; tata stara; teraz fraza staje sie latwa" },
  { title: "Prawa ręka", subtitle: "Ćwicz lekki, regularny ruch prawej dłoni.", label: "PRAWA", text: "jkl; ;lkj; lok kij; pol kojo; plik; kilo; lilia; poluj jak ninja" },
  { title: "Górny rząd", subtitle: "Sięgaj do góry i zawsze wracaj na F oraz J.", label: "QWERTY", text: "qwer tyui op; rower; rytm; typowy; jutro kupujemy nowy projektor" },
  { title: "Dolny rząd", subtitle: "Rozluźnij dłonie i sięgaj palcami w dół.", label: "ZXCVB", text: "zxcv bnm; znak; zabawa; moc; czas; zaczynam bardzo mocny trening" },
  { title: "Pełne słowa", subtitle: "Łączymy wszystkie rzędy w płynne, naturalne zdania.", label: "SŁOWA", text: "Płynne pisanie zaczyna się od dokładności. Spokojne tempo daje najlepsze efekty." },
  { title: "Polskie znaki", subtitle: "Trenuj znaki diakrytyczne oraz rytm całych zdań.", label: "ĄĆĘŁŃ", text: "Zażółć gęślą jaźń. Późną jesienią liście wirują nad łąką." },
  { title: "Mistrzowski rytm", subtitle: "Dłuższy tekst sprawdzi wytrzymałość i koncentrację.", label: "FINAŁ", text: "Każdego dnia piszę odrobinę szybciej, ale dokładność zawsze pozostaje moim najważniejszym celem." }
];

const tutorialStages = [
  { group: "Fundament", title: "Znajdź pozycję bazową", description: "Połóż palce na ASDF i JKL;. Wypukłe znaczniki F oraz J pomogą zrobić to bez patrzenia.", instruction: "Naciśnij losową sekwencję klawiszy bazowych właściwymi palcami.", posture: "Palce lekko zgięte, nadgarstki proste", postureCopy: "Nie opieraj ciężaru dłoni o biurko. Każdy palec pozostaje blisko swojego klawisza.", text: "f j d k s l a ; f j", minAccuracy: 90 },
  { group: "Lewa dłoń", title: "Lewy mały palec", description: "Mały palec lewej dłoni odpowiada za A oraz sięganie do Q i Z.", instruction: "Poruszaj tylko małym palcem. Pozostałe palce zostają na bazie.", posture: "Mały palec pracuje, dłoń pozostaje spokojna", postureCopy: "Po każdym Q lub Z natychmiast wracaj małym palcem na A.", text: "a a q a z a a q z a", minAccuracy: 90 },
  { group: "Lewa dłoń", title: "Lewy serdeczny", description: "Serdeczny palec spoczywa na S i porusza się pionowo do W oraz X.", instruction: "Naciskaj S, W i X bez przesuwania całej dłoni.", posture: "Ruch w górę i dół jednej kolumny", postureCopy: "Nadgarstek zostaje nieruchomy, a serdeczny palec wraca na S.", text: "s w s x s s w x s w", minAccuracy: 90 },
  { group: "Lewa dłoń", title: "Lewy środkowy", description: "Środkowy palec prowadzi kolumnę D, E i C.", instruction: "Sięgaj do E i C, zawsze wracając na D.", posture: "Środkowy palec prowadzi prostą linię", postureCopy: "Nie unoś dłoni. Wystarczy lekki ruch środkowego palca.", text: "d e d c d e c d d e", minAccuracy: 92 },
  { group: "Lewa dłoń", title: "Lewy wskazujący", description: "Wskazujący obsługuje dwie kolumny: F/R/V oraz G/T/B.", instruction: "Ćwicz ruch po przekątnej i odnajduj bazowe F bez patrzenia.", posture: "Wskazujący ma największy obszar lewej dłoni", postureCopy: "Po G, T lub B wracaj na F i wyczuj wypukły znacznik.", text: "f r f v f g t b g f r v", minAccuracy: 92 },
  { group: "Prawa dłoń", title: "Prawy wskazujący", description: "Prawy wskazujący pracuje na J/U/M oraz H/Y/N.", instruction: "Po każdym sięgnięciu odnajdź wypukły znacznik na J.", posture: "J jest kotwicą prawej dłoni", postureCopy: "Poruszaj palcem, nie całą ręką. Pozostałe palce zostają na K, L i ;.", text: "j u j m j h y n h j u m", minAccuracy: 92 },
  { group: "Prawa dłoń", title: "Prawa dłoń i mały palec", description: "Poznaj kolumny K/I/, oraz L/O/. i ;/P/.", instruction: "Ćwicz trzy zewnętrzne palce prawej dłoni.", posture: "Prawa dłoń pozostaje ustawiona względem JKL;", postureCopy: "Mały palec wykonuje najdłuższe ruchy, więc pracuj spokojnie i nie opieraj ciężaru dłoni na klawiszach.", text: "k i k , l o l . ; p ; / k l ;", minAccuracy: 92 },
  { group: "Ruch dłoni", title: "Sięganie do górnego rzędu", description: "Właściwy palec sięga w górę, a pozostałe zachowują orientację na bazie.", instruction: "Po każdej literze z górnego rzędu wróć właściwym palcem na klawisz bazowy.", posture: "Baza jest punktem powrotu", postureCopy: "Nie przesuwaj nadgarstków do przodu. Wydłużaj właściwy palec, pozwalając dłoni poruszyć się tylko naturalnie.", text: "f r j u d e k i s w l o a q ; p", minAccuracy: 93 },
  { group: "Ruch dłoni", title: "Sięganie do dolnego rzędu", description: "Palce schodzą do Z–M i natychmiast wracają do pozycji bazowej.", instruction: "Wykonuj małe ruchy w dół bez opuszczania nadgarstków.", posture: "Lekki ruch palców w stronę dolnego rzędu", postureCopy: "Kciuki pozostają nad spacją, a dłonie nie obracają się.", text: "a z s x d c f v j m k , l . ; /", minAccuracy: 93 },
  { group: "Koordynacja", title: "Powrót do F i J", description: "Nauczymy obie dłonie wracać do swoich kotwic po każdym ruchu.", instruction: "Wyczuwaj F i J, a następnie naciskaj wskazywany klawisz.", posture: "F i J ustawiają całą klawiaturę", postureCopy: "Gdy zgubisz pozycję, znajdź wypukłe znaczniki bez patrzenia.", text: "f r f v f t f b j u j m j y j n", minAccuracy: 94 },
  { group: "Pierwsze słowa", title: "Krótkie słowa", description: "Łączymy pracę palców w krótkie słowa z rzędu bazowego i sąsiednich klawiszy.", instruction: "Pisz spokojnie i pozwól każdemu palcowi wracać na miejsce.", posture: "Dłonie spokojne, palce pracują niezależnie", postureCopy: "Po każdym słowie rozluźnij palce i sprawdź pozycję bazową.", text: "sad jak las fala data klasa", minAccuracy: 94 },
  { group: "Pierwsze frazy", title: "Płynne zdanie", description: "Ostatni etap łączy wszystkie ruchy w naturalną, prostą frazę.", instruction: "Zachowaj rytm i dokładność. Nie przyspieszaj na siłę.", posture: "Patrz na ekran i ufaj pamięci palców", postureCopy: "Płynność pojawia się wtedy, gdy dłonie są rozluźnione.", text: "Moje palce wracają na swoje miejsce.", minAccuracy: 95 }
];

const tutorialTips = [
  { label: "NAJWAŻNIEJSZE", title: "Wyczuj wypustki na F i J", copy: "To punkty orientacyjne. Pozwalają znaleźć pozycję bazową bez patrzenia na klawiaturę.", kind: "bumps" },
  { label: "UWAŻAJ", title: "Nie przesuwaj całej lewej dłoni", copy: "Do Q i Z sięga wyłącznie mały palec. Pozostałe palce czekają blisko ASDF.", kind: "warning" },
  { label: "RUCH PIONOWY", title: "W, S i X tworzą jedną kolumnę", copy: "Poruszaj serdecznym palcem prosto w górę lub w dół i zawsze wracaj na S.", kind: "column" },
  { label: "RUCH PIONOWY", title: "E, D i C należą do jednego palca", copy: "Środkowy palec pracuje sam. Nie unoś pozostałych palców z rzędu bazowego.", kind: "column" },
  { label: "DWA OBSZARY", title: "Wskazujący obsługuje dwie kolumny", copy: "Lewy wskazujący sięga także do G, T i B, ale jego punktem powrotu pozostaje F.", kind: "reach" },
  { label: "PUNKT POWROTU", title: "Po każdym ruchu odnajdź J", copy: "Prawy wskazujący wraca na wypustkę J po naciśnięciu H, U, Y, N lub M.", kind: "bumps" },
  { label: "UWAŻAJ", title: "Mały palec prawej dłoni ma daleki zasięg", copy: "Do P i znaków sięgaj spokojnie. Nie obracaj dłoni i nie odrywaj jej od JKL;.", kind: "warning" },
  { label: "GÓRNY RZĄD", title: "Wydłuż palce, nie przesuwaj nadgarstków", copy: "Po naciśnięciu górnego klawisza natychmiast wróć palcem na rząd bazowy.", kind: "reach" },
  { label: "DOLNY RZĄD", title: "Nie opuszczaj nadgarstków", copy: "Do Z–M sięgaj lekkim ruchem palca w dół. Kciuki pozostają nad spacją.", kind: "reach" },
  { label: "ZGUBIONA POZYCJA?", title: "Nie patrz w dół — znajdź F i J", copy: "Wypustki przywrócą całe ułożenie dłoni szybciej niż szukanie klawiszy wzrokiem.", kind: "bumps" },
  { label: "RYTM", title: "Nie ścigaj się z własnymi palcami", copy: "Najpierw pisz dokładnie. Szybkość przyjdzie sama, gdy ruchy staną się pewne.", kind: "rhythm" },
  { label: "PŁYNNOŚĆ", title: "Spację naciskaj kciukiem", copy: "Po każdym słowie rozluźnij dłonie, ale palce pozostaw blisko pozycji bazowej.", kind: "rhythm" }
];

const tutorialTheory = [
  { title: "Pozycja bazowa jest mapą całej klawiatury", principle: "Palce spoczywają lekko na ASDF i JKL;, a wskazujące odnajdują wypustki F i J.", why: "Stały punkt startu skraca drogę do każdego klawisza i pozwala pisać bez patrzenia.", check: ["Palce lekko zgięte, bez wciskania klawiszy ciężarem dłoni.", "Nadgarstki i przedramiona tworzą możliwie prostą linię.", "Barki są rozluźnione, łokcie blisko ciała."], avoid: "Nie opieraj nadgarstków o twardą krawędź podczas aktywnego pisania. Przerwij trening przy bólu, drętwieniu lub mrowieniu." },
  { title: "Jeden palec sięga, pozostałe zachowują orientację", principle: "Lewy mały palec obsługuje A, Q i Z, po czym wraca na A.", why: "Poruszanie jednym palcem utrzymuje mapę klawiatury pod pozostałymi palcami.", check: ["Q oznacza krótki ruch w górę, Z krótki ruch w dół.", "Pozostałe palce pozostają blisko SDF.", "Ruch jest lekki, bez obracania nadgarstka."], avoid: "Nie przesuwaj całej dłoni do Q lub Z." },
  { title: "Każdy palec uczy się własnej kolumny", principle: "Lewy serdeczny porusza się między W, S i X.", why: "Stałe przypisanie klawiszy tworzy pamięć mięśniową i ogranicza szukanie liter.", check: ["Po W lub X wróć na S.", "Poruszaj palcem wzdłuż jego naturalnego pasa.", "Naciskaj klawisze krótko i lekko."], avoid: "Nie pomagaj sobie palcem środkowym, nawet jeśli chwilowo wydaje się szybszy." },
  { title: "Powrót na bazę przygotowuje następny ruch", principle: "Lewy środkowy obsługuje E, D i C, zawsze wracając na D.", why: "Powrót daje pewny start niezależnie od tego, jaki znak pojawi się później.", check: ["Sięgaj do E i C samym palcem.", "Dłoń pozostaje rozluźniona.", "Patrz na ekran, nie na klawiaturę."], avoid: "Nie unoś całej dłoni przy każdym naciśnięciu." },
  { title: "Wskazujący obsługuje dwie kolumny", principle: "Lewy wskazujący pracuje na F/R/V oraz G/T/B i wraca na wypustkę F.", why: "Wskazujący ma największy naturalny zasięg, ale F pozostaje jego kotwicą.", check: ["Do G, T i B wykonuj mały ruch po przekątnej.", "Po ruchu odnajdź wypustkę F dotykiem.", "Pozostałe palce pozostają blisko ASD."], avoid: "Nie przesuwaj całej lewej dłoni w stronę środka klawiatury." },
  { title: "J kotwiczy prawą dłoń", principle: "Prawy wskazujący obsługuje J/U/M oraz H/Y/N i wraca na J.", why: "Wypustka J pozwala natychmiast odzyskać pozycję prawej dłoni.", check: ["Po każdym sięgnięciu wyczuj J.", "K, L i ; pozostają blisko swoich pozycji.", "Nie obracaj nadgarstka do N lub M."], avoid: "Nie szukaj J wzrokiem. Odnajduj je dotykiem." },
  { title: "Zewnętrzne palce pracują spokojniej", principle: "K, L i ; są bazą dla prawego środkowego, serdecznego i małego palca.", why: "Mały palec ma mniejszą siłę i najdłuższy zasięg, dlatego dokładność jest ważniejsza od pośpiechu.", check: ["K obsługuje I i przecinek, L obsługuje O i kropkę.", "Mały palec obsługuje P, średnik, ukośnik i część klawiszy funkcyjnych.", "Po każdym znaku wróć na K, L lub ;."], avoid: "Nie obracaj całej dłoni i nie uderzaj klawiszy małym palcem z dużą siłą." },
  { title: "Do górnego rzędu sięga właściwy palec", principle: "Nie przesuwaj wszystkich palców w górę. Wydłuż tylko palec przypisany do znaku i wróć na bazę.", why: "Pozostałe palce zachowują orientację, a droga ruchu pozostaje krótka i powtarzalna.", check: ["Strzałka ↑ wskazuje ruch palca, nie całej dłoni.", "Dalszy klawisz może wymagać małego naturalnego ruchu dłoni.", "Nadgarstek pozostaje prosty."], avoid: "Nie przesuwaj wszystkich palców na QWERTY i nie zadzieraj nadgarstków." },
  { title: "Do dolnego rzędu sięgaj lekko w dół", principle: "Właściwy palec schodzi do Z–M i natychmiast wraca na swój klawisz bazowy.", why: "Stały powrót zapobiega stopniowemu zsuwaniu się dłoni i utracie orientacji.", check: ["Strzałka ↓ wskazuje ruch właściwego palca.", "Kciuki pozostają blisko spacji.", "Dłoń i nadgarstek pozostają rozluźnione."], avoid: "Nie opuszczaj całych dłoni na dolny rząd." },
  { title: "F i J są sposobem na odzyskanie pozycji", principle: "Gdy zgubisz układ dłoni, zatrzymaj się i znajdź wypustki F oraz J dotykiem.", why: "Krótka korekta pozycji jest szybsza niż dalsze pisanie z błędnym ułożeniem.", check: ["Nie patrz w dół.", "Najpierw odnajdź F i J, potem ułóż pozostałe palce.", "Wznów pisanie dopiero po odzyskaniu komfortu."], avoid: "Nie próbuj ratować pozycji kolejnymi przypadkowymi ruchami." },
  { title: "Dokładność buduje szybkość", principle: "Pisz w równym tempie, używaj wszystkich palców i pozwalaj im wracać na bazę.", why: "Szybkość pojawia się z powtarzalnych poprawnych ruchów; częste błędy utrwalają złą drogę.", check: ["Najpierw celuj w co najmniej 90–95% dokładności.", "Spację naciskaj wygodniejszym kciukiem.", "Po błędzie popraw znak i wróć do spokojnego rytmu."], avoid: "Nie przyspieszaj kosztem techniki ani nie używaj tylko dwóch najsilniejszych palców." },
  { title: "Płynność wymaga techniki i ergonomii", principle: "Patrz na ekran, pisz lekko i rób krótkie, regularne treningi zamiast rzadkich maratonów.", why: "Rozluźnione dłonie i neutralna pozycja zmniejszają zmęczenie, a regularność wzmacnia pamięć mięśniową.", check: ["Shift naciskaj ręką przeciwną do wpisywanej wielkiej litery.", "Enter, Backspace, Tab i Shift obsługuj właściwymi małymi palcami.", "Rób przerwy, rozluźniaj barki i zatrzymaj się, gdy pojawia się dyskomfort."], avoid: "Nie patrz stale na klawiaturę, nie zaciskaj dłoni i nie ignoruj bólu." }
];

const lessonTheory = [
  { title: "Najpierw zbuduj punkt odniesienia", principle: "ASDF i JKL; są bazą, a F i J pozwalają znaleźć ją bez patrzenia.", why: "Każdy kolejny ruch zaczyna się z przewidywalnego miejsca.", check: ["Lekki dotyk klawiszy.", "Proste nadgarstki.", "Wzrok pozostaje na ekranie."], avoid: "Nie wciskaj klawiszy ciężarem dłoni." },
  { title: "Lewa dłoń pozostaje zorganizowana", principle: "Każdy palec lewej dłoni obsługuje swój pionowy pas i wraca na ASDF.", why: "Niezależność palców daje dokładność bez szukania liter.", check: ["Poruszaj właściwym palcem.", "Pozostałe palce trzymaj blisko bazy.", "Po błędzie zwolnij."], avoid: "Nie przesuwaj całej dłoni do pojedynczego klawisza." },
  { title: "Prawa dłoń wraca na JKL;", principle: "Wypustka J ustawia prawą dłoń, a zewnętrzne palce pracują spokojnie.", why: "Stała kotwica ogranicza błędy na P, O, I oraz znakach interpunkcyjnych.", check: ["Wyczuwaj J.", "Nie obracaj nadgarstka.", "Małym palcem naciskaj lekko."], avoid: "Nie szukaj znaków wzrokiem." },
  { title: "Górny rząd: palec w górę, potem powrót", principle: "Do QWERTY sięga pojedynczy przypisany palec, nie cała dłoń.", why: "Pozostałe palce zachowują mapę klawiatury, a następny ruch jest szybszy.", check: ["Śledź strzałkę ↑.", "Wróć na ASDF JKL;.", "Zachowaj prosty nadgarstek."], avoid: "Nie przenoś wszystkich palców na górny rząd." },
  { title: "Dolny rząd: krótki ruch w dół", principle: "Do ZXCVBNM sięga właściwy palec i wraca na bazę.", why: "Powrót zapobiega zsuwaniu się dłoni oraz pomyłkom między rzędami.", check: ["Śledź strzałkę ↓.", "Kciuki trzymaj przy spacji.", "Nie opuszczaj nadgarstków."], avoid: "Nie przenoś całych dłoni na dolny rząd." },
  { title: "Rytm jest ważniejszy od krótkiego zrywu", principle: "Łącz słowa równym, lekkim ruchem i naciskaj spację kciukiem.", why: "Powtarzalny rytm zmniejsza liczbę błędów i dopiero wtedy pozwala zwiększyć WPM.", check: ["Najpierw dokładność.", "Spacja kciukiem.", "Wzrok na tekście."], avoid: "Nie ścigaj się z wynikiem podczas nauki nowych ruchów." },
  { title: "Modyfikator nie może zabierać orientacji", principle: "Polski znak wpisuj zgodnie ze swoim systemem, po czym zwolnij modyfikator i wróć na bazę.", why: "Kontrolowany skrót zapobiega przypadkowym znakom i utracie pozycji dłoni.", check: ["Sprawdź wybrany system w profilu.", "Naciśnij modyfikator lekko.", "Po znaku wróć na F i J."], avoid: "Nie trzymaj AltGr lub Option dłużej niż potrzeba." },
  { title: "Wytrzymałość pochodzi z rozluźnienia", principle: "Dłuższy tekst pisz w równym tempie, z prostymi nadgarstkami i rozluźnionymi barkami.", why: "Napięcie szybko pogarsza dokładność i zwiększa zmęczenie.", check: ["Oddychaj spokojnie.", "Rób regularne krótkie przerwy.", "Zatrzymaj się przy bólu lub drętwieniu."], avoid: "Nie zaciskaj palców ani nie próbuj pobić rekordu za wszelką cenę." }
];

const interfaceTourSteps = [
  { view: "practice", selector: ".main-nav", kicker: "NAWIGACJA", title: "Twoja mapa treningu", copy: "Z tego menu przejdziesz do samouczka, lekcji, własnego tekstu, gier, wyzwań, testu szybkości i raportu postępów." },
  { view: "practice", selector: "#practice-view .lesson-track", kicker: "LEKCJE", title: "Uczysz się krok po kroku", copy: "Każdy etap dodaje nowe klawisze. Możesz wrócić do wcześniejszej lekcji i poprawić dokładność." },
  { view: "practice", selector: "#practice-view .typing-card", kicker: "ĆWICZENIE", title: "Patrz na tekst, nie na dłonie", copy: "Aktualny znak jest wyraźnie zaznaczony. Pisz spokojnie, a aplikacja policzy tempo, dokładność i serię." },
  { view: "practice", selector: "#practice-view .coach-grid", kicker: "PODPOWIEDŹ DŁONI", title: "Wiesz, którego palca użyć", copy: "Podświetlona dłoń i palec pokazują właściwy ruch dla następnego znaku." },
  { view: "practice", selector: "#practice-view .keyboard-wrap", kicker: "KLAWIATURA EKRANOWA", title: "Klawisz prowadzi Cię kolorem", copy: "Następny klawisz pulsuje, a każdy kolor odpowiada innemu palcowi. Z czasem przestaniesz potrzebować tej podpowiedzi." },
  { view: "trainer", selector: "#trainer-view .trainer-hero", kicker: "INTELIGENTNY TRENER", title: "Każdy trening zmienia następny plan", copy: "Trener analizuje pomyłki, dokładność i tempo, wskazuje priorytetowe klawisze oraz generuje dopasowane ćwiczenie." },
  { view: "studio", selector: "#studio-view .studio-hero", kicker: "STUDIO MISTRZOSTWA", title: "Diagnoza zamienia się w konkretny trening", copy: "Mapa umiejętności, powtórka błędu, ścieżki specjalistyczne, tryb skupienia, wygląd oraz raport mistrzostwa są dostępne w jednym spokojnym miejscu." },
  { view: "custom", selector: "#custom-view .custom-editor-card", kicker: "WŁASNY TEKST", title: "Ćwicz na materiale, który naprawdę piszesz", copy: "Wklej dowolny tekst, a aplikacja zamieni go w pełny trening z podświetlaniem, statystykami i analizą techniki." },
  { view: "tutorial", selector: "#tutorial-view .tutorial-guide", kicker: "SAMOUCZEK", title: "Najpierw zbuduj dobrą technikę", copy: "Samouczek prowadzi od ułożenia dłoni przez pojedyncze palce aż do pełnych zdań." },
  { view: "game", selector: "#game-view .game-library", kicker: "SALON GIER", title: "Refleks też może uczyć", copy: "Gry utrwalają położenie klawiszy, rytm, polskie znaki i pamięć palców bez monotonii." },
  { view: "challenges", selector: "#challenges-view .challenge-hero", kicker: "WYZWANIA I ODZNAKI", title: "Regularność zamienia się w nagrody", copy: "Misje wykorzystują prawdziwe wyniki treningów. Ukończ cel, odbierz iskry i buduj kolekcję odznak." },
  { view: "speed", selector: "#speed-view .speed-layout", kicker: "TEST SZYBKOŚCI", title: "Sprawdzaj postęp, nie ścigaj się", copy: "Test mierzy WPM, liczbę znaków i dokładność. Najpierw celuj w jakość, potem w tempo." },
  { view: "progress", selector: "#progress-view .progress-hero", kicker: "POSTĘPY", title: "Każdy trening zostawia ślad", copy: "Tu znajdziesz poziom, rekordy, historię sesji i mapę klawiszy, które wymagają więcej ćwiczeń." },
  { view: "practice", selector: ".guide-menu", kicker: "WRÓĆ W DOWOLNEJ CHWILI", title: "Dwa osobne przewodniki", copy: "Oprowadzanie przypomina funkcje aplikacji, a „Jak pisać?” pokazuje dokładną technikę dłoni i plan codziennego treningu." }
];

const techniqueSlides = [
  { kicker: "POZYCJA BAZOWA", title: "Znajdź F i J bez patrzenia", copy: "Wypustki na klawiszach F i J są punktami orientacyjnymi całej klawiatury.", bullets: ["Lewy wskazujący połóż na F, prawy na J.", "Pozostałe palce układają się na ASDF oraz JKL;.", "Nadgarstki trzymaj prosto, a palce lekko zgięte."], visual: "home" },
  { kicker: "MAPA PALCÓW", title: "Każdy palec ma swój obszar", copy: "Nie szukaj liter całą dłonią. Każdy palec porusza się w swoim pionowym pasie.", bullets: ["Wskazujące obsługują po dwie kolumny.", "Małe palce sięgają także do zewnętrznych klawiszy.", "Po każdym ruchu wracaj na rząd bazowy."], visual: "fingers" },
  { kicker: "RUCH MIĘDZY RZĘDAMI", title: "Sięgaj jednym palcem i wracaj na bazę", copy: "Nie przesuwaj wszystkich palców całym rzędem. Właściwy palec wykonuje krótki ruch, a dłoń pozostaje spokojna.", bullets: ["Po każdym klawiszu wróć palcem na ASDF lub JKL;.", "Dalszy klawisz może wymagać małego, naturalnego ruchu dłoni.", "Nadgarstki pozostają proste, a F i J są punktami orientacyjnymi."], visual: "rows" },
  { kicker: "SPACJA I FUNKCJE", title: "Kciuk pracuje, małe palce pomagają", copy: "Spację naciskaj wygodniejszym kciukiem. Klawisze funkcyjne zwykle należą do małych palców.", bullets: ["Shift naciska przeciwna ręka niż wpisywana litera.", "Enter, Backspace i prawy Shift obsługuje prawy mały palec.", "Tab, Caps Lock i lewy Shift obsługuje lewy mały palec."], visual: "functions" },
  { kicker: "BEZ PATRZENIA", title: "Zaufaj palcom i ekranowi", copy: "Pisanie bezwzrokowe powstaje z dokładnych powtórzeń, a nie z szybkiego zgadywania.", bullets: ["Patrz na znak oraz podświetlenie na ekranie.", "Możesz na chwilę zasłonić fizyczną klawiaturę.", "Po błędzie zwolnij, popraw pozycję i wróć do rytmu."], visual: "eyes" },
  { kicker: "ŚCIEŻKA NAUKI", title: "Lekcje stopniowo zdejmują podpórki", copy: "Aplikacja najpierw prowadzi każdy palec, potem łączy ruchy w słowa, zdania i naturalne tempo.", bullets: ["Samouczek uczy techniki pojedynczych palców.", "Lekcje utrwalają rzędy i całe słowa.", "Gry oraz test szybkości sprawdzają odruchy."], visual: "path" },
  { kicker: "CODZIENNY PLAN", title: "Dziesięć minut wystarczy", copy: "Krótki, regularny trening daje pamięci mięśniowej więcej niż rzadka, długa sesja.", bullets: ["2 minuty: pozycja dłoni i spokojna rozgrzewka.", "5 minut: jedna lekcja z naciskiem na dokładność.", "2 minuty: wybrana gra, 1 minuta: test szybkości."], visual: "plan" },
  { kicker: "POWÓD DO POWROTU", title: "Zbieraj iskry i buduj serię", copy: "Każdy wpisany znak, ukończony etap i rozegrana sesja powiększają Twój wynik treningowy.", bullets: ["Iskry nagradzają rzeczywistą praktykę.", "Dzienny cel przypomina o krótkiej sesji.", "Poziomy i mapa klawiszy pokazują długofalowy rozwój."], visual: "rewards" }
  ,{ kicker: "SAMODZIELNOŚĆ", title: "Zdejmuj podpowiedzi we właściwym momencie", copy: "Tryb skupienia pomaga przejść od pełnego prowadzenia do pisania bez patrzenia na klawiaturę.", bullets: ["Zacznij z pełną mapą dłoni i klawiszy.", "Gdy ruchy są pewne, pozostaw tylko najważniejsze sygnały.", "Po błędzie podpowiedź wróci na chwilę, aby poprawić technikę."], visual: "eyes" }
  ,{ kicker: "STUDIO MISTRZOSTWA", title: "Każdy słaby punkt ma własne ćwiczenie", copy: "Mapa klawiszy i analiza ostatniej sesji pokazują nie tylko wynik, lecz także najlepszy kolejny krok.", bullets: ["Kliknij słaby klawisz, aby przygotować jego trening.", "Odtwórz błędy oraz wolne ruchy z ostatniej sesji.", "Wybierz ścieżkę dopasowaną do pracy, kodu, cyfr lub znaków językowych."], visual: "path" }
];

const speedTexts = [
  "Dobra technika pisania pozwala skupić się na pomysłach zamiast na szukaniu liter. Spokojny rytm i regularny oddech pomagają utrzymać dokładność przez długi czas.",
  "Najlepsze rezultaty pojawiają się dzięki krótkim, regularnym treningom. Palce uczą się drogi do klawiszy, a z czasem każdy ruch staje się naturalny i lekki.",
  "Kiedy wzrok pozostaje na ekranie, łatwiej zauważyć błąd i zachować tok myślenia. To właśnie dlatego pisanie bezwzrokowe daje tak dużo swobody."
];

const rows = I18n.keyboardRows();

const fingerGroups = [
  { name: "Lewy mały", color: "#ff7a68", keys: "`1qaz" },
  { name: "Lewy serdeczny", color: "#f5c96a", keys: "2wsx" },
  { name: "Lewy środkowy", color: "#62dbb5", keys: "3edc" },
  { name: "Palce wskazujące", color: "#64b5f6", keys: "45rtfgvb67yuhjnm" },
  { name: "Prawy środkowy", color: "#9d91ff", keys: "8ik," },
  { name: "Prawy serdeczny", color: "#ff91c8", keys: "9ol." },
  { name: "Prawy mały", color: "#ff9f68", keys: "0p;/'-=[]\\" },
  { name: "Kciuki", color: "#b5bdcf", keys: " " }
];

const keyToCode = {
  " ": "Space", ";": "Semicolon", "'": "Quote", ",": "Comma", ".": "Period", "/": "Slash",
  "[": "BracketLeft", "]": "BracketRight", "\\": "Backslash", "-": "Minus", "=": "Equal", "`": "Backquote",
  ...I18n.charMap()
};
const canonicalByCode = Object.fromEntries([
  ...[..."qwertyuiopasdfghjklzxcvbnm"].map(char => [`Key${char.toUpperCase()}`, char]),
  ["Semicolon", ";"], ["Quote", "'"], ["Comma", ","], ["Period", "."], ["Slash", "/"], ["Space", " "]
]);
const displayByCode = Object.fromEntries(rows.flat().map(([label, code]) => [code, [...label].length === 1 ? label.toLowerCase() : code === "Space" ? " " : ""]));
const visibleLabelByCode = Object.fromEntries(rows.flat().map(([label, code]) => [code, label]));

function labelsForCodes(codes, separator = " ") {
  return codes.map(code => visibleLabelByCode[code] || "").filter(Boolean).join(separator);
}

function canonicalChar(char) {
  return canonicalByCode[I18n.codeForChar(char)] || String(char || "").toLowerCase();
}

function displayKey(char) {
  const code = /^Key[A-Z]$/.test(char) ? char : `Key${String(char || "").toUpperCase()}`;
  return (displayByCode[code] || String(char || "")).toUpperCase();
}

function localizePhysicalText(text) {
  return [...String(text || "")].map(char => {
    const code = /[a-z]/i.test(char) ? `Key${char.toUpperCase()}` : keyToCode[char];
    const display = displayByCode[code];
    if (!display) return char;
    return char === char.toUpperCase() && char !== char.toLowerCase() ? display.toUpperCase() : display;
  }).join("");
}

const goalDetails = {
  start: { title: "Pewność na całej klawiaturze", guidance: "Najpierw utrwal pozycję bazową i dokładne ruchy pojedynczych palców." },
  accuracy: { title: "Mniej błędów, więcej pewności", guidance: "Skupiaj się na spokojnym rytmie. Rekord liczy się dopiero od 85% dokładności." },
  speed: { title: "Szybsze, ale nadal dokładne pisanie", guidance: "Kwalifikowany rekord pochodzi z testu szybkości i wymaga co najmniej 85% dokładności." },
  work: { title: "Sprawniejsze pisanie w pracy", guidance: "Ćwicz pełne słowa, naturalne zdania oraz znaki używane w codziennych dokumentach." },
  programming: { title: "Płynniejsze pisanie kodu", guidance: "Profil zapisany. Kolejne etapy rozbudują trening cyfr, symboli i skrótów." }
};
const platformDetails = {
  windows: "Windows: polskie znaki wpisuj prawym Alt (AltGr) wraz z literą.",
  macos: "macOS: polskie znaki wpisuj klawiszem Option wraz z odpowiednim skrótem.",
  linux: "Linux: polskie znaki najczęściej wpisuj prawym Alt (AltGr) wraz z literą."
};
const customTextSamples = {
  work: "Dzień dobry, przesyłam krótkie podsumowanie dzisiejszego spotkania. Ustaliliśmy priorytety, podzieliliśmy zadania i potwierdziliśmy termin kolejnego etapu projektu.",
  story: "Wieczorem miasto zwolniło, a światła odbijały się w mokrym chodniku. Zamiast się spieszyć, Lena szła spokojnie i słuchała równomiernego rytmu własnych kroków.",
  code: "Dobrze zaprojektowana aplikacja rozdziela dane, logikę oraz interfejs. Krótkie funkcje, czytelne nazwy i automatyczne testy pomagają bezpiecznie rozwijać projekt."
};
const customTrainingTheory = {
  title: "Własny tekst jest testem realnej płynności",
  principle: "Najpierw przeczytaj kilka słów do przodu, a następnie pisz je równym rytmem bez patrzenia na klawiaturę.",
  why: "Znany lub praktyczny tekst ujawnia rzeczywiste nawyki, trudne połączenia liter i momenty zawahania.",
  check: ["Patrz na tekst i bieżący znak.", "Nie przyspieszaj na łatwych słowach.", "Po błędzie spokojnie odzyskaj pozycję bazową."],
  avoid: "Nie wklejaj bardzo długiego tekstu na jedną sesję. Krótszy, ukończony trening daje lepszą informację zwrotną."
};
const specialistPaths = [
  { id: "office", icon: "✉", title: "Praca i komunikacja", copy: "E-maile, spotkania, naturalne zdania i interpunkcja używana każdego dnia.", level: "Codzienna płynność", text: "Dzień dobry, przesyłam krótkie podsumowanie spotkania. Ustaliliśmy priorytety, terminy oraz kolejne kroki. Proszę o potwierdzenie, czy możemy rozpocząć następny etap projektu." },
  { id: "code", icon: "</>", title: "Programowanie", copy: "Nazwy techniczne, nawiasy, znaki oraz rytm potrzebny podczas pisania kodu.", level: "Kod bez szukania klawiszy", text: "const result = items.filter(item => item.active).map(item => item.value); function updateState(value) { return value ?? defaultValue; }" },
  { id: "numbers", icon: "123", title: "Liczby i dane", copy: "Daty, wartości, procenty i krótkie zestawienia przydatne w arkuszach.", level: "Pewność cyfr", text: "Raport 2026: wynik 98 procent, budżet 12500, termin 14.06, wzrost 8.4 procent. Tabela zawiera 24 wiersze i 7 kolumn." },
  { id: "accents", icon: "ĄÉ", title: "Znaki językowe", copy: "Znaki diakrytyczne i skróty właściwe dla wybranego języka oraz systemu.", level: "Pełna klawiatura", text: "Zażółć gęślą jaźń. Późną jesienią źdźbła trawy lśnią, a ćma krąży nad łąką. Ćwicz dokładnie i spokojnie." },
  { id: "endurance", icon: "∞", title: "Długie formy", copy: "Stabilny rytm, rozluźnione dłonie i koncentracja podczas dłuższego tekstu.", level: "Wytrzymałość", text: "Dłuższe pisanie wymaga spokojnego rytmu i rozluźnionych dłoni. Warto czytać kilka słów do przodu, oddychać regularnie oraz robić krótkie przerwy, zanim pojawi się zmęczenie." }
];
const audienceProfiles = {
  adult: {
    name: "Trener", face: "✦", avatar: "MK", kicker: "Twój trening", greeting: "Dzień dobry, Mistrzu",
    ready: ["Każda spokojna próba buduje pewność", "Dokładność jest fundamentem szybkości. Zacznij we własnym rytmie."],
    progress: ["Dobry kierunek. Utrzymuj równy rytm", "Pisz lekko i pozwalaj palcom wracać na pozycję bazową."],
    streak: ["Technika jest stabilna", "To dobry moment na niewielkie, kontrolowane przyspieszenie."],
    recover: ["Błąd jest informacją, nie porażką", "Zwolnij na moment, odzyskaj pozycję bazową i wróć do rytmu."],
    finish: ["Końcówka sesji. Zachowaj jakość", "Nie śpiesz się na ostatnich znakach. Dokończ równie dokładnie."],
    result: ["Świetna robota!", "Spokojna, ukończona sesja to kolejny krok do pełnej swobody."]
  },
  "child-young": {
    name: "Klawik", face: "🤖", avatar: "🤖", kicker: "Misja klawiaturowa", greeting: "Cześć, Bohaterze Klawiszy!",
    ready: ["Gotowi na klawiaturową przygodę?", "Każdy klawisz to mały krok do wielkiej supermocy!"],
    progress: ["Brawo, idzie Ci coraz lepiej! 🌟", "Palce świetnie odnajdują drogę. Pisz spokojnie dalej."],
    streak: ["Ale seria! Klawik jest pod wrażeniem! 🚀", "Utrzymaj ten rytm i zbieraj kolejne poprawne znaki."],
    recover: ["Ups! Nic nie szkodzi 💛", "Każdy mistrz czasem się myli. Znajdź F i J i spróbuj ponownie."],
    finish: ["Meta już blisko! 🏁", "Jeszcze kilka spokojnych znaków i misja będzie ukończona."],
    result: ["Misja wykonana! 🎉", "Twoje palce zdobyły nową klawiaturową supermoc!"]
  },
  "child-older": {
    name: "Iskra", face: "⭐", avatar: "⭐", kicker: "Twoja klawiaturowa wyprawa", greeting: "Hej, Mistrzu Klawiszy!",
    ready: ["Nowe wyzwanie czeka!", "Zacznij spokojnie, a potem spróbuj pobić własną serię."],
    progress: ["Świetnie! Rytm robi się coraz pewniejszy ✨", "Każdy poprawny znak wzmacnia pamięć Twoich palców."],
    streak: ["Mocna seria! Tak trenuje mistrz 🔥", "Utrzymaj dokładność i zobacz, jak daleko dojdziesz."],
    recover: ["Spokojnie, błąd pokazuje drogę", "Popraw ułożenie dłoni i wróć do gry bez pośpiechu."],
    finish: ["Ostatnia prosta! 🚀", "Nie oddawaj dokładności za pośpiech. Dokończ w swoim rytmie."],
    result: ["Poziom zaliczony! 🏆", "Dobra robota. Twój refleks i pamięć palców właśnie urosły."]
  },
  teen: {
    name: "Nova", face: "🚀", avatar: "N", kicker: "Twój trening umiejętności", greeting: "Cześć, czas podkręcić umiejętności",
    ready: ["Nowa sesja, nowy rekord do pobicia", "Najpierw złap rytm. Szybkość pojawi się chwilę później."],
    progress: ["Dobry flow. Utrzymaj go", "Równe tempo daje więcej niż chaotyczne przyspieszenie."],
    streak: ["Solidna seria. Możesz lekko przyspieszyć 🔥", "Kontroluj dokładność i spróbuj utrzymać ten poziom."],
    recover: ["Reset rytmu i jedziemy dalej", "Jeden błąd niczego nie przekreśla. Wróć na F i J."],
    finish: ["Domknij sesję bez utraty dokładności", "Ostatnie znaki też liczą się do Twojego wyniku."],
    result: ["Dobra sesja. Wynik zapisany 🚀", "Sprawdź diagnozę i w kolejnej próbie popraw własny wynik."]
  }
};

I18n.localizeData([
  lessons, tutorialStages, tutorialTips, tutorialTheory, lessonTheory, interfaceTourSteps, techniqueSlides,
  speedTexts, fingerGroups, goalDetails, platformDetails, customTextSamples, customTrainingTheory, specialistPaths, audienceProfiles
]);

const localizedFingerNames = {
  pl: ["Lewy mały", "Lewy serdeczny", "Lewy środkowy", "Palce wskazujące", "Prawy środkowy", "Prawy serdeczny", "Prawy mały", "Kciuki"],
  en: ["Left pinky", "Left ring finger", "Left middle finger", "Index fingers", "Right middle finger", "Right ring finger", "Right pinky", "Thumbs"],
  de: ["Linker kleiner Finger", "Linker Ringfinger", "Linker Mittelfinger", "Zeigefinger", "Rechter Mittelfinger", "Rechter Ringfinger", "Rechter kleiner Finger", "Daumen"],
  fr: ["Auriculaire gauche", "Annulaire gauche", "Majeur gauche", "Index", "Majeur droit", "Annulaire droit", "Auriculaire droit", "Pouces"],
  es: ["Meñique izquierdo", "Anular izquierdo", "Dedo medio izquierdo", "Índices", "Dedo medio derecho", "Anular derecho", "Meñique derecho", "Pulgares"],
  it: ["Mignolo sinistro", "Anulare sinistro", "Medio sinistro", "Indici", "Medio destro", "Anulare destro", "Mignolo destro", "Pollici"]
};
I18n.protect(localizedFingerNames);

const runtimeCopy = {
  pl: { of: "z", minutes: "minut", lesson: "lekcja", lessons: "lekcji", session: "sesja", sessions: "sesji", completed: (done, total) => `Masz ukończone ${done} z ${total} lekcji.`, firstLesson: "Ukończ pierwszą lekcję, aby zobaczyć swój rozwój." },
  en: { of: "of", minutes: "minutes", lesson: "lesson", lessons: "lessons", session: "session", sessions: "sessions", completed: (done, total) => `You have completed ${done} of ${total} lessons.`, firstLesson: "Complete the first lesson to see your progress." },
  de: { of: "von", minutes: "Minuten", lesson: "Lektion", lessons: "Lektionen", session: "Sitzung", sessions: "Sitzungen", completed: (done, total) => `Du hast ${done} von ${total} Lektionen abgeschlossen.`, firstLesson: "Schließe die erste Lektion ab, um deinen Fortschritt zu sehen." },
  fr: { of: "sur", minutes: "minutes", lesson: "leçon", lessons: "leçons", session: "session", sessions: "sessions", completed: (done, total) => `Vous avez terminé ${done} leçons sur ${total}.`, firstLesson: "Terminez la première leçon pour voir votre progression." },
  es: { of: "de", minutes: "minutos", lesson: "lección", lessons: "lecciones", session: "sesión", sessions: "sesiones", completed: (done, total) => `Has completado ${done} de ${total} lecciones.`, firstLesson: "Completa la primera lección para ver tu progreso." },
  it: { of: "di", minutes: "minuti", lesson: "lezione", lessons: "lezioni", session: "sessione", sessions: "sessioni", completed: (done, total) => `Hai completato ${done} lezioni su ${total}.`, firstLesson: "Completa la prima lezione per vedere i tuoi progressi." }
}[I18n.language];
I18n.protect(runtimeCopy);
(localizedFingerNames[I18n.language] || localizedFingerNames.en).forEach((name, index) => { fingerGroups[index].name = name; });

function localizedFingerNameById(id) {
  const idToIndex = { "left-pinky": 0, "left-ring": 1, "left-middle": 2, "left-index": 3, "right-index": 3, "right-middle": 4, "right-ring": 5, "right-pinky": 6, thumbs: 7 };
  return fingerGroups[idToIndex[id]]?.name || id;
}

const specialCharacterContent = {
  pl: { title: "Polskie znaki", subtitle: "Trenuj znaki diakrytyczne oraz rytm całych zdań.", label: "ĄĆĘŁŃ", text: "Zażółć gęślą jaźń. Późną jesienią liście wirują nad łąką." },
  en: { title: "Punctuation and symbols", subtitle: "Practise punctuation, apostrophes and the rhythm of complete sentences.", label: "SYMBOLS", text: "It's easier to write clearly when every comma, quote and apostrophe feels natural." },
  de: { title: "Deutsche Sonderzeichen", subtitle: "Trainiere Umlaute, ß und den Rhythmus ganzer Sätze.", label: "ÄÖÜẞ", text: "Fünf große Vögel fliegen über die grünen Hügel. Grüße aus Köln und München." },
  fr: { title: "Accents français", subtitle: "Entraînez les accents, la cédille et le rythme de phrases complètes.", label: "ÀÉÈÇÙ", text: "L'été, Élodie écrit près de la fenêtre. Le garçon prépare déjà un délicieux café." },
  es: { title: "Acentos y eñe", subtitle: "Practica las tildes, la eñe y el ritmo de frases completas.", label: "ÁÉÍÑÓ", text: "El rápido pingüino sueña con viajar mañana. La canción continúa después del café." },
  it: { title: "Accenti italiani", subtitle: "Allenati con gli accenti e il ritmo delle frasi complete.", label: "ÀÈÉÌÒÙ", text: "Perché scrivere così è più facile? È già tutto pronto per un caffè." }
};
I18n.protect(specialCharacterContent);
Object.assign(lessons[6], specialCharacterContent[I18n.language] || specialCharacterContent.en);

const localizedPlatformDetails = {
  pl: {
    windows: "Windows: polskie znaki wpisuj prawym Alt (AltGr) wraz z literą.",
    macos: "macOS: polskie znaki wpisuj klawiszem Option wraz z odpowiednim skrótem.",
    linux: "Linux: polskie znaki najczęściej wpisuj prawym Alt (AltGr) wraz z literą."
  },
  en: {
    windows: "Windows: use Shift and AltGr for the secondary symbols shown on your keyboard.",
    macos: "macOS: use Shift and Option for capital letters and additional symbols.",
    linux: "Linux: use Shift and AltGr for additional symbols configured in your keyboard layout."
  },
  de: {
    windows: "Windows: Ä, Ö, Ü and ß are available directly on the German QWERTZ layout; use AltGr for additional symbols.",
    macos: "macOS: Ä, Ö, Ü and ß are available directly on the German layout; Option provides additional symbols.",
    linux: "Linux: Ä, Ö, Ü and ß are available directly on the German QWERTZ layout; AltGr provides additional symbols."
  },
  fr: {
    windows: "Windows : les accents sont disponibles directement sur AZERTY ; utilisez AltGr pour les symboles supplémentaires.",
    macos: "macOS : les accents et les symboles sont disponibles avec Maj et Option sur le clavier français.",
    linux: "Linux : les accents sont disponibles directement sur AZERTY ; AltGr donne accès aux symboles supplémentaires."
  },
  es: {
    windows: "Windows: la Ñ y los acentos están disponibles directamente en el teclado español; AltGr añade más símbolos.",
    macos: "macOS: usa Mayús y Option para mayúsculas, acentos y símbolos adicionales.",
    linux: "Linux: la Ñ y los acentos están disponibles directamente; AltGr añade más símbolos."
  },
  it: {
    windows: "Windows: le lettere accentate sono disponibili direttamente sulla tastiera italiana; AltGr aggiunge altri simboli.",
    macos: "macOS: usa Maiusc e Option per maiuscole, accenti e simboli aggiuntivi.",
    linux: "Linux: le lettere accentate sono disponibili direttamente; AltGr aggiunge altri simboli."
  }
};
I18n.protect(localizedPlatformDetails);
Object.assign(platformDetails, localizedPlatformDetails[I18n.language] || localizedPlatformDetails.en);

function localizedDrill(codes) {
  const labels = new Map(rows.flat().map(([label, code]) => [code, [...label].length === 1 ? label.toLowerCase() : ""]));
  return codes.map(code => labels.get(code) || "").filter(Boolean).join(" ");
}

function adaptRowReferences(value, seen = new Set()) {
  if (!value || typeof value !== "object" || seen.has(value)) return;
  seen.add(value);
  const references = {
    "ASDF": labelsForCodes(["KeyA","KeyS","KeyD","KeyF"], ""),
    "JKL;": labelsForCodes(["KeyJ","KeyK","KeyL","Semicolon"], ""),
    "QWERTY": labelsForCodes(["KeyQ","KeyW","KeyE","KeyR","KeyT","KeyY"], ""),
    "ZXCVBNM": labelsForCodes(["KeyZ","KeyX","KeyC","KeyV","KeyB","KeyN","KeyM"], ""),
    "Z–M": `${visibleLabelByCode.KeyZ}–${visibleLabelByCode.KeyM}`
  };
  Object.keys(value).forEach(key => {
    if (typeof value[key] === "string") {
      Object.entries(references).forEach(([source, target]) => { value[key] = value[key].split(source).join(target); });
    } else adaptRowReferences(value[key], seen);
  });
}

const tutorialDrillCodes = [
  ["KeyF","KeyJ","KeyD","KeyK","KeyS","KeyL","KeyA","Semicolon","KeyF","KeyJ"],
  ["KeyA","KeyA","KeyQ","KeyA","KeyZ","KeyA","KeyA","KeyQ","KeyZ","KeyA"],
  ["KeyS","KeyW","KeyS","KeyX","KeyS","KeyS","KeyW","KeyX","KeyS","KeyW"],
  ["KeyD","KeyE","KeyD","KeyC","KeyD","KeyE","KeyC","KeyD","KeyD","KeyE"],
  ["KeyF","KeyR","KeyF","KeyV","KeyF","KeyG","KeyT","KeyB","KeyG","KeyF"],
  ["KeyJ","KeyU","KeyJ","KeyM","KeyJ","KeyH","KeyY","KeyN","KeyH","KeyJ"],
  ["KeyK","KeyI","KeyK","Comma","KeyL","KeyO","KeyL","Period","Semicolon","KeyP","Semicolon","Slash"],
  ["KeyF","KeyR","KeyJ","KeyU","KeyD","KeyE","KeyK","KeyI","KeyS","KeyW","KeyL","KeyO","KeyA","KeyQ","Semicolon","KeyP"],
  ["KeyA","KeyZ","KeyS","KeyX","KeyD","KeyC","KeyF","KeyV","KeyJ","KeyM","KeyK","Comma","KeyL","Period","Semicolon","Slash"],
  ["KeyF","KeyR","KeyF","KeyV","KeyF","KeyT","KeyF","KeyB","KeyJ","KeyU","KeyJ","KeyM","KeyJ","KeyY","KeyJ","KeyN"]
];
tutorialDrillCodes.forEach((codes, index) => { tutorialStages[index].text = localizedDrill(codes); });
lessons[0].text = `${localizedDrill(["KeyA","KeyS","KeyD","KeyF","KeyJ","KeyK","KeyL","Semicolon"])} · ${localizedDrill(["KeyF","KeyJ","KeyD","KeyK","KeyS","KeyL","KeyA","Semicolon"])}`;
lessons[1].text = localizedDrill(["KeyA","KeyS","KeyD","KeyF","KeyF","KeyD","KeyS","KeyA","KeyD","KeyA","KeyS","KeyF"]);
lessons[2].text = localizedDrill(["KeyJ","KeyK","KeyL","Semicolon","Semicolon","KeyL","KeyK","KeyJ","KeyK","KeyJ","KeyL"]);
lessons[3].text = localizedDrill(["KeyQ","KeyW","KeyE","KeyR","KeyT","KeyY","KeyU","KeyI","KeyO","KeyP","KeyR","KeyT","KeyY"]);
lessons[4].text = localizedDrill(["KeyZ","KeyX","KeyC","KeyV","KeyB","KeyN","KeyM","KeyZ","KeyV","KeyN","KeyM"]);
lessons[0].label = `${labelsForCodes(["KeyA","KeyS","KeyD","KeyF"], "")} ${labelsForCodes(["KeyJ","KeyK","KeyL","Semicolon"], "")}`;
lessons[3].label = labelsForCodes(["KeyQ","KeyW","KeyE","KeyR","KeyT","KeyY"], "");
lessons[4].label = labelsForCodes(["KeyZ","KeyX","KeyC","KeyV","KeyB"], "");
adaptRowReferences([lessons, tutorialStages, tutorialTips, tutorialTheory, lessonTheory, techniqueSlides]);

let progress = loadProgress();
let activeView = "practice";
let currentLesson = Math.min(progress.completed.length, lessons.length - 1);
let practice = freshSession(lessons[currentLesson].text);
let adaptivePractice = false;
let adaptivePracticeType = "adaptive";
let customPractice = false;
let customPracticeText = "";
let adaptiveFocusKeys = [];
let activeSpecialistPath = "";
const placementText = localizePhysicalText("asdf jkl; fdsa ;lkj qwer uiop zxcv nm,. spokojny rytm pomaga pisac dokladnie kazdy palec wraca na swoje miejsce");
let placement = freshSession(placementText);
let placementReturnFocus = null;
let tutorialIndex = Math.min(progress.tutorialCompleted.length, tutorialStages.length - 1);
let tutorial = freshTutorialSession(tutorialStages[tutorialIndex].text);
let speed = freshSession(speedTexts[0]);
let speedDuration = 30;
let speedTimer = null;
let activeGameMode = localStorage.getItem("mok-game-mode") || "rain";
let game = freshGameState(false);
let soundOn = localStorage.getItem("mok-sound") !== "off";
let audioContext;
let activeTheme = localStorage.getItem("mok-theme") || "dark";
let largeTextOn = localStorage.getItem("mok-large-text") === "on";
let focusMode = localStorage.getItem("mok-focus-mode") || "guided";
let activePersonality = localStorage.getItem("mok-personality") || "calm";
let selectedStudioKey = "f";
let studioReplayTimer = null;
let interfaceTourIndex = 0;
let interfaceTourOpen = false;
let interfaceTourReturnView = "practice";
let techniqueSlideIndex = 0;
let techniqueShowOpen = false;
let deferredInstallPrompt = null;
let currentRewardShare = null;
const visitorCounterBaseUrl = "https://api.counterapi.dev/v1/master-of-keyboard/unique-users";
const visitorCountedKey = "mok-public-visitor-counted";
const interfaceTourSeenKey = "mok-interface-tour-seen";

function loadProgress() {
  try {
    const migrated = Core.migrateProgress(JSON.parse(localStorage.getItem("mok-progress") || "{}"));
    localStorage.setItem("mok-progress", JSON.stringify(migrated));
    return migrated;
  }
  catch { return Core.createDefaultProgress(); }
}

function saveProgress() {
  progress.version = Core.DATA_VERSION;
  progress.updatedAt = new Date().toISOString();
  progress.bestWpm = Core.summarizeSessions(progress.sessions).bestWpm;
  localStorage.setItem("mok-progress", JSON.stringify(progress));
  updateDaily();
  updateRewards();
}

function freshSession(text) {
  return { text, index: 0, typed: [], errors: 0, correct: 0, attempts: 0, correctKeystrokes: 0, incorrectKeystrokes: 0, corrections: 0, streak: 0, bestStreak: 0, started: 0, ended: false, promptAt: performance.now(), lastKeyAt: 0, intervals: [], reactionTimes: [], trace: [], keyHits: {}, keyMisses: {}, lastExpected: "", lastPressed: "", lastCorrect: null, lastReactionMs: 0 };
}

function freshTutorialSession(text) {
  return { text, index: 0, typed: [], attempts: 0, errors: 0, correct: 0, started: 0, ended: false, promptAt: performance.now(), lastKeyAt: 0, intervals: [], reactionTimes: [] };
}

function init() {
  setText("app-version", `v${window.MOK_VERSION?.number || "dev"}`);
  I18n.startDomObserver();
  initializeLocalizationControls();
  applyTheme(activeTheme);
  applyLargeText(largeTextOn);
  applyFocusMode(focusMode);
  applyPersonality(activePersonality);
  applyAudienceMode();
  updateSoundControl();
  buildKeyboards();
  buildLessonTrack();
  buildLegend();
  renderGameLibrary();
  selectGameMode(activeGameMode, false);
  renderPractice();
  renderTutorial();
  resetSpeed();
  renderProgress();
  renderStudio();
  bindEvents();
  updateDaily();
  updateRewards();
  renderProfile();
  renderCustomText(localStorage.getItem("mok-custom-text") || "");
  initPwa();
  loadVisitorCount();
  syncActiveGuidance();
  const requestedView = new URLSearchParams(location.search).get("view");
  if (["practice", "trainer", "studio", "custom", "game", "challenges", "speed", "progress", "tutorial"].includes(requestedView)) switchView(requestedView);
  else document.getElementById("practice-text").focus();
  if (!progress.profile.configured) {
    setTimeout(openProfileModal, 350);
  } else if (localStorage.getItem(interfaceTourSeenKey) !== "yes" || new URLSearchParams(location.search).has("intro")) {
    setTimeout(() => startInterfaceTour(), 550);
  }
}

function buildKeyboards() {
  document.querySelectorAll("[data-keyboard]").forEach(board => {
    board.setAttribute("role", "img");
    board.setAttribute("aria-label", "Wirtualna klawiatura z podświetleniem następnego klawisza");
    board.innerHTML = rows.map(row => `<div class="key-row">${row.map(([label, code, cls = ""]) => {
      const color = fingerFor(label.length === 1 ? label.toLowerCase() : code === "Space" ? " " : "").color;
      return `<span class="key ${cls}" data-code="${code}" data-color="${color}" style="--key-color:${color}"><span class="key-label">${label}</span></span>`;
    }).join("")}</div>`).join("");
  });
}

function buildLessonTrack() {
  document.getElementById("lesson-track").innerHTML = lessons.map((lesson, i) => `
    <button type="button" class="lesson-node ${i === currentLesson ? "active" : ""} ${progress.completed.includes(i) ? "done" : ""}" data-lesson="${i}" ${i === currentLesson ? 'aria-current="step"' : ""} aria-label="Lekcja ${i + 1}: ${escapeHtml(lesson.title)}">
      <span>${progress.completed.includes(i) ? "✓" : i + 1}</span><small>${lesson.label}</small>
    </button>`).join("");
}

function buildLegend() {
  document.getElementById("finger-legend").innerHTML = fingerGroups.slice(0, 4).map((group, index) =>
    `<div class="legend-row"><span><i style="background:${group.color}"></i><b>${group.name}</b></span><span>${index === 3 ? I18n.fingerKeys(3) + I18n.fingerKeys(4) : I18n.fingerKeys(index)}</span></div>`
  ).join("");
}

function initializeLocalizationControls() {
  ["language-select", "profile-language", "onboarding-language"].forEach(id => {
    const select = document.getElementById(id);
    if (select) select.value = I18n.language;
  });
  ["profile-keyboard-layout", "onboarding-keyboard-layout"].forEach(id => {
    const select = document.getElementById(id);
    if (select) select.value = I18n.layout;
  });
  const homeCodes = ["KeyA","KeyS","KeyD","KeyF","KeyJ","KeyK","KeyL","Semicolon"];
  document.querySelectorAll(".home-keys").forEach(container => {
    container.querySelectorAll("kbd").forEach((key, index) => { key.textContent = visibleLabelByCode[homeCodes[index]] || key.textContent; });
  });
  const suggestion = document.getElementById("language-suggestion");
  setText("daily-of-label", runtimeCopy.of);
  setText("daily-minute-label", runtimeCopy.minutes);
  if (!I18n.hadSavedLanguage) {
    suggestion.hidden = false;
    setText("language-suggestion-copy", `${I18n.t("Automatycznie wybraliśmy język na podstawie ustawień przeglądarki.")} ${I18n.languages[I18n.language].flag} ${I18n.languages[I18n.language].label}`);
    setTimeout(() => { suggestion.hidden = true; }, 7000);
  }
}

function textMarkup(session) {
  let markup = "";
  let word = "";
  [...session.text].forEach((char, i) => {
    let cls = "char";
    if (i < session.index) cls += session.typed[i] === char ? " correct" : " wrong";
    if (i === session.index) cls += " current";
    const charMarkup = `<span class="${cls}${char === " " ? " space" : ""}">${char === " " ? " " : escapeHtml(char)}</span>`;
    if (char === " ") {
      if (word) markup += `<span class="word">${word}</span>`;
      markup += charMarkup;
      word = "";
    } else {
      word += charMarkup;
    }
  });
  return markup + (word ? `<span class="word">${word}</span>` : "");
}

function theoryMarkup(theory, extra = "") {
  return `
    <div class="theory-principle"><span>ZASADA</span><strong>${escapeHtml(theory.principle)}</strong></div>
    <div class="theory-why"><span>DLACZEGO TO DZIAŁA</span><p>${escapeHtml(theory.why)}</p></div>
    <div class="theory-check"><span>SPRAWDŹ TECHNIKĘ</span><ul>${theory.check.map(item => `<li>${escapeHtml(item)}</li>`).join("")}</ul></div>
    <div class="theory-avoid"><span>UWAŻAJ</span><p>${escapeHtml(theory.avoid)}</p></div>
    ${extra ? `<p class="theory-extra">${escapeHtml(extra)}</p>` : ""}`;
}

function renderLessonTheory() {
  if (customPractice) {
    setText("lesson-theory-title", customTrainingTheory.title);
    document.getElementById("lesson-theory-content").innerHTML = theoryMarkup(customTrainingTheory);
    return;
  }
  const theory = lessonTheory[currentLesson];
  setText("lesson-theory-title", theory.title);
  const extra = currentLesson === 6 ? platformDetails[progress.profile.platform] || "" : "";
  document.getElementById("lesson-theory-content").innerHTML = theoryMarkup(theory, extra);
}

function renderTutorialTheory() {
  const theory = tutorialTheory[tutorialIndex];
  setText("tutorial-theory-title", theory.title);
  document.getElementById("tutorial-theory-content").innerHTML = theoryMarkup(theory);
}

function lessonForFocus(keys = []) {
  const joined = keys.join("");
  if ([...joined].some(key => "qwertyuiop".includes(key))) return 3;
  if ([...joined].some(key => "zxcvbnm".includes(key))) return 4;
  if (joined && [...joined].every(key => "asdfg".includes(key))) return 1;
  if (joined && [...joined].every(key => "hjkl".includes(key))) return 2;
  return progress.completed.length < 2 ? 0 : 5;
}

function trendCopy(delta, unit = "") {
  if (!delta) return "Stabilnie względem poprzednich prób";
  return `${delta > 0 ? "↑" : "↓"} ${Math.abs(delta)}${unit} względem poprzednich prób`;
}

function audienceProfile() {
  return audienceProfiles[progress.profile.audience] || audienceProfiles.adult;
}

function sessionMotivationState(session = practice) {
  if (!session.attempts) return "ready";
  const accuracy = session.attempts ? Math.round(session.correctKeystrokes / session.attempts * 100) : 100;
  if (accuracy < 82 && session.attempts >= 5) return "recover";
  if (session.index >= session.text.length * .82) return "finish";
  if (session.streak >= 10) return "streak";
  return "progress";
}

function renderMotivation(state = "ready") {
  const profile = audienceProfile();
  const copy = profile[state] || profile.ready;
  document.getElementById("motivation-banner").dataset.tone = state;
  setText("companion-face", profile.face);
  setText("companion-name", profile.name);
  setText("motivation-title", copy[0]);
  setText("motivation-copy", copy[1]);
}

function applyAudienceMode() {
  const id = progress.profile.audience || "adult";
  const profile = audienceProfile();
  document.body.dataset.audience = id;
  setText("welcome-kicker", profile.kicker);
  setText("welcome-title", profile.greeting);
  setText("profile-shortcut", profile.avatar);
  document.getElementById("profile-shortcut").title = `Profil: ${profile.name}`;
  renderMotivation(activeView === "practice" ? sessionMotivationState(practice) : "ready");
}

function polishCount(value, one, few, many) {
  const number = Math.abs(Number(value) || 0);
  if (number === 1) return one;
  if (number % 10 >= 2 && number % 10 <= 4 && (number % 100 < 12 || number % 100 > 14)) return few;
  return many;
}

function renderLiveCoach() {
  const analysis = Core.coachAnalysis(progress);
  const metrics = sessionMetrics(practice);
  const rhythm = Core.rhythmAnalysis(practice.intervals);
  const strip = document.getElementById("smart-coach-strip");
  let state = analysis.stage;
  let title = adaptivePractice ? `Ćwiczymy ${adaptiveFocusKeys.map(displayKey).join(" · ")}` : analysis.title;
  let copy = practice.attempts < 6
    ? "Pisz lekko i spokojnie. Po kilku znakach trener dopasuje wskazówkę do tej sesji."
    : "Rytm jest dobry. Pozwól każdemu palcowi wracać na pozycję bazową.";
  if (practice.lastCorrect === false) {
    state = "repair";
    title = `Sprawdź parę ${displayKey(practice.lastExpected)} → ${displayKey(practice.lastPressed)}`;
    copy = `Oczekiwany był klawisz ${displayKey(practice.lastExpected)}. Zwolnij na jeden ruch i użyj palca: ${fingerNameFor(practice.lastExpected)}.`;
  } else if (practice.lastCorrect && practice.lastReactionMs >= 1200) {
    state = "rhythm";
    title = `${displayKey(practice.lastExpected)} wymaga spokojnego utrwalenia`;
    copy = `Ten ruch zajął ${Math.round(practice.lastReactionMs)} ms. Nie spiesz się — następne poprawne powtórzenia skrócą reakcję.`;
  } else if (practice.lastCorrect && practice.streak > 0 && practice.streak % 8 === 0) {
    state = "pace";
    title = `Seria ${practice.streak}: utrzymaj ten rytm`;
    copy = "Świetnie. Nie przyspieszaj gwałtownie, tylko zachowaj takie same odstępy między kolejnymi znakami.";
  } else if (practice.attempts >= 6 && metrics.accuracy < analysis.targetAccuracy - 7) {
    state = "precision";
    title = "Zwolnij i odzyskaj dokładność";
    copy = `Masz ${metrics.accuracy}% dokładności. Wróć na F i J, rozluźnij dłonie i wykonuj krótsze ruchy.`;
  } else if (practice.attempts >= 8 && practice.corrections >= 3) {
    state = "repair";
    title = "Za dużo korekt zabiera rytm";
    copy = "Po błędzie zatrzymaj się na moment, odzyskaj pozycję bazową i dopiero wtedy pisz dalej.";
  } else if (rhythm.sampleCount >= 8 && rhythm.consistency < 45) {
    state = "rhythm";
    title = "Wyrównaj odstępy między znakami";
    copy = `Regularność tej sesji to ${rhythm.consistency}/100. Zwolnij odrobinę i spróbuj pisać jak do spokojnego metronomu.`;
  } else if (practice.streak >= 12 && metrics.accuracy >= analysis.targetAccuracy) {
    state = "pace";
    title = "Technika stabilna — możesz lekko przyspieszyć";
    copy = `Seria ${practice.streak} poprawnych znaków. Zwiększ tempo odrobinę, ale utrzymaj co najmniej ${analysis.targetAccuracy}%.`;
  } else if (practice.attempts >= 6) {
    state = "rhythm";
    title = "Utrzymaj równy rytm";
    copy = `Dokładność ${metrics.accuracy}%. Nie przyspieszaj na łatwych fragmentach i nie zwalniaj gwałtownie przed trudnymi.`;
  }
  strip.dataset.state = state;
  strip.classList.toggle("coach-alert", practice.lastCorrect === false);
  setText("live-coach-title", title);
  setText("live-coach-copy", copy);
  setText("live-coach-target", `${analysis.targetAccuracy}%`);
}

function renderTrainer() {
  const analysis = Core.coachAnalysis(progress);
  const placementResult = progress.learningPlan?.placement;
  const recommendedLesson = placementResult && analysis.totalAttempts < 180 ? placementResult.recommendedLesson : lessonForFocus(analysis.focusKeys);
  const reviews = analysis.reviews;
  const confusions = analysis.technique.confusions.filter(item => item.count >= 2);
  const stageLabels = { foundation: "DIAGNOZA STARTOWA", precision: "PRIORYTET: DOKŁADNOŚĆ", repair: "PRIORYTET: SŁABE KLAWISZE", rhythm: "PRIORYTET: RYTM", pace: "PRIORYTET: TEMPO" };
  const advice = {
    foundation: ["Zacznij od wypustek F i J.", "Pisz bez patrzenia na fizyczną klawiaturę.", "Kończ krótką sesję zanim dłonie się zmęczą."],
    precision: ["Zwolnij do około 70% zwykłego tempa.", "Po błędzie wróć palcami na bazę.", "Przyspiesz dopiero po przekroczeniu celu dokładności."],
    repair: ["Trudne klawisze pojawią się częściej w treningu adaptacyjnym.", "Poruszaj właściwym palcem, nie całą dłonią.", "Zwróć uwagę na strzałki zmiany rzędu."],
    rhythm: ["Pisz w równym tempie także przy łatwych słowach.", "Spację naciskaj kciukiem.", "Rozluźniaj palce po każdym zdaniu."],
    pace: ["Zwiększaj tempo małymi krokami.", "Nie pozwól, by dokładność spadła poniżej celu.", "Użyj testu szybkości po rozgrzewce."]
  };
  document.getElementById("trainer-hero").dataset.stage = analysis.stage;
  document.querySelector(".trainer-readiness").style.setProperty("--readiness", `${analysis.readiness * 3.6}deg`);
  setText("trainer-readiness", analysis.readiness);
  setText("trainer-status", stageLabels[analysis.stage]);
  setText("trainer-title", analysis.title);
  setText("trainer-message", analysis.message);
  setText("trainer-pace", analysis.recommendedPace);
  setText("trainer-target-accuracy", `${analysis.targetAccuracy}%`);
  setText("trainer-accuracy", analysis.recentAccuracy ? `${analysis.recentAccuracy}%` : "—");
  setText("trainer-accuracy-trend", analysis.sessionCount ? trendCopy(analysis.accuracyDelta, " pp") : "Pierwsza diagnoza w trakcie");
  setText("trainer-wpm", analysis.recentWpm ? `${analysis.recentWpm} WPM` : "—");
  setText("trainer-wpm-trend", analysis.recentWpm ? trendCopy(analysis.wpmDelta, " WPM") : "Wykonaj pełną lekcję lub test");
  setText("trainer-attempts", analysis.totalAttempts.toLocaleString(I18n.locale));
  setText("trainer-key-note", analysis.weakKeys.length ? "Najpierw poprawność, potem szybkość" : "Potrzebuję kilku prób");
  setText("trainer-advice-title", analysis.title);
  setText("trainer-advice-copy", analysis.message);
  document.getElementById("trainer-focus-keys").innerHTML = analysis.focusKeys.map(key => `<kbd>${displayKey(key)}</kbd>`).join("");
  document.getElementById("trainer-advice-list").innerHTML = advice[analysis.stage].map(item => `<li>${item}</li>`).join("");
  document.getElementById("trainer-key-grid").innerHTML = analysis.weakKeys.length
    ? analysis.weakKeys.map(item => `<div data-status="${item.status}"><kbd>${displayKey(item.key)}</kbd><span><strong>${item.accuracy}%</strong><small>${item.misses} ${item.misses === 1 ? "błąd" : "błędów"} · pewność ${item.confidence}%</small></span><i style="--mastery:${item.mastery}%"></i></div>`).join("")
    : analysis.focusKeys.map(key => `<div data-status="untrained"><kbd>${displayKey(key)}</kbd><span><strong>Nowy</strong><small>czeka na pierwsze próby</small></span><i style="--mastery:0%"></i></div>`).join("");
  document.getElementById("trainer-plan").innerHTML = `
    <button data-trainer-action="${placementResult ? "lesson" : "placement"}"><b>1</b><span><strong>${placementResult ? escapeHtml(lessons[recommendedLesson].title) : "Test poziomujący"}</strong><small>${placementResult ? "Rozgrzewka dobrana do Twojego poziomu · około 3 min" : "Ustal indywidualny punkt startowy · około 2 min"}</small></span><em>${placementResult ? "Otwórz" : "Start"}</em></button>
    <button data-trainer-action="review"><b>2</b><span><strong>Powtórka ${reviews.dueKeys.length ? reviews.dueKeys.map(item => displayKey(item.key)).join(" · ") : "słabych klawiszy"}</strong><small>${reviews.dueCount ? `${reviews.dueCount} powtórek jest gotowych na dziś` : "Krótka sesja podtrzymująca pamięć palców"}</small></span><em>Ćwicz</em></button>
    <button data-trainer-action="confusion"><b>3</b><span><strong>${confusions.length ? `Rozdzielamy ${confusions.slice(0,2).map(item => `${displayKey(item.expected)}/${displayKey(item.pressed)}`).join(" · ")}` : "Kontrola mylonych par"}</strong><small>Naprawa zamian klawiszy przez naprzemienne ruchy</small></span><em>Start</em></button>
    <button data-trainer-action="adaptive"><b>4</b><span><strong>Trening klawiszy ${analysis.focusKeys.map(displayKey).join(" · ")}</strong><small>Tekst generowany z większą liczbą trudnych znaków · około 4 min</small></span><em>Start</em></button>
    <button data-trainer-action="test"><b>5</b><span><strong>${analysis.stage === "pace" ? "Test szybkości" : "Sprawdzenie płynności"}</strong><small>Krótka próba kontrolna po treningu · 30 s</small></span><em>Sprawdź</em></button>`;
  document.getElementById("trainer-start-lesson").dataset.lesson = recommendedLesson;
  setText("placement-route-title", placementResult ? placementResult.title : "Wykonaj test poziomujący");
  setText("placement-route-copy", placementResult ? `${placementResult.accuracy}% dokładności · ${placementResult.wpm} WPM · zalecana lekcja ${placementResult.recommendedLesson + 1}.` : "Krótka próba dobierze właściwą lekcję i poziom trudności.");
  setText("placement-route-action", placementResult ? "Powtórz test" : "Rozpocznij");
  setText("review-route-title", reviews.dueCount ? `${reviews.dueCount} powtórek czeka` : "Brak zaległych powtórek");
  setText("review-route-copy", reviews.dueKeys.length ? `Dziś skup się na: ${reviews.dueKeys.map(item => displayKey(item.key)).join(" · ")}.` : "Trener zapamiętuje słabe klawisze i przypomina o nich we właściwym momencie.");
  setText("confusion-route-title", confusions.length ? `Najczęściej: ${confusions.slice(0,3).map(item => `${displayKey(item.expected)} → ${displayKey(item.pressed)}`).join(" · ")}` : "Trener obserwuje zamiany");
  setText("confusion-route-copy", confusions.length ? "Osobne ćwiczenie będzie naprzemiennie rozdzielać te ruchy." : "Po wykryciu powtarzalnych pomyłek utworzy osobne ćwiczenie naprawcze.");
  renderTechniqueLab(analysis.technique);
}

function renderTechniqueLab(technique) {
  const hasSamples = technique.sampleCount > 0;
  setText("lab-sample-count", hasSamples ? `${technique.sampleCount.toLocaleString(I18n.locale)} ${polishCount(technique.sampleCount, "pomiar", "pomiary", "pomiarów")}` : "Czeka na pierwsze pomiary");
  setText("lab-reaction-average", hasSamples ? `${technique.averageReactionMs} ms` : "—");
  setText("lab-reaction-copy", hasSamples ? "średni czas od podpowiedzi do naciśnięcia" : "Pisz w lekcji, samouczku lub teście, aby rozpocząć pomiar.");
  document.getElementById("lab-slow-keys").innerHTML = technique.slowKeys.length
    ? technique.slowKeys.map(item => `<div><kbd>${displayKey(item.key)}</kbd><span><strong>${item.averageMs} ms</strong><small>${item.count} ${polishCount(item.count, "próba", "próby", "prób")} · wolne ${item.slowRate}%</small></span></div>`).join("")
    : `<p class="lab-empty">Najwolniejsze klawisze pojawią się po kilku znakach.</p>`;

  const rhythm = technique.rhythm;
  setText("lab-rhythm-score", rhythm.sampleCount >= 4 ? rhythm.consistency : "—");
  setText("lab-rhythm-status", rhythm.status);
  setText("lab-rhythm-copy", rhythm.sampleCount >= 4
    ? `Średni odstęp ${rhythm.averageMs} ms · odchylenie ${rhythm.deviationMs} ms`
    : "Potrzebujemy co najmniej kilku kolejnych naciśnięć.");
  const rhythmMax = Math.max(1, ...rhythm.recent);
  document.getElementById("lab-rhythm-bars").innerHTML = rhythm.recent.length
    ? rhythm.recent.map(value => `<i style="height:${Math.max(12, value / rhythmMax * 100)}%"></i>`).join("")
    : `<span class="lab-placeholder-bars"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></span>`;

  document.getElementById("lab-confusions").innerHTML = technique.confusions.length
    ? technique.confusions.map(item => `<div><span><kbd>${displayKey(item.expected)}</kbd><b>→</b><kbd>${displayKey(item.pressed)}</kbd></span><strong>${item.count}×</strong><small>oczekiwano ${displayKey(item.expected)}, naciśnięto ${displayKey(item.pressed)}</small></div>`).join("")
    : `<p class="lab-empty">Nie wykryto jeszcze powtarzalnych zamian klawiszy. To bardzo dobry znak.</p>`;

  const fingers = technique.fingerStats.filter(item => item.id !== "thumbs");
  document.getElementById("lab-finger-grid").innerHTML = fingers.map(item => {
    const accuracy = item.accuracy === null ? "—" : `${item.accuracy}%`;
    const status = item.accuracy === null ? "untrained" : item.accuracy < 85 ? "weak" : item.accuracy < 95 ? "learning" : "stable";
    return `<div data-status="${status}"><span>${item.hand === "left" ? "LEWA" : "PRAWA"}</span><strong>${escapeHtml(localizedFingerNameById(item.id))}</strong><b>${accuracy}</b><small>${item.attempts ? `${item.averageMs || "—"} ms · ${item.attempts} ${polishCount(item.attempts, "próba", "próby", "prób")}` : "czeka na dane"}</small></div>`;
  }).join("");
  document.getElementById("lab-hand-balance").innerHTML = technique.handStats.map(item => `
    <div><span>${item.hand === "left" ? "Lewa dłoń" : "Prawa dłoń"}</span><strong>${item.accuracy === null ? "—" : `${item.accuracy}%`}</strong><small>${item.attempts ? `${item.averageMs || "—"} ms średnio · ${item.attempts} ${polishCount(item.attempts, "próba", "próby", "prób")}` : "Brak pomiarów"}</small></div>`).join("");
  setText("lab-weakest-finger", technique.weakestFinger ? `${localizedFingerNameById(technique.weakestFinger.id)} · ${technique.weakestFinger.accuracy}%` : "Jeszcze nie wykryto");
}

function studioProfile() {
  return Studio.masteryProfile(progress, Core);
}

function switchStudioTab(name) {
  document.querySelectorAll("[data-studio-tab]").forEach(button => button.classList.toggle("active", button.dataset.studioTab === name));
  document.querySelectorAll("[data-studio-panel]").forEach(panel => panel.classList.toggle("active", panel.dataset.studioPanel === name));
}

function renderStudio() {
  const profile = studioProfile();
  const weak = profile.keyAnalysis.weakKeys[0] || profile.keyAnalysis.untrainedKeys[0];
  const recommendation = weak
    ? `${I18n.t("Największy zwrot da teraz krótki trening klawisza")} ${displayKey(weak.key)}. ${I18n.t("Kliknij go na mapie lub rozpocznij zalecane ćwiczenie.")}`
    : "Mapa jest stabilna. Wybierz ścieżkę specjalistyczną albo sprawdź płynność w teście szybkości.";
  document.querySelector(".studio-score-ring")?.style.setProperty("--studio-score", `${profile.score * 3.6}deg`);
  setText("studio-score", profile.score);
  setText("studio-grade", profile.grade);
  setText("studio-recommendation", recommendation);
  document.getElementById("studio-dimensions").innerHTML = profile.dimensions.map(item => `<div><span>${escapeHtml(item.label)}</span><i><b style="width:${item.value}%"></b></i><strong>${item.value}</strong></div>`).join("");
  document.getElementById("studio-mastery-grid").innerHTML = profile.keyAnalysis.stats.map(item => `
    <button data-studio-key="${item.key}" data-status="${item.status}" class="${item.key === selectedStudioKey ? "active" : ""}" style="--mastery:${item.mastery}%">
      <kbd>${displayKey(item.key)}</kbd><span>${item.mastery}%</span><small>${item.attempts ? `${item.accuracy}% · ${item.attempts} prób` : "Nowy klawisz"}</small>
    </button>`).join("");
  renderStudioKeyInsight(selectedStudioKey);
  renderStudioReplay();
  document.getElementById("specialist-paths").innerHTML = specialistPaths.map((path, index) => `
    <article class="specialist-path" style="--path-index:${index}">
      <span class="path-icon">${escapeHtml(path.icon)}</span><div><span class="eyebrow">${escapeHtml(path.level)}</span><h3>${escapeHtml(path.title)}</h3><p>${escapeHtml(path.copy)}</p></div>
      <button class="ghost-button" data-specialist-path="${path.id}">Rozpocznij ścieżkę</button>
    </article>`).join("");
  document.querySelectorAll("[data-focus-choice]").forEach(button => button.classList.toggle("active", button.dataset.focusChoice === focusMode));
  document.querySelectorAll("[data-personality]").forEach(button => button.classList.toggle("active", button.dataset.personality === activePersonality));
  document.getElementById("mastery-report-list").innerHTML = profile.dimensions.map(item => `<div><span>${escapeHtml(item.label)}</span><strong>${item.value}/100</strong><i><b style="width:${item.value}%"></b></i></div>`).join("");
  setText("certificate-status", profile.certificateReady ? "Certyfikat gotowy do pobrania i udostępnienia" : `Certyfikat odblokuje się przy stabilnym poziomie. Aktualnie: ${profile.score}/100.`);
  document.getElementById("download-certificate").disabled = !profile.certificateReady;
  document.getElementById("share-certificate").disabled = !profile.certificateReady;
  drawCertificate(profile);
}

function renderStudioKeyInsight(key) {
  selectedStudioKey = Core.baseKey(key || "f");
  const profile = studioProfile();
  const item = profile.keyAnalysis.stats.find(entry => entry.key === selectedStudioKey) || profile.keyAnalysis.stats[0];
  const finger = Core.fingerForKey(item.key);
  setText("studio-key-symbol", displayKey(item.key));
  setText("studio-key-title", finger ? `${localizedFingerNameById(finger.id)} · ${item.status === "stable" ? "ruch pewny" : item.status === "critical" ? "wymaga naprawy" : "w trakcie nauki"}` : "Wybrany klawisz");
  setText("studio-key-copy", item.attempts ? `Trener przeanalizował ${item.attempts} prób. Ćwiczenie zwiększy częstotliwość tego klawisza i jego najbliższych połączeń.` : "Ten klawisz nie ma jeszcze wystarczającej liczby prób. Krótki trening zbuduje pierwszy wiarygodny wynik.");
  setText("studio-key-accuracy", item.accuracy === null ? "—" : `${item.accuracy}%`);
  setText("studio-key-confidence", `${item.confidence}%`);
  setText("studio-key-attempts", item.attempts);
}

function latestReplay() {
  const session = [...(progress.sessions || [])].reverse().find(item => Array.isArray(item.trace) && item.trace.length);
  return { session, replay: Studio.sessionReplay(session || {}) };
}

function renderStudioReplay() {
  const { session, replay } = latestReplay();
  document.getElementById("studio-replay-summary").innerHTML = [
    ["Sesja", session?.label || "Brak zapisanej osi ruchów"],
    ["Czyste ruchy", session ? `${replay.cleanRate}%` : "—"],
    ["Błędy", replay.errors.length],
    ["Wolne ruchy", replay.slow.length]
  ].map(([label, value]) => `<div><span>${escapeHtml(String(label))}</span><strong>${escapeHtml(String(value))}</strong></div>`).join("");
  const max = Math.max(1, ...replay.moments.map(item => item.reactionMs || item.intervalMs || 1));
  document.getElementById("studio-replay-timeline").innerHTML = replay.moments.length
    ? replay.moments.map(item => `<button data-replay-index="${item.index}" data-issue="${item.issue}" style="height:${Math.max(12, Math.min(100, (item.reactionMs || item.intervalMs) / max * 100))}%" aria-label="${escapeHtml(`${item.expected} → ${item.pressed}`)}"></button>`).join("")
    : `<span class="studio-empty">Ukończ nową lekcję albo test. Od tej wersji aplikacja zapisze krótką, prywatną oś ruchów na tym urządzeniu.</span>`;
  const worst = replay.worst;
  setText("studio-repair-title", worst ? worst.issue === "error" ? `Naprawiamy ${displayKey(worst.expected)} → ${displayKey(worst.pressed)}` : `Utrwalamy wolny klawisz ${displayKey(worst.expected)}` : "Czekam na ostatnią sesję");
  setText("studio-repair-copy", worst ? worst.issue === "error" ? "Trener przygotuje naprzemienne ruchy, które pomogą rozdzielić pomylone klawisze." : `Reakcja trwała ${Math.round(worst.reactionMs)} ms. Krótka powtórka pomoże skrócić drogę palca.` : "Po wykryciu błędu lub wolnego ruchu przygotuję krótką, celowaną powtórkę.");
  document.getElementById("studio-start-repair").disabled = !replay.moments.length;
  setText("studio-replay-detail", replay.worst ? replayMomentCopy(replay.worst) : "Ukończ lekcję lub test, aby zobaczyć szczegółową oś ruchów.");
}

function replayMomentCopy(moment) {
  if (moment.issue === "error") return `Oczekiwano ${displayKey(moment.expected)}, naciśnięto ${displayKey(moment.pressed)}. Właściwy palec: ${fingerNameFor(moment.expected)}.`;
  if (moment.issue === "slow") return `${displayKey(moment.expected)} było poprawne, ale reakcja trwała ${Math.round(moment.reactionMs)} ms. Powtórz ruch spokojnie, wracając na bazę.`;
  return `${displayKey(moment.expected)}: czysty ruch w ${Math.round(moment.reactionMs || moment.intervalMs)} ms.`;
}

function playStudioReplay() {
  clearInterval(studioReplayTimer);
  const buttons = [...document.querySelectorAll("#studio-replay-timeline [data-replay-index]")];
  if (!buttons.length) return;
  const replay = latestReplay().replay;
  let index = 0;
  studioReplayTimer = setInterval(() => {
    buttons.forEach(button => button.classList.remove("playing"));
    const button = buttons[index];
    button.classList.add("playing");
    setText("studio-replay-detail", replayMomentCopy(replay.moments[index]));
    index++;
    if (index >= buttons.length) {
      clearInterval(studioReplayTimer);
      setTimeout(() => button.classList.remove("playing"), 500);
    }
  }, 145);
}

function startKeyMasteryTraining(key = selectedStudioKey) {
  activeSpecialistPath = "";
  adaptivePractice = true;
  adaptivePracticeType = "adaptive";
  customPractice = false;
  adaptiveFocusKeys = [Core.baseKey(key)];
  currentLesson = lessonForFocus(adaptiveFocusKeys);
  practice = freshSession(localizePhysicalText(Core.generateAdaptiveDrill(adaptiveFocusKeys, 150)));
  buildLessonTrack();
  switchView("practice");
  renderPractice();
  showToast(`Trening klawisza ${displayKey(key)} jest gotowy.`);
}

function startSpecialistPath(id) {
  const path = specialistPaths.find(item => item.id === id);
  if (!path) return;
  activeSpecialistPath = path.id;
  adaptivePractice = true;
  adaptivePracticeType = "specialist";
  customPractice = false;
  adaptiveFocusKeys = [];
  practice = freshSession(localizePhysicalText(path.text));
  switchView("practice");
  renderPractice();
  showToast(`Rozpoczynasz ścieżkę: ${path.title}`);
}

function startStudioRepair() {
  const replay = latestReplay().replay;
  const keys = [...new Set([...replay.errors.flatMap(item => [item.expected, item.pressed]), ...replay.slow.map(item => item.expected)].map(Core.baseKey).filter(key => /^[a-z]$/.test(key)))].slice(0, 4);
  if (keys.length) startKeyMasteryTraining(keys[0]);
  else startAdaptiveTraining();
}

function applyFocusMode(mode) {
  focusMode = ["guided", "minimal", "immersive"].includes(mode) ? mode : "guided";
  localStorage.setItem("mok-focus-mode", focusMode);
  document.body.dataset.focusMode = focusMode;
  const labels = { guided: "Skupienie: prowadzenie", minimal: "Skupienie: mniej podpowiedzi", immersive: "Skupienie: bez podpórek" };
  const button = document.getElementById("focus-mode-toggle");
  if (button) {
    button.querySelector("strong").textContent = I18n.t(labels[focusMode]);
    button.setAttribute("aria-pressed", String(focusMode !== "guided"));
  }
  document.querySelectorAll("[data-focus-choice]").forEach(option => option.classList.toggle("active", option.dataset.focusChoice === focusMode));
}

function cycleFocusMode() {
  const modes = ["guided", "minimal", "immersive"];
  applyFocusMode(modes[(modes.indexOf(focusMode) + 1) % modes.length]);
  showToast({ guided: "Włączono pełne prowadzenie", minimal: "Ograniczono podpowiedzi", immersive: "Włączono pisanie bez podpórek" }[focusMode]);
}

function applyPersonality(personality) {
  activePersonality = ["calm", "precision", "energy", "minimal"].includes(personality) ? personality : "calm";
  localStorage.setItem("mok-personality", activePersonality);
  document.body.dataset.personality = activePersonality;
  document.querySelectorAll("[data-personality]").forEach(option => option.classList.toggle("active", option.dataset.personality === activePersonality));
}

function drawCertificate(profile = studioProfile()) {
  const canvas = document.getElementById("certificate-canvas");
  if (!canvas) return;
  const context = canvas.getContext("2d");
  const gradient = context.createLinearGradient(0, 0, canvas.width, canvas.height);
  gradient.addColorStop(0, "#08111d");
  gradient.addColorStop(.55, "#16172c");
  gradient.addColorStop(1, "#28172e");
  context.fillStyle = gradient;
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.strokeStyle = "#62dbb5";
  context.lineWidth = 5;
  context.strokeRect(42, 42, canvas.width - 84, canvas.height - 84);
  context.strokeStyle = "rgba(255,255,255,.18)";
  context.lineWidth = 1;
  context.strokeRect(60, 60, canvas.width - 120, canvas.height - 120);
  context.textAlign = "center";
  context.fillStyle = "#62dbb5";
  context.font = "800 24px Manrope, sans-serif";
  context.fillText(I18n.t("RAPORT MISTRZOSTWA"), canvas.width / 2, 135);
  context.fillStyle = "#f8f7ff";
  context.font = "800 62px Space Grotesk, sans-serif";
  context.fillText("MASTER OF KEYBOARD", canvas.width / 2, 225);
  context.fillStyle = "#b8bdd0";
  context.font = "600 27px Manrope, sans-serif";
  context.fillText(I18n.t("Potwierdzenie stabilnej techniki pisania bezwzrokowego"), canvas.width / 2, 278);
  context.fillStyle = "#f5c96a";
  context.font = "800 124px Space Grotesk, sans-serif";
  context.fillText(String(profile.score), canvas.width / 2, 455);
  context.fillStyle = "#f8f7ff";
  context.font = "800 34px Space Grotesk, sans-serif";
  context.fillText(I18n.t(profile.grade), canvas.width / 2, 510);
  const positions = [190, 395, 600, 805, 1010];
  profile.dimensions.forEach((item, index) => {
    context.fillStyle = "#aeb4c8";
    context.font = "700 17px Manrope, sans-serif";
    context.fillText(I18n.t(item.label), positions[index], 625);
    context.fillStyle = "#f8f7ff";
    context.font = "800 30px Space Grotesk, sans-serif";
    context.fillText(`${item.value}/100`, positions[index], 670);
  });
  context.fillStyle = "#8f96aa";
  context.font = "600 18px Manrope, sans-serif";
  context.fillText(new Intl.DateTimeFormat(I18n.locale, { dateStyle: "long" }).format(new Date()), canvas.width / 2, 760);
  context.textAlign = "left";
}

function certificateBlob() {
  return new Promise((resolve, reject) => document.getElementById("certificate-canvas").toBlob(blob => blob ? resolve(blob) : reject(new Error("Canvas export failed")), "image/png"));
}

async function downloadCertificate() {
  const blob = await certificateBlob();
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "master-of-keyboard-certificate.png";
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
  showToast("Certyfikat został pobrany.");
}

async function shareCertificate() {
  const blob = await certificateBlob();
  const file = new File([blob], "master-of-keyboard-certificate.png", { type: "image/png" });
  const data = { title: I18n.t("Mój raport Master of Keyboard"), text: I18n.t("Rozwijam technikę pisania bezwzrokowego w Master of Keyboard."), url: "https://margib.github.io/MasterOfKeyboard/" };
  if (navigator.canShare?.({ files: [file] })) data.files = [file];
  if (navigator.share) {
    try { await navigator.share(data); return; } catch (error) { if (error?.name === "AbortError") return; }
  }
  await downloadCertificate();
}

function startAdaptiveTraining() {
  const analysis = Core.coachAnalysis(progress);
  activeSpecialistPath = "";
  adaptivePractice = true;
  adaptivePracticeType = "adaptive";
  customPractice = false;
  adaptiveFocusKeys = analysis.focusKeys;
  currentLesson = lessonForFocus(adaptiveFocusKeys);
  practice = freshSession(localizePhysicalText(Core.generateAdaptiveDrill(adaptiveFocusKeys)));
  buildLessonTrack();
  switchView("practice");
  renderPractice();
  showToast(`Trener przygotował ćwiczenie: ${adaptiveFocusKeys.map(displayKey).join(" · ")}`);
}

function startReviewTraining() {
  const review = Core.reviewPlan(progress);
  activeSpecialistPath = "";
  const keys = review.dueKeys.map(item => item.key);
  adaptivePractice = true;
  adaptivePracticeType = "review";
  customPractice = false;
  adaptiveFocusKeys = keys.length ? keys : Core.coachAnalysis(progress).focusKeys;
  currentLesson = lessonForFocus(adaptiveFocusKeys);
  practice = freshSession(localizePhysicalText(Core.generateAdaptiveDrill(adaptiveFocusKeys, 150)));
  buildLessonTrack();
  switchView("practice");
  renderPractice();
  showToast(`Powtórka gotowa: ${adaptiveFocusKeys.map(displayKey).join(" · ")}`);
}

function startConfusionTraining() {
  const confusions = Core.analyzeTechnique(progress.technique).confusions;
  activeSpecialistPath = "";
  const focus = [...new Set(confusions.slice(0,4).flatMap(item => [item.expected, item.pressed]))];
  adaptivePractice = true;
  adaptivePracticeType = "confusion";
  customPractice = false;
  adaptiveFocusKeys = focus.length ? focus : Core.coachAnalysis(progress).focusKeys.slice(0, 2);
  currentLesson = lessonForFocus(adaptiveFocusKeys);
  practice = freshSession(localizePhysicalText(Core.generateConfusionDrill(confusions, 150)));
  buildLessonTrack();
  switchView("practice");
  renderPractice();
  showToast(focus.length ? `Ćwiczymy rozdzielanie par: ${adaptiveFocusKeys.map(displayKey).join(" · ")}` : "Brak stałych pomyłek — uruchomiono ćwiczenie kontrolne.");
}

function renderPractice() {
  const adaptiveTitles = {
    adaptive: ["Trening adaptacyjny", `Inteligentny trener zwiększył częstotliwość klawiszy: ${adaptiveFocusKeys.map(displayKey).join(" · ")}.`],
    review: ["Powtórka pamięci palców", `Powtórka rozłożona w czasie dla klawiszy: ${adaptiveFocusKeys.map(displayKey).join(" · ")}.`],
    confusion: ["Rozdzielanie mylonych par", `Naprzemienne ruchy pomagają odróżnić klawisze: ${adaptiveFocusKeys.map(displayKey).join(" · ")}.`]
  };
  const specialist = specialistPaths.find(path => path.id === activeSpecialistPath);
  const lesson = specialist
    ? { title: specialist.title, subtitle: specialist.copy }
    : customPractice
    ? { title: "Własny tekst", subtitle: "Pełny trening na Twoim materiale z analizą rytmu, reakcji, błędów i pracy palców." }
    : adaptivePractice
    ? { title: adaptiveTitles[adaptivePracticeType][0], subtitle: adaptiveTitles[adaptivePracticeType][1] }
    : lessons[currentLesson];
  document.getElementById("practice-view").classList.toggle("custom-mode", customPractice);
  document.getElementById("lesson-title").textContent = lesson.title;
  document.getElementById("lesson-subtitle").textContent = lesson.subtitle;
  document.getElementById("practice-text").innerHTML = textMarkup(practice);
  const metrics = sessionMetrics(practice);
  setText("practice-wpm", metrics.wpm);
  setText("practice-cpm", metrics.cpm);
  setText("practice-accuracy", metrics.accuracy);
  setText("practice-streak", practice.streak);
  setText("practice-progress-copy", `${practice.index} / ${practice.text.length}`);
  document.getElementById("practice-progress").style.width = `${practice.index / practice.text.length * 100}%`;
  const next = practice.text[practice.index] || "✓";
  setText("next-key", next === " " ? "SPACJA" : next.toUpperCase());
  renderLessonTheory();
  renderLiveCoach();
  renderMotivation(sessionMotivationState(practice));
  highlightExpected(next);
  highlightFinger(next);
}

function renderTutorial() {
  const stage = tutorialStages[tutorialIndex];
  setText("tutorial-stage-label", `ETAP ${tutorialIndex + 1} · ${stage.group}`);
  setText("tutorial-title", stage.title);
  setText("tutorial-description", stage.description);
  setText("tutorial-instruction-icon", String(tutorialIndex + 1).padStart(2, "0"));
  setText("tutorial-instruction", stage.instruction);
  setText("tutorial-posture-title", stage.posture);
  setText("tutorial-posture-copy", stage.postureCopy);
  const tip = tutorialTips[tutorialIndex];
  setText("tutorial-tip-label", tip.label);
  setText("tutorial-tip-title", tip.title);
  setText("tutorial-tip-copy", tip.copy);
  document.getElementById("tutorial-tip-banner").dataset.kind = tip.kind;
  setText("tutorial-total-count", tutorialStages.length);
  setText("tutorial-done-count", progress.tutorialCompleted.length);
  setText("tutorial-progress-copy", `${tutorial.index} / ${tutorial.text.length}`);
  const accuracy = tutorial.attempts ? Math.round(tutorial.correct / tutorial.attempts * 100) : 100;
  setText("tutorial-accuracy", accuracy);
  document.getElementById("tutorial-sequence").innerHTML = textMarkup(tutorial);
  const next = tutorial.text[tutorial.index] || "✓";
  const group = next === "✓" ? null : fingerFor(next.toLowerCase());
  setText("tutorial-next-key", next === " " ? "SPACJA" : next.toUpperCase());
  setText("tutorial-finger-name", group ? fingerNameFor(next) : "Etap ukończony");
  document.getElementById("tutorial-check").classList.toggle("good", tutorial.index > 0 && tutorial.errors === 0);
  document.getElementById("tutorial-feedback").textContent = tutorialFeedback(stage, accuracy);
  renderTutorialTheory();
  renderTutorialSteps();
  if (activeView === "tutorial") {
    renderMotivation(tutorial.errors && accuracy < stage.minAccuracy ? "recover" : tutorial.index > tutorial.text.length * .7 ? "finish" : tutorial.index ? "progress" : "ready");
    highlightExpected(next === "✓" ? "" : next);
    highlightFinger(next === "✓" ? "" : next);
  }
}

function renderTutorialSteps() {
  document.getElementById("tutorial-steps").innerHTML = tutorialStages.map((stage, index) => `
    <button class="tutorial-step ${index === tutorialIndex ? "active" : ""} ${progress.tutorialCompleted.includes(index) ? "done" : ""}" data-tutorial-stage="${index}">
      <span>${progress.tutorialCompleted.includes(index) ? "✓" : index + 1}</span>
      <div><strong>${stage.title}</strong><small>${stage.group}</small></div>
    </button>`).join("");
}

function tutorialFeedback(stage, accuracy) {
  const audience = progress.profile.audience || "adult";
  if (audience === "child-young") {
    if (!tutorial.attempts) return `Klawik czeka! Potrzebujemy ${stage.minAccuracy}% dokładności. Zacznij od świecącego klawisza.`;
    if (tutorial.errors && accuracy < stage.minAccuracy) return `Nic nie szkodzi! Znajdź F i J i spróbuj spokojniej. Masz już ${accuracy}%.`;
    if (tutorial.index > tutorial.text.length * .7) return "Meta blisko! Utrzymaj spokojny rytm do końca.";
    return "Super! Po każdym znaku pozwól palcowi wrócić na swoje miejsce.";
  }
  if (audience === "child-older" || audience === "teen") {
    if (!tutorial.attempts) return `Cel tej misji: ${stage.minAccuracy}% dokładności. Zacznij od podświetlonego klawisza.`;
    if (tutorial.errors && accuracy < stage.minAccuracy) return `Zresetuj rytm i spróbuj spokojniej. Aktualna dokładność: ${accuracy}%.`;
    if (tutorial.index > tutorial.text.length * .7) return "Ostatnia prosta. Zachowaj dokładność do końca.";
    return "Dobry ruch. Pozwól palcowi wrócić na bazę po każdym znaku.";
  }
  if (!tutorial.attempts) return `Wymagana dokładność: ${stage.minAccuracy}%. Zacznij od podświetlonego klawisza.`;
  if (tutorial.errors && accuracy < stage.minAccuracy) return `Zwolnij i wróć palcem na pozycję bazową. Dokładność: ${accuracy}%.`;
  if (tutorial.index > tutorial.text.length * .7) return "Świetnie. Utrzymaj spokojny rytm do końca.";
  return "Dobrze. Po każdym ruchu pozwól palcowi wrócić na swoje miejsce.";
}

function handleTutorial(event) {
  if (event.metaKey || event.ctrlKey || event.altKey || tutorial.ended || event.key.length !== 1) return;
  event.preventDefault();
  if (!tutorial.started) tutorial.started = Date.now();
  const now = performance.now();
  const expected = tutorial.text[tutorial.index];
  const correct = event.key === expected || event.key.toLowerCase() === expected.toLowerCase();
  tutorial.attempts++;
  setText("tutorial-pressed-key", event.key === " " ? "SPACJA" : event.key.toUpperCase());
  if (correct) {
    tutorial.correct++;
    tutorial.index++;
    tutorial.typed.push(expected);
    recordKeyResult(expected, true);
    flashKey(event.code, true);
    feedbackSound("correct");
  } else {
    tutorial.errors++;
    recordKeyResult(expected, false);
    flashKey(event.code, false);
    feedbackSound("wrong");
  }
  recordTechniqueInput(tutorial, expected, event.key, correct, now);
  renderTutorial();
  if (tutorial.index >= tutorial.text.length) finishTutorialStage();
}

function finishTutorialStage() {
  const stage = tutorialStages[tutorialIndex];
  const accuracy = Math.round(tutorial.correct / tutorial.attempts * 100);
  if (accuracy < stage.minAccuracy) {
    setText("tutorial-feedback", `Osiągnięto ${accuracy}%, a potrzebujemy ${stage.minAccuracy}%. Za chwilę powtórzymy etap.`);
    setTimeout(() => selectTutorialStage(tutorialIndex), 1500);
    return;
  }
  tutorial.ended = true;
  if (!progress.tutorialCompleted.includes(tutorialIndex)) progress.tutorialCompleted.push(tutorialIndex);
  const durationSeconds = Math.max(1, Math.round((Date.now() - tutorial.started) / 1000));
  recordSession(Core.makeSessionRecord({
    kind: "tutorial",
    label: `Samouczek: ${stage.title}`,
    startedAt: new Date(tutorial.started).toISOString(),
    durationSeconds,
    typedChars: tutorial.attempts,
    correctChars: tutorial.correct,
    attempts: tutorial.attempts,
    errors: tutorial.errors,
    accuracy
  }), durationSeconds);
  saveProgress();
  renderTutorialSteps();
  setText("tutorial-done-count", progress.tutorialCompleted.length);
  setText("tutorial-complete-title", stage.title);
  setText("tutorial-complete-copy", tutorialIndex === tutorialStages.length - 1 ? "Znasz już fundamenty prawidłowego pisania bezwzrokowego." : `Dokładność ${accuracy}%. Możesz przejść do kolejnego ruchu.`);
  document.getElementById("next-tutorial-stage").textContent = tutorialIndex === tutorialStages.length - 1 ? "Powtórz kurs" : "Następny etap";
  document.getElementById("tutorial-complete").classList.add("show");
  tone(680, .07);
  setTimeout(() => tone(860, .1), 80);
}

function selectTutorialStage(index) {
  tutorialIndex = Math.max(0, Math.min(tutorialStages.length - 1, index));
  tutorial = freshTutorialSession(tutorialStages[tutorialIndex].text);
  document.getElementById("tutorial-complete").classList.remove("show");
  renderTutorial();
  document.getElementById("tutorial-sequence").focus();
}

function renderSpeed() {
  document.getElementById("speed-text").innerHTML = textMarkup(speed);
  const metrics = sessionMetrics(speed);
  setText("speed-wpm", metrics.wpm);
  setText("speed-cpm", metrics.cpm);
  setText("speed-accuracy", metrics.accuracy);
  highlightExpected(speed.text[speed.index] || "");
}

function openPlacementTest() {
  placementReturnFocus = document.activeElement;
  placement = freshSession(placementText);
  const modal = document.getElementById("placement-modal");
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.getElementById("placement-result").hidden = true;
  setText("placement-copy", "Pisz naturalnie przez krótką próbę. Trener oceni dokładność, tempo i trudne klawisze, a następnie ułoży Twoją ścieżkę.");
  setText("placement-start", "Test gotowy — zacznij pisać");
  renderPlacement();
  setTimeout(() => document.getElementById("placement-start").focus(), 220);
}

function closePlacementTest() {
  const modal = document.getElementById("placement-modal");
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  if (placementReturnFocus?.isConnected) placementReturnFocus.focus();
}

function renderPlacement() {
  document.getElementById("placement-text").innerHTML = textMarkup(placement);
  const metrics = sessionMetrics(placement);
  setText("placement-wpm", metrics.wpm);
  setText("placement-accuracy", metrics.accuracy);
  setText("placement-progress", `${Math.round(placement.index / placement.text.length * 100)}%`);
}

function finishPlacement() {
  placement.ended = true;
  const metrics = sessionMetrics(placement);
  const assessment = Core.placementAssessment({
    accuracy: metrics.accuracy,
    wpm: metrics.wpm,
    attempts: placement.attempts,
    keyHits: placement.keyHits,
    keyMisses: placement.keyMisses
  });
  progress.learningPlan.placement = assessment;
  currentLesson = Math.min(lessons.length - 1, assessment.recommendedLesson);
  const seconds = Math.max(1, Math.round((Date.now() - placement.started) / 1000));
  recordSession(Core.makeSessionRecord({
    kind: "lesson",
    label: "Test poziomujący",
    startedAt: new Date(placement.started).toISOString(),
    durationSeconds: seconds,
    typedChars: placement.attempts,
    correctChars: placement.correct,
    attempts: placement.attempts,
    errors: placement.incorrectKeystrokes,
    accuracy: metrics.accuracy,
    wpm: metrics.wpm,
    cpm: metrics.cpm
  }), seconds);
  saveProgress();
  buildLessonTrack();
  renderTrainer();
  const result = document.getElementById("placement-result");
  result.hidden = false;
  setText("placement-result-title", assessment.title);
  setText("placement-result-copy", `Startujesz od lekcji ${assessment.recommendedLesson + 1}. Wynik: ${assessment.accuracy}% dokładności i ${assessment.wpm} WPM. Priorytetowe klawisze: ${assessment.weakKeys.length ? assessment.weakKeys.map(displayKey).join(" · ") : "utrzymanie płynności"}.`);
  setText("placement-copy", "Test zakończony. Trener zapisał wynik i zaktualizował indywidualny plan.");
  setText("placement-start", "Przejdź do zalecanej lekcji");
  feedbackSound("correct");
}

function sessionMetrics(session) {
  return Core.calculateTypingMetrics(session);
}

function handleTyping(event, session, mode) {
  if (event.metaKey || session.ended || ((event.ctrlKey || event.altKey) && event.key.length !== 1)) return;
  if (event.key === "Backspace") {
    event.preventDefault();
    if (session.index > 0) {
      session.index--;
      session.typed.pop();
      session.correct = session.typed.reduce((sum, char, i) => sum + (char === session.text[i] ? 1 : 0), 0);
      session.corrections++;
      session.streak = 0;
    }
    session.promptAt = performance.now();
    mode === "practice" ? renderPractice() : mode === "placement" ? renderPlacement() : renderSpeed();
    return;
  }
  if (event.key.length !== 1) return;
  event.preventDefault();
  if (!session.started) {
    session.started = Date.now();
    if (mode === "speed") startSpeed();
  }
  const now = performance.now();
  const expected = session.text[session.index];
  const correct = event.key === expected;
  session.lastExpected = expected;
  session.lastPressed = event.key;
  session.lastCorrect = correct;
  session.lastReactionMs = session.promptAt ? now - session.promptAt : 0;
  session.attempts++;
  session.typed.push(event.key);
  session.index++;
  if (correct) {
    session.correct++;
    session.correctKeystrokes++;
    session.streak++;
    session.bestStreak = Math.max(session.bestStreak, session.streak);
    recordKeyResult(expected, true);
    const key = Core.baseKey(expected);
    if (/^[a-z]$/.test(key)) session.keyHits[key] = (session.keyHits[key] || 0) + 1;
    feedbackSound("correct");
  } else {
    session.errors++;
    session.incorrectKeystrokes++;
    session.streak = 0;
    recordKeyResult(expected, false);
    const key = Core.baseKey(expected);
    if (/^[a-z]$/.test(key)) session.keyMisses[key] = (session.keyMisses[key] || 0) + 1;
    feedbackSound("wrong");
  }
  recordTechniqueInput(session, expected, event.key, correct, now);
  session.trace ||= [];
  session.trace.push({ expected, pressed: event.key, correct, reactionMs: session.lastReactionMs, intervalMs: session.intervals.at(-1) || 0 });
  session.trace = session.trace.slice(-160);
  if (!correct && focusMode === "immersive") {
    document.body.classList.add("focus-rescue");
    clearTimeout(handleTyping.rescueTimer);
    handleTyping.rescueTimer = setTimeout(() => document.body.classList.remove("focus-rescue"), 1800);
  }
  flashKey(event.code, correct);
  if (mode === "practice") {
    renderPractice();
    if (session.index >= session.text.length) finishPractice();
  } else if (mode === "placement") {
    renderPlacement();
    if (session.index >= session.text.length) finishPlacement();
  } else {
    renderSpeed();
    if (session.index >= session.text.length) {
      const extra = " " + speedTexts[Math.floor(Math.random() * speedTexts.length)];
      speed.text += extra;
      renderSpeed();
    }
  }
}

function finishPractice() {
  practice.ended = true;
  const metrics = sessionMetrics(practice);
  const seconds = Math.max(1, Math.round((Date.now() - practice.started) / 1000));
  if (!adaptivePractice && !customPractice && !progress.completed.includes(currentLesson)) progress.completed.push(currentLesson);
  recordSession(Core.makeSessionRecord({
    kind: "lesson",
    label: activeSpecialistPath ? `Ścieżka: ${specialistPaths.find(path => path.id === activeSpecialistPath)?.title || activeSpecialistPath}` : customPractice ? "Własny tekst" : adaptivePractice ? `${adaptivePracticeType === "review" ? "Powtórka" : adaptivePracticeType === "confusion" ? "Mylone pary" : "Trener"}: ${adaptiveFocusKeys.map(displayKey).join(" · ")}` : `Lekcja: ${lessons[currentLesson].title}`,
    startedAt: new Date(practice.started).toISOString(),
    durationSeconds: seconds,
    typedChars: practice.attempts,
    correctChars: practice.correct,
    attempts: practice.attempts,
    errors: practice.incorrectKeystrokes,
    corrections: practice.corrections,
    accuracy: metrics.accuracy,
    wpm: metrics.wpm,
    cpm: metrics.cpm,
    trace: practice.trace
  }), seconds);
  saveProgress();
  setText("result-wpm", metrics.wpm);
  setText("result-accuracy", metrics.accuracy);
  setText("result-streak", practice.bestStreak);
  const audienceResult = audienceProfile().result;
  setText("result-badge", customPractice ? "WŁASNY TEKST UKOŃCZONY" : adaptivePracticeType === "review" ? "POWTÓRKA UKOŃCZONA" : adaptivePracticeType === "confusion" ? "PARY ROZDZIELONE" : adaptivePractice ? "TRENING UKOŃCZONY" : "LEKCJA UKOŃCZONA");
  setText("result-title", progress.profile.audience === "adult" && customPractice ? "Tekst opanowany!" : audienceResult[0]);
  setText("result-copy", progress.profile.audience === "adult" && customPractice ? "Wynik i pełna analiza techniki zostały zapisane. Możesz poprawić ten tekst albo wkleić kolejny." : audienceResult[1]);
  document.getElementById("next-lesson").textContent = activeSpecialistPath ? "Zobacz Studio mistrzostwa" : customPractice ? "Wklej kolejny tekst" : adaptivePractice ? "Zobacz nową diagnozę" : "Następna lekcja";
  document.getElementById("result-modal").classList.add("open");
  document.getElementById("result-modal").setAttribute("aria-hidden", "false");
  buildLessonTrack();
  renderProgress();
  renderMotivation("finish");
  tone(660, .08); setTimeout(() => tone(820, .12), 90);
}

function selectLesson(index) {
  adaptivePractice = false;
  adaptivePracticeType = "adaptive";
  customPractice = false;
  activeSpecialistPath = "";
  adaptiveFocusKeys = [];
  currentLesson = index;
  practice = freshSession(lessons[index].text);
  buildLessonTrack();
  renderPractice();
  document.getElementById("practice-text").focus();
}

function renderCustomText(value = document.getElementById("custom-text-input")?.value || "") {
  const input = document.getElementById("custom-text-input");
  if (!input) return;
  if (value !== input.value) input.value = value;
  const normalized = Core.normalizeTrainingText(input.value);
  const words = normalized ? normalized.split(" ").length : 0;
  const seconds = normalized.length ? Math.max(10, Math.round(normalized.length / 150 * 60)) : 0;
  setText("custom-char-count", normalized.length.toLocaleString(I18n.locale));
  setText("custom-word-count", words.toLocaleString(I18n.locale));
  setText("custom-time-estimate", seconds ? formatDuration(seconds) : "—");
  document.getElementById("start-custom-training").disabled = normalized.length < 20;
}

function startCustomTraining() {
  const normalized = Core.normalizeTrainingText(document.getElementById("custom-text-input").value);
  if (normalized.length < 20) {
    showToast("Wklej co najmniej 20 znaków, aby rozpocząć trening.");
    return;
  }
  localStorage.setItem("mok-custom-text", normalized);
  customPracticeText = normalized;
  activeSpecialistPath = "";
  customPractice = true;
  adaptivePractice = false;
  adaptivePracticeType = "adaptive";
  adaptiveFocusKeys = [];
  practice = freshSession(normalized);
  switchView("practice");
  renderPractice();
  showToast("Własny tekst jest gotowy. Zacznij pisać.");
}

function restartCurrentPractice() {
  if (customPractice) {
    practice = freshSession(customPracticeText);
    renderPractice();
    document.getElementById("practice-text").focus();
  } else if (adaptivePracticeType === "review") startReviewTraining();
  else if (adaptivePracticeType === "confusion") startConfusionTraining();
  else if (adaptivePractice) startAdaptiveTraining();
  else selectLesson(currentLesson);
}

function resetSpeed() {
  clearInterval(speedTimer);
  speedTimer = null;
  speed = freshSession(speedTexts[Math.floor(Math.random() * speedTexts.length)]);
  setText("speed-timer", formatTime(speedDuration));
  document.getElementById("start-speed").textContent = "Rozpocznij test";
  setText("speed-action-hint", "Zacznij pisać lub kliknij przycisk");
  document.querySelector(".speed-main").classList.remove("finished");
  renderSpeed();
}

function startSpeed() {
  if (speedTimer) return;
  if (!speed.started) speed.started = Date.now();
  let remaining = speedDuration;
  document.getElementById("start-speed").textContent = "Test trwa";
  setText("speed-action-hint", "Pisz spokojnie — liczy się także dokładność");
  speedTimer = setInterval(() => {
    remaining--;
    setText("speed-timer", formatTime(remaining));
    renderSpeed();
    if (remaining <= 0) finishSpeed();
  }, 1000);
}

function finishSpeed() {
  clearInterval(speedTimer);
  speedTimer = null;
  speed.ended = true;
  const metrics = sessionMetrics(speed);
  if (!speed.index) metrics.accuracy = 0;
  if (speed.attempts) {
    recordSession(Core.makeSessionRecord({
      kind: "speed-test",
      label: `Test szybkości · ${speedDuration} s`,
      startedAt: new Date(speed.started || Date.now()).toISOString(),
      durationSeconds: speedDuration,
      typedChars: speed.attempts,
      correctChars: speed.correct,
      attempts: speed.attempts,
      errors: speed.incorrectKeystrokes,
      corrections: speed.corrections,
      accuracy: metrics.accuracy,
      wpm: metrics.wpm,
      cpm: metrics.cpm,
      trace: speed.trace
    }), speedDuration);
  }
  saveProgress();
  setText("speed-result-wpm", metrics.wpm);
  setText("speed-result-accuracy", `${metrics.accuracy}%`);
  setText("speed-result-chars", speed.index);
  setText("speed-result-title", speedResultTitle(metrics, speed.index));
  setText("speed-result-copy", speedResultCopy(metrics, speed.index));
  document.querySelector(".speed-main").classList.add("finished");
  document.getElementById("start-speed").textContent = "Nowa próba";
  setText("speed-action-hint", "Kliknij, aby przygotować nowy tekst");
  renderProgress();
  renderMotivation(metrics.accuracy < 88 ? "recover" : metrics.accuracy >= 95 ? "streak" : "finish");
  showToast(`Test zakończony: ${metrics.wpm} WPM, dokładność ${metrics.accuracy}%`);
}

function speedResultTitle(metrics, chars) {
  const audience = progress.profile.audience || "adult";
  if (audience === "child-young") {
    if (!chars) return "Klawik czeka na pierwsze znaki";
    if (metrics.accuracy >= 95) return "Supercelnie! 🌟";
    if (metrics.wpm >= 25) return "Ale szybkie palce! 🚀";
    return "Pierwsza misja wykonana!";
  }
  if (audience === "child-older") {
    if (!chars) return "Czas rozpocząć wyzwanie";
    if (metrics.accuracy >= 95) return "Precyzja mistrzowska! 🏆";
    if (metrics.wpm >= 30) return "Świetny klawiaturowy sprint!";
    return "Dobry start. Kolejny rekord czeka!";
  }
  if (audience === "teen") {
    if (!chars) return "Rekord jeszcze czeka";
    if (metrics.accuracy >= 95) return "Bardzo czysty wynik";
    if (metrics.wpm >= 35) return "Dobre tempo. Jest flow";
    return "Solidny punkt startowy";
  }
  if (!chars) return "Czekamy na pierwsze znaki";
  if (metrics.accuracy >= 96 && metrics.wpm >= 45) return "Świetne tempo i precyzja";
  if (metrics.accuracy >= 94) return "Bardzo dobra dokładność";
  if (metrics.wpm >= 35) return "Dobre tempo";
  return "Dobry początek";
}

function speedResultCopy(metrics, chars) {
  const audience = progress.profile.audience || "adult";
  if (audience === "child-young") {
    if (!chars) return "W kolejnej próbie zacznij pisać, gdy tylko licznik ruszy.";
    if (metrics.accuracy < 90) return "Zwolnij troszkę. Celne znaki dają najwięcej klawiaturowej mocy!";
    return "Klawik bije brawo! Spróbuj jeszcze raz i utrzymaj swoją serię.";
  }
  if (audience === "child-older") {
    if (metrics.accuracy < 90) return "Następnym razem postaw na celność. Szybkość dogoni Cię sama.";
    return "Świetna próba. Teraz spróbuj poprawić własny wynik, nie tracąc dokładności.";
  }
  if (audience === "teen") {
    if (metrics.accuracy < 90) return "Zwolnij minimalnie i wyczyść błędy. Wynik szybko pójdzie w górę.";
    return "Dobry wynik. Kolejna próba może być szybsza, jeśli utrzymasz ten sam flow.";
  }
  if (!chars) return "W kolejnej próbie zacznij pisać od razu po uruchomieniu licznika.";
  if (metrics.accuracy < 90) return "Zwolnij odrobinę w kolejnej próbie. Dokładność szybko przełoży się na większe tempo.";
  if (metrics.accuracy < 96) return "Rytm jest dobry. Skup się na najtrudniejszych znakach, aby ograniczyć drobne błędy.";
  return "Palce pracują bardzo pewnie. Utrzymaj ten rytm i spróbuj pobić wynik w kolejnej próbie.";
}

const gameLevelNames = ["Rząd podstawowy", "Obie dłonie", "Górny rząd", "Cała klawiatura", "Szybkie pary", "Refleks", "Płynność", "Turbo", "Ekspert", "Mistrz"];
const keyboardLetters = rows.flat().filter(([, code]) => /^Key/.test(code)).map(([label]) => label.toLowerCase()).join("");
const gameLevelSets = [
  localizedDrill(["KeyA","KeyS","KeyD","KeyF","KeyJ","KeyK","KeyL"]).replaceAll(" ", ""),
  localizedDrill(["KeyA","KeyS","KeyD","KeyF","KeyG","KeyH","KeyJ","KeyK","KeyL"]).replaceAll(" ", ""),
  rows[1].filter(([, code]) => /^Key/.test(code)).map(([label]) => label.toLowerCase()).join(""),
  keyboardLetters
];
const arcadeWords = ["las", "dom", "rytm", "klasa", "palce", "tempo", "ekran", "nauka", "klawisz", "dokładność", "spokojnie", "mistrz"];
const arcadePhrases = [
  "piszę bez patrzenia", "palce wracają na bazę", "dokładność buduje tempo",
  "spokojny rytm daje pewność", "każdy klawisz ma swój palec", "trening czyni mistrza"
];
const accentChars = { pl: "ąćęłńóśźż", en: "aeiou", de: "äöüß", fr: "àâçéèêëîïôùûüÿœ", es: "áéíñóúü", it: "àèéìòù" };
const polishChars = accentChars[I18n.language] || accentChars.en;
const arcadeModes = [
  { id: "rain", number: 1, title: "Deszcz liter", short: "Refleks i palce", color: "#64b5f6", description: "Naciśnij literę, zanim jej kafelek przekroczy czerwoną linię.", intro: "Łap litery palcami", instruction: "Zaczynamy bardzo wolno. Gra dopasuje tempo do Twojej szybkości i dokładności.", type: "falling" },
  { id: "balloons", number: 2, title: "Baloniki liter", short: "Celność pod presją", color: "#ff91c8", description: "Przebijaj unoszące się litery, zanim odlecą ponad linię.", intro: "Nie pozwól im odlecieć", instruction: "Najbliższy górnej linii balonik pulsuje. Wciśnij jego literę właściwym palcem.", type: "falling" },
  { id: "race", number: 3, title: "Wyścig słów", short: "Płynne frazy", color: "#62dbb5", description: "Pisz frazy bez zatrzymywania, aby przesuwać znacznik do mety.", intro: "Dojedź do mety", instruction: "Każdy poprawny znak przesuwa Cię naprzód. Błędy kosztują życie.", type: "target" },
  { id: "builder", number: 4, title: "Budowniczy słów", short: "Łączenie liter", color: "#f5c96a", description: "Buduj kolejne słowa znak po znaku i utrzymuj serię.", intro: "Zbuduj słowo", instruction: "Pisz podświetlane litery po kolei. Co trzy słowa wejdziesz na wyższy poziom.", type: "target" },
  { id: "memory", number: 5, title: "Pamięć palców", short: "Pamięć mięśniowa", color: "#9d91ff", description: "Zapamiętaj krótką sekwencję, a potem odtwórz ją bez podpowiedzi.", intro: "Zapamiętaj i odtwórz", instruction: "Sekwencja za chwilę zniknie. Wtedy wpisz ją z pamięci.", type: "target" },
  { id: "accents", number: 6, title: "Polskie znaki", short: "Ą Ć Ę Ł Ń Ó Ś Ź Ż", color: "#ff7a68", description: "Trenuj polskie znaki i skróty potrzebne do ich wpisywania.", intro: "Oswój polskie znaki", instruction: "Wpisuj wskazane znaki. Na Windows używaj prawego Alt, a na macOS klawisza Option.", type: "target" },
  { id: "rhythm", number: 7, title: "Rytm klawiatury", short: "Równe tempo", color: "#e8ff47", description: "Utrzymuj serię i wpisuj znaki w pulsującym rytmie.", intro: "Złap równy rytm", instruction: "Nie śpiesz się. Pisz kolejne znaki zgodnie z pulsem planszy.", type: "target", duration: 35 },
  { id: "marathon", number: 8, title: "Mistrzowski maraton", short: "Wszystkie umiejętności", color: "#ff36c8", description: "Finałowa próba łączy litery, słowa, polskie znaki i presję czasu.", intro: "Pokaż pełną kontrolę", instruction: "Masz 45 sekund i trzy życia. Pisz dokładnie, aby zdobyć jak najwięcej punktów.", type: "target", duration: 45 }
];
I18n.localizeData([gameLevelNames, arcadeWords, arcadePhrases, arcadeModes]);
const accentMode = arcadeModes.find(mode => mode.id === "accents");
if (accentMode) {
  accentMode.title = specialCharacterContent[I18n.language]?.title || accentMode.title;
  accentMode.short = polishChars.toUpperCase().split("").join(" ");
  const accentGameCopy = {
    pl: ["Trenuj polskie znaki i skróty potrzebne do ich wpisywania.", "Oswój polskie znaki", "Wpisuj wskazane znaki. Na Windows używaj prawego Alt, a na macOS klawisza Option."],
    en: ["Practise punctuation and special symbols used in everyday writing.", "Master special characters", "Type the displayed character using the modifier shown on your operating system."],
    de: ["Trainiere Umlaute, ß und weitere deutsche Sonderzeichen.", "Beherrsche deutsche Sonderzeichen", "Tippe das angezeigte Zeichen auf der deutschen QWERTZ-Tastatur."],
    fr: ["Entraînez les accents, la cédille et les caractères français.", "Maîtrisez les accents français", "Tapez le caractère indiqué sur le clavier AZERTY français."],
    es: ["Practica las tildes, la eñe y los caracteres españoles.", "Domina los acentos y la eñe", "Escribe el carácter indicado en el teclado español."],
    it: ["Allenati con gli accenti e i caratteri italiani.", "Impara gli accenti italiani", "Digita il carattere indicato sulla tastiera italiana."]
  }[I18n.language] || [];
  I18n.protect(accentGameCopy);
  [accentMode.description, accentMode.intro, accentMode.instruction] = accentGameCopy;
}

function currentGameMode() {
  return arcadeModes.find(mode => mode.id === activeGameMode) || arcadeModes[0];
}

function freshGameState(running = true) {
  return {
    running, mode: activeGameMode, score: 0, lives: 3, level: 1, levelHits: 0, hits: 0, misses: 0,
    combo: 0, bestCombo: 0, pace: .32, targetPace: .32, items: [], activeTarget: null, lastSpawn: 0, lastFrame: 0,
    raf: null, timer: null, roundTimer: null, memoryTimer: null, target: "", index: 0, rounds: 0,
    timeLeft: 0, memoryVisible: false, started: running ? Date.now() : 0
  };
}

function renderGameLibrary() {
  document.getElementById("game-library").innerHTML = arcadeModes.map(mode => `
    <button class="game-mode-card ${mode.id === activeGameMode ? "active" : ""}" data-game-mode="${mode.id}" style="--mode-color:${mode.color}">
      <b>${mode.number}</b><span><strong>${mode.title}</strong><small>${mode.short}</small></span>
    </button>`).join("");
}

function selectGameMode(modeId, announce = true) {
  const mode = arcadeModes.find(item => item.id === modeId) || arcadeModes[0];
  stopCurrentGame();
  cleanGameStage();
  activeGameMode = mode.id;
  localStorage.setItem("mok-game-mode", mode.id);
  game = freshGameState(false);
  document.getElementById("game-stage").dataset.mode = mode.id;
  setText("game-title", mode.title);
  setText("game-description", mode.description);
  setText("game-hint-label", mode.type === "falling" ? "Najbliższa litera" : "Następny znak");
  document.querySelectorAll("[data-game-mode]").forEach(button => button.classList.toggle("active", button.dataset.gameMode === mode.id));
  const overlay = document.getElementById("game-overlay");
  overlay.classList.remove("hidden");
  overlay.querySelector(".game-kicker").textContent = `GRA ${mode.number}`;
  overlay.querySelector("h2").textContent = mode.intro;
  overlay.querySelector("p").textContent = mode.instruction;
  document.getElementById("start-game").textContent = "Rozpocznij grę";
  document.getElementById("arcade-target").innerHTML = "";
  setText("arcade-helper", mode.type === "target" ? mode.instruction : "");
  setText("game-finger", "Czekam na start");
  highlightExpected("");
  highlightFinger("");
  updateGameHud();
  if (announce) showToast(`Wybrano: ${mode.title}`);
}

function stopCurrentGame() {
  if (!game) return;
  game.running = false;
  cancelAnimationFrame(game.raf);
  clearInterval(game.timer);
  clearTimeout(game.roundTimer);
  clearTimeout(game.memoryTimer);
}

function cleanGameStage() {
  document.querySelectorAll("#game-stage .fall-key, #game-stage .mistake-bubble").forEach(item => item.remove());
}

function startGame() {
  stopCurrentGame();
  cleanGameStage();
  game = freshGameState(true);
  game.lastSpawn = performance.now() - 1700;
  document.getElementById("game-overlay").classList.add("hidden");
  document.getElementById("start-game").textContent = "Zagraj ponownie";
  updateGameHud();
  renderMotivation("ready");
  if (currentGameMode().type === "falling") game.raf = requestAnimationFrame(gameLoop);
  else startArcadeMode();
}

function gameLoop(now) {
  if (!game.running) return;
  const mode = currentGameMode();
  const stage = document.getElementById("game-stage");
  const frameScale = game.lastFrame ? Math.min(2, (now - game.lastFrame) / 16.67) : 1;
  game.lastFrame = now;
  game.pace += (game.targetPace - game.pace) * .025 * frameScale;
  const interval = Math.max(480, 3300 - game.pace * 1000 - game.level * 40);
  if (now - game.lastSpawn > interval) {
    spawnLetter(stage);
    game.lastSpawn = now;
  }
  const lineY = stage.clientHeight - 66;
  game.items.slice().forEach(item => {
    item.y += item.speed * game.pace * frameScale * item.direction;
    const progressToLine = mode.id === "balloons" ? (lineY - item.y) / Math.max(1, lineY) : item.y / Math.max(1, lineY);
    const growth = 1 + Math.min(.38, Math.max(0, progressToLine) * .38) + (item === game.activeTarget ? .12 : 0);
    item.el.style.transform = `translateY(${item.y}px) rotate(${Math.sin(item.y / 35) * 3}deg) scale(${growth})`;
    if ((mode.id === "balloons" && item.y <= 76) || (mode.id !== "balloons" && item.y + 56 >= lineY)) missLetter(item);
  });
  updateGameTarget();
  updateSpeedometer();
  game.raf = requestAnimationFrame(gameLoop);
}

function spawnLetter(stage) {
  const mode = currentGameMode();
  const chars = gameLevelSets[Math.min(gameLevelSets.length - 1, Math.floor((game.level - 1) / 2))];
  const char = chars[Math.floor(Math.random() * chars.length)];
  const group = fingerFor(char);
  const el = document.createElement("div");
  const balloon = mode.id === "balloons";
  el.className = `fall-key${balloon ? " balloon-key" : ""}`;
  if (balloon) {
    el.innerHTML = `<span class="balloon-letter">${char.toUpperCase()}</span><i class="balloon-shine"></i><i class="balloon-string"></i>`;
  } else {
    el.textContent = char.toUpperCase();
  }
  const startX = stage.clientWidth > 760 ? 360 : 20;
  el.style.left = `${startX + Math.random() * Math.max(10, stage.clientWidth - startX - (balloon ? 96 : 76))}px`;
  el.style.top = "4px";
  el.style.setProperty("--fall-color", group.color);
  stage.appendChild(el);
  game.items.push({ char, el, y: balloon ? stage.clientHeight - 120 : 0, speed: 1.05 + Math.random() * .2, direction: balloon ? -1 : 1 });
}

function hitGameLetter(key) {
  if (!game.running || key.length !== 1) return;
  const matches = game.items.filter(item => item.char === key.toLowerCase()).sort((a, b) => b.y - a.y);
  if (!matches.length) {
    game.misses++;
    game.combo = 0;
    game.targetPace = Math.max(.28, game.targetPace - .16);
    showMistakeBubble(key);
    feedbackSound("wrong");
    updateGameHud();
    renderMotivation("recover");
    return;
  }
  const item = matches[0];
  const stage = document.getElementById("game-stage");
  const reaction = Math.max(0, 1 - item.y / Math.max(1, stage.clientHeight - 120));
  recordKeyResult(item.char, true);
  game.hits++;
  game.levelHits++;
  game.combo++;
  game.bestCombo = Math.max(game.bestCombo, game.combo);
  game.score += 10 + game.level * 2 + Math.min(10, game.combo);
  game.targetPace = Math.min(2.35, game.targetPace + .025 + reaction * .035 + Math.min(.025, game.combo * .002));
  removeGameItem(item, "hit");
  if (game.levelHits >= 10 && game.level < 10) levelUpGame();
  feedbackSound("correct");
  updateGameHud();
  renderMotivation(game.combo >= 10 ? "streak" : "progress");
}

function missLetter(item) {
  recordKeyResult(item.char, false);
  game.lives--;
  game.misses++;
  game.combo = 0;
  game.targetPace = Math.max(.28, game.targetPace - .22);
  removeGameItem(item, "missed");
  updateGameHud();
  feedbackSound("wrong");
  renderMotivation("recover");
  if (game.lives <= 0) endGame();
}

function removeGameItem(item, cls) {
  game.items = game.items.filter(other => other !== item);
  if (game.activeTarget === item) game.activeTarget = null;
  item.el.classList.add(cls);
  setTimeout(() => item.el.remove(), 260);
}

function updateGameTarget() {
  const nextTarget = game.items.slice().sort((a, b) => currentGameMode().id === "balloons" ? a.y - b.y : b.y - a.y)[0] || null;
  if (nextTarget === game.activeTarget) return;
  game.items.forEach(item => item.el.classList.toggle("urgent", item === nextTarget));
  game.activeTarget = nextTarget;
  if (!nextTarget) {
    setText("game-finger", "Czekam na literę");
    highlightExpected("");
    highlightFinger("");
    return;
  }
  setText("game-finger", `${nextTarget.char.toUpperCase()} · ${fingerNameFor(nextTarget.char)}`);
  highlightExpected(nextTarget.char);
  highlightFinger(nextTarget.char);
}

function startArcadeMode() {
  const mode = currentGameMode();
  game.timeLeft = mode.duration || 0;
  prepareArcadeRound();
  updateGameHud();
  if (mode.duration) {
    game.timer = setInterval(() => {
      if (!game.running) return;
      game.timeLeft--;
      renderArcadeChallenge();
      updateGameHud();
      if (game.timeLeft <= 0) endGame();
    }, 1000);
  }
}

function prepareArcadeRound() {
  if (!game.running) return;
  const mode = currentGameMode();
  game.index = 0;
  game.memoryVisible = mode.id === "memory";
  if (mode.id === "race") game.target = arcadePhrases[Math.floor(Math.random() * arcadePhrases.length)];
  else if (mode.id === "builder") game.target = arcadeWords[Math.floor(Math.random() * arcadeWords.length)];
  else if (mode.id === "memory") {
    const chars = gameLevelSets[Math.min(3, Math.floor((game.level - 1) / 2))];
    game.target = Array.from({ length: Math.min(9, 3 + game.level) }, () => chars[Math.floor(Math.random() * chars.length)]).join("");
  } else if (mode.id === "accents") {
    game.target = Array.from({ length: Math.min(12, 5 + game.level) }, () => polishChars[Math.floor(Math.random() * polishChars.length)]).join("");
  } else if (mode.id === "rhythm") {
    const chars = gameLevelSets[Math.min(3, Math.floor((game.level - 1) / 2))];
    game.target = Array.from({ length: 12 }, () => chars[Math.floor(Math.random() * chars.length)]).join("");
  } else {
    game.target = `${arcadePhrases[Math.floor(Math.random() * arcadePhrases.length)]} ${polishChars[Math.floor(Math.random() * polishChars.length)]}`;
  }
  renderArcadeChallenge();
  if (mode.id === "memory") {
    game.memoryTimer = setTimeout(() => {
      game.memoryVisible = false;
      renderArcadeChallenge();
    }, Math.max(950, 1900 - game.level * 90));
  }
}

function renderArcadeChallenge() {
  const mode = currentGameMode();
  const target = document.getElementById("arcade-target");
  target.className = `arcade-target ${mode.id}-style${mode.id === "memory" && !game.memoryVisible ? " memory-hidden" : ""}`;
  target.innerHTML = [...game.target].map((char, index) => {
    const cls = index < game.index ? "done" : index === game.index ? "current" : "";
    return `<span class="arcade-char ${cls}">${char === " " ? "&nbsp;" : escapeHtml(char)}</span>`;
  }).join("");
  setText("arcade-kicker", mode.id === "memory" && game.memoryVisible ? "ZAPAMIĘTAJ SEKWENCJĘ" : mode.id === "race" ? "WYŚCIG DO METY" : mode.duration ? `${game.timeLeft} SEKUND` : `RUNDA ${game.rounds + 1}`);
  const helper = mode.id === "memory"
    ? game.memoryVisible ? "Patrz uważnie. Za chwilę sekwencja zniknie." : "Teraz wpisz całą sekwencję z pamięci."
    : mode.id === "accents" ? platformDetails[progress.profile.platform] || "Wybierz system w profilu treningowym, aby zobaczyć właściwy skrót."
    : mode.id === "rhythm" ? "Utrzymaj równy rytm i nie przerywaj serii."
    : mode.id === "marathon" ? "Litery, słowa i polskie znaki w jednej próbie."
    : mode.instruction;
  setText("arcade-helper", helper);
  document.getElementById("arcade-runner").style.setProperty("--runner", `${game.target.length ? game.index / game.target.length * 100 : 0}%`);
  const next = game.target[game.index] || "";
  const hideHint = mode.id === "memory";
  setText("game-finger", next && !hideHint ? `${next === " " ? "SPACJA" : next.toUpperCase()} · ${fingerNameFor(next)}` : hideHint ? "Zaufaj pamięci palców" : "Nowa runda");
  highlightExpected(hideHint ? "" : next);
  highlightFinger(hideHint ? "" : next);
}

function handleArcadeKey(key) {
  if (!game.running || key.length !== 1 || game.memoryVisible) return;
  const expected = game.target[game.index];
  const correct = key.toLocaleLowerCase(I18n.locale) === expected.toLocaleLowerCase(I18n.locale);
  if (!correct) {
    recordKeyResult(expected, false);
    game.misses++;
    game.combo = 0;
    game.lives--;
    game.targetPace = Math.max(.28, game.targetPace - .12);
    showMistakeBubble(key);
    feedbackSound("wrong");
    updateGameHud();
    renderMotivation("recover");
    if (game.lives <= 0) endGame();
    return;
  }
  recordKeyResult(expected, true);
  game.index++;
  game.hits++;
  game.levelHits++;
  game.combo++;
  game.bestCombo = Math.max(game.bestCombo, game.combo);
  game.score += 8 + game.level * 2 + Math.min(12, game.combo);
  game.targetPace = Math.min(2.35, game.targetPace + .035);
  game.pace += (game.targetPace - game.pace) * .35;
  feedbackSound("correct");
  if (game.index >= game.target.length) completeArcadeRound();
  else renderArcadeChallenge();
  updateGameHud();
  renderMotivation(game.combo >= 10 ? "streak" : "progress");
}

function completeArcadeRound() {
  game.rounds++;
  game.score += 30 + game.level * 8;
  if (game.rounds % 3 === 0 && game.level < 10) levelUpGame();
  setText("arcade-helper", "Runda ukończona. Przygotuj palce na kolejny cel.");
  tone(720, .07);
  game.roundTimer = setTimeout(prepareArcadeRound, 450);
}

function levelUpGame() {
  game.level++;
  game.levelHits = 0;
  game.targetPace = Math.max(game.targetPace, .32 + (game.level - 1) * .13);
  const banner = document.getElementById("level-up-banner");
  banner.querySelector("strong").textContent = game.level;
  banner.querySelector("small").textContent = game.level >= 8 ? "Tryb mistrzowski!" : "Przyspieszamy!";
  banner.classList.add("show");
  clearTimeout(levelUpGame.timer);
  levelUpGame.timer = setTimeout(() => banner.classList.remove("show"), 1100);
  tone(720, .07);
  setTimeout(() => tone(900, .1), 80);
}

function showMistakeBubble(key) {
  const stage = document.getElementById("game-stage");
  const bubble = document.createElement("div");
  bubble.className = "mistake-bubble";
  bubble.textContent = key.toUpperCase();
  bubble.style.setProperty("--bubble-left", `${20 + Math.random() * 60}%`);
  stage.appendChild(bubble);
  const speedometer = document.querySelector(".speedometer");
  speedometer.classList.remove("braking");
  void speedometer.offsetWidth;
  speedometer.classList.add("braking");
  setTimeout(() => bubble.remove(), 620);
}

function endGame() {
  if (!game.running) return;
  const endedAt = Date.now();
  stopCurrentGame();
  const mode = currentGameMode();
  const overlay = document.getElementById("game-overlay");
  overlay.classList.remove("hidden");
  overlay.querySelector(".game-kicker").textContent = "KONIEC GRY";
  const audience = progress.profile.audience || "adult";
  overlay.querySelector("h2").textContent = audience === "child-young" ? `${game.score} punktów! 🎉` : audience === "child-older" ? `${game.score} punktów! 🏆` : `${game.score} punktów`;
  overlay.querySelector("p").textContent = audience === "child-young"
    ? `Brawo! Klawik naliczył ${game.hits} poprawnych znaków i serię ${game.bestCombo}. Ruszamy na kolejną misję?`
    : audience === "child-older"
      ? `${mode.title}: zdobyty poziom ${game.level}, ${game.hits} celnych znaków i seria ${game.bestCombo}. Spróbujesz pobić wynik?`
      : `${mode.title}: poziom ${game.level}, ${game.hits} poprawnych znaków i najlepsza seria ${game.bestCombo}. Jeszcze jedna próba?`;
  document.getElementById("start-game").textContent = "Zagraj ponownie";
  const accuracy = game.hits + game.misses ? Math.round(game.hits / (game.hits + game.misses) * 100) : 0;
  const durationSeconds = game.started ? Math.max(1, Math.round((endedAt - game.started) / 1000)) : 0;
  recordSession(Core.makeSessionRecord({
    kind: "game",
    label: `Gra: ${mode.title}`,
    startedAt: game.started ? new Date(game.started).toISOString() : null,
    endedAt,
    durationSeconds,
    typedChars: game.hits + game.misses,
    correctChars: game.hits,
    attempts: game.hits + game.misses,
    errors: game.misses,
    accuracy,
    score: game.score,
    level: game.level
  }), durationSeconds);
  saveProgress();
  renderProgress();
  renderMotivation(game.bestCombo >= 10 ? "streak" : game.misses > game.hits / 2 ? "recover" : "finish");
}

function updateGameHud() {
  const mode = currentGameMode();
  setText("game-score", game.score);
  setText("game-level", game.level);
  setText("game-level-stage", game.level);
  setText("game-combo", game.combo);
  setText("game-lives", game.lives);
  setText("game-level-copy", mode.type === "falling" ? gameLevelNames[game.level - 1] : mode.short);
  const levelHits = mode.type === "falling" ? Math.min(10, game.levelHits) : game.target.length ? game.index : 0;
  const goal = mode.type === "falling" ? 10 : Math.max(1, game.target.length);
  setText("game-level-hits", mode.duration ? `${game.timeLeft} s · ${game.rounds} rund` : game.level === 10 ? "Poziom mistrzowski" : `${levelHits} / ${goal} znaków`);
  document.getElementById("game-level-progress").style.width = `${Math.min(100, levelHits / goal * 100)}%`;
  updateSpeedometer();
}

function updateSpeedometer() {
  const percent = Math.max(0, Math.min(100, (game.pace - .28) / (2.35 - .28) * 100));
  document.getElementById("speedometer-needle").style.setProperty("--speed-angle", `${-82 + percent * 164}deg`);
  setText("game-speed", `${game.pace.toFixed(1)}×`);
  setText("game-speed-name", percent < 18 ? "Rozgrzewka" : percent < 40 ? "Spokojnie" : percent < 65 ? "Dobre tempo" : percent < 85 ? "Szybko" : "Turbo");
}

function recordSession(session, activitySeconds = 0) {
  progress.sessions.push(session);
  progress.totalChars = (progress.totalChars || 0) + session.typedChars;
  progress.totalCorrectChars = (progress.totalCorrectChars || 0) + session.correctChars;
  Core.recordActivity(progress, activitySeconds);
  progress.bestWpm = Core.summarizeSessions(progress.sessions).bestWpm;
}

function recordKeyResult(char, correct) {
  const key = canonicalChar(char).normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace("ł", "l");
  if (!/^[a-z]$/.test(key)) return;
  const bucket = correct ? progress.keyHits : progress.keyMisses;
  bucket[key] = (bucket[key] || 0) + 1;
  Core.recordReviewResult(progress, key, correct);
}

function recordTechniqueInput(session, expected, pressed, correct, now = performance.now()) {
  const reactionMs = session.promptAt ? now - session.promptAt : 0;
  const intervalMs = session.lastKeyAt ? now - session.lastKeyAt : 0;
  if (reactionMs >= 40 && reactionMs <= 5000) session.reactionTimes.push(reactionMs);
  if (intervalMs >= 40 && intervalMs <= 3000) session.intervals.push(intervalMs);
  session.reactionTimes = session.reactionTimes.slice(-120);
  session.intervals = session.intervals.slice(-120);
  session.lastKeyAt = now;
  session.promptAt = now;
  progress.technique = Core.recordTechniqueEvent(progress.technique, { expected: canonicalChar(expected), pressed: canonicalChar(pressed), correct, reactionMs, intervalMs });
  if (session.attempts % 10 === 0) saveProgress();
}

function renderProgress() {
  const sessions = progress.sessions || [];
  const summary = Core.summarizeSessions(sessions);
  const streak = Core.streakSummary(progress.activityDays);
  const goal = goalDetails[progress.profile.goal] || goalDetails.start;
  const xp = progress.completed.length * 120 + Math.floor(progress.totalChars / 10);
  const level = Math.floor(xp / 500) + 1;
  setText("profile-level", level);
  setText("profile-xp", `${xp} XP`);
  setText("best-wpm", summary.bestWpm);
  setText("completed-lessons", progress.completed.length);
  setText("total-chars", (progress.totalCorrectChars || 0).toLocaleString(I18n.locale));
  setText("avg-accuracy", summary.accuracy);
  setText("total-minutes", Math.round(progress.totalSeconds / 60));
  setText("total-sessions", summary.totalSessions);
  setText("longest-streak", streak.longest);
  setText("progress-goal-title", goal.title);
  document.getElementById("xp-bar").style.width = `${xp % 500 / 5}%`;
  document.getElementById("progress-message").textContent = `${goal.guidance} ${progress.completed.length
    ? runtimeCopy.completed(progress.completed.length, lessons.length)
    : runtimeCopy.firstLesson}`;
  updateRewards();
  renderChart(summary.typingSessions);
  renderMastery();
  renderSessionHistory(sessions);
  renderProfile();
  renderTrainer();
  renderStudio();
}

function renderChart(sessions) {
  const chart = document.getElementById("history-chart");
  const typingSessions = sessions.filter(Core.isQualifiedWpmSession);
  if (!typingSessions.length) {
    chart.innerHTML = `<span class="empty-chart">Pierwszy wiarygodny wykres pojawi się po ukończeniu testu szybkości z dokładnością co najmniej 85%.</span>`;
    return;
  }
  const visible = typingSessions.slice(-10);
  const max = Math.max(40, ...visible.map(session => session.wpm));
  chart.innerHTML = visible.map((session, index) => `<div class="chart-col" title="${escapeHtml(session.label)} · ${session.accuracy}% dokładności"><i class="chart-bar" data-value="${session.wpm}" style="height:${Math.max(4, session.wpm / max * 100)}%"></i><small>${index + 1}</small></div>`).join("");
}

function renderSessionHistory(sessions) {
  setText("history-count", `${sessions.length} ${sessions.length === 1 ? runtimeCopy.session : runtimeCopy.sessions}`);
  const history = document.getElementById("session-history");
  if (!sessions.length) {
    history.innerHTML = `<span class="empty-chart">Historia pojawi się po pierwszym ukończonym treningu.</span>`;
    return;
  }
  history.innerHTML = [...sessions].reverse().map(session => {
    const primary = session.kind === "game"
      ? `${session.score || 0} pkt`
      : session.kind === "tutorial"
        ? "Etap"
        : session.durationSeconds && session.wpm !== null && Number.isFinite(Number(session.wpm))
          ? `${session.wpm} WPM`
          : "Archiwum";
    const date = session.endedAt ? new Intl.DateTimeFormat(I18n.locale, { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" }).format(new Date(session.endedAt)) : "Starsza sesja";
    return `<div class="session-row">
      <div><strong>${escapeHtml(session.label)}</strong><small>${date}</small></div>
      <span class="session-metric"><b>${primary}</b><span>wynik</span></span>
      <span class="session-metric session-accuracy"><b>${session.accuracy}%</b><span>dokładność</span></span>
      <span class="session-metric session-duration"><b>${formatDuration(session.durationSeconds)}</b><span>czas</span></span>
    </div>`;
  }).join("");
}

function renderMastery() {
  const chars = "qwertyuiopasdfghjklzxcvbnm";
  document.getElementById("mastery-grid").innerHTML = [...chars].map(char => {
    const hits = progress.keyHits[char] || 0;
    const misses = progress.keyMisses[char] || 0;
    const confidence = hits ? Math.max(8, Math.round(hits / (hits + misses) * Math.min(100, hits * 5))) : 0;
    return `<span class="mastery-key" style="--mastery:${confidence}%">${displayKey(char)}</span>`;
  }).join("");
}

function renderProfile() {
  const profile = progress.profile;
  const goal = goalDetails[profile.goal] || goalDetails.start;
  const platform = platformDetails[profile.platform] || "Wybierz system, aby otrzymywać właściwe wskazówki dla znaków specjalnych.";
  const audience = audienceProfile();
  const audienceSelect = document.getElementById("profile-audience");
  const platformSelect = document.getElementById("profile-platform");
  const goalSelect = document.getElementById("profile-goal");
  const dailySelect = document.getElementById("profile-daily-goal");
  const languageSelect = document.getElementById("profile-language");
  const keyboardLayoutSelect = document.getElementById("profile-keyboard-layout");
  const textSizeSelect = document.getElementById("profile-text-size");
  if (audienceSelect) audienceSelect.value = profile.audience || "adult";
  if (platformSelect) platformSelect.value = profile.platform || "windows";
  if (goalSelect) goalSelect.value = profile.goal || "start";
  if (dailySelect) dailySelect.value = String(profile.dailyGoalMinutes || 10);
  if (languageSelect) languageSelect.value = I18n.language;
  if (keyboardLayoutSelect) keyboardLayoutSelect.value = I18n.layout;
  if (textSizeSelect) textSizeSelect.value = largeTextOn ? "large" : "standard";
  setText("profile-guidance", `${audience.name} dopasowuje motywatory i język aplikacji do wybranej grupy wiekowej. ${goal.guidance} ${platform}`);
  setText("daily-goal-minutes", profile.dailyGoalMinutes || 10);
  applyAudienceMode();
  if (currentLesson === 6) renderLessonTheory();
}

function saveProfile(platform, goal, dailyGoalMinutes, audience = "adult") {
  const previousAudience = progress.profile.audience || "adult";
  progress.profile = {
    platform,
    goal,
    audience,
    language: I18n.language,
    keyboardLayout: I18n.layout,
    dailyGoalMinutes: Number(dailyGoalMinutes) || 10,
    configured: true
  };
  if (audience !== previousAudience) {
    if (audience === "child-young") applyTheme("kid-candy");
    else if (audience === "child-older" || audience === "teen") applyTheme("kid-space");
    else if (["kid-candy", "kid-space"].includes(activeTheme)) applyTheme("dark");
  }
  saveProgress();
  renderProfile();
  renderProgress();
}

function openProfileModal() {
  const modal = document.getElementById("profile-modal");
  document.getElementById("onboarding-audience").value = progress.profile.audience || "adult";
  document.getElementById("onboarding-platform").value = progress.profile.platform || "windows";
  document.getElementById("onboarding-goal").value = progress.profile.goal || "start";
  document.getElementById("onboarding-daily-goal").value = String(progress.profile.dailyGoalMinutes || 10);
  document.getElementById("onboarding-language").value = I18n.language;
  document.getElementById("onboarding-keyboard-layout").value = I18n.layout;
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.getElementById("onboarding-audience").focus();
}

function closeProfileModal() {
  const modal = document.getElementById("profile-modal");
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
}

function highlightExpected(char) {
  document.querySelectorAll(".key.expected").forEach(key => key.classList.remove("expected"));
  document.querySelectorAll(".key-row.target-row").forEach(row => {
    row.classList.remove("target-row");
    row.removeAttribute("data-row-direction");
  });
  const code = codeForChar(char);
  const direction = I18n.directionForChar(char);
  if (code) document.querySelectorAll(`[data-code="${code}"]`).forEach(key => {
    key.classList.add("expected");
    const row = key.closest(".key-row");
    if (row && direction) {
      row.classList.add("target-row");
      row.dataset.rowDirection = direction;
    }
  });
}

function highlightFinger(char) {
  document.querySelectorAll(".finger.active, .finger[data-direction]").forEach(finger => {
    finger.classList.remove("active");
    finger.style.removeProperty("--finger-color");
    finger.removeAttribute("data-direction");
    finger.removeAttribute("title");
  });
  document.querySelectorAll(".hands[data-movement]").forEach(hands => {
    hands.removeAttribute("data-movement");
    hands.removeAttribute("data-movement-copy");
  });
  if (!char) return;
  const group = fingerFor(char.toLowerCase());
  const direction = I18n.directionForChar(char);
  document.querySelectorAll(".hands").forEach(hands => {
    if (direction) {
      hands.dataset.movement = direction;
      hands.dataset.movementCopy = direction === "up"
        ? "GÓRNY RZĄD · sięgnij tylko wskazanym palcem"
        : "DOLNY RZĄD · sięgnij tylko wskazanym palcem";
    }
  });
  const indexMap = [
    [".left-hand .pinky"], [".left-hand .ring"], [".left-hand .middle"],
    [".left-hand .index", ".right-hand .index"], [".right-hand .middle"], [".right-hand .ring"], [".right-hand .pinky"], [".left-hand .thumb", ".right-hand .thumb"]
  ];
  const idx = fingerGroups.indexOf(group);
  let selectors = indexMap[idx] || [];
  if (idx === 3) {
    const code = I18n.codeForChar(char);
    selectors = ["Digit4","Digit5","KeyR","KeyT","KeyF","KeyG","KeyV","KeyB"].includes(code) ? [".left-hand .index"] : [".right-hand .index"];
  }
  selectors.forEach(selector => {
    document.querySelectorAll(selector).forEach(finger => {
      finger.classList.add("active");
      finger.style.setProperty("--finger-color", group.color);
      if (direction) {
        finger.dataset.direction = direction;
        finger.title = direction === "up" ? "Przesuń palec w górę" : "Przesuń palec w dół";
      }
    });
  });
}

function flashKey(code, correct = true) {
  setText("pressed-key", code === "Space" ? "SPACJA" : code.replace("Key", "").replace("Digit", ""));
  if (activeView === "tutorial") setText("tutorial-pressed-key", code === "Space" ? "SPACJA" : code.replace("Key", "").replace("Digit", ""));
  document.querySelectorAll(`[data-code="${code}"]`).forEach(key => {
    const feedbackClass = correct ? "feedback-correct" : "feedback-wrong";
    key.classList.remove("pressed", "feedback-correct", "feedback-wrong");
    key.classList.add(feedbackClass);
    setTimeout(() => {
      key.classList.remove(feedbackClass);
      key.style.setProperty("--key-color", key.dataset.color);
    }, correct ? 160 : 360);
  });
}

function fingerFor(char) {
  const physicalIndex = I18n.fingerIndex(char);
  const groupIndex = physicalIndex <= 3 ? physicalIndex : physicalIndex === 4 ? 3 : physicalIndex - 1;
  return fingerGroups[groupIndex] || fingerGroups[6];
}

function fingerNameFor(char) {
  const physicalIndex = I18n.fingerIndex(char);
  const indexNames = {
    pl: ["Lewy wskazujący", "Prawy wskazujący"], en: ["Left index finger", "Right index finger"],
    de: ["Linker Zeigefinger", "Rechter Zeigefinger"], fr: ["Index gauche", "Index droit"],
    es: ["Índice izquierdo", "Índice derecho"], it: ["Indice sinistro", "Indice destro"]
  }[I18n.language] || ["Left index finger", "Right index finger"];
  if (physicalIndex === 3) return indexNames[0];
  if (physicalIndex === 4) return indexNames[1];
  return fingerFor(char).name;
}

function codeForChar(char) {
  if (!char) return "";
  const localizedCode = I18n.codeForChar(char);
  if (localizedCode) return localizedCode;
  const lower = char.toLowerCase();
  if (/[a-ząćęłńóśźż]/.test(lower)) {
    const base = lower.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace("ł", "l");
    return `Key${base.toUpperCase()}`;
  }
  if (/\d/.test(char)) return `Digit${char}`;
  return keyToCode[char] || "";
}

function syncActiveGuidance() {
  let next = "";
  if (activeView === "practice") next = practice.text[practice.index] || "";
  else if (activeView === "tutorial" && !tutorial.ended) next = tutorial.text[tutorial.index] || "";
  else if (activeView === "speed" && !speed.ended) next = speed.text[speed.index] || "";
  else if (activeView === "game" && game.running) {
    next = currentGameMode().type === "falling" ? game.activeTarget?.char || "" : game.memoryVisible ? "" : game.target[game.index] || "";
  }
  highlightExpected(next);
  highlightFinger(next);
}

function startInterfaceTour() {
  if (techniqueShowOpen) closeTechniqueShow();
  interfaceTourReturnView = activeView;
  interfaceTourIndex = 0;
  interfaceTourOpen = true;
  const tour = document.getElementById("interface-tour");
  tour.classList.add("open");
  tour.setAttribute("aria-hidden", "false");
  document.body.classList.add("tour-active");
  renderInterfaceTourStep();
}

function renderInterfaceTourStep() {
  const step = interfaceTourSteps[interfaceTourIndex];
  switchView(step.view);
  setText("tour-step-label", `${interfaceTourIndex + 1} / ${interfaceTourSteps.length}`);
  setText("tour-kicker", step.kicker);
  setText("tour-title", step.title);
  setText("tour-copy", step.copy);
  document.getElementById("tour-back").disabled = interfaceTourIndex === 0;
  setText("tour-next", interfaceTourIndex === interfaceTourSteps.length - 1 ? "Zakończ" : "Dalej");

  const sidebarTarget = step.selector === ".main-nav" || step.selector === ".guide-menu";
  if (window.innerWidth <= 1100) document.querySelector(".sidebar").classList.toggle("open", sidebarTarget);
  requestAnimationFrame(() => {
    const target = document.querySelector(step.selector);
    if (!target) return;
    target.scrollIntoView({ block: "center", inline: "center" });
    setTimeout(() => positionInterfaceTour(target), 140);
  });
}

function positionInterfaceTour(target) {
  if (!interfaceTourOpen || !target) return;
  const rect = target.getBoundingClientRect();
  const gap = 12;
  const padding = 8;
  const spotlight = document.getElementById("tour-spotlight");
  spotlight.style.left = `${Math.max(6, rect.left - padding)}px`;
  spotlight.style.top = `${Math.max(6, rect.top - padding)}px`;
  spotlight.style.width = `${Math.min(window.innerWidth - 12, rect.width + padding * 2)}px`;
  spotlight.style.height = `${Math.min(window.innerHeight - 12, rect.height + padding * 2)}px`;

  const bubble = document.getElementById("tour-bubble");
  if (window.innerWidth <= 700) {
    bubble.style.left = "12px";
    bubble.style.right = "12px";
    bubble.style.top = "auto";
    bubble.style.bottom = "12px";
    return;
  }
  bubble.style.right = "auto";
  bubble.style.bottom = "auto";
  const bubbleRect = bubble.getBoundingClientRect();
  let left = rect.right + gap;
  let top = rect.top;
  if (left + bubbleRect.width > window.innerWidth - gap) left = rect.left - bubbleRect.width - gap;
  if (left < gap) {
    left = Math.min(window.innerWidth - bubbleRect.width - gap, Math.max(gap, rect.left));
    top = rect.bottom + gap;
  }
  if (top + bubbleRect.height > window.innerHeight - gap) top = Math.max(gap, window.innerHeight - bubbleRect.height - gap);
  bubble.style.left = `${Math.max(gap, left)}px`;
  bubble.style.top = `${Math.max(gap, top)}px`;
}

function finishInterfaceTour(skipped = false) {
  if (!interfaceTourOpen) return;
  interfaceTourOpen = false;
  localStorage.setItem(interfaceTourSeenKey, "yes");
  document.getElementById("interface-tour").classList.remove("open");
  document.getElementById("interface-tour").setAttribute("aria-hidden", "true");
  document.body.classList.remove("tour-active");
  switchView(interfaceTourReturnView);
  showToast(skipped ? "Intro pominięte. Możesz wrócić do niego z menu." : "Oprowadzanie ukończone. Czas na krótki trening!");
}

function openTechniqueShow() {
  if (interfaceTourOpen) finishInterfaceTour(true);
  document.querySelector(".sidebar").classList.remove("open");
  techniqueSlideIndex = 0;
  techniqueShowOpen = true;
  const show = document.getElementById("technique-show");
  show.classList.add("open");
  show.setAttribute("aria-hidden", "false");
  document.body.classList.add("technique-show-active");
  renderTechniqueSlide();
}

function closeTechniqueShow() {
  techniqueShowOpen = false;
  const show = document.getElementById("technique-show");
  show.classList.remove("open");
  show.setAttribute("aria-hidden", "true");
  document.body.classList.remove("technique-show-active");
}

function renderTechniqueSlide() {
  const slide = techniqueSlides[techniqueSlideIndex];
  setText("technique-step-label", `${techniqueSlideIndex + 1} / ${techniqueSlides.length}`);
  setText("technique-slide-kicker", slide.kicker);
  setText("technique-slide-title", slide.title);
  setText("technique-slide-copy", slide.copy);
  document.getElementById("technique-slide-bullets").innerHTML = slide.bullets.map(item => `<li>${item}</li>`).join("");
  document.getElementById("technique-slide-visual").innerHTML = techniqueVisual(slide.visual);
  document.getElementById("technique-progress-bar").style.width = `${(techniqueSlideIndex + 1) / techniqueSlides.length * 100}%`;
  document.getElementById("technique-prev").disabled = techniqueSlideIndex === 0;
  setText("technique-next", techniqueSlideIndex === techniqueSlides.length - 1 ? "Zacznij trenować" : "Dalej");
}

function techniqueVisual(kind) {
  if (kind === "home") return `<div class="demo-hands"><div class="demo-hand left"><i></i><i></i><i></i><i class="anchor"></i></div><div class="demo-hand right"><i class="anchor"></i><i></i><i></i><i></i></div></div><div class="demo-key-row">${["KeyA","KeyS","KeyD","KeyF","KeyJ","KeyK","KeyL","Semicolon"].map(code => `<kbd class="${["KeyF","KeyJ"].includes(code) ? "anchor" : ""}">${visibleLabelByCode[code]}<i></i></kbd>`).join("")}</div><strong class="visual-caption">Wyczuj wypustki F i J</strong>`;
  if (kind === "fingers") return `<div class="finger-map">${[["KeyQ","KeyA","KeyZ"],["KeyW","KeyS","KeyX"],["KeyE","KeyD","KeyC"],["KeyR","KeyF","KeyV","KeyT","KeyG","KeyB"],["KeyY","KeyH","KeyN","KeyU","KeyJ","KeyM"],["KeyI","KeyK","Comma"],["KeyO","KeyL","Period"],["KeyP","Semicolon","Slash"]].map((codes, i) => `<div style="--map-color:${fingerGroups[Math.min(i, i < 4 ? i : 7 - i)].color}"><b>${labelsForCodes(codes)}</b><span>${fingerGroups[Math.min(i, i < 4 ? i : 7 - i)].name}</span></div>`).join("")}</div>`;
  if (kind === "rows") return `<div class="row-reach"><div><span>GÓRNY RZĄD</span><b>${labelsForCodes(["KeyQ","KeyW","KeyE","KeyR","KeyT","KeyY","KeyU","KeyI","KeyO","KeyP"])}</b></div><i>↑ wróć ↓</i><div class="home"><span>BAZA</span><b>${labelsForCodes(["KeyA","KeyS","KeyD","KeyF","KeyJ","KeyK","KeyL","Semicolon"])}</b></div><i>↓ wróć ↑</i><div><span>DOLNY RZĄD</span><b>${labelsForCodes(["KeyZ","KeyX","KeyC","KeyV","KeyB","KeyN","KeyM"])}</b></div></div>`;
  if (kind === "functions") return `<div class="function-keys"><kbd>${visibleLabelByCode.Tab}</kbd><kbd>${visibleLabelByCode.ShiftLeft}</kbd><kbd class="space">${visibleLabelByCode.Space}<br><small>kciuk</small></kbd><kbd>${visibleLabelByCode.Enter}</kbd><kbd>${visibleLabelByCode.Backspace}</kbd></div><div class="function-arrows"><span>lewy mały palec</span><span>prawy mały palec</span></div>`;
  if (kind === "eyes") return `<div class="screen-focus"><div class="demo-screen"><i></i><i></i><i></i><b>Patrz tutaj</b></div><div class="no-look"><div class="mini-board"></div><span></span><strong>Nie patrz w dół</strong></div></div>`;
  if (kind === "path") return `<div class="learning-path">${["Ułożenie dłoni","Pojedyncze palce","Rzędy klawiatury","Słowa i zdania","Gry i tempo"].map((label, i) => `<div><b>${i + 1}</b><span>${label}</span></div>`).join("")}</div>`;
  if (kind === "plan") return `<div class="daily-plan">${[["2","Pozycja"],["5","Lekcja"],["2","Gra"],["1","Test"]].map(([minutes, label]) => `<div><strong>${minutes}</strong><small>min</small><span>${label}</span></div>`).join("")}</div><strong class="visual-caption">10 minut · najlepiej 5 dni w tygodniu</strong>`;
  return `<div class="reward-demo"><div class="reward-orb"><span>✦</span><strong id="demo-sparks">${calculateSparks()}</strong><small>iskier treningu</small></div><div class="reward-cards"><div><span>Dzienny cel</span><strong>${progress.profile.dailyGoalMinutes || 10} min</strong></div><div><span>Poziom</span><strong>${Math.floor((progress.completed.length * 120 + Math.floor(progress.totalChars / 10)) / 500) + 1}</strong></div><div><span>Seria</span><strong>${Core.streakSummary(progress.activityDays).current} dni</strong></div></div></div>`;
}

function switchView(name) {
  if (activeView === "game" && name !== "game" && game.running) {
    stopCurrentGame();
    const overlay = document.getElementById("game-overlay");
    overlay.classList.remove("hidden");
    overlay.querySelector(".game-kicker").textContent = "GRA WSTRZYMANA";
    overlay.querySelector("h2").textContent = "Wróć do gry";
    overlay.querySelector("p").textContent = "Zmiana widoku zatrzymała rundę, aby żadna litera nie uciekła bez Ciebie.";
    document.getElementById("start-game").textContent = "Zacznij od nowa";
  }
  if (name !== "tutorial") document.getElementById("tutorial-complete").classList.remove("show");
  activeView = name;
  document.querySelectorAll(".view").forEach(view => view.classList.toggle("active", view.id === `${name}-view`));
  document.querySelectorAll(".nav-item").forEach(item => item.classList.toggle("active", item.dataset.view === name));
  document.querySelector(".sidebar").classList.remove("open");
  if (name === "practice") document.getElementById("practice-text").focus();
  if (name === "tutorial") {
    renderTutorial();
    document.getElementById("tutorial-sequence").focus();
  }
  if (name === "speed") document.getElementById("speed-text").focus();
  if (name === "custom") document.getElementById("custom-text-input").focus();
  if (name === "trainer") renderTrainer();
  if (name === "studio") renderStudio();
  if (name === "challenges") renderChallenges();
  if (name === "progress") renderProgress();
  renderMotivation(name === "practice" ? sessionMotivationState(practice) : "ready");
  syncActiveGuidance();
}

function isStandalonePwa() {
  return window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;
}

function updatePwaStatus() {
  const supported = "serviceWorker" in navigator && window.isSecureContext;
  const installed = isStandalonePwa();
  const offline = !navigator.onLine;
  const primary = document.getElementById("install-app");
  const secondary = document.getElementById("install-app-secondary");
  primary.hidden = installed || !deferredInstallPrompt || !supported;
  secondary.textContent = installed ? "Aplikacja zainstalowana" : !supported ? "Otwórz wersję HTTPS" : deferredInstallPrompt ? "Zainstaluj aplikację" : "Jak zainstalować?";
  secondary.disabled = installed;
  setText("pwa-status-title", installed ? "Aplikacja jest zainstalowana" : !supported ? "Instalacja przez bezpieczne HTTPS" : offline ? "Działasz teraz offline" : "Gotowa do działania offline");
  setText("pwa-status-copy", !supported
    ? "Na lokalnym adresie HTTP otwórz publiczną wersję HTTPS, aby zainstalować aplikację i korzystać z niej offline."
    : installed
    ? "Master of Keyboard uruchamia się jak samodzielna aplikacja i zachowuje Twoje postępy na tym urządzeniu."
    : offline
      ? "Lekcje, własne teksty i zapisane postępy pozostają dostępne bez połączenia z internetem."
      : "Zainstaluj Master of Keyboard jak zwykłą aplikację i trenuj także bez połączenia z internetem.");
}

async function installPwa() {
  if (isStandalonePwa()) return;
  if (!window.isSecureContext) {
    location.href = "https://margib.github.io/MasterOfKeyboard/?view=custom";
    return;
  }
  if (!deferredInstallPrompt) {
    showToast("Użyj opcji „Dodaj do ekranu głównego” lub „Zainstaluj aplikację” w menu przeglądarki.");
    return;
  }
  deferredInstallPrompt.prompt();
  await deferredInstallPrompt.userChoice;
  deferredInstallPrompt = null;
  updatePwaStatus();
}

function initPwa() {
  if ("serviceWorker" in navigator && window.isSecureContext) navigator.serviceWorker.register("./service-worker.js").catch(() => {});
  window.addEventListener("beforeinstallprompt", event => {
    event.preventDefault();
    deferredInstallPrompt = event;
    updatePwaStatus();
  });
  window.addEventListener("appinstalled", () => {
    deferredInstallPrompt = null;
    updatePwaStatus();
    showToast("Master of Keyboard został zainstalowany.");
  });
  window.addEventListener("online", updatePwaStatus);
  window.addEventListener("offline", updatePwaStatus);
  updatePwaStatus();
}

function bindEvents() {
  document.getElementById("language-suggestion-close").addEventListener("click", () => {
    localStorage.setItem("mok-language", I18n.language);
    document.getElementById("language-suggestion").hidden = true;
  });
  ["language-select", "profile-language", "onboarding-language"].forEach(id => document.getElementById(id).addEventListener("change", event => I18n.setLanguage(event.currentTarget.value)));
  ["profile-keyboard-layout", "onboarding-keyboard-layout"].forEach(id => document.getElementById(id).addEventListener("change", event => I18n.setLayout(event.currentTarget.value)));
  document.querySelectorAll(".nav-item").forEach(item => item.addEventListener("click", () => switchView(item.dataset.view)));
  document.getElementById("focus-mode-toggle").addEventListener("click", cycleFocusMode);
  document.querySelector(".studio-tabs").addEventListener("click", event => {
    const button = event.target.closest("[data-studio-tab]");
    if (button) switchStudioTab(button.dataset.studioTab);
  });
  document.querySelector(".studio-hero-actions").addEventListener("click", event => {
    const button = event.target.closest("[data-studio-tab-target]");
    if (button) switchStudioTab(button.dataset.studioTabTarget);
  });
  document.getElementById("studio-mastery-grid").addEventListener("click", event => {
    const button = event.target.closest("[data-studio-key]");
    if (!button) return;
    selectedStudioKey = button.dataset.studioKey;
    renderStudio();
  });
  document.getElementById("studio-train-key").addEventListener("click", () => startKeyMasteryTraining());
  document.getElementById("studio-start-recommendation").addEventListener("click", () => startKeyMasteryTraining(studioProfile().keyAnalysis.weakKeys[0]?.key || "f"));
  document.getElementById("studio-start-repair").addEventListener("click", startStudioRepair);
  document.getElementById("studio-replay-play").addEventListener("click", playStudioReplay);
  document.getElementById("studio-replay-timeline").addEventListener("click", event => {
    const button = event.target.closest("[data-replay-index]");
    if (!button) return;
    const moment = latestReplay().replay.moments[Number(button.dataset.replayIndex)];
    if (moment) setText("studio-replay-detail", replayMomentCopy(moment));
  });
  document.getElementById("specialist-paths").addEventListener("click", event => {
    const button = event.target.closest("[data-specialist-path]");
    if (button) startSpecialistPath(button.dataset.specialistPath);
  });
  document.getElementById("focus-options").addEventListener("click", event => {
    const button = event.target.closest("[data-focus-choice]");
    if (!button) return;
    applyFocusMode(button.dataset.focusChoice);
    showToast("Tryb skupienia został zapisany.");
  });
  document.getElementById("personality-options").addEventListener("click", event => {
    const button = event.target.closest("[data-personality]");
    if (!button) return;
    applyPersonality(button.dataset.personality);
    showToast("Atmosfera treningu została zmieniona.");
  });
  document.getElementById("download-certificate").addEventListener("click", downloadCertificate);
  document.getElementById("share-certificate").addEventListener("click", shareCertificate);
  document.getElementById("challenges-view").addEventListener("click", event => {
    const button = event.target.closest("[data-claim-reward]");
    if (!button) return;
    const reward = Number(button.dataset.reward) || 0;
    const summary = Core.challengeSummary(progress, { tutorialGoal: tutorialStages.length });
    const item = [...summary.daily, ...summary.weekly, ...summary.badges].find(entry => entry.claimId === button.dataset.claimReward);
    if (!Core.claimReward(progress, button.dataset.claimReward, reward)) return;
    saveProgress();
    renderChallenges();
    renderMotivation("streak");
    feedbackSound("correct");
    showRewardShare(item || { id: "reward", title: "Nowa nagroda", copy: "Kolejny krok na drodze do szybkiego pisania." }, reward);
  });
  document.querySelector(".mobile-menu").addEventListener("click", () => document.querySelector(".sidebar").classList.toggle("open"));
  document.getElementById("profile-shortcut").addEventListener("click", openProfileModal);
  document.getElementById("start-interface-tour").addEventListener("click", startInterfaceTour);
  document.getElementById("start-technique-show").addEventListener("click", openTechniqueShow);
  document.getElementById("tour-skip").addEventListener("click", () => finishInterfaceTour(true));
  document.getElementById("tour-back").addEventListener("click", () => {
    if (interfaceTourIndex > 0) {
      interfaceTourIndex -= 1;
      renderInterfaceTourStep();
    }
  });
  document.getElementById("tour-next").addEventListener("click", () => {
    if (interfaceTourIndex === interfaceTourSteps.length - 1) finishInterfaceTour();
    else {
      interfaceTourIndex += 1;
      renderInterfaceTourStep();
    }
  });
  document.getElementById("technique-show-close").addEventListener("click", closeTechniqueShow);
  document.getElementById("technique-prev").addEventListener("click", () => {
    if (techniqueSlideIndex > 0) {
      techniqueSlideIndex -= 1;
      renderTechniqueSlide();
    }
  });
  document.getElementById("technique-next").addEventListener("click", () => {
    if (techniqueSlideIndex === techniqueSlides.length - 1) {
      closeTechniqueShow();
      switchView("tutorial");
      showToast("Zacznij od wypustek F i J. Dokładność jest ważniejsza od tempa.");
    } else {
      techniqueSlideIndex += 1;
      renderTechniqueSlide();
    }
  });
  window.addEventListener("resize", () => {
    if (interfaceTourOpen) positionInterfaceTour(document.querySelector(interfaceTourSteps[interfaceTourIndex].selector));
  });
  window.addEventListener("scroll", () => {
    if (interfaceTourOpen) positionInterfaceTour(document.querySelector(interfaceTourSteps[interfaceTourIndex].selector));
  }, { passive: true });
  document.getElementById("lesson-track").addEventListener("click", e => {
    const node = e.target.closest("[data-lesson]");
    if (node) selectLesson(Number(node.dataset.lesson));
  });
  document.getElementById("restart-lesson").addEventListener("click", restartCurrentPractice);
  document.getElementById("custom-text-input").addEventListener("input", event => renderCustomText(event.currentTarget.value));
  document.getElementById("start-custom-training").addEventListener("click", startCustomTraining);
  document.getElementById("clear-custom-text").addEventListener("click", () => {
    localStorage.removeItem("mok-custom-text");
    renderCustomText("");
    document.getElementById("custom-text-input").focus();
  });
  document.querySelectorAll("[data-custom-sample]").forEach(button => button.addEventListener("click", () => {
    renderCustomText(customTextSamples[button.dataset.customSample] || "");
    document.getElementById("custom-text-input").focus();
  }));
  document.getElementById("install-app").addEventListener("click", installPwa);
  document.getElementById("install-app-secondary").addEventListener("click", installPwa);
  document.getElementById("restart-tutorial").addEventListener("click", () => selectTutorialStage(tutorialIndex));
  document.getElementById("skip-tutorial-stage").addEventListener("click", () => {
    const next = tutorialIndex === tutorialStages.length - 1 ? 0 : tutorialIndex + 1;
    selectTutorialStage(next);
    showToast(`Przejście do etapu ${next + 1}: ${tutorialStages[next].title}`);
  });
  document.getElementById("reset-tutorial").addEventListener("click", () => {
    if (!confirm("Czy zresetować wyłącznie postęp samouczka? Wyniki lekcji, gier i testów pozostaną bez zmian.")) return;
    progress.tutorialCompleted = [];
    saveProgress();
    selectTutorialStage(0);
    renderProgress();
    showToast("Postęp samouczka został zresetowany");
  });
  document.getElementById("tutorial-sequence").addEventListener("click", e => e.currentTarget.focus());
  document.getElementById("tutorial-steps").addEventListener("click", e => {
    const step = e.target.closest("[data-tutorial-stage]");
    if (step) selectTutorialStage(Number(step.dataset.tutorialStage));
  });
  document.getElementById("next-tutorial-stage").addEventListener("click", () => {
    const next = tutorialIndex === tutorialStages.length - 1 ? 0 : tutorialIndex + 1;
    selectTutorialStage(next);
  });
  document.getElementById("practice-text").addEventListener("click", e => e.currentTarget.focus());
  document.getElementById("speed-text").addEventListener("click", e => e.currentTarget.focus());
  document.getElementById("start-game").addEventListener("click", startGame);
  document.getElementById("game-library").addEventListener("click", event => {
    const button = event.target.closest("[data-game-mode]");
    if (button) selectGameMode(button.dataset.gameMode);
  });
  document.getElementById("start-speed").addEventListener("click", () => speed.ended ? resetSpeed() : startSpeed());
  document.getElementById("trainer-start-adaptive").addEventListener("click", startAdaptiveTraining);
  document.getElementById("start-placement-test").addEventListener("click", openPlacementTest);
  document.getElementById("placement-route-action").addEventListener("click", openPlacementTest);
  document.getElementById("start-review-training").addEventListener("click", startReviewTraining);
  document.getElementById("start-confusion-training").addEventListener("click", startConfusionTraining);
  document.getElementById("trainer-start-lesson").addEventListener("click", event => {
    selectLesson(Number(event.currentTarget.dataset.lesson || 0));
    switchView("practice");
  });
  document.getElementById("trainer-start-speed").addEventListener("click", () => switchView("speed"));
  document.getElementById("trainer-plan").addEventListener("click", event => {
    const action = event.target.closest("[data-trainer-action]")?.dataset.trainerAction;
    if (action === "adaptive") startAdaptiveTraining();
    if (action === "placement") openPlacementTest();
    if (action === "review") startReviewTraining();
    if (action === "confusion") startConfusionTraining();
    if (action === "lesson") {
      selectLesson(Number(document.getElementById("trainer-start-lesson").dataset.lesson || 0));
      switchView("practice");
    }
    if (action === "test") switchView("speed");
  });
  document.querySelectorAll("[data-duration]").forEach(button => button.addEventListener("click", () => {
    speedDuration = Number(button.dataset.duration);
    document.querySelectorAll("[data-duration]").forEach(b => b.classList.toggle("active", b === button));
    resetSpeed();
  }));
  document.querySelector(".sound-toggle").addEventListener("click", e => {
    soundOn = !soundOn;
    localStorage.setItem("mok-sound", soundOn ? "on" : "off");
    updateSoundControl();
    if (soundOn) feedbackSound("correct");
  });
  document.getElementById("large-text-toggle").addEventListener("click", () => {
    applyLargeText(!largeTextOn);
    showToast(largeTextOn ? "Włączono duży tekst" : "Przywrócono standardowy rozmiar tekstu");
  });
  document.getElementById("profile-text-size").addEventListener("change", event => applyLargeText(event.currentTarget.value === "large"));
  document.querySelectorAll(".theme-picker [data-theme]").forEach(button => button.addEventListener("click", () => applyTheme(button.dataset.theme)));
  ["profile-audience", "profile-platform", "profile-goal", "profile-daily-goal"].forEach(id => document.getElementById(id).addEventListener("change", () => {
    saveProfile(
      document.getElementById("profile-platform").value,
      document.getElementById("profile-goal").value,
      document.getElementById("profile-daily-goal").value,
      document.getElementById("profile-audience").value
    );
    showToast("Profil treningowy został zapisany");
  }));
  document.getElementById("save-profile").addEventListener("click", () => {
    saveProfile(
      document.getElementById("onboarding-platform").value,
      document.getElementById("onboarding-goal").value,
      document.getElementById("onboarding-daily-goal").value,
      document.getElementById("onboarding-audience").value
    );
    closeProfileModal();
    showToast("Profil gotowy. Zaczynamy trening!");
    if (localStorage.getItem(interfaceTourSeenKey) !== "yes") setTimeout(startInterfaceTour, 450);
  });
  document.querySelector(".modal-close").addEventListener("click", closeModal);
  document.getElementById("placement-close").addEventListener("click", closePlacementTest);
  document.getElementById("placement-text").addEventListener("click", event => event.currentTarget.focus());
  document.getElementById("placement-start").addEventListener("click", () => {
    if (placement.ended) {
      closePlacementTest();
      selectLesson(progress.learningPlan?.placement?.recommendedLesson || 0);
      switchView("practice");
    } else document.getElementById("placement-text").focus();
  });
  document.getElementById("reward-share-close").addEventListener("click", closeRewardShare);
  document.getElementById("share-reward").addEventListener("click", shareReward);
  document.getElementById("download-reward").addEventListener("click", downloadRewardImage);
  document.querySelector(".reward-socials").addEventListener("click", event => {
    const social = event.target.closest("[data-reward-social]")?.dataset.rewardSocial;
    if (social) shareRewardToSocial(social);
  });
  document.getElementById("next-lesson").addEventListener("click", () => {
    closeModal();
    if (activeSpecialistPath) {
      activeSpecialistPath = "";
      adaptivePractice = false;
      switchView("studio");
      switchStudioTab("analysis");
    } else if (customPractice) {
      customPractice = false;
      switchView("custom");
    } else if (adaptivePractice) {
      selectLesson(lessonForFocus(Core.coachAnalysis(progress).focusKeys));
      switchView("trainer");
    } else selectLesson((currentLesson + 1) % lessons.length);
  });
  document.getElementById("reset-progress").addEventListener("click", () => {
    if (!confirm("Czy na pewno chcesz usunąć wszystkie zapisane wyniki?")) return;
    const profile = { ...progress.profile };
    progress = Core.createDefaultProgress();
    progress.profile = profile;
    saveProgress(); renderProgress(); buildLessonTrack(); showToast("Wyniki zostały wyczyszczone");
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && interfaceTourOpen) {
      finishInterfaceTour(true);
      return;
    }
    if (event.key === "Escape" && techniqueShowOpen) {
      closeTechniqueShow();
      return;
    }
    if (event.key === "Escape" && document.getElementById("reward-share-modal").classList.contains("open")) {
      closeRewardShare();
      return;
    }
    if (event.key === "Escape" && document.getElementById("placement-modal").classList.contains("open")) {
      closePlacementTest();
      return;
    }
    if (document.getElementById("placement-modal").classList.contains("open")) {
      handleTyping(event, placement, "placement");
      return;
    }
    if (interfaceTourOpen || techniqueShowOpen || document.getElementById("profile-modal").classList.contains("open")) return;
    if (document.getElementById("reward-share-modal").classList.contains("open")) return;
    if (document.getElementById("result-modal").classList.contains("open")) return;
    if (activeView === "practice") handleTyping(event, practice, "practice");
    else if (activeView === "tutorial") handleTutorial(event);
    else if (activeView === "speed") handleTyping(event, speed, "speed");
    else if (activeView === "game") {
      if (!game.running) return;
      if (event.key === " ") event.preventDefault();
      const mode = currentGameMode();
      if (mode.id === "memory" && game.memoryVisible) return;
      const correct = mode.type === "falling"
        ? game.items.some(item => item.char === event.key.toLowerCase())
        : !game.memoryVisible && game.target[game.index]?.toLocaleLowerCase(I18n.locale) === event.key.toLocaleLowerCase(I18n.locale);
      if (event.key.length === 1) flashKey(event.code, correct);
      if (mode.type === "falling") hitGameLetter(event.key);
      else handleArcadeKey(event.key);
    }
    else flashKey(event.code);
  });
}

function updateSoundControl() {
  const button = document.querySelector(".sound-toggle");
  button.classList.toggle("muted", !soundOn);
  button.setAttribute("aria-pressed", String(soundOn));
  button.setAttribute("aria-label", soundOn ? "Wyłącz dźwięki" : "Włącz dźwięki");
  button.title = soundOn ? "Wyłącz dźwięki" : "Włącz dźwięki";
  setText("sound-status", soundOn ? "Dźwięki włączone" : "Dźwięki wyłączone");
}

function applyTheme(theme) {
  activeTheme = ["dark", "dusk", "neon", "light", "cream", "sky", "kid-candy", "kid-space"].includes(theme) ? theme : "dark";
  document.body.dataset.theme = activeTheme;
  localStorage.setItem("mok-theme", activeTheme);
  document.querySelectorAll(".theme-picker [data-theme]").forEach(button => button.classList.toggle("active", button.dataset.theme === activeTheme));
}

function applyLargeText(enabled) {
  largeTextOn = Boolean(enabled);
  document.body.classList.toggle("large-text", largeTextOn);
  localStorage.setItem("mok-large-text", largeTextOn ? "on" : "off");
  const button = document.getElementById("large-text-toggle");
  if (button) {
    button.setAttribute("aria-pressed", String(largeTextOn));
    button.setAttribute("aria-label", largeTextOn ? "Wyłącz duży tekst" : "Włącz duży tekst");
    button.title = largeTextOn ? "Wyłącz duży tekst" : "Włącz duży tekst";
  }
  const select = document.getElementById("profile-text-size");
  if (select) select.value = largeTextOn ? "large" : "standard";
}

function updateDaily() {
  const streak = Core.streakSummary(progress.activityDays);
  const goalMinutes = progress.profile.dailyGoalMinutes || 10;
  const minutes = Math.floor(streak.todaySeconds / 60);
  const percent = Math.min(100, Math.round(streak.todaySeconds / (goalMinutes * 60) * 100));
  setText("daily-minutes", minutes);
  setText("daily-goal-minutes", goalMinutes);
  setText("daily-percent", `${percent}%`);
  document.querySelector(".daily-ring").style.setProperty("--progress", `${percent * 3.6}deg`);
  setText("streak-days", streak.current);
}

function calculateSparks() {
  const gameSessions = (progress.sessions || []).filter(session => session.kind === "game").length;
  return progress.completed.length * 40 + progress.tutorialCompleted.length * 25 + Math.floor(progress.totalChars / 20) + gameSessions * 15 + (progress.bonusSparks || 0);
}

function updateRewards() {
  setText("focus-points", calculateSparks());
  if (activeView === "challenges") renderChallenges();
}

function challengeActionMarkup(item) {
  if (item.claimed) return `<span class="challenge-claimed">ODEBRANO</span>`;
  if (item.completed) return `<button class="challenge-claim" data-claim-reward="${item.claimId}" data-reward="${item.reward}">Odbierz +${item.reward} ✦</button>`;
  return `<span class="challenge-reward">+${item.reward} ✦</span>`;
}

function challengeRowMarkup(item) {
  const percent = Math.min(100, Math.round(item.value / item.target * 100));
  return `<div class="challenge-row ${item.completed ? "complete" : ""}">
    <span class="challenge-check">${item.completed ? "✓" : ""}</span>
    <div class="challenge-row-copy"><strong>${item.title}</strong><small>${item.copy}</small><div class="challenge-progress"><i style="width:${percent}%"></i></div><em>${item.value.toLocaleString(I18n.locale)} / ${item.target.toLocaleString(I18n.locale)}</em></div>
    ${challengeActionMarkup(item)}
  </div>`;
}

function badgeMarkup(item, index) {
  const icons = ["◒", "FJ", "◎", "◆", "30", "1K", "3", "✓"];
  const percent = Math.min(100, Math.round(item.value / item.target * 100));
  return `<article class="achievement-badge ${item.completed ? "unlocked" : ""}">
    <div class="badge-medal"><span>${icons[index] || "✦"}</span><i></i></div>
    <div class="badge-copy"><span>${item.completed ? "ODZNAKA ODBLOKOWANA" : `${percent}% POSTĘPU`}</span><h3>${item.title}</h3><p>${item.copy}</p></div>
    <div class="badge-footer"><span>${item.value.toLocaleString(I18n.locale)} / ${item.target.toLocaleString(I18n.locale)}</span>${challengeActionMarkup(item)}</div>
  </article>`;
}

function renderChallenges() {
  const summary = Core.challengeSummary(progress, { tutorialGoal: tutorialStages.length });
  const sparks = calculateSparks();
  const level = Math.floor(sparks / 300) + 1;
  const levelProgress = sparks % 300 / 3;
  const audience = progress.profile.audience || "adult";
  setText("challenge-level", level);
  setText("challenge-sparks", `${sparks.toLocaleString(I18n.locale)} iskier`);
  setText("challenge-today-count", `${summary.completedToday} / ${summary.daily.length}`);
  setText("challenge-badge-count", `${summary.unlockedBadges} / ${summary.badges.length}`);
  document.getElementById("challenge-level-bar").style.width = `${levelProgress}%`;
  setText("challenge-next-title", summary.claimable.length
    ? audience === "child-young" ? "Nagroda czeka na odbiór! 🎁" : "Masz nagrodę gotową do odbioru"
    : summary.completedToday === summary.daily.length ? "Dzisiejsze misje wykonane" : "Kolejny mały cel już czeka");
  setText("challenge-next-copy", summary.claimable.length
    ? `Odbierz ${summary.claimable.length} ${polishCount(summary.claimable.length, "nagrodę", "nagrody", "nagród")} i dodaj iskry do swojego poziomu.`
    : `Do poziomu ${level + 1} brakuje ${300 - sparks % 300} iskier. Każdy ukończony trening przybliża nagrodę.`);
  setText("challenge-claimable-count", summary.claimable.length
    ? `${summary.claimable.length} ${polishCount(summary.claimable.length, "nagroda czeka", "nagrody czekają", "nagród czeka")}`
    : "Wszystkie zdobyte nagrody odebrane");
  document.getElementById("daily-challenges").innerHTML = summary.daily.map(challengeRowMarkup).join("");
  document.getElementById("weekly-challenges").innerHTML = summary.weekly.map(challengeRowMarkup).join("");
  document.getElementById("challenge-badges").innerHTML = summary.badges.map(badgeMarkup).join("");
}

function rewardIcon(item) {
  const icons = {
    "first-session": "◒", "home-row": "FJ", "precision-95": "◎", "five-games": "◆",
    "speed-30": "30", "thousand-chars": "1K", "streak-3": "3", tutorial: "✓",
    minutes: "10", precision: "◎", game: "◆", "active-days": "3", sessions: "5", characters: "500"
  };
  return icons[item?.id] || "✦";
}

function showRewardShare(item, reward) {
  const sparks = calculateSparks();
  currentRewardShare = {
    ...item,
    reward,
    icon: rewardIcon(item),
    sparks,
    level: Math.floor(sparks / 300) + 1
  };
  setText("reward-share-title", item.title);
  setText("reward-share-description", item.copy);
  setText("reward-share-sparks", `+${reward} ✦`);
  setText("reward-share-level", currentRewardShare.level);
  drawRewardShareCard(currentRewardShare);
  const modal = document.getElementById("reward-share-modal");
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("reward-share-open");
  setTimeout(() => document.getElementById("share-reward").focus(), 220);
  tone(660, .09);
  setTimeout(() => tone(880, .13), 100);
}

function closeRewardShare() {
  const modal = document.getElementById("reward-share-modal");
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("reward-share-open");
}

function canvasRoundRect(context, x, y, width, height, radius) {
  const r = Math.min(radius, width / 2, height / 2);
  context.beginPath();
  context.moveTo(x + r, y);
  context.arcTo(x + width, y, x + width, y + height, r);
  context.arcTo(x + width, y + height, x, y + height, r);
  context.arcTo(x, y + height, x, y, r);
  context.arcTo(x, y, x + width, y, r);
  context.closePath();
}

function canvasWrapText(context, text, x, y, maxWidth, lineHeight, maxLines = 3) {
  const words = String(text || "").split(/\s+/);
  const lines = [];
  let line = "";
  words.forEach(word => {
    const candidate = line ? `${line} ${word}` : word;
    if (context.measureText(candidate).width > maxWidth && line) {
      lines.push(line);
      line = word;
    } else line = candidate;
  });
  if (line) lines.push(line);
  lines.slice(0, maxLines).forEach((value, index) => {
    const finalLine = index === maxLines - 1 && lines.length > maxLines ? `${value.replace(/[.,;:]?$/, "")}…` : value;
    context.fillText(finalLine, x, y + index * lineHeight);
  });
}

function drawRewardShareCard(item) {
  const canvas = document.getElementById("reward-share-canvas");
  const context = canvas.getContext("2d");
  const title = I18n.t(item.title);
  const copy = I18n.t(item.copy);
  context.clearRect(0, 0, canvas.width, canvas.height);

  const background = context.createLinearGradient(0, 0, 1080, 1080);
  background.addColorStop(0, "#090d1b");
  background.addColorStop(.52, "#17152c");
  background.addColorStop(1, "#251331");
  context.fillStyle = background;
  context.fillRect(0, 0, 1080, 1080);

  [
    [130, 160, 280, "rgba(98,219,181,.18)"],
    [930, 110, 340, "rgba(157,145,255,.22)"],
    [850, 970, 380, "rgba(255,122,104,.18)"]
  ].forEach(([x, y, radius, color]) => {
    const glow = context.createRadialGradient(x, y, 0, x, y, radius);
    glow.addColorStop(0, color);
    glow.addColorStop(1, "rgba(0,0,0,0)");
    context.fillStyle = glow;
    context.fillRect(x - radius, y - radius, radius * 2, radius * 2);
  });

  context.strokeStyle = "rgba(255,255,255,.055)";
  context.lineWidth = 1;
  for (let x = 0; x <= 1080; x += 54) {
    context.beginPath(); context.moveTo(x, 0); context.lineTo(x, 1080); context.stroke();
  }
  for (let y = 0; y <= 1080; y += 54) {
    context.beginPath(); context.moveTo(0, y); context.lineTo(1080, y); context.stroke();
  }

  context.fillStyle = "#f7f5ff";
  context.font = "800 30px Manrope, sans-serif";
  context.fillText("MASTER OF KEYBOARD", 72, 92);
  context.fillStyle = "#62dbb5";
  context.font = "800 19px Manrope, sans-serif";
  context.fillText(I18n.t("OSIĄGNIĘCIE ODBLOKOWANE"), 72, 128);

  context.shadowColor = "rgba(245,201,106,.28)";
  context.shadowBlur = 50;
  const medalGradient = context.createLinearGradient(350, 205, 730, 585);
  medalGradient.addColorStop(0, "#fff6d7");
  medalGradient.addColorStop(.48, "#f5c96a");
  medalGradient.addColorStop(1, "#c78332");
  context.fillStyle = medalGradient;
  canvasRoundRect(context, 350, 205, 380, 380, 96);
  context.fill();
  context.shadowBlur = 0;
  context.strokeStyle = "rgba(255,255,255,.7)";
  context.lineWidth = 5;
  canvasRoundRect(context, 366, 221, 348, 348, 82);
  context.stroke();

  context.fillStyle = "#241a20";
  context.textAlign = "center";
  context.textBaseline = "middle";
  context.font = item.icon.length > 1 ? "800 108px 'Space Grotesk', sans-serif" : "800 150px 'Space Grotesk', sans-serif";
  context.fillText(item.icon, 540, 395);
  context.textAlign = "left";
  context.textBaseline = "alphabetic";

  context.fillStyle = "#f7f5ff";
  context.font = "800 62px 'Space Grotesk', sans-serif";
  canvasWrapText(context, title, 72, 690, 936, 72, 2);
  context.fillStyle = "#b7b8ca";
  context.font = "600 27px Manrope, sans-serif";
  canvasWrapText(context, copy, 72, 830, 810, 41, 2);

  context.fillStyle = "rgba(255,255,255,.07)";
  canvasRoundRect(context, 72, 935, 285, 84, 24); context.fill();
  canvasRoundRect(context, 375, 935, 285, 84, 24); context.fill();
  context.fillStyle = "#a7a9bb";
  context.font = "700 18px Manrope, sans-serif";
  context.fillText(I18n.t("NAGRODA"), 96, 968);
  context.fillText(I18n.t("AKTUALNY POZIOM"), 399, 968);
  context.fillStyle = "#f5c96a";
  context.font = "800 29px 'Space Grotesk', sans-serif";
  context.fillText(`+${I18n.number(item.reward)} ✦`, 96, 1002);
  context.fillStyle = "#62dbb5";
  context.fillText(I18n.number(item.level), 399, 1002);
  context.fillStyle = "#9d91ff";
  context.font = "800 20px Manrope, sans-serif";
  context.fillText("margib.github.io/MasterOfKeyboard", 700, 991);
}

function rewardShareText() {
  if (!currentRewardShare) return "";
  return `${I18n.t("Właśnie zdobyłem nową odznakę w Master of Keyboard!")} ${I18n.t(currentRewardShare.title)} · +${I18n.number(currentRewardShare.reward)} ✦`;
}

function rewardCanvasBlob() {
  return new Promise((resolve, reject) => {
    document.getElementById("reward-share-canvas").toBlob(blob => blob ? resolve(blob) : reject(new Error("Canvas export failed")), "image/png");
  });
}

function rewardFileName() {
  const title = currentRewardShare?.title || "nagroda";
  const slug = title.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
  return `master-of-keyboard-${slug || "nagroda"}.png`;
}

async function downloadRewardImage() {
  if (!currentRewardShare) return;
  const blob = await rewardCanvasBlob();
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = rewardFileName();
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
  showToast("Grafika nagrody została pobrana.");
}

async function shareReward() {
  if (!currentRewardShare) return;
  const url = "https://margib.github.io/MasterOfKeyboard/";
  const text = rewardShareText();
  const blob = await rewardCanvasBlob();
  const file = new File([blob], rewardFileName(), { type: "image/png" });
  const shareData = { title: I18n.t("Moja nagroda w Master of Keyboard"), text, url };
  if (navigator.canShare?.({ files: [file] })) shareData.files = [file];
  if (navigator.share) {
    try {
      await navigator.share(shareData);
      showToast("Nagroda gotowa do pokazania światu!");
      return;
    } catch (error) {
      if (error?.name === "AbortError") return;
    }
  }
  await downloadRewardImage();
  await navigator.clipboard?.writeText(`${text}\n${url}`).catch(() => {});
  showToast("Pobrano grafikę, a treść posta skopiowano.");
}

function shareRewardToSocial(social) {
  if (!currentRewardShare) return;
  if (social === "instagram") {
    shareReward();
    return;
  }
  const url = encodeURIComponent("https://margib.github.io/MasterOfKeyboard/");
  const text = encodeURIComponent(rewardShareText());
  const destinations = {
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${url}&quote=${text}`,
    x: `https://twitter.com/intent/tweet?text=${text}&url=${url}`,
    linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${url}`
  };
  if (destinations[social]) window.open(destinations[social], "_blank", "noopener,noreferrer,width=720,height=640");
}

async function loadVisitorCount() {
  const isPublicPage = location.hostname.toLowerCase() === "margib.github.io";
  const shouldIncrement = isPublicPage && localStorage.getItem(visitorCountedKey) !== "yes";
  const endpoint = shouldIncrement ? `${visitorCounterBaseUrl}/up` : `${visitorCounterBaseUrl}/`;

  try {
    const response = await fetch(endpoint, { headers: { Accept: "application/json" } });
    if (!response.ok) throw new Error(`Counter returned ${response.status}`);
    const data = await response.json();
    const count = Number(data.count);
    if (!Number.isFinite(count)) throw new Error("Counter returned an invalid value");
    setText("visitor-count", visitorCountLabel(count));
    if (shouldIncrement) localStorage.setItem(visitorCountedKey, "yes");
  } catch {
    setText("visitor-count", "Wiele osób sprawdziło aplikację");
  }
}

function visitorCountLabel(count) {
  const lastTwo = count % 100;
  const last = count % 10;
  const formatted = new Intl.NumberFormat(I18n.locale).format(count);
  if (count === 1) return `${formatted} osoba sprawdziła aplikację`;
  if (last >= 2 && last <= 4 && !(lastTwo >= 12 && lastTwo <= 14)) return `${formatted} osoby sprawdziły aplikację`;
  return `${formatted} osób sprawdziło aplikację`;
}

function tone(frequency, duration) {
  if (!soundOn) return;
  try {
    audioContext ||= new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();
    oscillator.frequency.value = frequency;
    oscillator.type = "sine";
    gain.gain.setValueAtTime(.025, audioContext.currentTime);
    gain.gain.exponentialRampToValueAtTime(.0001, audioContext.currentTime + duration);
    oscillator.connect(gain).connect(audioContext.destination);
    oscillator.start();
    oscillator.stop(audioContext.currentTime + duration);
  } catch {}
}

function feedbackSound(type) {
  if (!soundOn) return;
  try {
    audioContext ||= new (window.AudioContext || window.webkitAudioContext)();
    const now = audioContext.currentTime;
    const frequencies = type === "correct" ? [520, 660] : [155, 118];
    frequencies.forEach((frequency, index) => {
      const oscillator = audioContext.createOscillator();
      const gain = audioContext.createGain();
      oscillator.type = type === "correct" ? "sine" : "triangle";
      oscillator.frequency.setValueAtTime(frequency, now + index * .025);
      if (type === "wrong") oscillator.frequency.exponentialRampToValueAtTime(Math.max(80, frequency * .72), now + .13);
      gain.gain.setValueAtTime(type === "correct" ? .018 : .028, now + index * .025);
      gain.gain.exponentialRampToValueAtTime(.0001, now + (type === "correct" ? .09 : .16));
      oscillator.connect(gain).connect(audioContext.destination);
      oscillator.start(now + index * .025);
      oscillator.stop(now + (type === "correct" ? .1 : .17));
    });
  } catch {}
}

function closeModal() {
  const modal = document.getElementById("result-modal");
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
}

function showToast(message) {
  const toast = document.getElementById("toast");
  const profile = audienceProfile();
  const localizedMessage = I18n.t(message);
  toast.textContent = (progress.profile.audience || "adult") === "adult" ? localizedMessage : `${profile.face} ${localizedMessage}`;
  toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove("show"), 2600);
}

function setText(id, value) { document.getElementById(id).textContent = I18n.t(value); }
function formatTime(seconds) { return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`; }
function formatDuration(seconds) {
  const value = Math.max(0, Number(seconds) || 0);
  if (!value) return "—";
  if (value < 60) return `${value} s`;
  return `${Math.floor(value / 60)} min ${value % 60 ? `${value % 60} s` : ""}`.trim();
}
function escapeHtml(char) { return char.replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" })[c]); }

init();
