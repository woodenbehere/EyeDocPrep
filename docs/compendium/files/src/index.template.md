---
title: The page
summary: The head, the bars at top and bottom, and the two dialogs.
---
@@ ^
The head has the app's name, colors and icons. The one thing from outside is Zilla Slab, the heading font, a slab serif like the letters on an eye chart. Without a connection the headings use the phone's own serif.

@@ "<style>"
The build puts the stylesheet here.

@@ "<header class="top">"
The top bar, then an empty `<main>`: every screen is drawn into it by [[render]].

@@ "<footer class="site-foot">"
The Parden Web Apps footer. The version comes from [[sw.js]].

@@ "<nav id="tabs""
The five tabs. The icons are simple lines drawn in place.

@@ "<dialog id="sheet""
The sheet for forms, the question box, the message, the hidden file chooser for restoring a backup, and the script. `autofocus` on the title stops the phone's keyboard opening over a form before it's been read.
