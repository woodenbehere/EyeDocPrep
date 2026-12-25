---
title: The saved data
summary: What the app keeps, where, and how it survives updates.
---
The whole record is one object, `state`, kept as text in the browser's own storage under `eyedocprep.v1`. [[blankState]] lists every part of it.

| Part | Holds |
|---|---|
| `profile` | Name, school, graduation year, route, contact, and the "why" |
| `courses`, `tests` | Classes with grades, test scores |
| `hours`, `honors` | Visits, activities and awards |
| `steps` | Each finished step and its date |
| `cards`, `studyLog` | Each anatomy card's box and due date, and answers per day |
| `ach` | Achievements and their dates |

**Changing it.** Every feature follows the same three lines: change `state`, call [[save]], call [[render]].

**Surviving updates.** This record has to last more than ten years. New versions will add parts to it, and [[normalise]] fills in whatever an old record lacks. Two rules protect it: never reuse or rename an id that's saved (steps, cards, achievements), and never change what a saved field means.

**Its limits.** It's on one device, in one browser. Clearing the browser's data erases it. That's what [[backup-and-offline|backups]] are for.
