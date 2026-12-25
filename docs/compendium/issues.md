Found by hand while writing this book. Each says where to look and what could be done.

## [medium] [Data safety] The record is on one device only
There is no account and no sync ([[core/0100-setup-and-saved-data.js]]). The home screen asks for a backup every 30 days, but it can be ignored, and a lost phone loses whatever came after the last one.

**Fix:** keep to the reminder for now. A sync through a service such as Google Drive could come later, at the cost of a sign-in.

## [medium] [Upkeep] TOPS rules and averages will go out of date
The numbers in [[data/0040-goals-and-benchmarks.js]] and some in [[data/0010-path-steps.js]] were checked in December 2026. Louisiana has changed TOPS several times in recent years.

**Fix:** check them each August against LOSFA and the AAMC, and update the date on the TOPS card.

## [low] [Data safety] Two open copies can overwrite each other
If the app is open twice on one device, the copy that saves last wins ([[save]]).

**Fix:** listen for the browser's `storage` event and reload the record when another copy saves.

## [low] [Reports] Letters outside Western European alphabets lose their accents
The PDF fonts hold the Windows character set ([[winCodes]]). Names with é or ñ print properly. Those with ő or ł don't, and other alphabets print as question marks.

**Fix:** put a wider font inside the PDF, which would add a few hundred kilobytes to the app.

## [low] [Grades] Repeated classes are both counted
Repeating a class counts both grades. Louisiana's rules on which grade counts depend on the case, so the app doesn't guess.

**Fix:** add a "replaced by a later grade" tick to [[grades/0220-course-form.js]].
