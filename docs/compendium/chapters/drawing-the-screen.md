---
title: Drawing the screen
summary: How a tap becomes a new screen.
---
1. A tap anywhere reaches the one listener in [[core/0130-tabs-and-taps.js]].
2. It finds the nearest `data-act` and calls that entry in [[ACTIONS]].
3. The action changes `state`, then calls [[save]] and [[render]].
4. [[render]] asks the current tab's function in [[SCREENS]] for HTML and puts it on the page.

There is no step where the page and the record can disagree, because the page is always drawn fresh from the record.

The cost is that anything not in the record is lost on a redraw, such as which stages were open. Those few things are kept in ordinary variables, like [[openStages]].

**Safety.** HTML built from text is only safe if typed text is cleaned. [[esc]] does that, and every name, place and note passes through it.
