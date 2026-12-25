---
title: Setup and the saved data
summary: The shape of the student's record, and loading and saving it.
---
See [[saved-data|The saved data]].

@@ ^
**`LS_KEY`** is where the record is kept in the browser's storage. **`$`** is short for finding an element by its id. **`uid`** makes an id for a class or an entry from the time and a little randomness.

@@ esc
**`esc(text)`** is a safety rule. The screens are built as HTML text, so anything the student types must pass through `esc` first, or a place called `<b>` would become markup. The smoke test types exactly that.

@@ blankState
**The whole record**, as it is for a new student. This is also the best description of what the app keeps.

@@ normalise
**`normalise(d)`** takes whatever was saved and fills in what's missing. A record from an older version, or an old backup, comes out in today's shape. Lists that aren't lists are replaced, so a damaged file can't stop the app.

@@ loadState
Reads the record. If it can't be read, the app opens blank instead of not at all.

@@ save
**`save()`** looks for new achievements first ([[checkAchievements]]), so they're saved in the same write, then stores everything. If the phone is out of room, it says so.
