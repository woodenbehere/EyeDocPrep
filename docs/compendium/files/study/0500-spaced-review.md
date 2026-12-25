---
title: Spaced review
summary: When each card returns, what counts as known, and the study streak.
---
See [[spaced-review|Learning that lasts]], which has two live examples.

@@ ^
The rules, as numbers to change: the wait in each box, the box that counts as **known**, how many new cards one sitting adds, and how many answers make a day count.

@@ cardKey
A card is saved under its deck and term. A card never seen has a blank record.

@@ nextCard
**`nextCard(c, right, day)`** is the whole method. Right: up one box and wait longer. Wrong: back to the start, due today.

@@ dueCards
**`dueCards(decks, day)`**: everything due, shuffled, then up to ten new cards in deck order. Without that limit, the first day would offer all 237.

@@ shuffle
A fair shuffle (Fisher and Yates): every order is equally likely.

@@ logStudy
Counts answers per day. **`studyStreak`** gives the run of days now and the best ever. A day not yet finished doesn't break the run, so a seven-day streak still shows seven at breakfast.
