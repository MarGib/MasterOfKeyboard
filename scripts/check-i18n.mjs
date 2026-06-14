import fs from "node:fs/promises";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const appDir = path.join(root, "MasterOfKeyboard");
const languages = ["en", "de", "fr", "es", "it"];
const sources = await Promise.all([
  fs.readFile(path.join(appDir, "index.html"), "utf8"),
  fs.readFile(path.join(appDir, "app.js"), "utf8"),
  fs.readFile(path.join(appDir, "core.js"), "utf8"),
  fs.readFile(path.join(appDir, "studio.js"), "utf8")
]);

const candidates = new Set([
  "Język", "Układ klawiatury", "Automatycznie wybraliśmy język na podstawie ustawień przeglądarki.",
  "Zmień język", "Zachowaj", "Polski programisty", "Angielski QWERTY", "Niemiecki QWERTZ",
  "Francuski AZERTY", "Hiszpański QWERTY", "Włoski QWERTY", "Język interfejsu",
  "Wybierz język", "Wybierz układ klawiatury", "Klawiatura", "Spacja", "Wciśnięty",
  "GÓRNY RZĄD · sięgnij tylko wskazanym palcem", "DOLNY RZĄD · sięgnij tylko wskazanym palcem",
  "Przesuń palec w górę", "Przesuń palec w dół",
  "Właśnie zdobyłem nową odznakę w Master of Keyboard!",
  "Powtórka", "powtórek jest gotowych na dziś", "słabych klawiszy", "Kontrola mylonych par",
  "Rozdzielamy", "Trening klawiszy", "Sprawdzenie płynności", "błąd", "błędów", "pewność",
  "pomiar", "pomiary", "pomiarów", "próba", "próby", "prób", "wolne", "oczekiwano",
  "naciśnięto", "średnio", "Brak pomiarów", "czeka na dane", "LEWA", "PRAWA"
]);

function add(value) {
  const text = String(value || "")
    .replace(/\\n/g, " ")
    .replace(/\\"/g, "\"")
    .replace(/\\'/g, "'")
    .replace(/\\`/g, "`")
    .replace(/\\u([0-9a-f]{4})/gi, (_, code) => String.fromCharCode(parseInt(code, 16)))
    .replace(/\s+/g, " ")
    .trim();
  if (text.length < 2 || text.length > 620 || !/\p{L}/u.test(text)) return;
  if (/^(https?:|mailto:|#[0-9a-f]{3,8}$|[.#\[]|--|data-|aria-|mok-|Key[A-Z]|Digit\d|Shift|Control|Backspace|CapsLock|Bracket|Semicolon|Quote|Comma|Period|Slash|Space$)/i.test(text)) return;
  if (/[{}<>]/.test(text)) return;
  candidates.add(text);
}

const html = sources[0];
for (const match of html.matchAll(/>([^<>]+)</g)) add(match[1]);
for (const match of html.matchAll(/\b(?:aria-label|title|placeholder|content)="([^"]+)"/g)) add(match[1]);

for (const source of sources.slice(1)) {
  for (const match of source.matchAll(/(["'])((?:\\.|(?!\1)[\s\S])*?)\1/g)) add(match[2]);
  for (const match of source.matchAll(/(["'`])((?:\\.|(?!\1)[\s\S])*?)\1/g)) {
    const value = match[2];
    if (match[1] === "`" && value.includes("${")) value.split(/\$\{[^}]+\}/g).forEach(add);
    else add(value);
    for (const inner of value.matchAll(/>([^<>]+)</g)) add(inner[1]);
  }
}

const i18n = await fs.readFile(path.join(appDir, "i18n.js"), "utf8");
const dictionaryMatch = i18n.match(/const dictionaries = ([\s\S]*?);\n  const semanticOverrides =/);
if (!dictionaryMatch) throw new Error("Nie można odczytać słowników z MasterOfKeyboard/i18n.js.");
const dictionaries = JSON.parse(dictionaryMatch[1]);
const failures = [];

for (const language of languages) {
  const missing = [...candidates].filter(source => !Object.hasOwn(dictionaries[language] || {}, source));
  if (missing.length) failures.push(`${language}: brak ${missing.length} wpisów\n  - ${missing.slice(0, 20).join("\n  - ")}`);
}

if (failures.length) {
  console.error(`Niekompletne tłumaczenia. Uruchom: npm run i18n:generate\n\n${failures.join("\n\n")}`);
  process.exit(1);
}

console.log(`Tłumaczenia kompletne: ${candidates.size} tekstów × ${languages.length} języków.`);
