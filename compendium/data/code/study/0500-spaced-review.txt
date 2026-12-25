/* Spaced review: when each card comes back, and what counts as known */
/* Six boxes. A right answer moves a card up one box, a miss sends it back to the start. Each box waits longer. */
const BOX_DAYS = [0, 1, 3, 7, 16, 35];
const KNOWN_BOX = 3; // right three times in a row, on three different days
const NEW_PER_SESSION = 10;
const STUDY_DAY = 10; // answers that make a day count toward the streak

const cardKey = (deck, card) => deck.id + '|' + card[0];
const cardState = key => state.cards[key] || { b: 0, due: '', n: 0, r: 0 };
const isKnown = key => cardState(key).b >= KNOWN_BOX;
/* a card's record after an answer on a day */
function nextCard(c, right, day) {
  const b = right ? Math.min(BOX_DAYS.length - 1, c.b + 1) : 0;
  return { b, due: addDays(day, BOX_DAYS[b]), n: c.n + 1, r: c.r + (right ? 1 : 0) };
}
/* the cards for one sitting: everything due, then up to ten new ones */
function dueCards(decks, day) {
  const due = [],
    fresh = [];
  for (const d of decks)
    for (const c of d.cards) {
      const s = state.cards[cardKey(d, c)];
      if (!s) fresh.push([d, c]);
      else if (s.due <= day) due.push([d, c]);
    }
  return [...shuffle(due), ...fresh.slice(0, NEW_PER_SESSION)];
}
function shuffle(a) {
  a = [...a];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
function logStudy(n = 1) {
  const k = today();
  state.studyLog[k] = (state.studyLog[k] || 0) + n;
}
/* days in a row with enough study: now (today still open doesn't break it) and the best ever */
function studyStreak(log, day) {
  const ok = k => (log[k] || 0) >= STUDY_DAY;
  let now = 0;
  for (let k = ok(day) ? day : addDays(day, -1); ok(k); k = addDays(k, -1)) now++;
  let best = 0,
    run = 0,
    prev = '';
  for (const k of Object.keys(log).filter(ok).sort()) {
    run = prev && addDays(prev, 1) === k ? run + 1 : 1;
    best = Math.max(best, run);
    prev = k;
  }
  return { now, best };
}
