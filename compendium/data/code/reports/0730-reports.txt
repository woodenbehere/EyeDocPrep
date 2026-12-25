/* The reports: what each one is for and which sections go in it */
const NOT_OFFICIAL = 'Kept by the student. Not an official transcript.';
const REPORTS = [
  {
    id: 'progress',
    name: 'Progress report',
    about: 'For parents and the school counselor, each quarter.',
    build: (r, o) =>
      [secPath, secGrades, secTops, secHourTotals, secStudy, secAwards].forEach(f =>
        f === secTops && o.level === 'college' ? 0 : f(r, o)
      ),
  },
  {
    id: 'hours',
    name: 'Volunteer and shadowing log',
    about: 'Every entry, totals, and lines for supervisors to sign.',
    build: (r, o) => [secHourTotals, secHoursLog, secSignatures].forEach(f => f(r, o)),
  },
  {
    id: 'resume',
    name: 'Activities résumé',
    about: 'For applications, scholarships and people writing recommendations.',
    build: (r, o) => {
      const l = state.courses.filter(c => inLevel(c, o));
      secWhy(r);
      if (gpa(l, { now: true }).units)
        r.para(`GPA ${showGpa(gpa(l, { now: true }).gpa)}, including classes in progress`, { bold: true });
      secExperiences(r, o, false);
      secHonors(r);
      secTests(r);
    },
  },
  {
    id: 'record',
    name: 'Academic record',
    about: 'Classes, GPA, test scores and TOPS units. Send with the official transcript, not instead of it.',
    build: (r, o) => {
      secGrades(r, o);
      secTests(r);
      if (o.level !== 'college') secTops(r);
    },
  },
  {
    id: 'study',
    name: 'Anatomy study record',
    about: 'Terms learned, deck by deck.',
    build: (r, o) => secStudy(r, o),
  },
  {
    id: 'college',
    name: 'College application packet',
    about: 'Résumé, academic record and hours in one file, for colleges and scholarships.',
    level: 'hs',
    build: (r, o) => {
      secWhy(r);
      secGrades(r, o);
      secTests(r);
      secHonors(r);
      secHourTotals(r, o);
      secExperiences(r, o, false);
      secStudy(r, o);
    },
  },
  {
    id: 'medical',
    name: 'Medical or optometry school packet',
    about: 'College record and every experience with your own notes, ready to copy into AMCAS, AACOMAS or OptomCAS.',
    level: 'college',
    build: (r, o) => {
      secWhy(r);
      secGrades(r, o);
      secTests(r);
      secHourTotals(r, o);
      secExperiences(r, o, true);
      secHonors(r);
    },
  },
  {
    id: 'residency',
    name: 'Residency packet',
    about: 'Experience, research and honors for the eye match.',
    level: 'college',
    build: (r, o) => {
      secWhy(r);
      secHourTotals(r, o);
      secExperiences(r, o, true);
      secHonors(r);
      secTests(r);
    },
  },
];
/* builds one report; returns its file name and its bytes */
function buildReport(id, o) {
  const R = REPORTS.find(x => x.id === id),
    span = o.from || o.to ? `${o.from ? fmtDate(o.from) : 'Start'} to ${fmtDate(o.to || today())}` : '';
  const r = new Report(R.name, span);
  R.build(r, o);
  const who =
    (state.profile.name || 'Student')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^A-Za-z0-9]+/g, '-')
      .replace(/^-|-$/g, '') || 'Student';
  const what = R.name
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^A-Za-z0-9]+/g, ' ')
    .trim()
    .replace(/ /g, '-');
  return { name: `${who}-${what}-${today()}.pdf`, bytes: r.finish(NOT_OFFICIAL), pages: r.pdf.pages.length };
}
