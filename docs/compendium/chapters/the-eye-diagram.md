---
title: The eye diagram
summary: Four circles, a cut, and the parts at the front.
shots: 390-light-14-eye
---
The coats of the eye are circles stacked like plates, largest first. Only the rim of each shows, which makes rings without drawing any.

```try
id: eye
title: The eye, drawn by the app
kind: art
show: eyeSVG
ideas: Make the lens rounder, as for reading: change `rx="19"` to `rx="27"` | Shrink the retina: change `r="117"` to `r="108"` | Move the point of focus: change both `L312 158` to `L270 160`, as in a nearsighted eye
---
svg(eyeSVG().replace('<svg ', '<svg width="390" '), { caption: 'Light comes in from the left' });
```

It is a teaching diagram, not to scale. The retina and choroid are far thinner in a real eye, and the macula is drawn large enough to tap.

**Taps.** The browser says which shape was touched, and the shape says which part it is. There's no arithmetic about where the finger landed, so it works at any size.
