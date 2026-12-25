---
title: Report layout
summary: Headings, paragraphs and tables that flow from page to page.
---
@@ ^
Three-quarter inch margins, and the green and red of the eye chart in shades dark enough to print.

@@ "class Report {"
**`Report`** keeps `y`, how far down the page it has got. Starting one writes the name, the title, the contact line and the two-color rule.

@@ "  room(h) {"
**`room(h)`** starts a new page if `h` points don't fit. Everything asks it first. **`head`** asks for more than its own height, so a heading is never left alone at the foot of a page.

@@ "  para(text"
**`para`** wraps and places text a line at a time, so a long paragraph can cross pages. **`numbers`** is the row of large figures.

@@ "  table(cols, rows"
**`table`** shares the width out in proportion, wraps each cell, makes the row as tall as its tallest cell, and repeats the headings on a new page.

@@ "  signature(label) {"
**`signature`** is a line to sign and a line for the date. **`finish`** goes back over every page to add the footer, since "page 1 of 3" can't be written until there are three.
