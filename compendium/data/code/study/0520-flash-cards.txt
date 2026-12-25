/* Flash cards: show the term, turn it over, say whether you knew it */
/* A missed card comes back later in the same sitting. When a deck has nothing due, the whole deck can still be
   practised; those answers count as study but don't move cards up early. */
ACTIONS.startReview = el => {
  const deck = DECKS.find(d => d.id === (el.dataset.v || '')),
    due = dueCards(deck ? [deck] : DECKS, today()),
    extra = !due.length;
  const queue = extra && deck ? shuffle(deck.cards.map(c => [deck, c])) : due;
  const s = { queue, extra, n: queue.length, right: 0, turned: false, missed: new Set() };
  s.draw = () => {
    if (!s.queue.length) return sessionEnd('Review finished', `${s.right} of ${s.n} right the first time.`);
    const [d, c] = s.queue[0];
    return `${sessionHead(deck ? deck.name : 'Today’s review', s.n - new Set(s.queue.map(q => cardKey(...q))).size, s.n)}
    ${s.extra ? '<p class="muted small">Extra practice: nothing here is due today.</p>' : ''}
    <button class="flash${s.turned ? ' turned' : ''}" data-act="turnCard"><small>${d.name}</small><b>${c[0]}</b>${
      s.turned
        ? `<span>${c[1]}</span>${c[2] ? `<em>${c[2]}</em>` : ''}`
        : '<span class="muted">Say the meaning, then tap</span>'
    }</button>
    ${s.turned ? `<div class="two"><button class="btn tall no" data-act="answerCard" data-v="0">Missed it</button><button class="btn tall yes" data-act="answerCard" data-v="1">Knew it</button></div>` : ''}`;
  };
  startSession(s);
};
ACTIONS.turnCard = () => {
  if (studying.turned) return;
  studying.turned = true;
  render();
};
ACTIONS.answerCard = el => {
  const s = studying,
    right = el.dataset.v === '1',
    q = s.queue.shift(),
    key = cardKey(...q);
  if (!right) s.queue.splice(Math.min(4, s.queue.length), 0, q);
  /* only the first answer in a sitting moves the card; a card missed today waits until tomorrow to move up */
  if (!s.missed.has(key)) {
    if (!s.extra || !right) state.cards[key] = nextCard(cardState(key), right, today());
    if (right) s.right++;
    else s.missed.add(key);
  } else if (right) state.cards[key].due = addDays(today(), 1);
  logStudy();
  s.turned = false;
  save();
  render();
};
