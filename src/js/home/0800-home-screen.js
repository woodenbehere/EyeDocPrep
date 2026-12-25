/* The Home screen: where the student is, this week's plan, next steps, and anything that needs attention */
SCREENS.home = () => {
  const p = state.profile,
    now = STAGES.find(s => s.id === stageOn(today())),
    todo = mySteps(now)
      .filter(s => !state.steps[s[0]])
      .slice(0, 3);
  return `<header class="hello"><p>${p.name ? esc(p.name.split(' ')[0]) + ', you are in' : 'You are in'}</p><h1>${now.title.split(':')[0]}</h1></header>
  ${notices()}
  ${weekCard()}
  <section class="card"><h2>Next steps</h2>${
    todo.length
      ? `<ul class="steps">${todo.map(stepRow).join('')}</ul>`
      : '<p>Every step for this stage is finished.</p>'
  }<button class="btn small" data-act="openStage" data-v="${now.id}">See the whole stage</button></section>
  <section class="card chartcard"><h2>Your path</h2>${eyeChart()}</section>
  <div class="two"><button class="btn tall" data-act="go" data-v="awards"><b>Achievements</b><small>${Object.keys(state.ach).length} of ${ACHIEVEMENTS.length}</small></button>
  <button class="btn tall" data-act="go" data-v="reports"><b>Reports</b><small>PDFs to send</small></button></div>`;
};
/* this week so far, Sunday to Saturday */
function weekNumbers(day) {
  const from = weekStart(day),
    days = Object.keys(state.studyLog).filter(k => k >= from && k <= day);
  return {
    studyDays: days.filter(k => state.studyLog[k] >= STUDY_DAY).length,
    cards: days.reduce((n, k) => n + state.studyLog[k], 0),
    hours: sumHours(hoursBetween(from, day)),
  };
}
function weekCard() {
  const w = weekNumbers(today()),
    row = (label, n, goal, unit) =>
      `<li><span>${label}</span><span class="mark">${num(n)} of ${goal} ${unit}</span>${bar(n, goal)}</li>`;
  return `<section class="card"><h2>This week</h2><ul class="goals">
  ${row('Study days', w.studyDays, WEEK_PLAN.studyDays, 'days')}${row('Cards and questions', w.cards, WEEK_PLAN.cards, '')}${row('Service or shadowing', w.hours, WEEK_PLAN.hours, 'hours')}</ul>
  <div class="two"><button class="btn main" data-act="go" data-v="study">Study</button><button class="btn main alt" data-act="editHours">Log hours</button></div></section>`;
}
/* things worth a nudge: a missing profile, old grades, no recent backup */
function notices() {
  const t = today(),
    out = [],
    add = (text, act, label, v = '') =>
      out.push(
        `<div class="note"><p>${text}</p><button class="btn small" data-act="${act}" data-v="${v}">${label}</button></div>`
      );
  if (!state.profile.name || !state.profile.grad)
    add('Add your name and graduation year so the path fits you.', 'settings', 'Set up');
  else if (!state.courses.length) add('Add this year’s classes to start your GPA.', 'go', 'Go to Grades', 'grades');
  else if (state.gradesAt && daysBetween(state.gradesAt, t) > 45)
    add('It has been more than six weeks since grades were updated.', 'go', 'Update grades', 'grades');
  const work = state.hours.length + state.courses.length + Object.keys(state.studyLog).length;
  if (work >= 10 && (!state.backupAt || daysBetween(state.backupAt, t) > 30))
    add('Your record is only on this device. Save a backup file.', 'backup', 'Back up');
  return out.join('');
}
