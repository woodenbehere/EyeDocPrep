---
title: A short JavaScript primer
summary: The handful of patterns this app uses again and again.
---
**Text with holes.** Backquotes make text that can span lines and hold values: `` `${done} of ${all}` ``. Every screen is built this way.

**Small functions.** `const sumHours = list => list.reduce((n, h) => n + h.hours, 0)` takes a list and gives back a total. `reduce` walks the list carrying `n` along.

**Lists.** `filter` keeps some items, `map` turns each into something else, `sort` puts them in order. Most of the app is those three.

```try
id: lists
title: filter, map and reduce
kind: logic
show: sumHours
ideas: Keep only shadowing: change `'service'` to `'shadow'` | Add another visit to the list
---
const log = [{ org: 'Food bank', type: 'service', hours: 3 }, { org: 'Eye clinic', type: 'shadow', hours: 6 }, { org: 'Hospital', type: 'service', hours: 2.5 }];
const mine = log.filter(h => h.type === 'service');
print(mine.map(h => `${h.org}: ${h.hours}`).join('\n'));
print('Total ' + sumHours(mine));
```

**Shortcuts.** `a ?? b` is `a` unless it's missing. `a || b` is `a` unless it's missing, zero or blank. `...list` spreads a list out into another. `cond ? a : b` picks one of two.

**Pairs.** `const [term, meaning] = card` takes a list apart, and `const { name, how } = a` does the same for an object.
