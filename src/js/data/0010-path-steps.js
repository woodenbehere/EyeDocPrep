/* The path: every stage from freshman year to practising eye doctor, and the steps in each */
/* A stage's `line` is what the eye chart shows for it. `route` marks a stage or step that belongs to only one of the
   two kinds of eye doctor: 'md' (ophthalmologist) or 'od' (optometrist). Without it, both routes include it.
   A step is [id, what to do, why or how, extra]. Ids are saved in the student's data: never change or reuse one. */
const STAGES = [
  {
    id: 'g9',
    group: 'High school',
    line: '9 TH',
    title: '9th grade: build the base',
    goal: 'Strong habits, strong grades, first service hours.',
    steps: [
      [
        'g9-plan',
        'Meet with the school counselor and map all four years',
        'Ask for the TOPS University core, four lab sciences, and the most challenging classes that fit.',
      ],
      ['g9-bio', 'Take Biology I and aim for an A', 'It is the first building block for everything on this path.'],
      [
        'g9-math',
        'Stay on track to reach pre-calculus or calculus by 12th grade',
        'College physics and chemistry lean on math every day.',
      ],
      [
        'g9-club',
        'Join a health or science club',
        'HOSA (Future Health Professionals), science fair, Beta or 4-H are all good starts. If there is no HOSA chapter, ask about starting one.',
      ],
      [
        'g9-serve',
        'Find one place to serve regularly and log the first 10 hours',
        'One place you return to for years says more than ten one-day events.',
      ],
      [
        'g9-exam',
        'Get a full eye exam and ask the doctor three questions',
        'It is the easiest first look at the job. Ask what a normal day is like.',
      ],
      ['g9-study', 'Learn the eye diagram and two anatomy decks', 'They are in the Study tab.'],
      [
        'g9-file',
        'Start a folder for certificates, awards and report cards',
        'Every application later asks for these.',
      ],
    ],
  },
  {
    id: 'g10',
    group: 'High school',
    line: '10 TH',
    title: '10th grade: explore',
    goal: 'Chemistry, first shadowing, practice tests.',
    steps: [
      [
        'g10-chem',
        'Take Chemistry I, honors if offered',
        'Medical and optometry schools both require a lot of chemistry.',
      ],
      [
        'g10-preact',
        'Take a practice ACT (PreACT or a full timed test)',
        'It shows where to study before the scores count.',
      ],
      [
        'g10-shadow',
        'Shadow an optometrist and an ophthalmologist for a day each',
        'Seeing both is the best way to choose between them. Log it as shadowing.',
      ],
      ['g10-lead', 'Take on a small leadership role', 'Club officer, team captain, youth group helper, tutor.'],
      ['g10-aid', 'Take a first aid and CPR class', 'Useful for volunteering, and a real certificate.'],
      [
        'g10-summer',
        'Apply for a summer health careers program',
        'Ask the counselor about AHEC programs and hospital summer camps in Louisiana.',
      ],
      [
        'g10-serve',
        'Reach 50 total service hours',
        'Hospitals, clinics, nursing homes, church, food banks, Lions Club vision screenings.',
      ],
    ],
  },
  {
    id: 'g11',
    group: 'High school',
    line: '11 TH',
    title: '11th grade: the year that counts most',
    goal: 'ACT, hardest classes, college list.',
    steps: [
      [
        'g11-ap',
        'Take AP, honors or dual enrollment science and math',
        'Colleges look at how hard the classes were, not only the grades.',
      ],
      ['g11-psat', 'Take the PSAT/NMSQT in October', 'The 11th grade test is the one that enters National Merit.'],
      [
        'g11-act',
        'Take the ACT, then again after studying',
        'TOPS looks at the best score from one sitting. 27 with a 3.50 core GPA reaches the Honors award; 31 reaches Excellence.',
      ],
      [
        'g11-phys',
        'Take Physics or Anatomy & Physiology',
        'Physics explains how light bends in the eye. Anatomy gives a head start.',
      ],
      [
        'g11-visit',
        'Visit at least three colleges',
        'Ask each: how many of your pre-med students get into medical school, and who advises them?',
      ],
      [
        'g11-list',
        'Make a college list of 6 to 8 schools',
        'Mix sure things, good matches and reaches. Any accredited college can lead to medical school.',
      ],
      [
        'g11-letters',
        'Ask two teachers for recommendation letters before summer',
        'Give them your activities résumé from the Reports page.',
      ],
      ['g11-serve', 'Reach 100 service hours and 20 shadowing hours', 'Show steady work over time.'],
    ],
  },
  {
    id: 'g12',
    group: 'High school',
    line: '12 TH',
    title: '12th grade: apply to college',
    goal: 'Applications in, money found, finish strong.',
    steps: [
      [
        'g12-essay',
        'Write the personal essay over the summer',
        'Tell one true story about why eyes, or why helping people. The notes in the Hours tab are good material.',
      ],
      ['g12-apply', 'Send college applications by early November', 'Many scholarships use the early deadline.'],
      ['g12-packet', 'Build the college application packet', 'The Reports page puts it into one PDF.'],
      [
        'g12-fafsa',
        'File the FAFSA as soon as it opens, usually October 1',
        'It opens grants and loans, and it is a usual way to apply for TOPS.',
      ],
      [
        'g12-schol',
        'Apply for at least 10 scholarships',
        'Local ones have the best odds: civic clubs, co-ops, church, parents’ employers.',
      ],
      ['g12-tops', 'Check TOPS status with LOSFA and the counselor', 'Make sure all 20 core units will be finished.'],
      [
        'g12-pick',
        'Choose a college by May 1',
        'Weigh total cost, pre-health advising and where you will do your best work.',
      ],
      ['g12-finish', 'Finish senior year with strong grades', 'Colleges and TOPS both see the final transcript.'],
    ],
  },
  {
    id: 'c1',
    group: 'College',
    line: 'COLLEGE 1',
    title: 'College freshman',
    goal: 'Start the science sequence with top grades.',
    steps: [
      ['c1-adv', 'Meet the pre-health advisor in the first month', 'Go back every semester.'],
      [
        'c1-major',
        'Pick a major you enjoy and will do well in',
        'Medical schools accept any major as long as the required classes are done.',
      ],
      [
        'c1-sci',
        'Biology and general chemistry with labs',
        'LSU New Orleans asks for 8 hours of each, with a C or better. Aim for an A.',
      ],
      ['c1-hrs', 'Start steady clinical volunteering', 'Two to four hours a week adds up.'],
      ['c1-doc', 'Shadow an eye doctor again', 'Aim for 20 or more hours by the end of the year.'],
    ],
  },
  {
    id: 'c2',
    group: 'College',
    line: 'COLLEGE 2',
    title: 'College sophomore',
    goal: 'Organic chemistry, research, paid eye clinic work.',
    steps: [
      [
        'c2-org',
        'Organic chemistry with labs',
        'Eight hours at LSU New Orleans. Study a little daily, not all at once.',
      ],
      [
        'c2-tech',
        'Work part time as an ophthalmic technician or scribe',
        'Paid, hands-on, and the best way to be sure.',
      ],
      [
        'c2-res',
        'Join a research lab',
        'Email professors whose work interests you. Ophthalmology residencies value research.',
      ],
      [
        'c2-stat',
        'Take statistics and psychology',
        'LSU New Orleans requires 3 hours of statistics. The MCAT tests psychology and sociology.',
      ],
      [
        'c2-route',
        'Decide: ophthalmologist or optometrist',
        'Compare the two on the Path page, then set the route in Settings.',
      ],
    ],
  },
  {
    id: 'c3',
    group: 'College',
    line: 'COLLEGE 3',
    title: 'College junior',
    goal: 'Physics, biochemistry, admission test, application.',
    steps: [
      [
        'c3-phys',
        'Physics with labs, and biochemistry',
        'The last required sciences, and both are on the admission test.',
      ],
      [
        'c3-mcat',
        'Study 3 to 6 months and take the MCAT by spring',
        'New medical students in 2025 averaged 512.1.',
        { route: 'md' },
      ],
      [
        'c3-oat',
        'Study 2 to 4 months and take the OAT',
        'It covers biology, chemistry, physics, reading and math.',
        { route: 'od' },
      ],
      [
        'c3-lor',
        'Line up letters: two science professors, one other, one doctor',
        'Ask people who know you well, at least two months early.',
      ],
      ['c3-ps', 'Write the personal statement', 'Have the advisor and someone outside science read it.'],
      [
        'c3-amcas',
        'Submit AMCAS early, in June',
        'It opens in May. Medical schools fill seats as they go, so early helps. Osteopathic schools use AACOMAS.',
        { route: 'md' },
      ],
      [
        'c3-optom',
        'Submit OptomCAS in the summer or early fall',
        'It is the shared application for optometry schools.',
        { route: 'od' },
      ],
    ],
  },
  {
    id: 'c4',
    group: 'College',
    line: 'COLLEGE 4',
    title: 'College senior',
    goal: 'Interviews, acceptance, graduation.',
    steps: [
      ['c4-sec', 'Return school-specific essays within two weeks', 'They arrive over the summer.'],
      ['c4-int', 'Practise and complete interviews', 'Mock interviews with the advising office help most.'],
      ['c4-res', 'Keep service, shadowing and grades going', 'Send schools an update letter with new hours.'],
      [
        'c4-aid',
        'File the FAFSA for professional school and compare aid',
        'Ask about service scholarships such as the military HPSP.',
      ],
      ['c4-acc', 'Accept a seat', 'Then rest that summer. You earned it.'],
    ],
  },
  {
    id: 'm1',
    route: 'md',
    group: 'Medical school',
    line: 'MED 1-2',
    title: 'Medical school, years 1 and 2',
    goal: 'Learn the whole body and pass Step 1.',
    steps: [
      [
        'm1-ana',
        'Learn anatomy, physiology and disease',
        'The decks in this app are the first layer of what you will study.',
      ],
      [
        'm1-eye',
        'Join the ophthalmology interest group and find a mentor',
        'It is a small specialty. People who know you matter.',
      ],
      ['m1-res', 'Start an eye research project', 'Aim to present or publish before applying.'],
      ['m1-step1', 'Pass USMLE Step 1 (or COMLEX Level 1)', 'It is reported as pass or fail.'],
    ],
  },
  {
    id: 'm3',
    route: 'md',
    group: 'Medical school',
    line: 'MED 3-4',
    title: 'Medical school, years 3 and 4',
    goal: 'Clinical rotations, then the eye match.',
    steps: [
      ['m3-rot', 'Do well in every clinical rotation', 'Those grades and comments go to residency programs.'],
      ['m3-step2', 'Take USMLE Step 2 and score high', 'With Step 1 pass or fail, this score carries more weight.'],
      ['m3-away', 'Do an ophthalmology rotation, and one away if advised', 'It earns letters from eye doctors.'],
      [
        'm3-sf',
        'Apply through SF Match in the summer before year 4',
        'Ophthalmology has its own early match, with results in winter.',
      ],
      [
        'm3-match',
        'Match into an ophthalmology residency',
        'It is competitive: 524 of 528 places were filled in 2026.',
      ],
    ],
  },
  {
    id: 'r1',
    route: 'md',
    group: 'Residency',
    line: 'RESIDENCY',
    title: 'Ophthalmology residency, 4 years',
    goal: 'One intern year, then three years of eyes and surgery.',
    steps: [
      [
        'r1-int',
        'Finish the intern year and USMLE Step 3',
        'Broad hospital training, usually linked to the eye program.',
      ],
      ['r1-surg', 'Train in eye clinic and surgery', 'Cataracts, glaucoma, retina, injuries, children’s eyes.'],
      ['r1-lic', 'Get a state medical license', 'Then you can practise on your own.'],
      ['r1-board', 'Pass the American Board of Ophthalmology exams', 'A written exam, then an oral one.'],
      [
        'r1-fel',
        'Optional: a 1 to 2 year fellowship',
        'Retina, cornea, glaucoma, pediatrics, plastics or neuro-ophthalmology.',
      ],
    ],
  },
  {
    id: 'o1',
    route: 'od',
    group: 'Optometry school',
    line: 'OPTOMETRY',
    title: 'Optometry school, 4 years',
    goal: 'Vision science, clinic, and the national boards.',
    steps: [
      ['o1-sci', 'Years 1 and 2: optics, eye anatomy and disease', 'The eye diagram in this app is day one.'],
      ['o1-p1', 'Pass NBEO Part I', 'Usually in the third year.'],
      ['o1-clin', 'Clinical rotations', 'See patients in several kinds of clinic.'],
      ['o1-p23', 'Pass NBEO Parts II and III', 'Patient care and clinical skills.'],
      ['o1-lic', 'Get a state optometry license', 'Then you can practise.'],
      ['o1-res', 'Optional: a 1 year residency', 'Pediatrics, contact lenses, ocular disease or low vision.'],
    ],
  },
  {
    id: 'dr',
    group: 'Practice',
    line: 'DOCTOR',
    title: 'Eye doctor',
    goal: 'Help people see.',
    steps: [['dr-done', 'See the first patient of your own practice', 'You made it.']],
  },
];

