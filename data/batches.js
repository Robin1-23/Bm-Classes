// Live batch status board grouped across BM Classes' 3 Gurugram centres + Online/Hybrid,
// plus the annual academic & school-exam break timeline.

export const BATCH_GROUPS = [
  {
    id: 'sector-45',
    name: 'Sector 45',
    subtitle: 'Main centre · near DPS',
    tint: 'bg-[#f3f1ff]',
    batches: [
      {
        id: 's45-jee-chem',
        course: 'JEE Main 2027 Chemistry',
        teacher: 'BM Sir',
        face: '/bm_sir.jpg',
        schedule: '40 hrs + 20 mock papers · Hybrid',
        seats: 'Max 15 students',
        status: 'Few Seats Left',
      },
      {
        id: 's45-neet-chem',
        course: 'NEET 2027 Chemistry',
        teacher: 'BM Sir',
        face: '/bm_sir.jpg',
        schedule: '40 hrs + 20 mock papers · Hybrid',
        seats: 'Max 15 students',
        status: 'Enrolling',
      },
      {
        id: 's45-board-bio',
        course: '12th Board 2027 Biology',
        teacher: 'Konika Ma’am',
        face: '/konika_mam.jpg',
        schedule: '35 hrs + 20 mock papers · Hybrid',
        seats: 'Max 15 students',
        status: 'Enrolling',
      },
    ],
  },
  {
    id: 'malibu-towne',
    name: 'Malibu Towne',
    subtitle: 'Sector 47 · OD-55',
    tint: 'bg-[#eef7ea]',
    batches: [
      {
        id: 'mt-board-chem',
        course: '12th Board 2027 Chemistry',
        teacher: 'BM Sir',
        face: '/bm_sir.jpg',
        schedule: '35 hrs + 20 mock papers · Hybrid',
        seats: 'Max 15 students',
        status: 'Enrolling',
      },
      {
        id: 'mt-class-10',
        course: 'Class 10 Science & Maths',
        teacher: 'Chumki Ma’am (Science)',
        face: '/chumki_mam.jpeg',
        schedule: '70h Sci + 70h Maths · 15 tests',
        seats: 'Max 12 students',
        status: 'Few Seats Left',
      },
    ],
  },
  {
    id: 'sector-46',
    name: 'Sector 46',
    subtitle: 'House 2423, Gurugram',
    tint: 'bg-[#fdf4e6]',
    batches: [
      {
        id: 's46-jee-chem',
        course: 'JEE Main 2027 Chemistry',
        teacher: 'BM Sir',
        face: '/bm_sir.jpg',
        schedule: '40 hrs + 20 mock papers · Offline',
        seats: 'Max 15 students',
        status: 'Starting Soon',
      },
      {
        id: 's46-board-bio',
        course: '12th Board 2027 Biology',
        teacher: 'Konika Ma’am',
        face: '/konika_mam.jpg',
        schedule: '35 hrs + 20 mock papers · Offline',
        seats: 'Max 15 students',
        status: 'Enrolling',
      },
    ],
  },
  {
    id: 'online',
    name: 'Online / Hybrid',
    subtitle: 'Join from anywhere in Delhi NCR',
    tint: 'bg-[#eef4ff]',
    batches: [
      {
        id: 'on-1on1-sci',
        course: '1-on-1 Science with Chumki Ma’am',
        teacher: 'Chumki Ma’am',
        face: '/chumki_mam.jpeg',
        schedule: 'Classes 9–12 · Flexible slots',
        seats: 'Limited 1-on-1 slots',
        status: 'Enrolling',
      },
      {
        id: 'on-crash-hybrid',
        course: '2027 Crash Courses (Live Online)',
        teacher: 'BM Sir & Konika Ma’am',
        face: '/bm_sir.jpg',
        schedule: 'Boards, JEE Main & NEET · Same-day doubts',
        seats: 'Small live cohort',
        status: 'Starting Soon',
      },
    ],
  },
];

export const BATCH_BADGE_STYLES = {
  Enrolling: {
    pill: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    dot: 'bg-emerald-500 animate-pulse',
  },
  'Starting Soon': {
    pill: 'bg-indigo-50 text-indigo-700 border-indigo-200',
    dot: 'bg-indigo-500',
  },
  'Few Seats Left': {
    pill: 'bg-amber-50 text-amber-800 border-amber-200',
    dot: 'bg-amber-500 animate-pulse',
  },
};

export const ACADEMIC_TIMELINE = [
  {
    period: 'Apr – Jun',
    title: 'Calm concept start',
    desc: 'NCERT foundation built from first principles alongside weekly check-up tests—never rushed.',
    tag: 'New session',
    tint: 'bg-[#f3f1ff]',
    accent: 'text-indigo-700',
  },
  {
    period: 'Late Jun',
    title: 'Summer break pause',
    desc: 'A planned 1-week break so families can travel without missing a single chapter or test.',
    tag: 'School break',
    tint: 'bg-[#eef7ea]',
    accent: 'text-emerald-700',
  },
  {
    period: 'Jul – Aug',
    title: 'Deep problem solving',
    desc: '15 hand-picked questions per chapter, mechanism-first Organic, and same-day doubt clearing.',
    tag: 'Core build',
    tint: 'bg-[#eef4ff]',
    accent: 'text-sky-700',
  },
  {
    period: 'Sep',
    title: 'Mid-term exam break',
    desc: '10-day coaching pause during school half-yearly exams—so school grades and coaching never clash.',
    tag: 'Zero clash',
    tint: 'bg-[#fdf4e6]',
    accent: 'text-amber-700',
  },
  {
    period: 'Oct – Nov',
    title: 'Syllabus wrap & crash',
    desc: 'Diwali break built in, early syllabus completion, and focused 2027 board/JEE/NEET crash batches open.',
    tag: 'Revision phase',
    tint: 'bg-[#fbf0ee]',
    accent: 'text-rose-700',
  },
  {
    period: 'Dec – May',
    title: '20 mocks & final push',
    desc: 'Board practical guidance, 20 full-syllabus mock papers, and 1-on-1 doubt sprints till your exam day.',
    tag: 'Exam season',
    dark: true,
  },
];
