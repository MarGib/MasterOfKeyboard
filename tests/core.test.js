const test = require("node:test");
const assert = require("node:assert/strict");
const core = require("../MasterOfKeyboard/core.js");

test("calculates WPM and accuracy from all keystrokes, including corrected errors", () => {
  const session = {
    started: 1_000,
    correct: 50,
    attempts: 55,
    correctKeystrokes: 50,
    incorrectKeystrokes: 5,
    corrections: 3
  };
  const metrics = core.calculateTypingMetrics(session, 61_000);
  assert.equal(metrics.wpm, 10);
  assert.equal(metrics.cpm, 50);
  assert.equal(metrics.accuracy, 91);
  assert.equal(metrics.corrections, 3);
});

test("does not show misleading WPM from the first few keystrokes", () => {
  const metrics = core.calculateTypingMetrics({
    started: 1_000,
    correct: 1,
    attempts: 1,
    correctKeystrokes: 1
  }, 1_050);
  assert.equal(metrics.wpm, 0);
  assert.equal(metrics.cpm, 0);
  assert.equal(metrics.accuracy, 100);
});

test("normalizes pasted training text into a keyboard-friendly exercise", () => {
  assert.equal(core.normalizeTrainingText("  Ala\n\nma\tkota.  "), "Ala ma kota.");
  assert.equal(core.normalizeTrainingText("abcdef", 4), "abcd");
});

test("migrates legacy progress without losing lessons or sessions", () => {
  const migrated = core.migrateProgress({
    completed: [0, 1],
    sessions: [{ type: "Gra: Deszcz liter", wpm: 94, accuracy: 80, date: "2026-06-10T10:00:00.000Z" }],
    totalChars: 400,
    dailySeconds: 120
  }, new Date(2026, 5, 13, 12));
  assert.equal(migrated.version, 8);
  assert.deepEqual(migrated.completed, [0, 1]);
  assert.equal(migrated.sessions[0].kind, "game");
  assert.equal(migrated.sessions[0].wpm, null);
  assert.equal(migrated.totalCorrectChars, 400);
  assert.equal(migrated.activityDays["2026-06-13"], 120);
  assert.equal(migrated.profile.audience, "adult");
  assert.equal(migrated.profile.language, "");
  assert.equal(migrated.profile.keyboardLayout, "");
  assert.deepEqual(migrated.claimedRewards, []);
  assert.equal(migrated.bonusSparks, 0);
  assert.deepEqual(migrated.technique.rhythmIntervals, []);
  assert.deepEqual(migrated.learningPlan.reviews, {});
});

test("keeps a bounded private movement trace in session records", () => {
  const trace = Array.from({ length: 190 }, (_, index) => ({
    expected: "a",
    pressed: index === 189 ? "s" : "a",
    correct: index !== 189,
    reactionMs: 300 + index,
    intervalMs: 250
  }));
  const session = core.makeSessionRecord({ kind: "lesson", label: "Trace", attempts: 190, correctChars: 189, trace });
  assert.equal(session.trace.length, 160);
  assert.equal(session.trace.at(-1).pressed, "s");
  assert.equal(session.trace.at(-1).correct, false);
});

test("calculates current and longest real training streak", () => {
  const activity = {
    "2026-06-08": 60,
    "2026-06-09": 60,
    "2026-06-10": 60,
    "2026-06-12": 60,
    "2026-06-13": 60
  };
  const streak = core.streakSummary(activity, new Date(2026, 5, 13, 18));
  assert.deepEqual(streak, { current: 2, longest: 3, todaySeconds: 60, activeDays: 5 });
});

test("keeps a streak active before today's first training", () => {
  const streak = core.streakSummary({ "2026-06-11": 60, "2026-06-12": 60 }, new Date(2026, 5, 13, 8));
  assert.equal(streak.current, 2);
});

test("best WPM ignores games, tutorials and very short sessions", () => {
  const sessions = [
    core.makeSessionRecord({ kind: "game", label: "Gra", score: 900, accuracy: 100 }),
    core.makeSessionRecord({ kind: "lesson", label: "Krótka lekcja", durationSeconds: 4, correctChars: 40, attempts: 40, accuracy: 100, wpm: 120 }),
    core.makeSessionRecord({ kind: "speed-test", label: "Test", durationSeconds: 30, correctChars: 100, attempts: 104, accuracy: 96, wpm: 40 })
  ];
  assert.equal(core.summarizeSessions(sessions).bestWpm, 40);
});

