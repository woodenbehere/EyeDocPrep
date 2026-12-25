---
title: Achievements
summary: One number to reach for each, checked on every save.
shots: 390-light-7-awards
---
Every achievement is the same shape: a number that grows, and the number to reach. [[achievementStats]] gathers all the numbers at once, each achievement picks out its own, and [[checkAchievements]] compares them on every save.

**Earned is earned.** The date is saved and never removed. Deleting a class later doesn't take back an award, because the student did reach it.

**Honest effort over luck.** The GPA ones wait for five finished classes. "Known" takes three right answers on three different days. A streak day takes ten answers, not one.

To add one, put a line in [[data/0050-achievements.js]] with a new id. If it counts something new, add that to [[achievementStats]].
