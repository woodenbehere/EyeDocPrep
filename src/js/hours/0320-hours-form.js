/* The hours form: logging a visit, changing it, deleting it */
ACTIONS.editHours = el => {
  const h = state.hours.find(x => x.id === el.dataset.v) || {},
    last = [...state.hours].sort((a, b) => b.date.localeCompare(a.date));
  const places = [...new Set(last.map(x => x.org))];
  openSheet(
    h.id ? 'Change entry' : 'Log hours',
    `<div class="two">${field('Date', input('date', h.date || today(), `type="date" required max="${today()}"`))}
    ${field('Hours', input('hours', h.hours, 'type="number" inputmode="decimal" min="0.25" max="24" step="0.25" required'))}</div>
    ${field(
      'Kind',
      select(
        'type',
        HOUR_TYPES.map(t => [t.id, t.name]),
        h.type
      )
    )}
    ${field('Place', input('org', h.org, 'required maxlength="80" list="places" placeholder="Hospital, clinic, church, food bank" autocomplete="off"'))}
    <datalist id="places">${places.map(p => `<option value="${esc(p)}">`).join('')}</datalist>
    ${field('What you did', input('what', h.what, 'maxlength="120" placeholder="Helped at vision screening"'))}
    <div class="two">${field('Person in charge', input('sup', h.sup, 'maxlength="60"'))}
    ${field('Their phone or email', input('contact', h.contact, 'maxlength="80"'))}</div>
    ${field('What you learned', `<textarea name="note" rows="3" maxlength="600">${esc(h.note)}</textarea>`, 'One or two sentences now will save hours when you write essays. Leave out patients’ names.')}
    ${formButtons(h.id ? 'Save entry' : 'Log hours', 'deleteHours', h.id)}`,
    v => {
      const next = {
        id: h.id || uid(),
        date: v.date,
        hours: +v.hours,
        type: v.type,
        org: v.org.trim(),
        what: v.what.trim(),
        sup: v.sup.trim(),
        contact: v.contact.trim(),
        note: v.note.trim(),
      };
      if (!next.org) return false;
      state.hours = [...state.hours.filter(x => x.id !== next.id), next];
      save();
      render();
      toast(h.id ? 'Entry saved' : `${plural(num(next.hours), 'hour')} logged`);
    }
  );
};
/* choosing a place used before fills in its kind and the person in charge */
$('sheetForm').addEventListener('change', e => {
  if (e.target.name !== 'org') return;
  const f = $('sheetForm').elements,
    was = [...state.hours].reverse().find(h => h.org.toLowerCase() === e.target.value.trim().toLowerCase());
  if (!was || f.sup.value || f.contact.value) return;
  f.type.value = was.type;
  f.sup.value = was.sup;
  f.contact.value = was.contact;
});
ACTIONS.deleteHours = el => {
  const h = state.hours.find(x => x.id === el.dataset.v);
  ask(`Delete ${plural(num(h.hours), 'hour')} at ${h.org} on ${fmtDate(h.date)}?`, 'Delete entry', () => {
    state.hours = state.hours.filter(x => x !== h);
    save();
    closeSheet();
    render();
  });
};
