# EyeDocPrep: working notes

The source is `src/` (see CODEMAP.md). `index.html` is built from it; **never edit index.html by hand**. CI fails while they disagree.

**The repository is public and the user is a minor.** Never commit a real name, school, grade, hour or photo. Tests and screenshots use "Sample Student".

**Saved data must survive for ten years or more.** Never rename or reuse the id of a step, achievement, deck or card term. New parts of the record go in `blankState()`, and `normalise()` fills them in for old records.

## Releasing a change

1. Edit `src/`. New files: `src/js/<folder>/NNNN-name.js`, starting with a one-line `/* title */` comment.
2. `node tools/version.mjs` raises `VERSION` in `sw.js` and rebuilds.
3. `node tools/codemap.mjs`, `npx eslint src/js`, `node tools/build.mjs --check`, `node tools/smoke.mjs`. Look at the screenshots and open the sample PDFs in `smoke-out/`.
4. Update the Code Compendium:
   - `node tools/compendium.mjs --status` lists missing and out-of-date explanations.
   - Rewrite them in `docs/compendium/files/`, then `node tools/compendium.mjs --accept=<path>`. Never accept without re-reading.
   - New screens: `node tools/smoke.mjs --out=/tmp/smk`, then `python3 tools/compendium-shots.py /tmp/smk`.
   - `node tools/compendium.mjs --check` and `node tools/try-check.js` must pass.
5. Add a section to `CHANGELOG.md`, commit, push to `main`.

## Facts that go out of date

TOPS rules, medical school averages and match numbers are in `src/js/data/0010-path-steps.js` and `0040-goals-and-benchmarks.js`. Check them each August against LOSFA, AAMC and SF Match, and update the date on the TOPS card (`grades/0230-tops-card.js`).
