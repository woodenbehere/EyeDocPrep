/* The Hours screen: totals against goals, the log, and activities and honors */
let hoursView = 'log'; // or 'honors'
let hoursShown = 25;
SCREENS.hours = () => `<h1>Hours and activities</h1>
  <div class="seg" role="group" aria-label="What to show">
    <button data-act="hoursView" data-v="log" aria-pressed="${hoursView === 'log'}">Hours</button>
    <button data-act="hoursView" data-v="honors" aria-pressed="${hoursView === 'honors'}">Activities and honors</button>
  </div>${hoursView === 'log' ? hoursLog() : honorsList()}`;
ACTIONS.hoursView = el => {
  hoursView = el.dataset.v;
  render();
};
ACTIONS.moreHours = () => {
  hoursShown += 50;
  render();
};
function hoursLog() {
  const list = hoursBetween().reverse();
  return `<section class="card"><div class="row"><h2>${num(sumHours(list))} hours</h2><button class="btn main small" data-act="editHours">Log hours</button></div>
  <ul class="goals">${HOUR_TYPES.map(t => {
    const n = sumHours(list.filter(h => h.type === t.id)),
      g = goalFor(t);
    return `<li><span>${t.name}</span><span class="mark">${num(n)}${g ? ` of ${g}` : ''}</span>${g ? bar(n, g) : ''}</li>`;
  }).join('')}</ul>
  <div class="row"><p class="muted small">Goals are for high school graduation. They are suggestions, not admission rules.</p><button class="btn quiet small" data-act="editGoals">Change goals</button></div></section>
  <section class="card"><h2>Log</h2>${
    list.length
      ? `<ul class="list">${list
          .slice(0, hoursShown)
          .map(
            h => `<li><button data-act="editHours" data-v="${h.id}"><span><b>${esc(h.org)}</b><small>${fmtDate(h.date)}, ${typeName(h.type).toLowerCase()}${h.what ? ': ' + esc(h.what) : ''}</small></span>
        <span class="mark"><b>${num(h.hours)}</b></span></button></li>`
          )
          .join(
            ''
          )}</ul>${list.length > hoursShown ? '<button class="btn" data-act="moreHours">Show older</button>' : ''}`
      : `<p class="muted">Log every visit the day it happens, with who was in charge. Colleges and scholarships may check.</p>`
  }</section>`;
}
ACTIONS.editGoals = () =>
  openSheet(
    'Hours goals',
    HOUR_TYPES.map(t =>
      field(t.name, input(t.id, goalFor(t), 'type="number" inputmode="numeric" min="0" max="5000" required'))
    ).join('') + formButtons('Save goals'),
    v => {
      for (const t of HOUR_TYPES) state.goals[t.id] = +v[t.id];
      save();
      render();
    }
  );
