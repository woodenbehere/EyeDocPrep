---
title: A PDF from nothing
summary: What's inside a PDF, and how 120 lines can make one.
---
Most apps load a library of several hundred kilobytes to make a PDF. The reports need only text in two fonts, lines and boxes, so [[reports/0700-pdf-writer.js]] writes the format directly. It works with no connection, and nothing leaves the phone.

A PDF is a list of numbered objects, then a table of where each one starts:

```try
id: pdf
title: A whole PDF, as text
kind: logic
show: PDF
ideas: Change the text and find it in the file: letters are written as two-digit codes, so `48` is H | Add a second page with `p.addPage()` before the last line
---
const p = new PDF('Hello');
p.text(72, 72, 'Hello', { size: 24, bold: true });
print(String.fromCharCode(...p.bytes()));
```

## Wrapping lines

PDF doesn't wrap text, so [[wrapText]] does, using each letter's width.

```try
id: wrap
title: Fitting a line
kind: logic
show: wrapText
inputs: Narrow = 120 | Column = 240 | Page = 500
ideas: Turn on bold: change `false` to `true` | Try one very long word
---
print(wrapText('Helped at the Lions Club vision screening and led children from one station to the next.', +input, 10, false).join('\n'));
```
