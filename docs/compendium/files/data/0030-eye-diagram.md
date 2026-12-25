---
title: The eye diagram
summary: A side view of the eye in SVG, where every part can be tapped.
---
See [[the-eye-diagram|The eye diagram]].

@@ ^
**`EYE_PARTS`** has each part's name, a fact shown when it's tapped, and `at`: a point certain to be inside that part. The dot that helps after two misses is drawn there, and the smoke test taps there to prove every part can be reached.

@@ eyeSVG
**`eyeSVG()`** draws from the outside in. The sclera, choroid, retina and vitreous are four circles, each smaller than the last and drawn on top of it, so what shows of each is a ring. A shape in the card's color then cuts the front off the circles, and the cornea, aqueous humor, ciliary body, iris, pupil and lens go in the gap. The dashed lines are two rays of light meeting at the macula.

Every shape that can be tapped has `data-part`. The rays and the lens fibers don't, and the stylesheet lets taps pass straight through them.
