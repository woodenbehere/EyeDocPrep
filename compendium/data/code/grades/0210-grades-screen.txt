/* The Grades screen: GPA, classes by year, TOPS progress and test scores */
let gradeStage = null; // 'hs' or 'college'; starts on whichever the student is in
const YEAR_NAMES = {
  hs: { 9: '9th grade', 10: '10th grade', 11: '11th grade', 12: '12th grade' },
  college: { 1: 'Freshman', 2: 'Sophomore', 3: 'Junior', 4: 'Senior' },
};
SCREENS.grades = () => {
  gradeStage = gradeStage || (/^g/.test(stageOn(today())) ? 'hs' : 'college');
  const hs = gradeStage === 'hs',
    list = hs ? hsCourses() : collegeCourses();
  return `<h1>Grades</h1>
  <div class="seg" role="group" aria-label="Which school">
    <button data-act="gradeStage" data-v="hs" aria-pressed="${hs}">High school</button>
    <button data-act="gradeStage" data-v="college" aria-pressed="${!hs}">College</button>
  </div>
  ${hs ? hsNumbers(list) : collegeNumbers(list)}
  <section class="card"><div class="row"><h2>Classes</h2><button class="btn main small" data-act="editCourse">Add class</button></div>
  ${list.length ? courseList(list) : `<p class="muted">Add each class once, then update its grade every quarter.</p>`}</section>
  ${hs ? topsCard() : ''}
  ${testsCard()}`;
};
ACTIONS.gradeStage = el => {
  gradeStage = el.dataset.v;
  render();
};
const stat = (value, label, note) =>
  `<div class="stat"><b>${value}</b><span>${label}</span>${note ? `<small>${note}</small>` : ''}</div>`;
function hsNumbers(list) {
  return `<div class="stats">
    ${stat(showGpa(gpa(list, { now: true }).gpa), 'GPA so far', '4-point scale')}
    ${stat(showGpa(gpa(coreCourses(), { five: true, now: true }).gpa), 'TOPS core GPA', 'estimate')}
    ${stat(bestAct() || '–', 'Best ACT', 'one sitting')}</div>`;
}
function collegeNumbers(list) {
  return `<div class="stats">
    ${stat(showGpa(gpa(list, { now: true }).gpa), 'GPA so far', `new med students: ${MED_AVG.gpa}`)}
    ${stat(
      showGpa(
        gpa(
          list.filter(c => c.sci),
          { now: true }
        ).gpa
      ),
      'Science GPA',
      'biology, chemistry, physics, math'
    )}
    ${stat(num(gpa(list).units), 'Hours earned', '')}</div>`;
}
function courseList(list) {
  const years = [...new Set(list.map(c => +c.year))].sort((a, b) => b - a);
  return years
    .map(y => {
      const mine = list.filter(c => +c.year === y);
      return `<h3>${YEAR_NAMES[gradeStage][y]} <span class="muted">${showGpa(gpa(mine, { now: true }).gpa)}</span></h3>
      <ul class="list">${mine
        .map(c => {
          const avg = markAverage(c),
            tags = [c.level && c.level !== 'Regular' ? c.level : '', c.term, c.done ? '' : 'in progress']
              .filter(Boolean)
              .join(', ');
          return `<li><button data-act="editCourse" data-v="${c.id}"><span><b>${esc(c.name)}</b>${tags ? `<small>${esc(tags)}</small>` : ''}</span>
          <span class="mark">${avg != null && !c.grade ? `<small>${avg}</small>` : ''}<b class="letter l${(letterOf(c) || 'x')[0]}">${letterOf(c) || '–'}</b></span></button></li>`;
        })
        .join('')}</ul>`;
    })
    .join('');
}
