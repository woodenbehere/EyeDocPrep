/* Test scores: the list, and the form for adding or changing one */
function testsCard() {
  const list = [...state.tests].sort((a, b) => b.date.localeCompare(a.date));
  return `<section class="card"><div class="row"><h2>Test scores</h2><button class="btn small" data-act="editTest">Add score</button></div>
  ${
    list.length
      ? `<ul class="list">${list
          .map(
            t => `<li><button data-act="editTest" data-v="${t.id}"><span><b>${esc(t.kind)}</b><small>${fmtDate(t.date)}${t.note ? ', ' + esc(t.note) : ''}</small></span>
          <span class="mark"><b>${t.score}</b></span></button></li>`
          )
          .join('')}</ul>`
      : `<p class="muted">ACT, PreACT, AP and later the MCAT or OAT.</p>`
  }</section>`;
}
ACTIONS.editTest = el => {
  const t = state.tests.find(x => x.id === el.dataset.v) || {};
  openSheet(
    t.id ? 'Change score' : 'Add score',
    `${field(
      'Test',
      select(
        'kind',
        Object.keys(TEST_KINDS).map(k => [k, k]),
        t.kind
      )
    )}
    <div class="two">${field('Score', input('score', t.score, 'type="number" inputmode="numeric" required'))}
    ${field('Date', input('date', t.date || today(), 'type="date" required'))}</div>
    ${field('Note', input('note', t.note, 'maxlength="60" placeholder="AP Biology, or section scores"'))}
    ${formButtons('Save score', 'deleteTest', t.id)}`,
    v => {
      const [lo, hi] = TEST_KINDS[v.kind],
        score = +v.score;
      if (!(score >= lo && score <= hi)) {
        toast(`${v.kind} scores run from ${lo} to ${hi}`);
        return false;
      }
      const next = { id: t.id || uid(), kind: v.kind, score, date: v.date, note: v.note.trim() };
      state.tests = [...state.tests.filter(x => x.id !== next.id), next];
      save();
      render();
    }
  );
};
ACTIONS.deleteTest = el =>
  ask('Delete this score?', 'Delete score', () => {
    state.tests = state.tests.filter(t => t.id !== el.dataset.v);
    save();
    closeSheet();
    render();
  });
