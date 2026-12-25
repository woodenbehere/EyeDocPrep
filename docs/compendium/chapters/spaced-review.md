---
title: Learning that lasts
summary: Why cards come back when they do.
shots: 390-light-12-card-turned
---
Cramming works until the test. Remembering anatomy for medical school takes review at growing gaps, just before each fact would be forgotten. The app uses the Leitner method: six boxes, each waiting longer than the last.

```try
id: boxes
title: One card's life
kind: rules
show: BOX_DAYS, nextCard
inputs: Always right = '111111' | One slip = '111011' | Slow start = '001111'
ideas: Change the waits, such as `35` to `60` | Swap `[...input]` for `[...'110110']` to try your own pattern
---
let c = { b: 0, due: '', n: 0, r: 0 }, day = '2027-01-04';
table([...input].map(a => {
  const row = [day, a === '1' ? 'Knew it' : 'Missed'];
  c = nextCard(c, a === '1', day);
  day = a === '1' ? c.due : addDays(day, 1);
  return [...row, c.b, c.due];
}), ['Day', 'Answer', 'Box', 'Back on']);
```

A card counts as **known** at box 3: right three times in a row on three different days, the last after a three-day gap.

**What doesn't move a card up**: a right answer minutes after a miss, extra practice before it's due, or a right guess in the quiz. All three feel like knowing and aren't.

```try
id: streak
title: What counts as a run of days
kind: logic
show: studyStreak
ideas: Give January 9 only `4` answers and watch the run break | Change today to `'2027-01-12'`
---
const log = { '2027-01-05': 12, '2027-01-06': 30, '2027-01-07': 10, '2027-01-08': 15, '2027-01-09': 11 };
const r = studyStreak(log, '2027-01-10');
print(`Now: ${r.now} days. Best: ${r.best} days.`);
print('January 10 has no answers yet, and the run still stands until the day is over.');
```
