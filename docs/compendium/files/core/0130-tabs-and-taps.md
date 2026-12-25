---
title: Tabs and taps
summary: Drawing the current screen, and sending each tap to its feature.
---
See [[drawing-the-screen|Drawing the screen]].

@@ ^
**`SCREENS`** and **`ACTIONS`** start empty. Each feature file adds its own screen and buttons to them, so this file never needs to change when a feature is added.

@@ render
**`render()`** asks the current screen for its HTML and puts it on the page, then marks the tab. The whole screen is redrawn after every change. That's simple, always right, and quick enough at this size.

@@ go
**`go(name)`** changes screen and returns to the top.

@@ "document.addEventListener('click'"
**One listener for every button.** A button names its action in `data-act`, and may carry a value in `data-v`. The listener is on the document, so buttons drawn later work without being wired up.

@@ bar
**`bar`** draws a progress bar, with its numbers in words for screen readers. **`plural`** and **`num`** keep "1 hour" and "2.5 hours" right.

@@ darkPhone
**`applyTheme()`** follows the phone unless Settings says otherwise. The `theme-color` tag colors the phone's status bar to match.
