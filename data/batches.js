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
        id: 's45-jee-adv',
        course: 'JEE Advanced — All Subjects (PCM)',
        teacher: 'BM Sir & Senior Team',
        face: '/bm_sir.jpg',
        schedule: 'Physics, Chem & Maths · Hybrid',
        seats: 'Max 15 students',
        status: 'Few Seats Left',
      },
      {
        id: 's45-neet-all',
        course: 'NEET — All Subjects (PCB)',
        teacher: 'BM Sir, Konika Ma’am & Team',
        face: '/konika_mam.jpg',
        schedule: 'Physics, Chem & Biology · Hybrid',
        seats: 'Max 15 students',
        status: 'Enrolling',
      },
      {
        id: 's45-boards-pcmb',
        course: '12th Boards — All Subjects (PCMB)',
        teacher: 'Senior Faculty Team',
        face: '/bm_sir.jpg',
        schedule: 'CBSE & ICSE + 20 mocks · Hybrid',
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
        id: 'mt-jee-main',
        course: 'JEE Main — All Subjects (PCM)',
        teacher: 'BM Sir & Senior Team',
        face: '/bm_sir.jpg',
        schedule: 'Physics, Chem & Maths · Hybrid',
        seats: 'Max 15 students',
        status: 'Enrolling',
      },
      {
        id: 'mt-class-10',
        course: 'Class 10 — All Subjects',
        teacher: 'Chumki Ma’am & Team',
        face: '/chumki_mam.jpeg',
        schedule: 'All core subjects + board mocks',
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
        id: 's46-class-9',
        course: 'Class 9 — All Subjects',
        teacher: 'Senior Faculty Team',
        face: '/chumki_mam.jpeg',
        schedule: 'Maths, Science & core foundation',
        seats: 'Max 15 students',
        status: 'Enrolling',
      },
      {
        id: 's46-neet-all',
        course: 'NEET — All Subjects (PCB)',
        teacher: 'BM Sir, Konika Ma’am & Team',
        face: '/konika_mam.jpg',
        schedule: 'Physics, Chem & Biology · Offline',
        seats: 'Max 15 students',
        status: 'Starting Soon',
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
        course: 'All-Subject & Crash Batches (Hybrid)',
        teacher: 'BM Sir, Konika Ma’am & Team',
        face: '/bm_sir.jpg',
        schedule: 'JEE, NEET, Boards & Class 9–10',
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
