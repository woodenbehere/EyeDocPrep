---
title: Grades and TOPS
summary: Three GPAs from one list of classes, and how the TOPS estimate works.
shots: 390-light-3-grades
---
The app shows different GPAs because different people ask for different ones.

| GPA | Counts | Scale |
|---|---|---|
| GPA so far | Every class, including those under way | A = 4 |
| TOPS core GPA | The seven core subjects | A = 4, or 5 in approved classes |
| Science GPA (college) | Biology, chemistry, physics, math | A = 4, with plus and minus |

```try
id: gpa
title: How one grade moves a GPA
kind: rules
show: gpa
inputs: All A’s = 'A' | One B = 'B' | One F = 'F'
ideas: Give Chemistry `units: 0.5` and see how much less it matters | Take `five: true` off Biology
---
const list = [
  { name: 'Biology I', grade: 'A', units: 1, five: true, done: true },
  { name: 'Algebra I', grade: 'A', units: 1, done: true },
  { name: 'English I', grade: 'A', units: 1, done: true },
  { name: 'Chemistry I', grade: input, units: 1, five: true, done: true },
];
table(list.map(c => [c.name, c.grade, pointsOf(c.grade, c.five)]), ['Class', 'Grade', 'Points on the TOPS scale']);
print('Plain GPA ' + showGpa(gpa(list).gpa) + ', TOPS scale ' + showGpa(gpa(list, { five: true }).gpa));
```

## The estimate

[[topsStanding]] compares the core GPA and best single ACT with each award. It's an estimate for three reasons: the state keeps the list of five-point classes, it decides which classes count when there are extras, and the 20 units must be complete.

**Never rounded up.** [[showGpa]] cuts rather than rounds, so the app can't show 3.50 for a 3.499 that LOSFA would refuse.