test("records daily activity and total time", () => {
  const progress = core.createDefaultProgress(new Date(2026, 5, 13, 10));
  assert.equal(progress.profile.audience, "adult");
  core.recordActivity(progress, 95, new Date(2026, 5, 13, 11));
  core.recordActivity(progress, 25, new Date(2026, 5, 13, 12));
  assert.equal(progress.totalSeconds, 120);
  assert.equal(progress.activityDays["2026-06-13"], 120);
});

test("preserves a selected age group when migrating progress", () => {
  const progress = core.migrateProgress({ profile: { audience: "child-young", platform: "windows", goal: "start", configured: true } });
  assert.equal(progress.profile.audience, "child-young");
  assert.equal(progress.profile.configured, true);
});

test("builds daily, weekly and badge challenges from real training data", () => {
  const now = new Date(2026, 5, 14, 18);
  const progress = core.createDefaultProgress(now);
  progress.profile.dailyGoalMinutes = 5;
  progress.activityDays = { "2026-06-12": 120, "2026-06-13": 180, "2026-06-14": 300 };
  progress.completed = [0];
  progress.totalCorrectChars = 1200;
  progress.sessions = [
    core.makeSessionRecord({ kind: "lesson", label: "Lekcja", endedAt: now, attempts: 40, correctChars: 39, accuracy: 98, durationSeconds: 120 }),
    core.makeSessionRecord({ kind: "game", label: "Gra", endedAt: now, attempts: 20, correctChars: 18, accuracy: 90, durationSeconds: 60 })
  ];
  const summary = core.challengeSummary(progress, { now, tutorialGoal: 10 });
  assert.equal(summary.daily.every(item => item.completed), true);
  assert.equal(summary.weekly[0].completed, true);
  assert.equal(summary.badges.find(item => item.id === "home-row").completed, true);
  assert.equal(summary.badges.find(item => item.id === "thousand-chars").completed, true);
  assert.ok(summary.claimable.length >= 5);
});

test("claims each challenge reward only once", () => {
  const progress = core.createDefaultProgress();
  assert.equal(core.claimReward(progress, "badge-first-session", 25), true);
  assert.equal(core.claimReward(progress, "badge-first-session", 25), false);
  assert.equal(progress.bonusSparks, 25);
  assert.deepEqual(progress.claimedRewards, ["badge-first-session"]);
});

test("detects the finger movement direction for keyboard rows", () => {
  assert.equal(core.fingerDirection("Q"), "up");
  assert.equal(core.fingerDirection("Ć"), "down");
  assert.equal(core.fingerDirection("A"), "");
  assert.equal(core.fingerDirection("Ł"), "");
  assert.equal(core.fingerDirection(" "), "");
});

test("finds weak keys using accuracy and practice confidence", () => {
  const analysis = core.analyzeKeyPerformance({ a: 20, z: 2 }, { a: 0, z: 4 }, "az");
  assert.equal(analysis.weakKeys[0].key, "z");
  assert.equal(analysis.weakKeys[0].accuracy, 33);
  assert.equal(analysis.stats.find(item => item.key === "a").status, "stable");
});

test("coach prioritizes precision when recent accuracy is low", () => {
  const progress = core.createDefaultProgress();
  progress.keyHits = { a: 35, s: 20 };
  progress.keyMisses = { a: 10, s: 5 };
  progress.sessions = [
    core.makeSessionRecord({ kind: "lesson", label: "1", attempts: 20, correctChars: 16, accuracy: 80, wpm: 18 }),
    core.makeSessionRecord({ kind: "lesson", label: "2", attempts: 20, correctChars: 15, accuracy: 75, wpm: 17 }),
    core.makeSessionRecord({ kind: "lesson", label: "3", attempts: 20, correctChars: 16, accuracy: 80, wpm: 18 })
  ];
  const analysis = core.coachAnalysis(progress);
  assert.equal(analysis.stage, "precision");
  assert.equal(analysis.targetAccuracy, 92);
  assert.ok(analysis.focusKeys.includes("a"));
});

test("adaptive drill strongly repeats selected focus keys", () => {
  const drill = core.generateAdaptiveDrill(["z", "x"], 160);
  assert.ok(drill.length >= 160);
  assert.ok([...drill].filter(char => char === "z").length >= 8);
  assert.ok([...drill].filter(char => char === "x").length >= 8);
});

