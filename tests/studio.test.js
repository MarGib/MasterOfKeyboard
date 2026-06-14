const test = require("node:test");
const assert = require("node:assert/strict");
const core = require("../MasterOfKeyboard/core.js");
const studio = require("../MasterOfKeyboard/studio.js");

test("builds a five-dimension mastery profile from real progress", () => {
  const progress = core.createDefaultProgress(new Date("2026-06-14T10:00:00Z"));
  progress.keyHits = Object.fromEntries([..."qwertyuiopasdfghjklzxcvbnm"].map(key => [key, 25]));
  progress.keyMisses = { a: 1, s: 2 };
  progress.activityDays = { "2026-06-12": 300, "2026-06-13": 300, "2026-06-14": 300 };
  progress.sessions = [core.makeSessionRecord({ kind: "lesson", label: "Lesson", attempts: 100, correctChars: 97, accuracy: 97 })];
  for (let index = 0; index < 20; index++) core.recordTechniqueEvent(progress.technique, { expected: "a", pressed: "a", correct: true, reactionMs: 420, intervalMs: 350 });
  const profile = studio.masteryProfile(progress, core);
  assert.equal(profile.dimensions.length, 5);
  assert.ok(profile.score >= 60);
  assert.equal(profile.keyAnalysis.stats.length, 26);
});

test("replay highlights errors and slow movements", () => {
  const replay = studio.sessionReplay({
    trace: [
      { expected: "a", pressed: "a", correct: true, reactionMs: 300 },
      { expected: "s", pressed: "d", correct: false, reactionMs: 500 },
      { expected: "f", pressed: "f", correct: true, reactionMs: 1400 }
    ]
  });
  assert.equal(replay.errors.length, 1);
  assert.equal(replay.slow.length, 1);
  assert.equal(replay.worst.expected, "s");
});
