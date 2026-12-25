/* Dates: days as "2026-12-25" text, school grades, and which stage of the path today falls in */
const pad2 = n => String(n).padStart(2, '0');
const dayKey = d => `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
const today = () => dayKey(new Date());
/* noon, so a clock change can never tip a day into the one before */
const fromKey = k => new Date(k + 'T12:00:00');
function addDays(k, n) {
  const d = fromKey(k);
  d.setDate(d.getDate() + n);
  return dayKey(d);
}
const daysBetween = (a, b) => Math.round((fromKey(b) - fromKey(a)) / 864e5);
const weekStart = k => addDays(k, -fromKey(k).getDay()); // Sunday
const fmtDate = k =>
  k ? fromKey(k).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : '';
const fmtMonth = k => (k ? fromKey(k).toLocaleDateString('en-US', { month: 'short', year: 'numeric' }) : '');

/* the calendar year this school year ends in; a new school year starts July 1 */
const schoolYearEnd = k => +k.slice(0, 4) + (+k.slice(5, 7) >= 7 ? 1 : 0);
/* 9 to 12 in high school, 13 for the first year of college, and so on */
const gradeOn = (k, grad) => 12 - (grad - schoolYearEnd(k));

/* the id of the stage the student should be in on a day */
function stageOn(k) {
  const g = Math.max(9, gradeOn(k, state.profile.grad || schoolYearEnd(k) + 3));
  if (g <= 12) return 'g' + g;
  if (g <= 16) return 'c' + (g - 12);
  if (state.profile.route === 'od') return g <= 20 ? 'o1' : 'dr';
  return g <= 18 ? 'm1' : g <= 20 ? 'm3' : g <= 24 ? 'r1' : 'dr';
}
