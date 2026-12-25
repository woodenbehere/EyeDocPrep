# EyeDocPrep

A web app that takes a student from freshman year of high school to eye doctor: grades and TOPS, volunteer and shadowing hours, a step-by-step path, anatomy study, achievements, and PDF reports for each application along the way.

- **App:** https://woodenbehere.github.io/EyeDocPrep/
- **Code Compendium** (every line explained): https://woodenbehere.github.io/EyeDocPrep/compendium/

Everything a student enters stays on their device. **Never put a real student's name, grades or hours in this repository: it is public.** The test uses a made-up "Sample Student".

## In VS Code

Open the folder and install the two recommended extensions. **Ctrl+Shift+B** builds `index.html`. **Terminal > Run Task** has the rest. `index.html` is generated and opens read-only; edit `src/` instead.

| To change | Open |
|---|---|
| Path steps and advice | `src/js/data/0010-path-steps.js` |
| Anatomy cards and ordering drills | `src/js/data/0020-anatomy-decks.js` |
| TOPS rules, hours goals, weekly plan | `src/js/data/0040-goals-and-benchmarks.js` |
| Achievements | `src/js/data/0050-achievements.js` |
| What each report contains | `src/js/reports/0730-reports.js` |
| Colors | `src/css/0010-colours-and-type.css` |

Never change or reuse the id of a step, achievement or deck: students' saved progress is stored under it. [CODEMAP.md](CODEMAP.md) lists every file and function.

## Commands

First time: `npm install` (Node 18 or later). The smoke test also needs Chrome.

| Command | What it does |
|---|---|
| `node tools/build.mjs` | Build `index.html` |
| `node tools/build.mjs --copies` | Also write the standalone `dist/EyeDocPrep.html` |
| `node tools/version.mjs` | Raise the version and rebuild |
| `node tools/codemap.mjs` | Update CODEMAP.md |
| `npx eslint src/js` | Lint |
| `node tools/smoke.mjs` | Use the whole app in a real browser; screenshots and sample PDFs go to `smoke-out/` |
| `node tools/compendium.mjs --status` | What the compendium still needs |
