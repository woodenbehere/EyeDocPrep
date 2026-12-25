#!/usr/bin/env node
/* Smoke test: opens the built index.html in headless Chrome at the three phone widths (Samsung folded 344,
   iPhone 390, Samsung unfolded 884), in light and dark, checks the footer version, fills in the forms a new student
   would, then loads a made-up sophomore's record and uses every screen, drill and report. Fails on any script error,
   any screen wider than the phone, or any wrong total. The PDFs it makes are saved beside the screenshots.
   Usage:  node tools/smoke.mjs [--out=DIR]   (screenshots go to DIR, default smoke-out/)
   Needs Chrome (CHROME=/path/to/chrome to choose) and playwright-core. */
import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import { createRequire } from 'node:module';
import { ROOT, version } from './build.mjs';

const require = createRequire(import.meta.url);
let pw;
for (const p of ['playwright-core', 'playwright', '/opt/npm-tools/node_modules/playwright-core'])
  try {
    pw = require(p);
    break;
  } catch (e) {}
if (!pw) throw new Error('playwright-core not found: npm i --no-save playwright-core');
const CHROME =
  process.env.CHROME ||
  ['/usr/bin/google-chrome', '/usr/bin/google-chrome-stable', '/usr/bin/chromium'].find(p => fs.existsSync(p));
const OUT = path.resolve(
  (process.argv.find(a => a.startsWith('--out=')) || '').slice(6) || path.join(ROOT, 'smoke-out')
);
fs.mkdirSync(OUT, { recursive: true });

