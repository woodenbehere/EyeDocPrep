---
title: The build
summary: Joins src/ into index.html, minified, and writes the standalone copy.
---
See [[build-and-tools|The build and the tools]].

@@ ^
The comment lists what goes in and how to run it: plain, `--dev` (unminified), `--check` (for the GitHub check), `--copies` (the standalone file), `--out=FILE`.

@@ "export function numbered("
**`numbered(dir, ext)`**: every `NNNN-name` file under a folder, sorted by number. Two files with one number would make the order unclear, so that's an error.

@@ "export function version("
**`version()`** reads the version from `sw.js`. **`sources()`** joins the files and puts the version in wherever `@@VERSION@@` appears.

@@ "async function esbuild()"
**`minify`** removes spaces and comments but keeps every name, so the browser's console can still reach the app's functions. Without esbuild it writes the page unminified rather than failing.

@@ "export const page ="
The template with the stylesheet and script put in. **`standalone`** then takes out the manifest link and puts the icons inside, for one file that works on its own.

@@ "async function main("
With `--check`, builds in memory and compares. Otherwise writes `index.html`, and with `--copies` the file in `dist/`.
