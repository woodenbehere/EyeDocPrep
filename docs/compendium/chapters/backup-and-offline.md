---
title: Backup, installing and working offline
summary: Keeping a ten-year record safe on a phone.
---
**Installing** puts the app on the home screen, full screen, like any other ([[app/0920-install.js]]).

**Offline.** After the first visit, [[sw.js]] keeps a copy of the page. The whole app works without a connection, PDFs included. With a connection, it fetches the newest version.

**Backup.** The record is on one phone, and phones get lost. After ten entries the home screen asks for a backup, then again every 30 days. The file belongs somewhere else, such as a parent's computer or a cloud drive. Restoring it on a new phone brings everything back.

**Privacy.** Nothing is sent anywhere by the app. A backup or a report is as private as the place it's kept: both have the student's name in them, and neither is locked.
