/* Report sections: the pieces reports are made of, each adding itself to a Report */
/* `o` is what was chosen on the Reports page: { from, to, level } where level is 'hs', 'college' or 'all' */
const inLevel = (c, o) => o.level === 'all' || c.stage === o.level;
function secGrades(r, o) {
  const list = state.courses.filter(c => inLevel(c, o));
  if (!list.length) return;
  const hs = list.filter(c => c.stage === 'hs'),
    col = list.filter(c => c.stage === 'college');
  if (hs.length) {
    const act = bestAct();
    r.head('High school record');
    r.numbers([
      [showGpa(gpa(hs).gpa), 'GPA, finished classes'],
      [showGpa(gpa(hs, { now: true }).gpa), 'GPA with classes in progress'],
      [showGpa(gpa(hs, { five: true }).gpa), 'Weighted (5-point classes)'],
      ...(act ? [[act, 'Best ACT']] : []),
    ]);
    for (const y of [9, 10, 11, 12]) {
      const mine = hs.filter(c => +c.year === y);
      if (!mine.length) continue;
      r.para(YEAR_NAMES.hs[y], { bold: true, gap: 0 });
      r.table(
        [
          ['Class', 5],
          ['Level', 2.2],
          ['Q1', 0.8, 'right'],
          ['Q2', 0.8, 'right'],
          ['Q3', 0.8, 'right'],
          ['Q4', 0.8, 'right'],
          ['Grade', 1.6, 'right'],
          ['Units', 1, 'right'],
        ],
        mine.map(c => [
          c.name,
          c.level || '',
          ...[0, 1, 2, 3].map(i => String((c.marks || [])[i] ?? '')),
          (letterOf(c) || '-') + (c.done ? '' : ' (now)'),
          num(c.units),
        ])
      );
    }
  }
  if (col.length) {
    r.head('College record');
    r.numbers([
      [showGpa(gpa(col).gpa), 'GPA, finished classes'],
      [showGpa(gpa(col.filter(c => c.sci)).gpa), 'Science and math GPA'],
      [num(gpa(col).units), 'Credit hours finished'],
    ]);
    for (const y of [1, 2, 3, 4]) {
      const mine = col.filter(c => +c.year === y);
      if (!mine.length) continue;
      r.para(YEAR_NAMES.college[y] + ' year', { bold: true, gap: 0 });
      r.table(
        [
          ['Class', 6],
          ['Term', 2],
          ['Science or math', 2.4],
          ['Grade', 1.8, 'right'],
          ['Hours', 1.2, 'right'],
        ],
        mine.map(c => [
          c.name,
          c.term,
          c.sci ? 'Yes' : '',
          (letterOf(c) || '-') + (c.done ? '' : ' (now)'),
          num(c.units),
        ])
      );
    }
  }
}
function secTops(r) {
  const s = topsStanding();
  r.head('TOPS progress (estimate)', 210);
  r.para(
    `Core GPA so far ${showGpa(s.gpa)}. Best ACT ${s.act || 'none yet'}. ${s.award ? `Reaches the ${s.award.name} level so far.` : ''}`
  );
  r.table(
    [
      ['Core subject', 5],
      ['Units needed', 2, 'right'],
      ['Finished', 2, 'right'],
      ['Under way', 2, 'right'],
    ],
    topsUnits().map(a => [a.name, String(a.units), num(a.done), num(a.going)])
  );
}
function secTests(r) {
  if (!state.tests.length) return;
  r.head('Test scores');
  r.table(
    [
      ['Test', 3],
      ['Date', 3],
      ['Note', 5],
      ['Score', 1.5, 'right'],
    ],
    [...state.tests]
      .sort((a, b) => a.date.localeCompare(b.date))
      .map(t => [t.kind, fmtDate(t.date), t.note, String(t.score)])
  );
}
function secHourTotals(r, o) {
  const list = hoursBetween(o.from, o.to);
  r.head('Hours by kind');
  if (!list.length) return r.para('No hours logged for these dates.');
  const rows = HOUR_TYPES.map(t => [t, list.filter(h => h.type === t.id)]).filter(x => x[1].length);
  r.table(
    [
      ['Kind', 5],
      ['Places', 2, 'right'],
      ['Visits', 2, 'right'],
      ['Hours', 2, 'right'],
    ],
    [
      ...rows.map(([t, l]) => [t.name, String(byPlace(l).length), String(l.length), num(sumHours(l))]),
      ['All kinds', '', String(list.length), num(sumHours(list))],
    ]
  );
}
/* each place with its dates, hours, contact, and (for applications) the student's own notes */
function secExperiences(r, o, notes) {
  const places = byPlace(hoursBetween(o.from, o.to));
  if (!places.length) return;
  r.head('Service and experience');
  for (const p of places) {
    r.room(50);
    r.para(`${p.org}: ${typeName(p.type).toLowerCase()}, ${plural(num(p.hours), 'hour')}`, { bold: true, gap: 0 });
    r.para(
      `${fmtMonth(p.from)}${fmtMonth(p.to) !== fmtMonth(p.from) ? ' to ' + fmtMonth(p.to) : ''}, ${plural(p.days, 'day')}${p.sup.sup ? `. Contact: ${p.sup.sup}${p.sup.contact ? ', ' + p.sup.contact : ''}` : ''}`,
      { size: 9, color: R_GREY, gap: 0 }
    );
    if (p.what.length) r.para(p.what.slice(0, 6).join('; ') + '.', { gap: 1 });
    if (notes)
      for (const h of p.entries.filter(x => x.note).slice(-3))
        r.para(`${fmtDate(h.date)}: ${h.note}`, { size: 9.5, indent: 12, gap: 1 });
    r.y += 5;
  }
}
function secHoursLog(r, o) {
  const list = hoursBetween(o.from, o.to);
  if (!list.length) return;
  r.head('Every entry');
  r.table(
    [
      ['Date', 2],
      ['Place', 3],
      ['Kind', 2.4],
      ['What was done', 4],
      ['In charge', 2.4],
      ['Hours', 1.1, 'right'],
    ],
    list.map(h => [fmtDate(h.date), h.org, HOUR_TYPES.find(t => t.id === h.type).short, h.what, h.sup, num(h.hours)]),
    { size: 8.5 }
  );
}
function secSignatures(r, o) {
  const list = hoursBetween(o.from, o.to),
    places = [...new Set(byPlace(list).map(p => p.org))];
  if (!places.length) return;
  r.head('Verification');
  r.para('Signed by the person in charge at each place, to confirm the hours listed for it.');
  for (const org of places) {
    const mine = list.filter(h => h.org.trim().toLowerCase() === org.toLowerCase()),
      who = [...mine].reverse().find(h => h.sup || h.contact) || {};
    r.signature([`${org}: ${plural(num(sumHours(mine)), 'hour')}`, who.sup, who.contact].filter(Boolean).join(', '));
  }
}
function secHonors(r) {
  if (!state.honors.length) return;
  r.head('Activities and honors');
  for (const h of [...state.honors].sort((a, b) => b.from.localeCompare(a.from))) {
    r.room(h.detail ? 60 : 32);
    r.para(h.name, { bold: true, gap: 0 });
    r.para(`${h.kind}, ${honorDates(h)}`, { size: 9, color: R_GREY, gap: h.detail ? 0 : 5 });
    if (h.detail) r.para(h.detail);
  }
}
function secStudy(r, o) {
  const days = Object.keys(state.studyLog).filter(k => (!o.from || k >= o.from) && (!o.to || k <= o.to));
  r.head('Anatomy and physiology study');
  r.numbers([
    [Object.keys(state.cards).filter(isKnown).length, 'Terms known'],
    [days.reduce((n, k) => n + state.studyLog[k], 0), 'Answers given in these dates'],
    [days.length, 'Days studied in these dates'],
    [studyStreak(state.studyLog, today()).best, 'Best run of days'],
  ]);
  const rows = DECKS.map(d => [
    d,
    d.cards.filter(c => isKnown(cardKey(d, c))).length,
    d.cards.filter(c => state.cards[cardKey(d, c)]).length,
  ]).filter(x => x[2]);
  if (rows.length)
    r.table(
      [
        ['Deck', 5],
        ['Known', 2, 'right'],
        ['Started', 2, 'right'],
        ['Terms', 2, 'right'],
      ],
      rows.map(([d, k, n]) => [d.name, String(k), String(n), String(d.cards.length)])
    );
}
function secPath(r) {
  const s = STAGES.find(x => x.id === stageOn(today())),
    todo = mySteps(s).filter(x => !state.steps[x[0]]);
  r.head(`Where things stand: ${s.title}`);
  r.para(
    `${stepsDone(s)} of ${mySteps(s).length} steps finished for this stage. Goal: ${ROUTES[state.profile.route].name.toLowerCase()}.`
  );
  if (todo.length) r.para('Still to do', { bold: true, gap: 0 });
  for (const x of todo) r.para('• ' + x[1], { indent: 8, gap: 0 });
  r.y += 5;
}
function secAwards(r, o) {
  const got = ACHIEVEMENTS.filter(
    a => state.ach[a.id] && (!o.from || state.ach[a.id] >= o.from) && (!o.to || state.ach[a.id] <= o.to)
  );
  if (!got.length) return;
  r.head('Achievements in these dates');
  r.table(
    [
      ['Achievement', 3],
      ['For', 5],
      ['Date', 2],
    ],
    got.map(a => [a.name, a.how, fmtDate(state.ach[a.id])])
  );
}
function secWhy(r) {
  if (!state.profile.why) return;
  r.head('Why eye care');
  r.para(state.profile.why);
}
