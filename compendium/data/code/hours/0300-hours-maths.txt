/* Adding up hours: by kind, by place, between two dates */
const typeName = id => (HOUR_TYPES.find(t => t.id === id) || HOUR_TYPES[0]).name;
const goalFor = t => state.goals[t.id] ?? t.goal;
const sumHours = list => list.reduce((n, h) => n + h.hours, 0);
/* entries between two days (either may be blank), oldest first; `types` limits the kinds */
function hoursBetween(from, to, types) {
  return state.hours
    .filter(h => (!from || h.date >= from) && (!to || h.date <= to) && (!types || types.includes(h.type)))
    .sort((a, b) => a.date.localeCompare(b.date));
}
/* the same entries gathered by place and kind, most hours first */
function byPlace(list) {
  const m = new Map();
  for (const h of list) {
    const k = h.org.trim().toLowerCase() + '|' + h.type;
    if (!m.has(k)) m.set(k, { org: h.org.trim(), type: h.type, entries: [] });
    m.get(k).entries.push(h);
  }
  return [...m.values()]
    .map(p => ({
      ...p,
      hours: sumHours(p.entries),
      days: new Set(p.entries.map(h => h.date)).size,
      from: p.entries[0].date,
      to: p.entries[p.entries.length - 1].date,
      sup: [...p.entries].reverse().find(h => h.sup) || {},
      what: [...new Set(p.entries.map(h => h.what.trim()).filter(Boolean))],
    }))
    .sort((a, b) => b.hours - a.hours);
}
