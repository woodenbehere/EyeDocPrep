---
title: The eye chart
summary: The path drawn as a chart of letters that come into focus.
shots: 390-light-6-path
---
See [[the-eye-chart|The eye chart]], which has a live example.

@@ ^
**`forRoute`**, **`myStages`** and **`mySteps`** keep only what belongs to the chosen kind of eye doctor. **`stepsDone`** counts ticks.

@@ chartLine
**`chartLine(i, now, count)`** gives a line's size and blur. Sizes fall from 50 to 14 pixels by the same *proportion* each line, as on a real eye chart. Blur grows with distance ahead of today, up to 2.2 pixels.

@@ eyeChart
The chart is an ordered list of buttons. A blurred button would be useless to a screen reader or to someone with poor sight, so each has a plain label with the stage's full name, and the count beside it is never blurred.
