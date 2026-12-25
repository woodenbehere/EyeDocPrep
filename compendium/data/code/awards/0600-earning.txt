/* Earning achievements: the numbers they count, and noticing when one is reached */
function achievementStats() {
  const done = hsCourses()
      .concat(collegeCourses())
      .filter(c => c.done),
    first = c => (letterOf(c) || '')[0];
  const finished = gpa(done),
    log = Object.values(state.studyLog),
    known = Object.keys(state.cards).filter(isKnown);
  return {
    profile: state.profile.name && state.profile.grad ? 1 : 0,
    steps: Object.keys(state.steps).length,
    stage: Object.fromEntries(STAGES.map(s => [s.id, stepsDone(s)])),
    reports: state.reports,
    courses: state.courses.length,
    as: done.filter(c => first(c) === 'A').length,
    sciAB: done.filter(c => (c.area === 'sci' || c.sci) && 'AB'.includes(first(c))).length,
    hard: done.filter(c => c.level && c.level !== 'Regular').length,
    gpa100: done.length >= 5 ? Math.floor(finished.gpa * 100 + 1e-9) : 0,
    act: bestAct(),
    hours: sumHours(state.hours),
    serve: sumHours(state.hours.filter(h => h.type === 'service' || h.type === 'clinical')),
    shadow: sumHours(state.hours.filter(h => h.type === 'shadow')),
    loyal: Math.max(0, ...byPlace(hoursBetween()).map(p => p.days)),
    reflections: state.hours.filter(h => h.note).length,
    reviewed: log.reduce((a, b) => a + b, 0),
    known: known.length,
    cranial: known.filter(k => k.startsWith('cranial|')).length,
    eyeBest: state.eyeBest,
    orders: Object.keys(state.orders).length,
    best: studyStreak(state.studyLog, today()).best,
  };
}
/* once earned, an achievement stays earned, even if a GPA dips later */
function checkAchievements() {
  const S = achievementStats();
  for (const a of ACHIEVEMENTS)
    if (!state.ach[a.id] && a.count(S) >= a.need) {
      state.ach[a.id] = today();
      toast(`Achievement: ${a.name}`, true);
    }
}
