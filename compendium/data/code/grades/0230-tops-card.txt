/* The TOPS card: core units finished, the awards, and what it takes to reach the next one */
function topsCard() {
  const s = topsStanding(),
    units = topsUnits(),
    total = units.reduce((n, a) => n + Math.min(a.units, a.done), 0),
    need = units.reduce((n, a) => n + a.units, 0);
  let msg = '';
  if (s.next) {
    const parts = [];
    if (s.gpa + 1e-9 < s.next.gpa) parts.push(`a ${s.next.gpa.toFixed(2)} core GPA`);
    if (s.act < s.next.act) parts.push(`an ACT of ${s.next.act}`);
    msg = `Next: ${s.next.name} takes ${parts.join(' and ')}.`;
  } else msg = 'At the top award level. Finish the core units to keep it.';
  return `<section class="card"><h2>TOPS scholarship</h2>
  <p>${s.award ? `Grades and ACT so far reach <b>${s.award.name}</b>. ` : ''}${msg}</p>
  <table class="plain"><thead><tr><th>Award</th><th>Core GPA</th><th>ACT</th></tr></thead><tbody>${TOPS_AWARDS.map(
    a => `<tr${s.award === a ? ' class="on"' : ''}><td>${a.name}</td><td>${a.gpa.toFixed(2)}</td><td>${a.act}</td></tr>`
  ).join('')}</tbody></table>
  <h3>Core units <span class="muted">${num(total)} of ${need} finished</span></h3>
  <ul class="units">${units
    .map(
      a =>
        `<li><span><b>${a.name}</b><small>${a.note}</small></span><span class="mark">${num(a.done)} of ${a.units}${a.going ? `<small>${num(a.going)} under way</small>` : ''}</span></li>`
    )
    .join('')}</ul>
  <p class="muted small">Louisiana rules for the class of 2028 and later, checked December 2026. LOSFA makes the official calculation, so confirm with the counselor each year.</p></section>`;
}
