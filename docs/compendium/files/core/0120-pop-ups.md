---
title: Pop-ups and form pieces
summary: The sheet every form opens in, the question box, the message at the bottom, and shared fields.
---
@@ ^
**`openSheet(title, html, onSave)`** shows any form. There's one `<dialog>` in the page and every form uses it. `showModal` gives three things for nothing: the page behind can't be tapped, Escape or the back gesture closes it, and the keyboard stays inside. `sheetFrom` remembers which button opened it.

@@ "$('sheet').addEventListener('close'"
Closing empties the sheet and gives focus back to the button that opened it, if it's still on the page.

@@ "$('sheetForm').addEventListener('submit'"
**Sending a form** gathers its fields into a plain object and hands it to `onSave`. Returning `false` keeps the sheet open, which is how a score of 40 on the ACT is refused without losing what was typed.

@@ ask
**`ask(text, yes, onYes)`** is asked before anything is deleted, replaced or erased. The button says what will happen ("Delete class"), not "OK".

@@ toastQueue
**The message at the bottom.** Messages wait their turn, because one save can earn three achievements. It is a popover, since nothing else in a page can appear above an open dialog. Achievements stay a little longer, in green.

@@ field
**The form pieces**: a labelled field, an input, a list to choose from, a tick box, and the row of buttons (with Delete only when there's something to delete). Every value goes through [[esc]].
