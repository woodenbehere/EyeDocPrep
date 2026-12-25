---
title: Backup and restore
summary: The whole record in one file, and bringing it back.
---
See [[backup-and-offline|Backup, installing and working offline]].

@@ ^
The backup is readable text (JSON) marked with the app's name and the date. The date is saved first, so the backup knows about itself.

@@ "ACTIONS.restore"
**Restoring** checks that the file is one of this app's, brings it up to today's shape with [[normalise]], and shows what's in it before asking to replace what's here. It replaces and doesn't merge.
