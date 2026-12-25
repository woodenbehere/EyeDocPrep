/* Goals and benchmarks: TOPS awards and core units, medical school averages, kinds of hours */
/* Checked December 2026. Rules change: each one is shown in the app with "check with your counselor". */
const TOPS_AWARDS = [
  { id: 'opp', name: 'Opportunity', gpa: 2.5, act: 20 },
  { id: 'perf', name: 'Performance', gpa: 3.25, act: 23 },
  { id: 'hon', name: 'Honors', gpa: 3.5, act: 27 },
  { id: 'exc', name: 'Excellence', gpa: 3.5, act: 31 },
];
/* TOPS core for the class of 2028 and later: 20 units */
const TOPS_CORE = [
  { id: 'eng', name: 'English', units: 4, note: 'English I, II, III and IV' },
  { id: 'math', name: 'Math', units: 4, note: 'Algebra I, Geometry, Algebra II and one more' },
  { id: 'sci', name: 'Science', units: 4, note: 'Biology I, Chemistry I and two more' },
  { id: 'soc', name: 'Social studies', units: 4, note: 'U.S. History, Civics and two more' },
  { id: 'lang', name: 'Foreign language or computer science', units: 2, note: 'Two units' },
  { id: 'art', name: 'Art', units: 1, note: 'One approved art, music or theatre class' },
  { id: 'fin', name: 'Financial literacy', units: 1, note: 'One unit' },
];
const AREAS = [...TOPS_CORE.map(a => [a.id, a.name]), ['other', 'Elective or other']];
/* new U.S. medical students, 2025 (AAMC) */
const MED_AVG = { gpa: 3.81, mcat: 512.1, service: 717 };

/* kinds of hours. `goal` is the suggested total by high school graduation; the student can change it */
const HOUR_TYPES = [
  { id: 'service', name: 'Community service', short: 'Service', goal: 150 },
  { id: 'clinical', name: 'Clinical volunteering', short: 'Clinical', goal: 50 },
  { id: 'shadow', name: 'Shadowing a doctor', short: 'Shadowing', goal: 30 },
  { id: 'research', name: 'Research or science project', short: 'Research', goal: 20 },
  { id: 'work', name: 'Work experience', short: 'Work', goal: 0 },
];
const HONOR_KINDS = [
  'Award or honor',
  'Club or activity',
  'Leadership',
  'Sport',
  'Certificate',
  'Summer program',
  'Church or faith',
  'Skill or hobby',
];
const TEST_KINDS = {
  'ACT': [1, 36],
  'PreACT': [1, 35],
  'SAT': [400, 1600],
  'PSAT/NMSQT': [320, 1520],
  'AP exam': [1, 5],
  'MCAT': [472, 528],
  'OAT': [200, 400],
};

/* the weekly plan on the home page */
const WEEK_PLAN = { studyDays: 5, cards: 100, hours: 2 };
