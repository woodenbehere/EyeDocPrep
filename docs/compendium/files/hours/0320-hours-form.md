---
title: Logging hours
summary: The form for one visit, which remembers places used before.
---
@@ ^
A visit can't be in the future or longer than 24 hours. The place box suggests places used before, most recent first. **What you learned** is the most valuable field: it feeds the medical school packet years later. Its hint asks the student to leave out patients' names, which hospitals require.

@@ "$('sheetForm').addEventListener('change'"
Choosing a place used before fills in its kind and the person in charge, unless something has been typed there already.

@@ "ACTIONS.deleteHours"
Deleting names the hours, the place and the day, so the wrong entry isn't removed.
