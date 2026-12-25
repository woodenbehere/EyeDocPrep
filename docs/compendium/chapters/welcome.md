---
title: Welcome to the compendium
summary: What this book is, how it's organized, and how to find your way around.
shots: 390-light-2-home
---
This is a companion to **EyeDocPrep**. It holds every line of the app's code and explains what it does, from a freshman's first Biology grade to the packet that goes to a residency program.

It's built from the app's own source on every release, so the code here is the code running on the phone. When code changes, its explanation is flagged **needs review** until someone has re-read it.

| Part | What's in it |
|---|---|
| 📖 **Start here** | What the app does, how the code is laid out and built, and a short JavaScript primer. |
| 🧱 **Foundations** | The saved record, dates, and how screens are drawn. |
| 🅰️ **Grades and hours** | GPA, TOPS, volunteer hours and activities. |
| 👁️ **The path** | The eye chart, the steps, the home screen and achievements. |
| 🧠 **Study** | Spaced review, the quiz, the eye diagram and ordering drills. |
| 📄 **Reports** | The PDF writer and the eight reports. |
| ⚙️ **Around the app** | Settings, backup, installing, working offline. |
| 🎨 **The look** | Colors and every stylesheet. |

## Reading a file

Code is on the left (on top, on a phone) with its explanation beside it. Tap an explanation to jump to its lines. Names in the code are links to where they're defined.

## Live examples

Some chapters have a piece of the app's real code in an editor, with its result underneath. Change a number and it runs again. Mistakes are safe: it can't touch the app or anyone's record, and **Reset** puts it back.

```try
id: first-edit
title: Your first edit: an achievement badge
kind: art
show: badge
ideas: Change `r="21"` to `r="14"` for a smaller rim | In the last line, change `true` to `false` to see one not yet earned
---
svg(Object.keys(BADGE_ICONS).map((g, i) => `<g transform="translate(${i * 56},0)">${badge(g, true).replace('<svg', '<svg width="48" height="48"')}</g>`).join('').replace(/^/, '<svg viewBox="0 0 216 48" width="320">') + '</svg>', { caption: 'Path, Grades, Hours, Study' });
```

## Finding things

- **Search** (⌕) finds files, functions, chapters and any word in the code.
- **The index** lists every function A to Z.
- **Optimizations & corrections** lists what could be better.
