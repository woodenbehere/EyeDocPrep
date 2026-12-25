---
title: Letter widths for the PDF fonts
summary: How wide each letter of Helvetica is, so reports can wrap and align.
---
@@ ^
A PDF doesn't wrap text. Whatever writes it must know how wide every letter is and choose the line breaks itself. These are Adobe's published widths for the two fonts the reports use, in thousandths of the font size: `278` for a space means a space in 10-point type is 2.78 points wide. [[textWidth]] adds them up.
