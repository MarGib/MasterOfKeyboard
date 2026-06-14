(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.MOKCore = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  const DATA_VERSION = 8;
  const MAX_RHYTHM_INTERVALS = 240;
  const REVIEW_INTERVAL_DAYS = [0, 1, 3, 7, 14, 30];
  const FINGER_DEFINITIONS = [
    { id: "left-pinky", label: "Lewy mały", hand: "left", keys: "`1qaz" },
    { id: "left-ring", label: "Lewy serdeczny", hand: "left", keys: "2wsx" },
    { id: "left-middle", label: "Lewy środkowy", hand: "left", keys: "3edc" },
    { id: "left-index", label: "Lewy wskazujący", hand: "left", keys: "45rtfgvb" },
    { id: "right-index", label: "Prawy wskazujący", hand: "right", keys: "67yuhjnm" },
    { id: "right-middle", label: "Prawy środkowy", hand: "right", keys: "8ik," },
    { id: "right-ring", label: "Prawy serdeczny", hand: "right", keys: "9ol." },
    { id: "right-pinky", label: "Prawy mały", hand: "right", keys: "0p;/'-=[]\\" },
    { id: "thumbs", label: "Kciuki", hand: "both", keys: " " }
  ];
  const DEFAULT_PROFILE = {
    platform: "",
    goal: "",
    audience: "adult",
    language: "",
    keyboardLayout: "",
    dailyGoalMinutes: 10,
    configured: false
  };

  function number(value, fallback = 0) {
    return Number.isFinite(Number(value)) ? Number(value) : fallback;
  }

  function clamp(value, min, max) {
    return Math.min(max, Math.max(min, value));
  }

  function baseKey(char = "") {
    return String(char).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace("ł", "l");
  }

  function normalizeTrainingText(value = "", maxLength = 5000) {
    return String(value)
      .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, Math.max(1, number(maxLength, 5000)));
  }

  function fingerDirection(char = "") {
    const key = baseKey(char);
    if ("`1234567890-=qwertyuiop[]\\".includes(key)) return "up";
    if ("zxcvbnm,./".includes(key)) return "down";
    return "";
  }

  function fingerForKey(char = "") {
    const key = baseKey(char);
    return FINGER_DEFINITIONS.find(item => item.keys.includes(key)) || null;
  }

  function createTechniqueData() {
    return {
      reactionByKey: {},
      confusions: {},
      rhythmIntervals: [],
      fingerStats: {}
    };
  }

  function createLearningPlan() {
    return {
      placement: null,
      reviews: {}
    };
  }

  function migrateLearningPlan(raw = {}) {
    const source = raw && typeof raw === "object" ? raw : {};
    const reviews = source.reviews && typeof source.reviews === "object" ? Object.fromEntries(
      Object.entries(source.reviews).map(([key, value]) => {
        const item = value && typeof value === "object" ? value : {};
        return [baseKey(key), {
          box: clamp(number(item.box, 0), 0, REVIEW_INTERVAL_DAYS.length - 1),
          successes: Math.max(0, number(item.successes, 0)),
          failures: Math.max(0, number(item.failures, 0)),
          lastReviewed: item.lastReviewed || null,
          nextDue: item.nextDue || null
        }];
      }).filter(([key]) => /^[a-z]$/.test(key))
    ) : {};
    return {
      placement: source.placement && typeof source.placement === "object" ? { ...source.placement } : null,
      reviews
    };
  }

  function migrateTechnique(raw = {}) {
    const source = raw && typeof raw === "object" ? raw : {};
    return {
      reactionByKey: source.reactionByKey && typeof source.reactionByKey === "object" ? { ...source.reactionByKey } : {},
      confusions: source.confusions && typeof source.confusions === "object" ? { ...source.confusions } : {},
      rhythmIntervals: Array.isArray(source.rhythmIntervals)
        ? source.rhythmIntervals.map(value => number(value, 0)).filter(value => value >= 40 && value <= 3000).slice(-MAX_RHYTHM_INTERVALS)
        : [],
      fingerStats: source.fingerStats && typeof source.fingerStats === "object" ? { ...source.fingerStats } : {}
    };
  }

  function dayKey(input = new Date()) {
    const date = input instanceof Date ? input : new Date(input);
    const safeDate = Number.isNaN(date.getTime()) ? new Date() : date;
    const year = safeDate.getFullYear();
    const month = String(safeDate.getMonth() + 1).padStart(2, "0");
    const day = String(safeDate.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  }

  function shiftDay(key, amount) {
    const [year, month, day] = key.split("-").map(Number);
    const date = new Date(year, month - 1, day + amount, 12);
    return dayKey(date);
  }

  function createDefaultProgress(now = new Date()) {
    const timestamp = new Date(now).toISOString();
    return {
      version: DATA_VERSION,
      completed: [],
      tutorialCompleted: [],
      sessions: [],
      totalChars: 0,
      totalCorrectChars: 0,
      totalSeconds: 0,
      bestWpm: 0,
      keyHits: {},
      keyMisses: {},
      technique: createTechniqueData(),
      learningPlan: createLearningPlan(),
      activityDays: {},
      claimedRewards: [],
      bonusSparks: 0,
      profile: { ...DEFAULT_PROFILE },
      createdAt: timestamp,
      updatedAt: timestamp
    };
  }

  function sessionKind(type = "") {
    const value = String(type);
    if (value.startsWith("Gra")) return "game";
    if (value === "Test") return "speed-test";
    if (value === "Samouczek") return "tutorial";
    return "lesson";
  }

  function migrateSession(session, index = 0) {
    const kind = session.kind || sessionKind(session.type);
    const endedAt = session.endedAt || session.date || null;
    const durationSeconds = number(session.durationSeconds, 0) || null;
    const typedChars = number(session.typedChars, number(session.attempts, 0));
    const correctChars = number(session.correctChars, Math.max(0, typedChars - number(session.errors, 0)));
    const attempts = number(session.attempts, typedChars);
    const errors = number(session.errors, Math.max(0, attempts - correctChars));
    const accuracy = Number.isFinite(Number(session.accuracy))
      ? clamp(Math.round(Number(session.accuracy)), 0, 100)
      : attempts ? clamp(Math.round(correctChars / attempts * 100), 0, 100) : 0;
    const typingKind = kind === "lesson" || kind === "speed-test";

    const trace = Array.isArray(session.trace) ? session.trace.slice(-160).map(event => ({
      expected: String(event && event.expected || "").slice(0, 1),
      pressed: String(event && event.pressed || "").slice(0, 1),
      correct: event && event.correct !== false,
      reactionMs: Math.max(0, number(event && event.reactionMs, 0)),
      intervalMs: Math.max(0, number(event && event.intervalMs, 0))
    })) : [];

    return {
      id: session.id || `legacy-${endedAt || "session"}-${index}`,
      kind,
      label: session.label || session.type || "Sesja",
      startedAt: session.startedAt || null,
      endedAt,
      durationSeconds,
      typedChars,
      correctChars,
      attempts,
      errors,
      corrections: number(session.corrections, 0),
      accuracy,
      wpm: typingKind && Number.isFinite(Number(session.wpm)) ? Math.max(0, Math.round(Number(session.wpm))) : null,
      cpm: typingKind && Number.isFinite(Number(session.cpm)) ? Math.max(0, Math.round(Number(session.cpm))) : null,
      score: kind === "game" ? number(session.score, 0) : null,
      level: kind === "game" ? number(session.level, 0) : null,
      trace
    };
  }

  function migrateProgress(raw, now = new Date()) {
    const base = createDefaultProgress(now);
    const source = raw && typeof raw === "object" ? raw : {};
    const sessions = Array.isArray(source.sessions) ? source.sessions.map(migrateSession) : [];
    const activityDays = source.activityDays && typeof source.activityDays === "object" ? { ...source.activityDays } : {};
    const legacyDailySeconds = number(source.dailySeconds, 0);
    if (legacyDailySeconds > 0 && !activityDays[dayKey(now)]) activityDays[dayKey(now)] = legacyDailySeconds;
    const sourceProfile = source.profile && typeof source.profile === "object" ? source.profile : {};
    const profile = {
      ...DEFAULT_PROFILE,
      ...sourceProfile,
      dailyGoalMinutes: clamp(number(sourceProfile.dailyGoalMinutes, 10), 5, 60)
    };
    profile.configured = Boolean(profile.configured && profile.platform && profile.goal);

    const progress = {
      ...base,
      ...source,
      version: DATA_VERSION,
      completed: Array.isArray(source.completed) ? [...new Set(source.completed.map(Number).filter(Number.isFinite))] : [],
      tutorialCompleted: Array.isArray(source.tutorialCompleted) ? [...new Set(source.tutorialCompleted.map(Number).filter(Number.isFinite))] : [],
      sessions,
      totalChars: Math.max(0, number(source.totalChars, 0)),
      totalCorrectChars: Math.max(0, number(source.totalCorrectChars, source.totalChars || 0)),
      totalSeconds: Math.max(0, number(source.totalSeconds, 0)),
      keyHits: source.keyHits && typeof source.keyHits === "object" ? { ...source.keyHits } : {},
      keyMisses: source.keyMisses && typeof source.keyMisses === "object" ? { ...source.keyMisses } : {},
      technique: migrateTechnique(source.technique),
      learningPlan: migrateLearningPlan(source.learningPlan),
      activityDays,
      claimedRewards: Array.isArray(source.claimedRewards) ? [...new Set(source.claimedRewards.map(String).filter(Boolean))] : [],
      bonusSparks: Math.max(0, number(source.bonusSparks, 0)),
      profile,
      createdAt: source.createdAt || base.createdAt,
      updatedAt: new Date(now).toISOString()
    };
    progress.bestWpm = summarizeSessions(sessions).bestWpm;
    delete progress.day;
    delete progress.dailySeconds;
    return progress;
  }

  function calculateTypingMetrics(session, now = Date.now()) {
    const started = number(session.started, 0);
    const durationSeconds = started ? Math.max(0, (number(now, Date.now()) - started) / 1000) : 0;
    const minutes = durationSeconds / 60;
    const correctChars = Math.max(0, number(session.correct, 0));
    const attempts = Math.max(0, number(session.attempts, Array.isArray(session.typed) ? session.typed.length : session.index || 0));
    const correctKeystrokes = Math.max(0, number(session.correctKeystrokes, correctChars));
    const enoughSample = durationSeconds >= 3 && correctChars >= 5;
    return {
      durationSeconds: Math.round(durationSeconds),
      wpm: enoughSample && minutes ? Math.max(0, Math.round((correctChars / 5) / minutes)) : 0,
      cpm: enoughSample && minutes ? Math.max(0, Math.round(correctChars / minutes)) : 0,
      accuracy: attempts ? clamp(Math.round(correctKeystrokes / attempts * 100), 0, 100) : 100,
      attempts,
      correctChars,
      errors: Math.max(0, number(session.incorrectKeystrokes, session.errors || 0)),
      corrections: Math.max(0, number(session.corrections, 0))
    };
  }

  function makeSessionRecord(options) {
    const endedAt = options.endedAt ? new Date(options.endedAt) : new Date();
    const durationSeconds = Math.max(0, number(options.durationSeconds, 0));
    const attempts = Math.max(0, number(options.attempts, 0));
    const correctChars = Math.max(0, number(options.correctChars, 0));
    const errors = Math.max(0, number(options.errors, attempts - correctChars));
    return migrateSession({
      id: options.id || `${endedAt.getTime()}-${Math.random().toString(36).slice(2, 8)}`,
      kind: options.kind,
      label: options.label,
      startedAt: options.startedAt || (durationSeconds ? new Date(endedAt.getTime() - durationSeconds * 1000).toISOString() : null),
      endedAt: endedAt.toISOString(),
      durationSeconds,
      typedChars: number(options.typedChars, attempts),
      correctChars,
      attempts,
      errors,
      corrections: number(options.corrections, 0),
      accuracy: options.accuracy,
      wpm: options.wpm,
      cpm: options.cpm,
      score: options.score,
      level: options.level,
      trace: options.trace
    });
  }

  function isQualifiedWpmSession(session) {
    return session.kind === "speed-test"
      && Number.isFinite(Number(session.wpm))
      && number(session.durationSeconds, 0) >= 15
      && number(session.correctChars, 0) >= 20
      && number(session.accuracy, 0) >= 85;
  }

  function summarizeSessions(sessions = []) {
    const normalized = sessions.map(migrateSession);
    const accuracySessions = normalized.filter(session => Number.isFinite(Number(session.accuracy)));
    const qualified = normalized.filter(isQualifiedWpmSession);
    return {
      totalSessions: normalized.length,
      typingSessions: normalized.filter(session => session.kind === "lesson" || session.kind === "speed-test"),
      accuracy: accuracySessions.length
        ? Math.round(accuracySessions.reduce((sum, session) => sum + session.accuracy, 0) / accuracySessions.length)
        : 0,
      bestWpm: qualified.length ? Math.max(...qualified.map(session => session.wpm)) : 0
    };
  }

  function recordActivity(progress, seconds, when = new Date()) {
    const duration = Math.max(0, Math.round(number(seconds, 0)));
    if (!duration) return progress;
    const key = dayKey(when);
    progress.activityDays ||= {};
    progress.activityDays[key] = number(progress.activityDays[key], 0) + duration;
    progress.totalSeconds = number(progress.totalSeconds, 0) + duration;
    progress.updatedAt = new Date(when).toISOString();
    return progress;
  }

  function streakSummary(activityDays = {}, now = new Date()) {
    const active = new Set(Object.entries(activityDays).filter(([, seconds]) => number(seconds, 0) > 0).map(([key]) => key));
    const today = dayKey(now);
    let cursor = active.has(today) ? today : shiftDay(today, -1);
    let current = 0;
    while (active.has(cursor)) {
      current++;
      cursor = shiftDay(cursor, -1);
    }

    const sorted = [...active].sort();
    let longest = 0;
    let run = 0;
    let previous = null;
    sorted.forEach(key => {
      run = previous && shiftDay(previous, 1) === key ? run + 1 : 1;
      longest = Math.max(longest, run);
      previous = key;
    });
    return { current, longest, todaySeconds: number(activityDays[today], 0), activeDays: active.size };
  }

  function average(values = []) {
    return values.length ? Math.round(values.reduce((sum, value) => sum + number(value, 0), 0) / values.length) : 0;
  }

  function recordTechniqueEvent(technique, event = {}) {
    const data = technique && typeof technique === "object" ? technique : createTechniqueData();
    data.reactionByKey = data.reactionByKey && typeof data.reactionByKey === "object" ? data.reactionByKey : {};
    data.confusions = data.confusions && typeof data.confusions === "object" ? data.confusions : {};
    data.rhythmIntervals = Array.isArray(data.rhythmIntervals) ? data.rhythmIntervals : [];
    data.fingerStats = data.fingerStats && typeof data.fingerStats === "object" ? data.fingerStats : {};
    const expected = baseKey(event.expected);
    const pressed = baseKey(event.pressed);
    const correct = Boolean(event.correct);
    const reactionMs = number(event.reactionMs, 0);
    const intervalMs = number(event.intervalMs, 0);
    const measurableKey = /^[a-z]$/.test(expected);

    if (measurableKey && reactionMs >= 40 && reactionMs <= 5000) {
      const current = data.reactionByKey[expected] || {};
      data.reactionByKey[expected] = {
        totalMs: Math.max(0, number(current.totalMs, 0)) + reactionMs,
        count: Math.max(0, number(current.count, 0)) + 1,
        slowCount: Math.max(0, number(current.slowCount, 0)) + (reactionMs >= 900 ? 1 : 0)
      };
    }
    if (!correct && measurableKey && /^[a-z]$/.test(pressed) && expected !== pressed) {
      const pair = `${expected}>${pressed}`;
      data.confusions[pair] = Math.max(0, number(data.confusions[pair], 0)) + 1;
    }
    if (intervalMs >= 40 && intervalMs <= 3000) {
      data.rhythmIntervals.push(intervalMs);
      data.rhythmIntervals = data.rhythmIntervals.slice(-MAX_RHYTHM_INTERVALS);
    }
    const finger = fingerForKey(expected);
    if (finger) {
      const current = data.fingerStats[finger.id] || {};
      data.fingerStats[finger.id] = {
        attempts: Math.max(0, number(current.attempts, 0)) + 1,
        correct: Math.max(0, number(current.correct, 0)) + (correct ? 1 : 0),
        totalMs: Math.max(0, number(current.totalMs, 0)) + (reactionMs >= 40 && reactionMs <= 5000 ? reactionMs : 0),
        reactionCount: Math.max(0, number(current.reactionCount, 0)) + (reactionMs >= 40 && reactionMs <= 5000 ? 1 : 0)
      };
    }
    return data;
  }

  function rhythmAnalysis(intervals = []) {
    const values = intervals.map(value => number(value, 0)).filter(value => value >= 40 && value <= 3000);
    const mean = values.length ? values.reduce((sum, value) => sum + value, 0) / values.length : 0;
    const variance = values.length ? values.reduce((sum, value) => sum + (value - mean) ** 2, 0) / values.length : 0;
    const deviation = Math.sqrt(variance);
    const variation = mean ? deviation / mean : 0;
    const consistency = values.length < 4 ? 0 : clamp(Math.round(100 - Math.min(100, variation * 115)), 0, 100);
    const status = values.length < 4 ? "Brak danych" : consistency < 45 ? "Nierówny" : consistency < 70 ? "Rozwijający się" : "Stabilny";
    return { sampleCount: values.length, averageMs: Math.round(mean), deviationMs: Math.round(deviation), consistency, status, recent: values.slice(-24) };
  }

  function analyzeTechnique(raw = {}) {
    const technique = migrateTechnique(raw);
    const reactionKeys = Object.entries(technique.reactionByKey).map(([key, value]) => {
      const count = Math.max(0, number(value && value.count, 0));
      const totalMs = Math.max(0, number(value && value.totalMs, 0));
      const slowCount = Math.max(0, number(value && value.slowCount, 0));
      return { key, count, averageMs: count ? Math.round(totalMs / count) : 0, slowRate: count ? Math.round(slowCount / count * 100) : 0 };
    }).filter(item => item.count).sort((a, b) => b.averageMs - a.averageMs || b.count - a.count);
    const reactionSamples = reactionKeys.reduce((sum, item) => sum + item.count, 0);
    const averageReactionMs = reactionSamples
      ? Math.round(reactionKeys.reduce((sum, item) => sum + item.averageMs * item.count, 0) / reactionSamples)
      : 0;
    const confusions = Object.entries(technique.confusions).map(([pair, count]) => {
      const [expected, pressed] = pair.split(">");
      return { expected, pressed, count: Math.max(0, number(count, 0)) };
    }).filter(item => item.expected && item.pressed && item.count).sort((a, b) => b.count - a.count).slice(0, 8);
    const fingerStats = FINGER_DEFINITIONS.map(definition => {
      const value = technique.fingerStats[definition.id] || {};
      const attempts = Math.max(0, number(value.attempts, 0));
      const correct = Math.max(0, number(value.correct, 0));
      const reactionCount = Math.max(0, number(value.reactionCount, 0));
      return {
        ...definition,
        attempts,
        correct,
        accuracy: attempts ? Math.round(correct / attempts * 100) : null,
        averageMs: reactionCount ? Math.round(Math.max(0, number(value.totalMs, 0)) / reactionCount) : 0
      };
    });
    const handStats = ["left", "right"].map(hand => {
      const fingers = fingerStats.filter(item => item.hand === hand);
      const attempts = fingers.reduce((sum, item) => sum + item.attempts, 0);
      const correct = fingers.reduce((sum, item) => sum + item.correct, 0);
      const reactionSamples = fingers.reduce((sum, item) => sum + Math.max(0, number((technique.fingerStats[item.id] || {}).reactionCount, 0)), 0);
      const totalMs = fingers.reduce((sum, item) => sum + Math.max(0, number((technique.fingerStats[item.id] || {}).totalMs, 0)), 0);
      return { hand, attempts, accuracy: attempts ? Math.round(correct / attempts * 100) : null, averageMs: reactionSamples ? Math.round(totalMs / reactionSamples) : 0 };
    });
    const attemptedFingers = fingerStats.filter(item => item.attempts && item.id !== "thumbs");
    const weakestFinger = attemptedFingers.sort((a, b) => (a.accuracy ?? 101) - (b.accuracy ?? 101) || b.averageMs - a.averageMs)[0] || null;
    return {
      sampleCount: reactionSamples,
      averageReactionMs,
      reactionKeys,
      slowKeys: reactionKeys.slice(0, 6),
      confusions,
      rhythm: rhythmAnalysis(technique.rhythmIntervals),
      fingerStats,
      handStats,
      weakestFinger
    };
  }

  function analyzeKeyPerformance(keyHits = {}, keyMisses = {}, keys = "abcdefghijklmnopqrstuvwxyz") {
    const uniqueKeys = [...new Set([...String(keys)].map(baseKey).filter(Boolean))];
    const stats = uniqueKeys.map(key => {
      const hits = Math.max(0, number(keyHits[key], 0));
      const misses = Math.max(0, number(keyMisses[key], 0));
      const attempts = hits + misses;
      const accuracy = attempts ? Math.round(hits / attempts * 100) : null;
      const confidence = Math.round(Math.min(100, attempts / 20 * 100));
      const mastery = attempts ? Math.round(accuracy * (.35 + .65 * confidence / 100)) : 0;
      const need = 100 - mastery;
      const status = !attempts ? "untrained" : accuracy < 80 && attempts >= 3 ? "critical" : mastery < 70 ? "learning" : "stable";
      return { key, hits, misses, attempts, accuracy, confidence, mastery, need, status };
    });
    const attempted = stats.filter(item => item.attempts).sort((a, b) => b.need - a.need || b.misses - a.misses || a.key.localeCompare(b.key));
    return {
      stats,
      attempted,
      weakKeys: attempted.slice(0, 6),
      untrainedKeys: stats.filter(item => !item.attempts),
      totalAttempts: stats.reduce((sum, item) => sum + item.attempts, 0),
      averageMastery: attempted.length ? average(attempted.map(item => item.mastery)) : 0
    };
  }

  function placementAssessment(result = {}) {
    const accuracy = clamp(number(result.accuracy, 0), 0, 100);
    const wpm = Math.max(0, number(result.wpm, 0));
    const attempts = Math.max(0, number(result.attempts, 0));
    const keyAnalysis = analyzeKeyPerformance(result.keyHits, result.keyMisses);
    const weakKeys = keyAnalysis.weakKeys.filter(item => item.misses > 0).map(item => item.key).slice(0, 5);
    const joined = weakKeys.join("");
    let recommendedLesson = 0;
    let level = "start";
    let title = "Fundamenty i pozycja bazowa";
    if (attempts >= 30 && accuracy >= 94 && wpm >= 32) {
      recommendedLesson = 7;
      level = "advanced";
      title = "Płynność i kontrolowane tempo";
    } else if (attempts >= 25 && accuracy >= 90 && wpm >= 20) {
      recommendedLesson = joined && [...joined].some(key => "qwertyuiop".includes(key)) ? 3
        : joined && [...joined].some(key => "zxcvbnm".includes(key)) ? 4 : 5;
      level = "developing";
      title = "Łączenie rzędów i naturalne słowa";
    } else if (attempts >= 15 && accuracy >= 82) {
      recommendedLesson = joined && [...joined].every(key => "hjkl".includes(key)) ? 2 : 1;
      level = "foundation";
      title = "Pewność pojedynczych palców";
    }
    return {
      completedAt: result.completedAt || new Date().toISOString(),
      accuracy: Math.round(accuracy),
      wpm: Math.round(wpm),
      attempts,
      level,
      title,
      recommendedLesson,
      weakKeys
    };
  }

  function recordReviewResult(progress, char, correct, now = new Date()) {
    if (!progress || !/^[a-z]$/.test(baseKey(char))) return null;
    progress.learningPlan = migrateLearningPlan(progress.learningPlan);
    const key = baseKey(char);
    const current = progress.learningPlan.reviews[key] || { box: 0, successes: 0, failures: 0 };
    const reviewed = now instanceof Date ? new Date(now) : new Date(now);
    const safeNow = Number.isNaN(reviewed.getTime()) ? new Date() : reviewed;
    const wasDue = !current.nextDue || new Date(current.nextDue).getTime() <= safeNow.getTime();
    const box = correct
      ? wasDue ? Math.min(REVIEW_INTERVAL_DAYS.length - 1, number(current.box, 0) + 1) : number(current.box, 0)
      : Math.max(0, number(current.box, 0) - 2);
    const due = correct && !wasDue && current.nextDue ? new Date(current.nextDue) : new Date(safeNow);
    if (!(correct && !wasDue && current.nextDue)) due.setDate(due.getDate() + REVIEW_INTERVAL_DAYS[box]);
    const item = {
      box,
      successes: Math.max(0, number(current.successes, 0)) + (correct ? 1 : 0),
      failures: Math.max(0, number(current.failures, 0)) + (correct ? 0 : 1),
      lastReviewed: safeNow.toISOString(),
      nextDue: due.toISOString()
    };
    progress.learningPlan.reviews[key] = item;
    return item;
  }

  function reviewPlan(progress = {}, now = new Date(), limit = 6) {
    const plan = migrateLearningPlan(progress.learningPlan);
    const keyAnalysis = analyzeKeyPerformance(progress.keyHits, progress.keyMisses);
    const technique = analyzeTechnique(progress.technique);
    const timestamp = (now instanceof Date ? now : new Date(now)).getTime();
    const dueKeys = Object.entries(plan.reviews)
      .filter(([, item]) => !item.nextDue || new Date(item.nextDue).getTime() <= timestamp)
      .map(([key, item]) => ({ key, ...item, source: "scheduled" }));
    keyAnalysis.weakKeys.filter(item => item.misses > 0).forEach(item => {
      if (!plan.reviews[item.key] && !dueKeys.some(entry => entry.key === item.key)) dueKeys.push({ key: item.key, box: 0, failures: item.misses, source: "weak" });
    });
    dueKeys.sort((a, b) => number(b.failures, 0) - number(a.failures, 0) || number(a.box, 0) - number(b.box, 0));
    const selected = dueKeys.slice(0, Math.max(1, number(limit, 6)));
    const dueFingers = [...new Set(selected.map(item => fingerForKey(item.key)?.id).filter(Boolean))];
    const future = Object.values(plan.reviews).map(item => item.nextDue).filter(Boolean).sort()[0] || null;
    return {
      dueKeys: selected,
      dueFingers,
      dueCount: dueKeys.length,
      nextDue: future,
      weakestFinger: technique.weakestFinger
    };
  }

  function generateConfusionDrill(confusions = [], targetLength = 170) {
    const pairs = (Array.isArray(confusions) ? confusions : Object.entries(confusions).map(([pair, count]) => {
      const [expected, pressed] = pair.split(">");
      return { expected, pressed, count };
    })).filter(item => /^[a-z]$/.test(baseKey(item.expected)) && /^[a-z]$/.test(baseKey(item.pressed)) && baseKey(item.expected) !== baseKey(item.pressed))
      .sort((a, b) => number(b.count, 0) - number(a.count, 0)).slice(0, 4);
    if (!pairs.length) return generateAdaptiveDrill(["f", "j"], targetLength);
    const tokens = [];
    pairs.forEach(({ expected, pressed }) => {
      const a = baseKey(expected);
      const b = baseKey(pressed);
      tokens.push(`${a}${b}`, `${b}${a}`, `${a}${a}${b}`, `${b}${b}${a}`, `${a}${b}${a}`, `${b}${a}${b}`);
    });
    let drill = "";
    let index = 0;
    while (drill.trim().length < Math.max(80, number(targetLength, 170))) {
      drill += `${tokens[index % tokens.length]} `;
      index++;
    }
    return drill.trim();
  }

  function coachAnalysis(progress = {}) {
    const keyAnalysis = analyzeKeyPerformance(progress.keyHits, progress.keyMisses);
    const technique = analyzeTechnique(progress.technique);
    const reviews = reviewPlan(progress);
    const sessions = Array.isArray(progress.sessions) ? progress.sessions.map(migrateSession) : [];
    const typingSessions = sessions.filter(session => ["lesson", "speed-test", "tutorial"].includes(session.kind) && session.attempts > 0);
    const recent = typingSessions.slice(-3);
    const previous = typingSessions.slice(-6, -3);
    const recentAccuracy = recent.length ? average(recent.map(session => session.accuracy)) : keyAnalysis.totalAttempts ? average(keyAnalysis.attempted.map(item => item.accuracy)) : 0;
    const previousAccuracy = previous.length ? average(previous.map(session => session.accuracy)) : recentAccuracy;
    const paceSessions = sessions.filter(isQualifiedWpmSession);
    const recentPace = paceSessions.slice(-3);
    const previousPace = paceSessions.slice(-6, -3);
    const recentWpm = average(recentPace.map(session => session.wpm));
    const previousWpm = previousPace.length ? average(previousPace.map(session => session.wpm)) : recentWpm;
    const mistakeKeys = keyAnalysis.weakKeys.filter(item => item.misses > 0);
    const fallbackKeys = ["a", "s", "d", "f", "j", "k", "l"];
    const techniqueFocus = [
      ...technique.confusions.filter(item => item.count >= 2).map(item => item.expected),
      ...technique.slowKeys.filter(item => item.count >= 3).map(item => item.key)
    ];
    const performanceFocus = (mistakeKeys.length ? mistakeKeys : keyAnalysis.weakKeys).map(item => item.key);
    const reviewFocus = reviews.dueKeys.map(item => item.key);
    const focusKeys = [...new Set([...reviewFocus, ...techniqueFocus, ...performanceFocus])].slice(0, 4);
    while (focusKeys.length < 4) {
      const fallback = fallbackKeys.find(key => !focusKeys.includes(key));
      if (!fallback) break;
      focusKeys.push(fallback);
    }

    let stage = "foundation";
    let title = "Budujemy mapę klawiatury";
    let message = "Największy zwrot da teraz spokojne utrwalanie pozycji bazowej i ruchów właściwych palców.";
    let recommendedPace = "Bardzo spokojnie";
    let targetAccuracy = 90;
    if (keyAnalysis.totalAttempts >= 40 && recentAccuracy && recentAccuracy < 86) {
      stage = "precision";
      title = "Najpierw odzyskaj dokładność";
      message = "Tempo jest teraz mniej ważne niż czyste, powtarzalne ruchy. Zwolnij do chwili, gdy błędy wyraźnie znikną.";
      recommendedPace = "Około 70% zwykłego tempa";
      targetAccuracy = 92;
    } else if (mistakeKeys.some(item => item.misses >= 3 && item.accuracy < 92)) {
      stage = "repair";
      title = `Naprawiamy klawisze ${focusKeys.map(key => key.toUpperCase()).join(" · ")}`;
      message = "Trener wykrył powtarzające się pomyłki. Krótki trening skupiony na tych klawiszach da więcej niż kolejna przypadkowa lekcja.";
      recommendedPace = "Spokojnie i równo";
      targetAccuracy = 94;
    } else if (keyAnalysis.totalAttempts >= 80 && recentWpm < 25) {
      stage = "rhythm";
      title = "Budujemy płynny rytm";
      message = "Dokładność pozwala już łączyć ruchy. Pisz równomiernie, bez gwałtownych przyspieszeń między łatwymi słowami.";
      recommendedPace = "Równo, bez zrywów";
      targetAccuracy = 94;
    } else if (keyAnalysis.totalAttempts >= 80) {
      stage = "pace";
      title = "Czas na kontrolowane przyspieszenie";
      message = "Technika jest stabilna. Zwiększaj tempo małymi krokami, utrzymując dokładność powyżej celu.";
      recommendedPace = "Odrobinę szybciej niż zwykle";
      targetAccuracy = 95;
    }

    const accuracyScore = recentAccuracy || Math.min(75, 35 + keyAnalysis.totalAttempts / 4);
    const masteryScore = keyAnalysis.averageMastery || Math.min(65, keyAnalysis.totalAttempts / 2);
    const readiness = clamp(Math.round(accuracyScore * .65 + masteryScore * .35), 0, 100);
    return {
      stage,
      title,
      message,
      recommendedPace,
      targetAccuracy,
      readiness,
      focusKeys,
      weakKeys: keyAnalysis.weakKeys,
      reviews,
      technique,
      totalAttempts: keyAnalysis.totalAttempts,
      averageMastery: keyAnalysis.averageMastery,
      recentAccuracy,
      accuracyDelta: recentAccuracy - previousAccuracy,
      recentWpm,
      wpmDelta: recentWpm - previousWpm,
      sessionCount: typingSessions.length
    };
  }

  function generateAdaptiveDrill(focusKeys = [], targetLength = 190) {
    const focus = [...new Set(focusKeys.map(baseKey).filter(key => /^[a-z]$/.test(key)))].slice(0, 5);
    const keys = focus.length ? focus : ["a", "s", "d", "f"];
    const vowels = ["a", "e", "i", "o", "u"];
    const anchors = ["f", "j", "d", "k", "s", "l"];
    const wordBank = "ala las sad data tata klasa fala jak dom kod rytm rower projekt palce klawiatura ekran ruch lekki spokojny trening tempo slowo zdanie praca nauka poprawa pewnosc dokladnosc szybko".split(" ");
    const words = wordBank
      .map(word => ({ word, score: keys.reduce((score, key) => score + [...word].filter(char => char === key).length, 0) }))
      .filter(item => item.score)
      .sort((a, b) => b.score - a.score || a.word.length - b.word.length)
      .map(item => item.word);
    const tokens = [];
    keys.forEach((key, index) => {
      const vowel = vowels[index % vowels.length];
      const anchor = anchors[index % anchors.length];
      tokens.push(key, `${key}${vowel}`, `${vowel}${key}`, `${key}${anchor}${key}`);
      if (words[index]) tokens.push(words[index]);
    });
    words.slice(keys.length, keys.length + 8).forEach(word => tokens.push(word));
    let drill = "";
    let index = 0;
    while (drill.trim().length < Math.max(80, number(targetLength, 190))) {
      drill += `${tokens[index % tokens.length]} `;
      index++;
    }
    return drill.trim();
  }

  function weekStartKey(input = new Date()) {
    const date = input instanceof Date ? new Date(input) : new Date(input);
    const safeDate = Number.isNaN(date.getTime()) ? new Date() : date;
    const day = safeDate.getDay() || 7;
    safeDate.setDate(safeDate.getDate() - day + 1);
    safeDate.setHours(12, 0, 0, 0);
    return dayKey(safeDate);
  }

  function challengeSummary(progress = {}, options = {}) {
    const now = options.now instanceof Date ? options.now : new Date(options.now || Date.now());
    const today = dayKey(now);
    const weekStart = weekStartKey(now);
    const sessions = Array.isArray(progress.sessions) ? progress.sessions.map(migrateSession) : [];
    const claimed = new Set(Array.isArray(progress.claimedRewards) ? progress.claimedRewards.map(String) : []);
    const sessionDay = session => session.endedAt ? dayKey(session.endedAt) : "";
    const todaySessions = sessions.filter(session => sessionDay(session) === today);
    const weekSessions = sessions.filter(session => {
      const key = sessionDay(session);
      return key && key >= weekStart && key <= today;
    });
    const activeDaysThisWeek = Object.entries(progress.activityDays || {})
      .filter(([key, seconds]) => key >= weekStart && key <= today && number(seconds, 0) > 0).length;
    const dailyMinutes = Math.floor(number((progress.activityDays || {})[today], 0) / 60);
    const dailyGoal = clamp(number(progress.profile && progress.profile.dailyGoalMinutes, 10), 5, 60);
    const weeklyCorrect = weekSessions.reduce((sum, session) => sum + session.correctChars, 0);
    const typingSessions = sessions.filter(session => ["lesson", "speed-test", "tutorial"].includes(session.kind));
    const gameSessions = sessions.filter(session => session.kind === "game");
    const streak = streakSummary(progress.activityDays || {}, now);
    const bestWpm = summarizeSessions(sessions).bestWpm;
    const tutorialGoal = Math.max(1, number(options.tutorialGoal, 10));
    const makeChallenge = (id, title, copy, value, target, reward, period) => {
      const current = Math.max(0, number(value, 0));
      const goal = Math.max(1, number(target, 1));
      const completed = current >= goal;
      const claimId = `${period}-${id}`;
      return { id, claimId, title, copy, value: Math.min(current, goal), target: goal, reward, completed, claimed: claimed.has(claimId) };
    };
    const daily = [
      makeChallenge("minutes", "Rozgrzej palce", `Trenuj dzisiaj przez ${dailyGoal} minut.`, dailyMinutes, dailyGoal, 25, `day-${today}`),
      makeChallenge("precision", "Czysta próba", "Ukończ sesję z dokładnością co najmniej 90%.", todaySessions.some(session => session.attempts >= 10 && session.accuracy >= 90) ? 1 : 0, 1, 30, `day-${today}`),
      makeChallenge("game", "Krótka zabawa", "Rozegraj dziś dowolną grę klawiaturową.", todaySessions.some(session => session.kind === "game") ? 1 : 0, 1, 20, `day-${today}`)
    ];
    const weekly = [
      makeChallenge("active-days", "Regularny tydzień", "Ćwicz w co najmniej 3 różnych dniach.", activeDaysThisWeek, 3, 70, `week-${weekStart}`),
      makeChallenge("sessions", "Pięć kroków naprzód", "Ukończ 5 dowolnych sesji treningowych.", weekSessions.length, 5, 60, `week-${weekStart}`),
      makeChallenge("characters", "Klawiaturowy dystans", "Wpisz poprawnie 500 znaków w tym tygodniu.", weeklyCorrect, 500, 80, `week-${weekStart}`)
    ];
    const badges = [
      makeChallenge("first-session", "Pierwszy krok", "Ukończ pierwszą sesję.", sessions.length, 1, 25, "badge"),
      makeChallenge("home-row", "Kotwice F i J", "Ukończ pierwszą lekcję rzędu bazowego.", (progress.completed || []).includes(0) ? 1 : 0, 1, 35, "badge"),
      makeChallenge("precision-95", "Sokole palce", "Ukończ próbę z dokładnością co najmniej 95%.", typingSessions.some(session => session.attempts >= 20 && session.accuracy >= 95) ? 1 : 0, 1, 60, "badge"),
      makeChallenge("five-games", "Gracz klawiatury", "Ukończ 5 rozgrywek.", gameSessions.length, 5, 60, "badge"),
      makeChallenge("speed-30", "Prędkość 30", "Osiągnij kwalifikowany wynik 30 WPM.", bestWpm, 30, 90, "badge"),
      makeChallenge("thousand-chars", "Tysiąc znaków", "Wpisz poprawnie 1000 znaków.", progress.totalCorrectChars || 0, 1000, 100, "badge"),
      makeChallenge("streak-3", "Trzy dni mocy", "Zbuduj serię 3 dni treningu.", streak.longest, 3, 80, "badge"),
      makeChallenge("tutorial", "Technika opanowana", "Ukończ cały samouczek techniki.", (progress.tutorialCompleted || []).length, tutorialGoal, 120, "badge")
    ];
    return {
      today,
      weekStart,
      daily,
      weekly,
      badges,
      completedToday: daily.filter(item => item.completed).length,
      unlockedBadges: badges.filter(item => item.completed).length,
      claimable: [...daily, ...weekly, ...badges].filter(item => item.completed && !item.claimed)
    };
  }

  function claimReward(progress, claimId, reward) {
    if (!progress || !claimId) return false;
    progress.claimedRewards = Array.isArray(progress.claimedRewards) ? progress.claimedRewards : [];
    if (progress.claimedRewards.includes(String(claimId))) return false;
    progress.claimedRewards.push(String(claimId));
    progress.bonusSparks = Math.max(0, number(progress.bonusSparks, 0)) + Math.max(0, number(reward, 0));
    return true;
  }

  return {
    DATA_VERSION,
    DEFAULT_PROFILE,
    createDefaultProgress,
    migrateProgress,
    migrateSession,
    calculateTypingMetrics,
    makeSessionRecord,
    isQualifiedWpmSession,
    summarizeSessions,
    recordActivity,
    streakSummary,
    dayKey,
    baseKey,
    normalizeTrainingText,
    fingerDirection,
    fingerForKey,
    createTechniqueData,
    createLearningPlan,
    migrateLearningPlan,
    migrateTechnique,
    recordTechniqueEvent,
    rhythmAnalysis,
    analyzeTechnique,
    analyzeKeyPerformance,
    placementAssessment,
    recordReviewResult,
    reviewPlan,
    coachAnalysis,
    generateAdaptiveDrill,
    generateConfusionDrill,
    weekStartKey,
    challengeSummary,
    claimReward
  };
});
