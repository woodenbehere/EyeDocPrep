/* The Reports screen: choose dates, make a PDF, then save it or share it */
let reportFile = null; // the last PDF made: { name, bytes, url }
SCREENS.reports = () => `<h1>Reports</h1><p>Each one is a PDF made on this device from what you have entered.</p>
  ${REPORTS.map(
    R =>
      `<section class="card"><div class="row"><div><h2>${R.name}</h2><p class="muted">${R.about}</p></div><button class="btn main small" data-act="chooseReport" data-v="${R.id}" aria-label="Make ${R.name}">Make PDF</button></div></section>`
  ).join('')}`;
/* the start of each period offered, as [name, from] */
function reportPeriods() {
  const t = today(),
    y = schoolYearEnd(t);
  return [
    ['Everything', ''],
    ['This school year', `${y - 1}-07-01`],
    ['Last 90 days', addDays(t, -90)],
    ['Last 30 days', addDays(t, -30)],
  ];
}
ACTIONS.chooseReport = el => {
  const R = REPORTS.find(x => x.id === el.dataset.v),
    first = R.id === 'progress' ? 1 : 0,
    P = reportPeriods(),
    level = R.level || (/^g/.test(stageOn(today())) ? 'hs' : 'college');
  openSheet(
    R.name,
    `${field('Hours and study from', select('period', [...P.map((p, i) => [i, p[0]]), ['own', 'Dates I choose']], first))}
    <div class="two" id="ownDates" hidden>${field('From', input('from', '', 'type="date"'))}${field('To', input('to', today(), 'type="date"'))}</div>
    ${
      R.id === 'hours' || R.id === 'study' || R.id === 'residency'
        ? ''
        : field(
            'Classes from',
            select(
              'level',
              [
                ['hs', 'High school'],
                ['college', 'College'],
                ['all', 'Both'],
              ],
              level
            )
          )
    }
    ${formButtons('Make PDF')}`,
    v => {
      const own = v.period === 'own',
        o = { from: own ? v.from : P[+v.period][1], to: own ? v.to : '', level: v.level || level };
      if (o.from && o.to && o.from > o.to) {
        toast('The end date is before the start date');
        return false;
      }
      setTimeout(() => showReport(buildReport(R.id, o)), 0); // after this sheet has closed
    }
  );
  $('sheetForm').elements.period.onchange = e => ($('ownDates').hidden = e.target.value !== 'own');
};
function showReport(f) {
  if (reportFile) URL.revokeObjectURL(reportFile.url);
  reportFile = { ...f, url: URL.createObjectURL(new Blob([f.bytes], { type: 'application/pdf' })) };
  state.reports++;
  save();
  const file = new File([f.bytes], f.name, { type: 'application/pdf' }),
    canShare = !!(navigator.canShare && navigator.canShare({ files: [file] }));
  openSheet(
    'Your PDF is ready',
    `<p class="filename">${esc(f.name)}</p><p class="muted">${plural(f.pages, 'page')}</p>
    <div class="stack"><a class="btn main" href="${reportFile.url}" download="${esc(f.name)}">Save PDF</a>
    ${canShare ? '<button type="button" class="btn" data-act="shareReport">Share or print</button>' : ''}
    <a class="btn quiet" href="${reportFile.url}" target="_blank" rel="noopener">Open it</a></div>`
  );
}
ACTIONS.shareReport = () => {
  const file = new File([reportFile.bytes], reportFile.name, { type: 'application/pdf' });
  navigator.share({ files: [file], title: reportFile.name }).catch(() => {}); // closing the share menu isn't an error
};
