---
title: The service worker
summary: Works offline after the first visit, picks up new versions, and leaves the compendium alone.
---
See [[backup-and-offline|Backup, installing and working offline]].

@@ ^
**`VERSION`** is the app's version and the name of its cache, and the only place the version is written. Changing it is what tells phones there's a new one. **`CORE`** is saved on the first visit.

@@ "self.addEventListener("install""
**Install** saves the core files and takes over at once. **Activate** deletes older versions' caches. The student's record isn't in a cache, so an update can't touch it.

@@ "self.addEventListener("fetch""
**The page** comes from the network first, so updates show, with the saved copy as the fallback. **Other files and the font** come from the saved copy, refreshed in the background. Anything under `compendium/` is left to the compendium's own worker.
