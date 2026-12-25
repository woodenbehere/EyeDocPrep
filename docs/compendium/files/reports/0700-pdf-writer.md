---
title: The PDF writer
summary: Makes a real PDF file with no library and no connection.
---
See [[the-pdf-writer|A PDF from nothing]], which has live examples.

@@ ^
US Letter is 612 by 792 points, 72 to the inch. **`WIN_EXTRA`** is the 32 characters where the Windows alphabet differs from Unicode, mostly curly quotes and dashes.

@@ winCodes
**`winCodes(text)`** turns text into the codes the fonts use. É and ñ are there. A letter that isn't, like ő, loses its accent, and anything else becomes a question mark.

@@ textWidth
Adds up letter widths. **`wrapText`** uses it to break lines. A single word too long for its column, such as a long email address, is cut.

@@ "class PDF {"
**`PDF`** collects drawing commands, one list per page. `BT … ET` is text, `m … l S` a line, `re f` a filled box. Each method flips `y`, because PDF measures up from the bottom.

@@ "  bytes() {"
**`bytes()`** writes the file: the catalog, the list of pages, two fonts, the title, then two objects for each page. While writing, it notes the byte where each object starts, for the table at the end that lets a reader jump straight to any page. If one of those numbers is wrong, the file won't open cleanly.

Everything stays in single-byte characters until the last line, so the length of the text is also its length in bytes.
