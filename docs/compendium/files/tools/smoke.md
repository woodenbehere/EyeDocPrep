---
title: The smoke test
summary: Uses the whole app in a real browser at three widths, light and dark.
---
See [[build-and-tools|The build and the tools]].

@@ ^
Finds Playwright, which drives a browser from code, and Chrome. A tiny web server serves the project folder, so the page loads as it does on GitHub Pages.

@@ "function sampleRecord() {"
**A made-up sophomore.** "Sample Student" has classes, hours, honors and study history, for a realistic test and for the pictures in this book. No real person's details belong here: the repository is public.

@@ "const browser = await pw"
For each width and theme, in a fresh browser. Any script error or console error is a problem. **`step`** runs one part of the walk and notes a failure without stopping the rest.

@@ "const press = async"
**`press`** taps a button, **`send`** fills in a form and sends it, **`same`** compares, and **`narrow`** fails if a screen is wider than the phone.

@@ "await step('footer version'"
**The walk.** A new student sets up a profile, adds a class, logs hours at a place with HTML in its name, and mistypes an ACT score. Then the sophomore's record is loaded and every screen, form, drill and report is used, with real taps on the eye diagram. Each report is saved as a PDF beside the screenshots, to open and read.

@@ "await browser.close()"
Problems are listed and the test fails, or it says how many runs passed.
