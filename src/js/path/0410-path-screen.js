/* The Path screen: the eye chart, the steps of each stage, and the two kinds of eye doctor compared */
const openStages = new Set();
SCREENS.path = () => {
  const now = stageOn(today()),
    r = ROUTES[state.profile.route];
  if (!openStages.size) openStages.add(now);
  let group = '';
  return `<h1>The path to eye doctor</h1>
  <section class="card chartcard">${eyeChart()}<p class="muted small">Tap a line to see its steps. Lines come into focus as you reach them.</p></section>
  <section class="card"><h2>${r.name}</h2><p>About ${r.years} years after high school: college, then ${r.school}${state.profile.route === 'md' ? ', then residency' : ''}. Both kinds of eye doctor share the same steps through the second year of college, so there is time to choose.</p>
  <details><summary>Compare the two</summary><div class="scroll"><table class="plain">${ROUTE_COMPARE.map(
    (row, i) => `<tr>${row.map((c, j) => (i && j ? `<td>${c}</td>` : `<th>${c}</th>`)).join('')}</tr>`
  ).join('')}</table></div></details>
  <button class="btn small" data-act="switchRoute">Switch to ${ROUTES[state.profile.route === 'md' ? 'od' : 'md'].name.toLowerCase()}</button></section>
  ${myStages()
    .map(s => {
      const head = s.group !== group ? `<h2 class="group">${s.group}</h2>` : '';
      group = s.group;
      return head + stageCard(s, s.id === now);
    })
    .join('')}
  <section class="card"><h2>Official sites</h2><ul class="links">${LINKS.map(([t, u]) => `<li><a href="${u}" target="_blank" rel="noopener">${t}</a></li>`).join('')}</ul></section>`;
};
function stageCard(s, now) {
  return `<details class="card stage" id="stage-${s.id}" data-stage="${s.id}"${openStages.has(s.id) ? ' open' : ''}><summary><span><b>${s.title}</b>${now ? '<em>You are here</em>' : ''}<small>${s.goal}</small></span><span class="mark">${stepsDone(s)} of ${mySteps(s).length}</span></summary>
  <ul class="steps">${mySteps(s).map(stepRow).join('')}</ul></details>`;
}
function stepRow([id, what, why]) {
  const at = state.steps[id];
  return `<li class="${at ? 'done' : ''}"><label><input type="checkbox" data-act="toggleStep" data-v="${id}"${at ? ' checked' : ''}><span><b>${what}</b><small>${why}${at ? ` <i>Finished ${fmtDate(at)}.</i>` : ''}</small></span></label></li>`;
}
ACTIONS.toggleStep = el => {
  if (el.checked) state.steps[el.dataset.v] = today();
  else delete state.steps[el.dataset.v];
  save();
  /* leave the tick on screen for a moment before the list redraws */
  setTimeout(render, 250);
};
ACTIONS.openStage = el => {
  openStages.add(el.dataset.v);
  if (tab !== 'path') go('path');
  else render();
  $('stage-' + el.dataset.v).scrollIntoView({ block: 'start' });
};
ACTIONS.switchRoute = () => {
  state.profile.route = state.profile.route === 'md' ? 'od' : 'md';
  save();
  render();
  toast(`Path set to ${ROUTES[state.profile.route].name.toLowerCase()}`);
};
/* remember which stages are open, so ticking a step doesn't close them ("toggle" doesn't bubble, hence true) */
$('screen').addEventListener(
  'toggle',
  e => {
    const id = e.target.dataset && e.target.dataset.stage;
    if (!id) return;
    if (e.target.open) openStages.add(id);
    else openStages.delete(id);
  },
  true
);
