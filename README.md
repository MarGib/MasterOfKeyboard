# Master of Keyboard

[![Version](https://img.shields.io/badge/version-2.2.0-7667e8)](VERSION)
[![Tests](https://img.shields.io/badge/tests-27%20passing-35b99a)](tests/core.test.js)
[![GitHub Pages](https://img.shields.io/badge/live-GitHub%20Pages-f16858)](https://margib.github.io/MasterOfKeyboard/)

**Live application / Publiczna aplikacja:**

[https://margib.github.io/MasterOfKeyboard/](https://margib.github.io/MasterOfKeyboard/)

![Lesson view with live coach and on-screen keyboard](docs/screenshot.png)

---

## English

Master of Keyboard is a free, privacy-friendly touch-typing trainer that turns
learning into a personalized path. It combines guided technique lessons, an
adaptive coach, visual finger guidance, games, speed tests and progress
analytics in one installable web application.

The application runs entirely in the browser. Training history and preferences
are stored locally, without accounts, fingerprinting or collecting personal
training data.

### What makes it different

- **Placement test and personal learning path** choose a suitable starting
  lesson based on real accuracy, speed and difficult keys.
- **Spaced repetition** brings weak letters and fingers back at the right time.
- **Confused-pair drills** automatically train characters that are repeatedly
  swapped while typing.
- **Live adaptive coach** reacts immediately to mistakes, hesitation, rhythm
  and accurate streaks instead of waiting until the end.
- **Technique-first learning** shows the correct finger, row direction and
  on-screen key while explaining how hands should move.
- **Eight learning games** develop reflexes, rhythm, special-character skills,
  word building and finger memory.
- **Multilingual experience** supports Polish, English, German, French,
  Spanish and Italian, including QWERTY, QWERTZ and AZERTY layouts.
- **Accessible and responsive interface** includes a large-text mode, strong
  focus states, reduced-motion support and compact laptop/tablet layouts.
- **Motivation system** includes daily goals, streaks, challenges, sparks,
  badges and shareable achievement cards.
- **PWA support** allows installation and offline use after the first visit.

### Quick start

No dependencies or build step are required.

```bash
python3 -m http.server 4173 --directory MasterOfKeyboard
```

Open [http://localhost:4173](http://localhost:4173).

Run the learning-engine tests:

```bash
npm test
```

### Versioning and releases

The project uses [Semantic Versioning](https://semver.org/):

- `MAJOR` for incompatible or fundamental product changes,
- `MINOR` for backward-compatible features,
- `PATCH` for backward-compatible fixes.

The current version is stored in [`VERSION`](VERSION), exposed to the
application through [`MasterOfKeyboard/version.js`](MasterOfKeyboard/version.js)
and documented in [`CHANGELOG.md`](CHANGELOG.md). The same version also
invalidates the PWA application cache.

GitHub Pages is automatically deployed after every push to `main`.

---

## Polski

Master of Keyboard to bezpłatny, przyjazny prywatności trener pisania
bezwzrokowego, który zmienia naukę w indywidualną ścieżkę. Łączy prowadzony
samouczek techniki, inteligentnego trenera, wizualne wskazówki palców, gry,
testy szybkości i analizę postępów w jednej instalowalnej aplikacji internetowej.

Aplikacja działa w całości w przeglądarce. Historia treningów i ustawienia są
zapisywane lokalnie, bez konta, fingerprintingu i zbierania osobistych danych
treningowych.

### Najważniejsze możliwości

- **Test poziomujący i indywidualna ścieżka nauki** dobierają właściwą lekcję
  startową na podstawie dokładności, tempa i trudnych klawiszy.
- **Powtórki rozłożone w czasie** przypominają słabe litery i palce we właściwym
  momencie.
- **Ćwiczenia mylonych par** automatycznie trenują znaki regularnie zamieniane
  podczas pisania.
- **Trener reagujący na żywo** od razu odpowiada na błąd, zawahanie, rytm
  i dłuższą serię poprawnych znaków.
- **Nauka prawidłowej techniki** pokazuje właściwy palec, kierunek ruchu między
  rzędami i podświetlony klawisz ekranowy.
- **Osiem gier edukacyjnych** rozwija refleks, rytm, znaki specjalne, budowanie
  słów i pamięć palców.
- **Sześć wersji językowych** obejmuje polski, angielski, niemiecki, francuski,
  hiszpański i włoski oraz układy QWERTY, QWERTZ i AZERTY.
- **Dostępny i responsywny interfejs** oferuje duży tekst, wyraźny fokus,
  ograniczenie animacji oraz zwarte układy laptopowe i tabletowe.
- **System motywacji** zawiera cele dzienne, serie, wyzwania, iskry, odznaki
  i gotowe do udostępnienia karty osiągnięć.
- **Tryb PWA** pozwala zainstalować aplikację i używać jej offline po pierwszym
  otwarciu.

### Szybkie uruchomienie

Projekt nie wymaga instalowania zależności ani procesu budowania.

```bash
python3 -m http.server 4173 --directory MasterOfKeyboard
```

Otwórz [http://localhost:4173](http://localhost:4173).

Uruchom testy silnika nauki:

```bash
npm test
```

### Wersjonowanie i wydania

Projekt korzysta z [wersjonowania semantycznego](https://semver.org/lang/pl/):

- `MAJOR` oznacza niekompatybilne lub fundamentalne zmiany produktu,
- `MINOR` oznacza nowe funkcje zachowujące kompatybilność,
- `PATCH` oznacza kompatybilne poprawki.

Bieżąca wersja znajduje się w pliku [`VERSION`](VERSION), jest udostępniana
aplikacji przez
[`MasterOfKeyboard/version.js`](MasterOfKeyboard/version.js) i opisana
w [`CHANGELOG.md`](CHANGELOG.md). Ten sam numer odświeża również cache PWA.

GitHub Pages publikuje nową wersję automatycznie po każdym pushu do `main`.

---

## Author / Autor

Created and published by **Mariusz Gibki**.

Stworzone i opublikowane przez **Mariusza Gibkiego**.

- Email: [mariusz.gibki@gmail.com](mailto:mariusz.gibki@gmail.com)
- Blog: [margib.blogspot.com](https://margib.blogspot.com)
