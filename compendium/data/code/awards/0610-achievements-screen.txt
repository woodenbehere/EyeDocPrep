/* The Achievements screen: every badge, earned or how far along */
/* a badge is a lens: clear and colored when earned, clouded until then */
const BADGE_ICONS = {
  Path: '<path d="M14 34h20M14 27h14M14 20h9"/>',
  Grades: '<path d="M15 33l9-19 9 19M18.5 26h11"/>',
  Hours: '<path d="M24 15v9l6 4"/><circle cx="24" cy="24" r="11"/>',
  Study: '<path d="M12 24c6-9 18-9 24 0c-6 9-18 9-24 0z"/><circle cx="24" cy="24" r="3.5"/>',
};
const badge = (group, on) =>
  `<svg class="badge ${group.toLowerCase()}${on ? ' on' : ''}" viewBox="0 0 48 48" aria-hidden="true"><circle class="b-rim" cx="24" cy="24" r="21"/><g class="b-ink">${BADGE_ICONS[group]}</g></svg>`;
SCREENS.awards = () => {
  const S = achievementStats(),
    n = Object.keys(state.ach).length;
  return `<h1>Achievements</h1><p>${n} of ${ACHIEVEMENTS.length} earned.</p>${Object.keys(BADGE_ICONS)
    .map(
      g =>
        `<section class="card"><h2>${g}</h2><ul class="awards">${ACHIEVEMENTS.filter(a => a.group === g)
          .map(a => {
            const at = state.ach[a.id],
              v = Math.min(a.need, a.count(S)),
              show = a.show || num;
            return `<li class="${at ? 'on' : ''}">${badge(g, at)}<span><b>${a.name}</b><small>${a.how}</small>${at ? `<small class="got">Earned ${fmtDate(at)}</small>` : `${bar(v, a.need)}<small>${show(v)} of ${show(a.need)}</small>`}</span></li>`;
          })
          .join('')}</ul></section>`
    )
    .join('')}`;
};
