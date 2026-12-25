/* The Study screen: today's review, the eye drill, the ordering drills, and every deck */
let studying = null; // the session on screen, or null for the menu
SCREENS.study = () => (studying ? studying.draw() : studyMenu());
function studyMenu() {
  const due = dueCards(DECKS, today()),
    st = studyStreak(state.studyLog, today()),
    known = Object.keys(state.cards).filter(isKnown).length,
    total = DECKS.reduce((n, d) => n + d.cards.length, 0);
  let group = '';
  return `<h1>Study</h1>
  <div class="stats">${stat(known, 'terms known', `of ${total}`)}${stat(st.now, 'days in a row', `best ${st.best}`)}${stat(state.studyLog[today()] || 0, 'answers today', `${STUDY_DAY} counts the day`)}</div>
  <section class="card"><h2>Today’s review</h2><p>${due.length ? `${plural(due.length, 'card')} ready, mixed from every deck.` : 'All caught up. New cards come tomorrow, or practice any deck below.'}</p>
  ${due.length ? '<button class="btn main" data-act="startReview">Start review</button>' : ''}</section>
  <section class="card"><h2>Drills</h2><div class="two">
  <button class="btn tall" data-act="startEye"><b>Label the eye</b><small>Best ${state.eyeBest} of ${Object.keys(EYE_PARTS).length}</small></button>
  <button class="btn tall" data-act="startOrder"><b>Put it in order</b><small>${Object.keys(state.orders).length} of ${SEQUENCES.length} perfect</small></button></div></section>
  ${DECKS.map(d => {
    const k = d.cards.filter(c => isKnown(cardKey(d, c))).length,
      head = d.group !== group ? `<h2 class="group">${d.group}</h2>` : '';
    group = d.group;
    return `${head}<section class="card deck"><div class="row"><h3>${d.name}</h3><span class="mark">${k} of ${d.cards.length}</span></div>${bar(k, d.cards.length)}
    <div class="row start"><button class="btn small" data-act="startReview" data-v="${d.id}" aria-label="${d.name}: cards">Cards</button><button class="btn small" data-act="startQuiz" data-v="${d.id}" aria-label="${d.name}: quiz">Quiz</button><button class="btn small quiet" data-act="listDeck" data-v="${d.id}" aria-label="${d.name}: list">List</button></div></section>`;
  }).join('')}`;
}
function startSession(s) {
  studying = s;
  go('study');
}
ACTIONS.stopStudy = () => {
  studying = null;
  go('study');
};
const sessionHead = (title, i, n) =>
  `<div class="row"><h1>${title}</h1><button class="btn small quiet" data-act="stopStudy">Stop</button></div>${bar(i, n)}`;
const sessionEnd = (title, text, again) =>
  `<h1>${title}</h1><section class="card center"><p class="big">${text}</p><div class="row mid">${again || ''}<button class="btn main" data-act="stopStudy">Done</button></div></section>`;
ACTIONS.listDeck = el => {
  const d = DECKS.find(x => x.id === el.dataset.v);
  openSheet(
    d.name,
    `<dl class="terms">${d.cards.map(([t, m, aid]) => `<dt>${t}</dt><dd>${m}${aid ? `<small>${aid}</small>` : ''}</dd>`).join('')}</dl>`
  );
};
