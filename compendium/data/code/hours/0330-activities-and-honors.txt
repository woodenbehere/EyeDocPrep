/* Activities and honors: clubs, leadership, awards and certificates, for the résumé */
function honorsList() {
  const list = [...state.honors].sort((a, b) => (b.from || '').localeCompare(a.from || ''));
  return `<section class="card"><div class="row"><h2>Activities and honors</h2><button class="btn main small" data-act="editHonor">Add</button></div>
  ${
    list.length
      ? `<ul class="list">${list
          .map(
            h =>
              `<li><button data-act="editHonor" data-v="${h.id}"><span><b>${esc(h.name)}</b><small>${esc(h.kind)}, ${honorDates(h)}</small></span></button></li>`
          )
          .join('')}</ul>`
      : `<p class="muted">Clubs, teams, offices held, awards, certificates. These become the activities résumé.</p>`
  }</section>`;
}
const honorDates = h =>
  fmtMonth(h.from) + (h.ongoing ? ' to now' : h.to && h.to !== h.from ? ' to ' + fmtMonth(h.to) : '');
ACTIONS.editHonor = el => {
  const h = state.honors.find(x => x.id === el.dataset.v) || {};
  openSheet(
    h.id ? 'Change activity' : 'Add activity or honor',
    `${field('Name', input('name', h.name, 'required maxlength="80" placeholder="HOSA chapter secretary"'))}
    ${field(
      'Kind',
      select(
        'kind',
        HONOR_KINDS.map(k => [k, k]),
        h.kind
      )
    )}
    <div class="two">${field('From', input('from', h.from || today(), 'type="date" required'))}
    ${field('To', input('to', h.to, 'type="date"'), 'Blank for a single date')}</div>
    ${check('ongoing', 'Still doing this', h.ongoing)}
    ${field('What you did', `<textarea name="detail" rows="3" maxlength="400">${esc(h.detail)}</textarea>`, 'Start with a verb and use numbers: "Led 14 members."')}
    ${formButtons('Save', 'deleteHonor', h.id)}`,
    v => {
      if (v.to && v.to < v.from) {
        toast('The end date is before the start date');
        return false;
      }
      const next = {
        id: h.id || uid(),
        name: v.name.trim(),
        kind: v.kind,
        from: v.from,
        to: v.to,
        ongoing: !!v.ongoing,
        detail: v.detail.trim(),
      };
      if (!next.name) return false;
      state.honors = [...state.honors.filter(x => x.id !== next.id), next];
      save();
      render();
    }
  );
};
ACTIONS.deleteHonor = el =>
  ask('Delete this activity?', 'Delete activity', () => {
    state.honors = state.honors.filter(h => h.id !== el.dataset.v);
    save();
    closeSheet();
    render();
  });