/* the two kinds of eye doctor, side by side (shown on the Path page) */
const ROUTES = {
  md: { name: 'Ophthalmologist', degree: 'MD or DO', years: 12, school: 'medical school' },
  od: { name: 'Optometrist', degree: 'OD', years: 8, school: 'optometry school' },
};
const ROUTE_COMPARE = [
  ['', 'Ophthalmologist', 'Optometrist'],
  ['Degree', 'MD or DO', 'OD'],
  ['After high school', 'About 12 years', 'About 8 years'],
  ['Path', 'College 4, medical school 4, residency 4', 'College 4, optometry school 4'],
  ['Admission test', 'MCAT', 'OAT'],
  ['Does', 'Eye surgery, all eye disease, exams, glasses', 'Exams, glasses, contacts, much eye disease'],
];

/* where to check the current rules: official pages only */
const LINKS = [
  ['TOPS scholarships (LOSFA)', 'https://mylosfa.la.gov/'],
  ['ACT dates and practice', 'https://www.act.org/'],
  ['FAFSA', 'https://studentaid.gov/'],
  ['Applying to medical school (AAMC)', 'https://students-residents.aamc.org/'],
  ['LSU Health New Orleans admissions', 'https://medschool.lsuhsc.edu/admissions/'],
  ['LSU Health Shreveport admissions', 'https://schoolofmedicine.lsuhs.edu/'],
  ['Ophthalmology for students (AAO)', 'https://www.aao.org/medical-students'],
  ['Optometry schools (ASCO)', 'https://optometriceducation.org/'],
  ['HOSA Future Health Professionals', 'https://hosa.org/'],
];
