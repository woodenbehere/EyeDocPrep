/* The class form: adding, changing and deleting a class, in high school or college */
const LEVELS = ['Regular', 'Honors', 'AP', 'Dual enrollment', 'IB'];
const hsGradeNow = () => Math.min(12, Math.max(9, gradeOn(today(), state.profile.grad || schoolYearEnd(today()) + 3)));
ACTIONS.editCourse = el => {
  const c = state.courses.find(x => x.id === el.dataset.v),
    hs = (c ? c.stage : gradeStage) === 'hs';
  openSheet(c ? 'Change class' : 'Add class', hs ? hsForm(c || {}) : collegeForm(c || {}), v => saveCourse(c, hs, v));
};
function hsForm(c) {
  const m = c.marks || [];
  return `${field('Class', input('name', c.name, 'required maxlength="60" placeholder="Biology I"'))}
  <div class="two">${field('Year', select('year', Object.entries(YEAR_NAMES.hs), c.year || hsGradeNow()))}
  ${field(
    'Level',
    select(
      'level',
      LEVELS.map(l => [l, l]),
      c.level
    )
  )}</div>
  ${field('Subject for TOPS', select('area', AREAS, c.area))}
  <div class="two">${field(
    'Units',
    select(
      'units',
      [
        [1, '1 (full year)'],
        [0.5, '½ (one semester)'],
      ],
      c.units
    )
  )}
  ${field('Final grade', select('grade', [['', 'From quarters'], ...'ABCDF'.split('').map(l => [l, l])], c.grade))}</div>
  <fieldset class="quarters"><legend>Quarter grades, 0 to 100</legend>${[0, 1, 2, 3]
    .map(
      i =>
        `<label><span>Q${i + 1}</span>${input('q' + i, m[i], 'type="number" inputmode="numeric" min="0" max="110" step="1"')}</label>`
    )
    .join('')}</fieldset>
  ${check('five', 'Graded on the 5-point TOPS scale (the counselor has the list)', c.five)}
  ${check('done', 'Class is finished', c.done)}
  ${formButtons('Save class', 'deleteCourse', c.id)}`;
}
function collegeForm(c) {
  const terms = ['Fall', 'Spring', 'Summer'];
  return `${field('Class', input('name', c.name, 'required maxlength="60" placeholder="General Chemistry I"'))}
  <div class="two">${field('Year', select('year', Object.entries(YEAR_NAMES.college), c.year))}
  ${field(
    'Term',
    select(
      'term',
      terms.map(t => [t, t]),
      c.term
    )
  )}</div>
  <div class="two">${field('Credit hours', input('units', c.units || 3, 'type="number" inputmode="decimal" min="0.5" max="12" step="0.5" required'))}
  ${field('Grade', select('grade', [['', 'None yet'], ...Object.keys(POINTS).map(l => [l, l])], c.grade))}</div>
  ${check('sci', 'Biology, chemistry, physics or math', c.sci)}
  ${check('done', 'Class is finished', c.done)}
  ${formButtons('Save class', 'deleteCourse', c.id)}`;
}
function saveCourse(c, hs, v) {
  const next = {
    id: c ? c.id : uid(),
    stage: hs ? 'hs' : 'college',
    name: v.name.trim(),
    year: +v.year,
    units: +v.units,
    grade: v.grade,
    done: !!v.done,
    ...(hs
      ? { level: v.level, area: v.area, five: !!v.five, marks: [v.q0, v.q1, v.q2, v.q3].map(x => (x === '' ? '' : +x)) }
      : { term: v.term, sci: !!v.sci }),
  };
  if (!next.name) return false;
  if (next.done && !letterOf(next)) {
    toast('Add a grade before marking the class finished');
    return false;
  }
  if (c) state.courses[state.courses.indexOf(c)] = next;
  else state.courses.push(next);
  state.gradesAt = today();
  save();
  render();
  toast('Class saved');
}
ACTIONS.deleteCourse = el => {
  const c = state.courses.find(x => x.id === el.dataset.v);
  ask(`Delete ${c.name} and its grades?`, 'Delete class', () => {
    state.courses = state.courses.filter(x => x !== c);
    save();
    closeSheet();
    render();
  });
};
