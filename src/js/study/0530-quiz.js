/* The quiz: ten questions from a deck, four answers each, asked in both directions */
/* one question about card `i`: from term to meaning, or from meaning to term */
function makeQuestion(deck, i, backwards) {
  const others = shuffle(deck.cards.filter((_, j) => j !== i)).slice(0, 3),
    c = deck.cards[i],
    side = backwards ? 0 : 1;
  return {
    ask: c[backwards ? 1 : 0],
    answer: c[side],
    options: shuffle([c, ...others].map(x => x[side])),
    key: cardKey(deck, c),
    aid: c[2],
  };
}
ACTIONS.startQuiz = el => {
  const deck = DECKS.find(d => d.id === el.dataset.v),
    picks = shuffle(deck.cards.map((_, i) => i)).slice(0, 10);
  const s = { i: 0, right: 0, chosen: null, qs: picks.map((i, k) => makeQuestion(deck, i, k % 2 === 1)) };
  s.draw = () => {
    if (s.i >= s.qs.length)
      return sessionEnd(
        'Quiz finished',
        `${s.right} of ${s.qs.length} right.`,
        `<button class="btn" data-act="startQuiz" data-v="${deck.id}">Quiz again</button>`
      );
    const q = s.qs[s.i];
    return `${sessionHead(deck.name, s.i, s.qs.length)}<section class="card"><p class="big">${q.ask}</p><div class="options">${q.options
      .map((o, k) => {
        const cls = s.chosen == null ? '' : o === q.answer ? ' yes' : k === s.chosen ? ' no' : '';
        return `<button class="btn${cls}" data-act="pickAnswer" data-v="${k}"${s.chosen == null ? '' : ' disabled'}>${o}</button>`;
      })
      .join('')}</div>
    ${s.chosen == null ? '' : `<p role="status"><b>${q.options[s.chosen] === q.answer ? 'Right.' : 'Not this time.'}</b> ${q.aid || ''}</p><button class="btn main" data-act="nextQuestion">${s.i + 1 < s.qs.length ? 'Next' : 'See result'}</button>`}</section>`;
  };
  startSession(s);
};
ACTIONS.pickAnswer = el => {
  const s = studying,
    q = s.qs[s.i];
  s.chosen = +el.dataset.v;
  if (q.options[s.chosen] === q.answer) s.right++;
  /* a miss brings the card back for review; a right guess from four choices doesn't prove it's known */
  else if (state.cards[q.key]) state.cards[q.key] = nextCard(state.cards[q.key], false, today());
  logStudy();
  save();
  render();
};
ACTIONS.nextQuestion = () => {
  studying.i++;
  studying.chosen = null;
  render();
};
