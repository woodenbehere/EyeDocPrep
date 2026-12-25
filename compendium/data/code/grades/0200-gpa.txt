/* Grade maths: letters from numbers, points from letters, and each kind of GPA */
/* Louisiana's ten-point scale, by law the one used for TOPS */
const letterFor = pct => (pct >= 90 ? 'A' : pct >= 80 ? 'B' : pct >= 70 ? 'C' : pct >= 60 ? 'D' : 'F');
const POINTS = {
  'A+': 4,
  'A': 4,
  'A-': 3.7,
  'B+': 3.3,
  'B': 3,
  'B-': 2.7,
  'C+': 2.3,
  'C': 2,
  'C-': 1.7,
  'D+': 1.3,
  'D': 1,
  'D-': 0.7,
  'F': 0,
};

/* the average of the quarter grades entered so far, or null */
function markAverage(c) {
  const m = (c.marks || []).filter(x => x !== '' && x != null).map(Number);
  return m.length ? Math.round(m.reduce((a, b) => a + b, 0) / m.length) : null;
}
/* the final letter if one is set, otherwise the letter the quarter grades point to */
function letterOf(c) {
  if (c.grade) return c.grade;
  const avg = markAverage(c);
  return avg == null ? '' : letterFor(avg);
}
/* five-point classes are worth one more point, except an F */
const pointsOf = (letter, five) => POINTS[letter] + (five && letter !== 'F' ? 1 : 0);

/* GPA of a list of classes, each counted by its units. `five` uses the five-point scale where a class has it.
   `now` also counts classes still going, at their grade so far. */
function gpa(list, { five = false, now = false } = {}) {
  let pts = 0,
    units = 0;
  for (const c of list) {
    const l = letterOf(c);
    if (!l || (!c.done && !now)) continue;
    pts += pointsOf(l, five && c.five) * c.units;
    units += c.units;
  }
  return { gpa: units ? pts / units : null, units };
}
const showGpa = g => (g == null ? '–' : (Math.floor(g * 100 + 1e-9) / 100).toFixed(2)); // never rounded up: TOPS isn't

const hsCourses = () => state.courses.filter(c => c.stage === 'hs');
const collegeCourses = () => state.courses.filter(c => c.stage === 'college');
const coreCourses = () => hsCourses().filter(c => c.area !== 'other');
const bestAct = () => Math.max(0, ...state.tests.filter(t => t.kind === 'ACT').map(t => t.score));

/* units finished and under way in each part of the TOPS core */
function topsUnits() {
  return TOPS_CORE.map(a => {
    const mine = coreCourses().filter(c => c.area === a.id);
    const sum = l => l.reduce((n, c) => n + c.units, 0);
    return { ...a, done: sum(mine.filter(c => c.done && letterOf(c) !== 'F')), going: sum(mine.filter(c => !c.done)) };
  });
}
/* the highest TOPS award the grades and ACT so far would reach, and the next one up */
function topsStanding() {
  const g = gpa(coreCourses(), { five: true, now: true }).gpa ?? 0,
    act = bestAct();
  const met = TOPS_AWARDS.filter(a => g + 1e-9 >= a.gpa && act >= a.act);
  return { gpa: g, act, award: met[met.length - 1] || null, next: TOPS_AWARDS[met.length] || null };
}
