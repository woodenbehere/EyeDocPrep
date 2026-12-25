---
title: The Study screen
summary: Today's review, the drills, and every deck.
shots: 390-light-5-study
---
@@ ^
**`studying`** holds the drill on screen, or nothing. Each drill is an object with its own `draw`, so this screen doesn't know what kind it is. It isn't saved: closing the app mid-quiz loses the quiz, but every answer already given is kept.

@@ studyMenu
Three figures, today's review, the two drills, and each deck with its Cards, Quiz and List buttons.

@@ startSession
Starting and stopping a drill. **`sessionHead`** is the title, Stop button and progress bar every drill shares, and **`sessionEnd`** its result page.

@@ "ACTIONS.listDeck"
The whole deck as a list, for reading before trying it.
