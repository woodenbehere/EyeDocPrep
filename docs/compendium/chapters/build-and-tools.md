---
title: The build and the tools
summary: How index.html is made, where the version lives, and the checks before a release.
---
Everything runs with Node.js from the project folder. In VS Code, **Ctrl+Shift+B** builds, and **Terminal › Run Task** lists the rest.

[[tools/build.mjs]] joins the files into `index.html`, with spaces and comments removed and names kept. `--dev` skips that, for debugging. `--copies` also writes a standalone copy to `dist/`.

**The version lives in one place**, `VERSION` in [[sw.js]]. [[tools/version.mjs]] raises it and rebuilds.

| Command | What it checks |
|---|---|
| `node tools/build.mjs --check` | That `index.html` matches `src/` |
| `npx eslint src/js` | Names never defined, duplicate keys and the like |
| `node tools/smoke.mjs` | The whole app, used in a real browser at 344, 390 and 884 pixels, light and dark |
| `node tools/compendium.mjs --check` | That this book matches the code |
| `node tools/try-check.js` | That every live example runs |

GitHub runs them all on every push ([[.github/workflows/check.yml]]).
