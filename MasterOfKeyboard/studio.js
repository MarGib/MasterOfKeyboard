(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.MOKStudio = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  function number(value, fallback = 0) {
    return Number.isFinite(Number(value)) ? Number(value) : fallback;
  }

  function clamp(value, min = 0, max = 100) {
    return Math.min(max, Math.max(min, Math.round(number(value, 0))));
  }

  function average(values = []) {
    return values.length ? values.reduce((sum, value) => sum + number(value, 0), 0) / values.length : 0;
  }

  function sessionReplay(session = {}) {
    const trace = Array.isArray(session.trace) ? session.trace.slice(-160) : [];
    const moments = trace.map((event, index) => ({
      index,
      expected: String(event.expected || ""),
      pressed: String(event.pressed || ""),
      correct: event.correct !== false,
      reactionMs: Math.max(0, number(event.reactionMs, 0)),
      intervalMs: Math.max(0, number(event.intervalMs, 0)),
      issue: event.correct === false ? "error" : number(event.reactionMs, 0) >= 1100 ? "slow" : "clean"
    }));
    const errors = moments.filter(item => item.issue === "error");
    const slow = moments.filter(item => item.issue === "slow");
    const worst = [...errors, ...slow].sort((a, b) => {
      if (a.issue !== b.issue) return a.issue === "error" ? -1 : 1;
      return b.reactionMs - a.reactionMs;
    })[0] || null;
    return {
      moments,
      errors,
      slow,
      worst,
      averageReactionMs: clamp(average(moments.filter(item => item.reactionMs).map(item => item.reactionMs)), 0, 5000),
      cleanRate: moments.length ? clamp(moments.filter(item => item.issue === "clean").length / moments.length * 100) : 0
    };
  }

  function masteryProfile(progress = {}, core) {
    const keyAnalysis = core.analyzeKeyPerformance(progress.keyHits, progress.keyMisses);
    const technique = core.analyzeTechnique(progress.technique);
    const summary = core.summarizeSessions(progress.sessions || []);
    const streak = core.streakSummary(progress.activityDays || {});
    const attemptedKeys = keyAnalysis.stats.filter(item => item.attempts);
    const coverage = clamp(attemptedKeys.length / Math.max(1, keyAnalysis.stats.length) * 100);
    const accuracy = clamp(summary.accuracy || average(attemptedKeys.map(item => item.accuracy || 0)));
    const rhythm = clamp(technique.rhythm.consistency);
    const techniqueScore = clamp(average(technique.fingerStats.filter(item => item.attempts && item.id !== "thumbs").map(item => item.accuracy || 0)));
    const consistency = clamp(Math.min(100, streak.activeDays * 8 + streak.longest * 5));
    const score = clamp(accuracy * .3 + coverage * .23 + rhythm * .17 + techniqueScore * .2 + consistency * .1);
    const grade = score >= 90 ? "Mistrzowski" : score >= 75 ? "Zaawansowany" : score >= 55 ? "Rozwijający się" : score >= 30 ? "Fundament" : "Początek";
    return {
      score,
      grade,
      certificateReady: score >= 70 && coverage >= 60 && accuracy >= 88,
      dimensions: [
        { id: "accuracy", label: "Dokładność", value: accuracy },
        { id: "coverage", label: "Pokrycie klawiatury", value: coverage },
        { id: "rhythm", label: "Równy rytm", value: rhythm },
        { id: "technique", label: "Technika palców", value: techniqueScore },
        { id: "consistency", label: "Regularność", value: consistency }
      ],
      keyAnalysis,
      technique,
      summary,
      streak
    };
  }

  return { masteryProfile, sessionReplay };
});