/* a tiny static server for the repo, so the service worker and manifest load as they do on GitHub Pages */
const TYPES = {
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.png': 'image/png',
  '.webmanifest': 'application/manifest+json',
  '.css': 'text/css',
};
const server = http.createServer((req, res) => {
  const p = path.join(ROOT, decodeURIComponent(new URL(req.url, 'http://x').pathname));
  const f = p.endsWith('/') ? p + 'index.html' : p;
  if (!f.startsWith(ROOT) || !fs.existsSync(f)) return res.writeHead(404).end();
  res.writeHead(200, { 'content-type': TYPES[path.extname(f)] || 'application/octet-stream' });
  fs.createReadStream(f).pipe(res);
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const URL0 = `http://localhost:${server.address().port}/index.html`;

/* runs in the page: saves a made-up sophomore's record */
function sampleRecord() {
  const t = today(),
    Y = schoolYearEnd(t),
    s = blankState();
  s.profile = {
    name: 'Sample Student',
    school: 'Sample High School',
    grad: Y + 2,
    route: 'md',
    email: 'student@example.com',
    phone: '',
    why: 'My grandfather had cataract surgery when I was twelve. The next morning he read the whole newspaper out loud to us. I want to be the person who does that for somebody.',
  };
  const cls = (year, name, area, marks, level = 'Regular', units = 1) =>
    s.courses.push({
      id: uid(),
      stage: 'hs',
      year,
      name,
      area,
      level,
      units,
      five: level === 'Honors',
      grade: '',
      done: year === 9,
      marks,
    });
  cls(9, 'English I', 'eng', [91, 93, 90, 94]);
  cls(9, 'Algebra I', 'math', [88, 91, 92, 93]);
  cls(9, 'Biology I', 'sci', [95, 94, 96, 97], 'Honors');
  cls(9, 'Civics', 'soc', [90, 89, 92, 91]);
  cls(9, 'Spanish I', 'lang', [84, 86, 88, 87]);
  cls(9, 'Physical education', 'other', [100, 98, 99, 100]);
  cls(10, 'English II', 'eng', [92, 90]);
  cls(10, 'Geometry', 'math', [89, 86]);
  cls(10, 'Chemistry I', 'sci', [91, 93], 'Honors');
  cls(10, 'World History', 'soc', [94, 95]);
  cls(10, 'Spanish II', 'lang', [88, 90]);
  cls(10, 'Fine Arts Survey', 'art', [97, 96]);
  s.tests = [
    { id: uid(), kind: 'PreACT', score: 23, date: addDays(t, -70), note: 'Science 25' },
    { id: uid(), kind: 'ACT', score: 24, date: addDays(t, -14), note: '' },
  ];
  const log = (ago, hours, type, org, what, sup, note = '') =>
    s.hours.push({
      id: uid(),
      date: addDays(t, -ago),
      hours,
      type,
      org,
      what,
      sup,
      contact: sup ? 'office@example.com' : '',
      note,
    });
  for (let i = 0; i < 14; i++)
    log(
      8 + i * 21,
      3,
      'service',
      'Community Food Bank',
      ['Sorted donations', 'Packed boxes', 'Helped at the front desk'][i % 3],
      'Mrs. Example',
      i % 4 ? '' : 'Learned how many families in our parish count on it.'
    );
  for (let i = 0; i < 6; i++)
    log(5 + i * 30, 2.5, 'clinical', 'Sample Regional Hospital', 'Volunteer desk', 'Volunteer Office');
  log(
    40,
    6,
    'shadow',
    'Example Eye Clinic',
    'Watched exams and a slit lamp',
    'Dr. Example',
    'She let me look through the slit lamp. The iris looks like woven rope.'
  );
  log(
    1,
    2,
    'service',
    'Lions Club',
    'Vision screening at the elementary school',
    'Mr. Example',
    'Two kids found out they needed glasses.'
  );
  s.honors = [
    {
      id: uid(),
      name: 'HOSA chapter secretary',
      kind: 'Leadership',
      from: `${Y - 1}-08-20`,
      to: '',
      ongoing: true,
      detail: 'Keep minutes for 22 members and plan the blood drive.',
    },
    {
      id: uid(),
      name: 'CPR and first aid',
      kind: 'Certificate',
      from: `${Y - 1}-06-12`,
      to: '',
      ongoing: false,
      detail: '',
    },
    {
      id: uid(),
      name: 'Honor roll',
      kind: 'Award or honor',
      from: `${Y - 2}-10-20`,
      to: `${Y - 1}-05-20`,
      ongoing: false,
      detail: 'All four quarters.',
    },
  ];
  for (const x of STAGES[0].steps) s.steps[x[0]] = addDays(t, -200);
  for (const x of STAGES[1].steps.slice(0, 3)) s.steps[x[0]] = addDays(t, -30);
  DECKS.slice(0, 7).forEach((d, i) =>
    d.cards.forEach((c, j) => {
      if (j < 14 - i) s.cards[cardKey(d, c)] = { b: 1 + ((i + j) % 5), due: addDays(t, (j % 4) - 1), n: 5, r: 4 };
    })
  );
  for (let i = 0; i < 40; i++) if (i % 9 !== 8) s.studyLog[addDays(t, -i)] = 12 + ((i * 7) % 23);
  s.gradesAt = s.backupAt = addDays(t, -5);
  s.reports = 2;
  state = s;
  checkAchievements();
  for (const k in s.ach) s.ach[k] = addDays(t, -20);
  localStorage.setItem(LS_KEY, JSON.stringify(s));
}

const browser = await pw.chromium.launch({ executablePath: CHROME });
const problems = [];
const want = 'v' + version();
let n = 0;
for (const width of [344, 390, 884])
  for (const scheme of ['light', 'dark']) {
    const tag = `${width}-${scheme}`;
    const ctx = await browser.newContext({
      viewport: { width, height: 900 },
      colorScheme: scheme,
      deviceScaleFactor: 1,
    });
    await ctx.route(/fonts\.(googleapis|gstatic)\.com/, r => r.abort());
    const pg = await ctx.newPage();
    pg.on('pageerror', e => problems.push(`${tag}: ${e.message}`));
    pg.on('console', m => {
      if (m.type() === 'error' && !/Failed to load resource|ERR_FAILED|fonts\.g/.test(m.text()))
        problems.push(`${tag}: console: ${m.text()}`);
    });
    const step = async (what, fn) => {
      try {
        await fn();
      } catch (e) {
        problems.push(`${tag}: ${what}: ${e.message.split('\n')[0]}`);
      }
    };
    const shot = async (name, full) => pg.screenshot({ path: path.join(OUT, `${tag}-${name}.png`), fullPage: !!full });
    const tap = sel => pg.evaluate(s => document.querySelector(s).click(), sel);
    await pg.goto(URL0);
    await pg.waitForTimeout(300);

    const press = async sel => {
      await pg.evaluate(q => {
        const el = document.querySelector(q);
        if (!el) throw new Error('nothing matches ' + q);
        el.click();
      }, sel);
      await pg.waitForTimeout(60);
    };
    const send = async values => {
      for (const [k, v] of Object.entries(values)) {
        const el = pg.locator(`#sheetForm [name="${k}"]`);
        if (typeof v === 'boolean') await el.setChecked(v);
        else if (await el.evaluate(e => e.tagName === 'SELECT')) await el.selectOption(v);
        else await el.fill(v);
      }
      await pg.click('#sheetForm button.main:not([type=button])');
      await pg.waitForTimeout(80);
    };
    const same = (what, got, exp) => {
      if (got !== exp) throw new Error(`${what}: got ${got}, expected ${exp}`);
    };
    const narrow = async where => {
      const over = await pg.evaluate(() => document.documentElement.scrollWidth - innerWidth);
      if (over > 0) throw new Error(`${where} is ${over}px wider than the screen`);
    };
    await step('footer version', async () => {
      const v = await pg.textContent('#appVersion');
      if (v !== want) throw new Error(`the footer shows ${v}, sw.js says ${want}`);
    });
    await shot('0-first-open', true);

    await step('set up the profile', async () => {
      await press('.note [data-act="settings"]');
      await shot('1-settings');
      await send({
        name: 'Sample Student',
        school: 'Sample High School',
        grad: String(await pg.evaluate(() => schoolYearEnd(today()) + 2)),
      });
      same('stage', await pg.evaluate(() => stageOn(today())), 'g10');
    });
    await step('add a class', async () => {
      await press('#tabs [data-v="grades"]');
      await press('[data-act="editCourse"]');
      await send({ name: 'Biology I', area: 'sci', q0: '92', q1: '95' });
      same('letter', await pg.evaluate(() => letterOf(state.courses[0])), 'A');
    });
    await step('log hours', async () => {
      await press('#tabs [data-v="hours"]');
      await press('[data-act="editHours"]');
      await send({ hours: '2.5', org: 'Community Food Bank <b>', what: 'Sorted donations', sup: 'A. Supervisor' });
      same('hours', await pg.evaluate(() => sumHours(state.hours)), 2.5);
      same('typed text is safe', await pg.evaluate(() => document.querySelectorAll('#screen .list b b').length), 0);
    });
    await step('test score out of range is refused', async () => {
      await press('#tabs [data-v="grades"]');
      await press('[data-act="editTest"]');
      await send({ score: '40' });
      same('sheet still open', await pg.evaluate(() => $('sheet').open), true);
      await send({ score: '24' });
      same('best ACT', await pg.evaluate(() => bestAct()), 24);
    });

    /* a made-up sophomore, for the rest of the walk and the pictures in the compendium */
    await pg.evaluate(sampleRecord);
    await pg.reload();
    await pg.waitForTimeout(250);
    for (const [i, name] of ['home', 'grades', 'hours', 'study', 'path', 'awards', 'reports'].entries())
      await step(`${name} screen`, async () => {
        await pg.evaluate(n => go(n), name);
        await pg.waitForTimeout(80);
        await narrow(name);
        await shot(`${i + 2}-${name}`, true);
      });
    await step('forms', async () => {
      await pg.evaluate(() => go('grades'));
      await press('.list [data-act="editCourse"]');
      await shot('9-class-form');
      await pg.keyboard.press('Escape');
      await pg.evaluate(() => go('hours'));
      await press('[data-act="hoursView"][data-v="honors"]');
      await shot('10-honors', true);
    });
    await step('tick a step', async () => {
      await pg.evaluate(() => go('path'));
      const before = await pg.evaluate(() => Object.keys(state.steps).length);
      await press('.steps li:not(.done) input');
      await pg.waitForTimeout(350);
      same('steps', await pg.evaluate(() => Object.keys(state.steps).length), before + 1);
    });
    await step('flash cards', async () => {
      await pg.evaluate(() => go('study'));
      await press('[data-act="startReview"][data-v="eyeparts"]');
      await shot('11-card');
      await press('[data-act="turnCard"]');
      await shot('12-card-turned');
      for (let k = 0; k < 60 && (await pg.locator('.flash').count()); k++) {
        if (!(await pg.locator('.flash.turned').count())) await press('[data-act="turnCard"]');
        await press(`[data-act="answerCard"][data-v="${k === 1 ? 0 : 1}"]`);
      }
      if (!(await pg.textContent('#screen')).includes('Review finished')) throw new Error('the review never finished');
      await press('[data-act="stopStudy"]');
    });
    await step('quiz', async () => {
      await press('[data-act="startQuiz"][data-v="cranial"]');
      for (let k = 0; k < 10; k++) {
        await press('[data-act="pickAnswer"]');
        if (k === 0) await shot('13-quiz');
        await press('[data-act="nextQuestion"]');
      }
      await press('[data-act="stopStudy"]');
    });
    await step('label the eye with real taps', async () => {
      await press('[data-act="startEye"]');
      await shot('14-eye');
      for (let k = 0; k < 12; k++) {
        const xy = await pg.evaluate(() => {
          const svg = document.querySelector('.eye'),
            p = svg.createSVGPoint();
          [p.x, p.y] = EYE_PARTS[studying.parts[studying.i]].at;
          svg.scrollIntoView({ block: 'center' });
          const q = p.matrixTransform(svg.getScreenCTM());
          return [q.x, q.y];
        });
        await pg.mouse.click(...xy);
      }
      same('parts labelled first time', await pg.evaluate(() => state.eyeBest), 12);
      await press('[data-act="stopStudy"]');
    });
    await step('put it in order', async () => {
      await press('[data-act="startOrder"]');
      await press('[data-act="playOrder"][data-v="light"]');
      await shot('15-order');
      for (const t of await pg.evaluate(() => studying.q.items)) await press(`[data-act="tapOrder"][data-v="${t}"]`);
      same('perfect', await pg.evaluate(() => !!state.orders.light), true);
      await press('[data-act="stopStudy"]');
    });
    await step('every report', async () => {
      await pg.evaluate(() => go('reports'));
      await press('[data-act="chooseReport"][data-v="college"]');
      await send({});
      await pg.waitForTimeout(150);
      await shot('16-pdf-ready');
      await pg.keyboard.press('Escape');
      if (tag !== '390-light') return;
      const made = await pg.evaluate(() =>
        REPORTS.map(R => {
          const f = buildReport(R.id, { from: '', to: '', level: R.level || 'hs' });
          return [R.id, Array.from(f.bytes)];
        })
      );
      for (const [id, bytes] of made) fs.writeFileSync(path.join(OUT, `report-${id}.pdf`), Buffer.from(bytes));
    });
    await step('backup and restore', async () => {
      const [dl] = await Promise.all([pg.waitForEvent('download'), pg.evaluate(() => ACTIONS.backup())]);
      const file = path.join(OUT, 'backup.json'),
        before = await pg.evaluate(() => JSON.stringify(state));
      await dl.saveAs(file);
      await pg.evaluate(() => (state = blankState()));
      await pg.setInputFiles('#restoreFile', file);
      await pg.waitForSelector('#askBox[open]');
      await pg.click('#askYes');
      same('restored record', await pg.evaluate(() => JSON.stringify(state)), before);
      fs.rmSync(file);
    });
    await step('switch to optometrist', async () => {
      await pg.evaluate(() => {
        ACTIONS.switchRoute();
        go('path');
      });
      same('optometry stage shown', await pg.locator('#stage-o1').count(), 1);
      same('medical school hidden', await pg.locator('#stage-m1').count(), 0);
    });
    await ctx.close();
    n++;
  }
await browser.close();
server.close();
if (problems.length) {
  console.error(`smoke test: ${problems.length} problem(s)\n  ` + problems.join('\n  '));
  process.exit(1);
}
console.log(`smoke test passed: ${n} widths × themes, screenshots in ${path.relative(ROOT, OUT) || OUT}`);
