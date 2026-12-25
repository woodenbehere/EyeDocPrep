/* Put it in order: tap the steps of a process in the right order */
ACTIONS.startOrder = () =>
  openSheet(
    'Put it in order',
    `<ul class="list">${SEQUENCES.map(
      q =>
        `<li><button type="button" data-act="playOrder" data-v="${q.id}"><span><b>${q.name}</b><small>${q.items.length} steps</small></span><span class="mark">${state.orders[q.id] ? '✓' : ''}</span></button></li>`
    ).join('')}</ul>`
  );
ACTIONS.playOrder = el => {
  closeSheet();
  const q = SEQUENCES.find(x => x.id === el.dataset.v),
    s = { q, pool: shuffle(q.items), put: 0, misses: 0, wrong: '' };
  s.draw = () => {
    const done = q.items.slice(0, s.put),
      finished = s.put === q.items.length;
    return `${sessionHead(q.name, s.put, q.items.length)}<section class="card"><ol class="order">${done.map(t => `<li>${t}</li>`).join('')}</ol>
    ${
      finished
        ? `<p class="big" role="status">${s.misses ? `Finished with ${s.misses === 1 ? '1 miss' : s.misses + ' misses'}.` : 'Perfect.'}</p><div class="row start"><button class="btn" data-act="playOrder" data-v="${q.id}">Again</button><button class="btn main" data-act="startOrder">Choose another</button></div>`
        : `<p role="status">${s.wrong ? `Not ${s.wrong} yet.` : s.put ? 'What comes next?' : 'What comes first?'}</p><div class="options">${s.pool.map(t => `<button class="btn${t === s.wrong ? ' no' : ''}" data-act="tapOrder" data-v="${esc(t)}">${t}</button>`).join('')}</div>`
    }</section>`;
  };
  startSession(s);
};
ACTIONS.tapOrder = el => {
  const s = studying,
    t = el.dataset.v;
  if (t === s.q.items[s.put]) {
    s.put++;
    s.wrong = '';
    s.pool = s.pool.filter(x => x !== t);
    logStudy();
    if (s.put === s.q.items.length && !s.misses) state.orders[s.q.id] = today();
    save();
  } else {
    s.wrong = t;
    s.misses++;
  }
  render();
};
