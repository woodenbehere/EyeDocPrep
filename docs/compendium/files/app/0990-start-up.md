---
title: Start-up
summary: The first drawing, and registering offline support.
---
@@ ^
This runs last, so everything it calls exists. The colors come before the first drawing, to avoid a flash of the wrong theme.

@@ "if ('serviceWorker' in navigator"
Registers [[sw.js]] once the page has loaded. Then the app asks the browser not to clear its data when storage runs low. That's a request, not a promise, which is why backups matter.
