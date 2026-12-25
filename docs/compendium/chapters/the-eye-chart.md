---
title: The eye chart
summary: Why the path looks the way it does, and the maths behind it.
shots: 390-light-6-path
---
A path of twelve years is hard to picture at fourteen. The app draws it as the chart on an eye doctor's wall: this year in large clear letters, medical school small and blurred. Each July the student moves down a line and everything ahead sharpens a little.

```try
id: eye-chart
title: Sizes and blur
kind: rules
show: chartLine
inputs: 9th grade = 0 | 12th grade = 3 | Medical school = 8
ideas: Change `14 / 50` to `30 / 50` for a gentler chart | Change `0.45` to `1` to blur faster | Change `2.2` to `6` to let distant lines blur more
---
const lines = ['9 TH', '10 TH', '11 TH', '12 TH', 'COLLEGE 1', 'COLLEGE 2', 'COLLEGE 3', 'COLLEGE 4', 'MED 1-2', 'MED 3-4', 'RESIDENCY', 'DOCTOR'];
let y = 0;
const body = lines.map((t, i) => {
  const L = chartLine(i, +input, lines.length);
  y += L.size + 8;
  return `<text x="160" y="${y}" font-size="${L.size}" style="filter:blur(${L.blur}px)" text-anchor="middle">${t}</text>`;
}).join('');
svg(`<svg viewBox="0 0 320 ${y + 12}" width="320">${body}</svg>`, { caption: 'Today is the last clear line' });
```

On a real chart each line is about four fifths the size of the one above. This one shrinks by nearly nine tenths each line, so that the smallest can still be read on a phone.

Where the student *is* comes from the calendar ([[stageOn]]), not from ticks. The count beside each line shows the ticks.
