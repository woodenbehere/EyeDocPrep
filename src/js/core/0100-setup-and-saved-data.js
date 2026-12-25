/* Setup: the shape of the saved data, loading it, saving it */
const APP_VERSION = '@@VERSION@@';
const LS_KEY = 'eyedocprep.v1';
const $ = id => document.getElementById(id);
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
/* text typed by a person, made safe to put inside HTML */
const esc = s =>
  String(s ?? '').replace(
    /[&<>"']/g,
    c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]
  );

const blankState = () => ({
  v: 1,
  profile: { name: '', school: '', grad: null, route: 'md', email: '', phone: '', why: '' },
  courses: [], // { id, stage: 'hs' | 'college', year, name, … } see grades/0220
  tests: [], // { id, kind, date, score, note }
  hours: [], // { id, date, type, org, what, hours, sup, contact, note }
  honors: [], // { id, kind, name, from, to, detail }
  steps: {}, // step id: the date it was finished
  cards: {}, // "deck|term": { b: box 0-5, due: date, n: times seen, r: times right }
  studyLog: {}, // date: answers given that day
  eyeBest: 0, // most parts labelled without a mistake
  orders: {}, // drill id: the date it was done with no mistakes
  goals: {}, // hours goal for a kind, when changed from the suggested one
  ach: {}, // achievement id: the date it was earned
  reports: 0, // PDFs made
  theme: 'auto',
  gradesAt: '', // the day grades were last changed
  backupAt: '', // the day of the last backup
});

/* fills in anything missing, so data saved by an older version (or a backup) always has today's shape */
function normalise(d) {
  const b = blankState();
  if (!d || typeof d !== 'object') return b;
  const s = { ...b, ...d, profile: { ...b.profile, ...(d.profile || {}) } };
  for (const k of ['courses', 'tests', 'hours', 'honors']) if (!Array.isArray(s[k])) s[k] = [];
  for (const k of ['steps', 'cards', 'studyLog', 'orders', 'goals', 'ach'])
    if (!s[k] || typeof s[k] !== 'object' || Array.isArray(s[k])) s[k] = {};
  if (!ROUTES[s.profile.route]) s.profile.route = 'md';
  return s;
}
function loadState() {
  try {
    return normalise(JSON.parse(localStorage.getItem(LS_KEY)));
  } catch (e) {
    return blankState();
  }
}
let state = loadState();

/* saves, then sees whether that earned anything */
function save() {
  checkAchievements();
  try {
    localStorage.setItem(LS_KEY, JSON.stringify(state));
  } catch (e) {
    toast('Could not save. The phone may be out of storage. Make a backup in Settings.');
  }
}
