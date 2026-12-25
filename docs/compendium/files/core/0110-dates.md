---
title: Dates and stages
summary: Days as text, school years, and which stage of the path a day falls in.
---
@@ ^
A day is kept as text, `2026-12-25`. Text in that form sorts correctly, compares with `<`, and has no time zone to go wrong. **`today()`** uses the phone's own clock.

**`fromKey`** turns the text back into a date at noon. Midnight would be risky: when the clocks change, midnight minus an hour is yesterday.

@@ daysBetween
Rounding matters here for the same reason: across a clock change, two noons are 23 or 25 hours apart. **`weekStart`** is the Sunday on or before a day. **`fmtDate`** and **`fmtMonth`** are for showing.

@@ schoolYearEnd
**The school year.** July 1 starts a new one, so December 2026 and May 2027 both belong to the year ending 2027. **`gradeOn`** counts back from the graduation year: class of 2030, year ending 2027, three years to go, so 9th grade. After 12 it keeps counting: 13 is the first year of college.

@@ stageOn
**`stageOn(day)`** turns that number into a stage. Until a graduation year is set, it assumes a freshman. It follows the calendar, not the ticks: a student who falls behind on steps still moves up a grade.
