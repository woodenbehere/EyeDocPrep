---
title: The achievements
summary: 41 of them, each a number to reach.
---
See [[achievements|Achievements]].

@@ ^
**`stageSize`** counts a stage's steps, so "Finish every 9th grade step" stays right if a step is added.

Each achievement has a `count` (given the snapshot from [[achievementStats]], how far along?) and a `need`. The same pair decides when it's earned and how full its bar is. The two GPA ones count in hundredths, 350 for 3.50, and use `show` to print it properly.

Achievements with the same goal in different sizes (25, 50, 100, 200, 500 hours) are there because the path is ten years long: there should always be a next one within reach.