test("records technique reaction, rhythm, confusion and finger performance", () => {
  const technique = core.createTechniqueData();
  core.recordTechniqueEvent(technique, { expected: "e", pressed: "r", correct: false, reactionMs: 1200, intervalMs: 680 });
  core.recordTechniqueEvent(technique, { expected: "e", pressed: "e", correct: true, reactionMs: 600, intervalMs: 420 });
  assert.equal(technique.reactionByKey.e.count, 2);
  assert.equal(technique.reactionByKey.e.slowCount, 1);
  assert.equal(technique.confusions["e>r"], 1);
  assert.deepEqual(technique.rhythmIntervals, [680, 420]);
  assert.equal(technique.fingerStats["left-middle"].attempts, 2);
  assert.equal(technique.fingerStats["left-middle"].correct, 1);
});

test("caps rhythm history so progress data stays compact", () => {
  const technique = core.createTechniqueData();
  for (let index = 0; index < 300; index++) {
    core.recordTechniqueEvent(technique, { expected: "a", pressed: "a", correct: true, reactionMs: 400, intervalMs: 200 + index });
  }
  assert.equal(technique.rhythmIntervals.length, 240);
  assert.equal(technique.rhythmIntervals[0], 260);
});

test("analyzes slow keys, repeated confusions, rhythm and weak fingers", () => {
  const technique = core.createTechniqueData();
  [
    { expected: "e", pressed: "r", correct: false, reactionMs: 1300, intervalMs: 180 },
    { expected: "e", pressed: "r", correct: false, reactionMs: 1100, intervalMs: 900 },
    { expected: "e", pressed: "e", correct: true, reactionMs: 1000, intervalMs: 210 },
    { expected: "j", pressed: "j", correct: true, reactionMs: 300, intervalMs: 820 },
    { expected: "j", pressed: "j", correct: true, reactionMs: 320, intervalMs: 190 }
  ].forEach(event => core.recordTechniqueEvent(technique, event));
  const analysis = core.analyzeTechnique(technique);
  assert.equal(analysis.slowKeys[0].key, "e");
  assert.deepEqual(analysis.confusions[0], { expected: "e", pressed: "r", count: 2 });
  assert.equal(analysis.weakestFinger.id, "left-middle");
  assert.ok(analysis.rhythm.consistency < 70);
});

test("coach gives technique problems priority in adaptive focus", () => {
  const progress = core.createDefaultProgress();
  core.recordTechniqueEvent(progress.technique, { expected: "e", pressed: "r", correct: false, reactionMs: 1400, intervalMs: 500 });
  core.recordTechniqueEvent(progress.technique, { expected: "e", pressed: "r", correct: false, reactionMs: 1200, intervalMs: 500 });
  assert.equal(core.coachAnalysis(progress).focusKeys[0], "e");
});

test("placement assessment creates a suitable individual starting point", () => {
  const beginner = core.placementAssessment({ accuracy: 76, wpm: 11, attempts: 60, keyHits: { a: 15 }, keyMisses: { a: 6 } });
  assert.equal(beginner.recommendedLesson, 0);
  assert.equal(beginner.level, "start");

  const advanced = core.placementAssessment({ accuracy: 97, wpm: 42, attempts: 120, keyHits: { a: 40 }, keyMisses: { a: 1 } });
  assert.equal(advanced.recommendedLesson, 7);
  assert.equal(advanced.level, "advanced");
});

test("spaced reviews return failed and due keys first", () => {
  const progress = core.createDefaultProgress(new Date("2026-06-14T10:00:00Z"));
  core.recordReviewResult(progress, "a", true, new Date("2026-06-14T10:00:00Z"));
  core.recordReviewResult(progress, "z", false, new Date("2026-06-14T10:00:00Z"));
  const today = core.reviewPlan(progress, new Date("2026-06-14T12:00:00Z"));
  assert.equal(today.dueKeys[0].key, "z");
  assert.ok(today.dueFingers.includes("left-pinky"));
  const tomorrow = core.reviewPlan(progress, new Date("2026-06-15T12:00:00Z"));
  assert.ok(tomorrow.dueKeys.some(item => item.key === "a"));
});

test("confusion drill strongly alternates commonly confused pairs", () => {
  const drill = core.generateConfusionDrill([{ expected: "e", pressed: "r", count: 5 }], 120);
  assert.ok(drill.length >= 120);
  assert.ok(drill.includes("er"));
  assert.ok(drill.includes("re"));
});
