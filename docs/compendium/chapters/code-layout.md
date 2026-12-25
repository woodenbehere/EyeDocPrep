---
title: How the code is laid out
summary: One page built from about forty small files that run as a single script.
---
The app is one web page, `index.html`, with everything inside it. Nobody edits that file. It's **built** from `src/`.

| Folder | What's in it |
|---|---|
| `src/index.template.html` | The page: head, bars and dialogs |
| `src/css/` | Styles, one file per part |
| `src/js/data/` | The words and numbers: steps, cards, achievements, TOPS rules |
| `src/js/core/` | Saved data, dates, pop-ups, tabs |
| `src/js/grades/`, `hours/`, `path/`, `study/`, `awards/`, `reports/`, `home/` | One folder per feature |
| `src/js/app/` | Settings, backup, install, start-up |

## One script in many files

Every script file is named `NNNN-name.js`. The build joins them **in order of that number, across all folders**, into one script. They share **one scope**, so a function in `core/` can be called from `study/` with no `import`.

Order matters only for code that runs at once as the page loads. Start-up is numbered last so that everything it calls exists. Numbers go up in tens, so a new file can slot in between.

## Where to change common things

| To change | Open |
|---|---|
| A step, or its advice | [[data/0010-path-steps.js]] |
| An anatomy card | [[data/0020-anatomy-decks.js]] |
| TOPS rules, hours goals, the weekly plan | [[data/0040-goals-and-benchmarks.js]] |
| How soon cards return | [[study/0500-spaced-review.js]] |
| What a report contains | [[reports/0730-reports.js]] |
| Colors | [[src/css/0010-colours-and-type.css]] |
