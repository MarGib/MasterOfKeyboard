const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const source = fs.readFileSync(path.resolve(__dirname, "../MasterOfKeyboard/i18n.js"), "utf8");

function loadI18n(language) {
  const values = new Map([["mok-language", language]]);
  const sandbox = {
    window: {},
    localStorage: {
      getItem: key => values.get(key) || null,
      setItem: (key, value) => values.set(key, value)
    },
    navigator: { languages: [language], language },
    Intl,
    WeakMap,
    WeakSet,
    MutationObserver: function MutationObserver() { this.observe = () => {}; },
    document: { documentElement: {}, body: null },
    Node: { TEXT_NODE: 3, ELEMENT_NODE: 1 }
  };
  sandbox.window = sandbox;
  vm.runInNewContext(source, sandbox);
  return sandbox.MOKI18n;
}

test("translates every supported language and keeps translated text idempotent", () => {
  for (const language of ["en", "de", "fr", "es", "it"]) {
    const i18n = loadI18n(language);
    assert.notEqual(i18n.t("Test poziomujący"), "Test poziomujący");
    assert.notEqual(i18n.t("Powtórka pamięci palców"), "Powtórka pamięci palców");
  }

  const german = loadI18n("de");
  for (const value of ["Trainer", "Training", "Grundhaltung", "Intelligenter Trainer", "Einstufungstest"]) {
    assert.equal(german.t(value), value);
  }
  assert.equal(german.t("Trening klawiszy A · S"), "Tastaturtraining A · S");
  assert.equal(german.t("1 błąd · pewność 5%"), "1 Fehler · Vertrauen 5%");
});
