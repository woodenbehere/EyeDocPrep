---
title: The Path screen
summary: The chart, the steps to tick, and the two routes compared.
shots: 390-light-6-path
---
@@ ^
**`openStages`** remembers which stages are open, because redrawing the page would otherwise close them all.

@@ "SCREENS.path"
The chart, the chosen route with the comparison, every stage under its heading, and the official links.

@@ stageCard
A stage folds open with the browser's own `<details>`. **`stepRow`** is one step with its tick box, also used on the home screen.

@@ "ACTIONS.toggleStep"
Ticking saves today's date, not just "yes", so reports can say when. The redraw waits a quarter of a second so the tick is seen landing.

@@ "ACTIONS.openStage"
Tapping a line of the chart opens that stage and scrolls to it, from the home screen too.

@@ "ACTIONS.switchRoute"
Switching the route changes which stages show. Nothing is lost: ticks on hidden steps are kept for switching back.

@@ "$('screen').addEventListener("
Keeps `openStages` right. `toggle` events don't travel up the page as clicks do, so the listener catches them on the way down (`true`).
