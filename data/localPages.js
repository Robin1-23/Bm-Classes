// Search landing pages: one per keyword group. Facts only — every claim here must match
// data/siteContent.js, data/seo.js and the Google Business Profile.

const AREAS = 'Sector 45, Sector 46, Sector 47, Malibu Towne, Sushant Lok, Golf Course Road, DLF Phase 4 and South City';

export const LOCAL_PAGES = {
  'jee-coaching-gurgaon': {
    path: '/jee-coaching-gurgaon',
    nav: 'IIT JEE coaching in Gurgaon',
    metaTitle: 'IIT JEE Chemistry Coaching in Gurgaon (Small Batches)',
    metaDescription:
      'Small-batch JEE Main & Advanced Chemistry coaching in Gurgaon by BM Sir (ex-VMC Academic Head, ex-FIITJEE). 10–15 per batch, 3 centres, 4.9★ Google. Free demo.',
    badge: 'IIT JEE Chemistry · Gurgaon',
    title: 'IIT JEE Chemistry coaching',
    soft: 'in Gurgaon (Gurugram).',
    subtitle:
      'Specialized JEE Main & Advanced Chemistry taught by BM Sir (former Academic Head, VMC Gurgaon & ex-FIITJEE) in batches of 10–15 at three Gurugram centres.',
    tint: 'bg-[#eef4ff]',
    facts: [
      { label: 'JEE Main 2024', value: '100.00%ile' },
      { label: 'JEE Advanced', value: 'AIR 198' },
    ],
    courseIds: ['jee-main-2027-chemistry', 'board-2027-chemistry', 'one-on-one-science'],
    faculty: ['Bighnaraj Mishra', 'Chumki'],
    intro: {
      heading: 'Looking for focused IIT JEE Chemistry coaching in Gurgaon?',
      paras: [
        'Most JEE aspirants in Gurugram choose between big chains with batches of 60+ or unverified local tutors. BM Classes sits right in between: veteran teachers who spent years at FIITJEE and VMC, teaching small batches themselves, close to home.',
        'Chemistry is where JEE ranks are won quickly because it is the most scoring of the three subjects when concepts are clear. BM Sir (Bighnaraj Mishra) has taught Physical, Organic & Inorganic Chemistry for over 20 years — including as Academic Head at VMC Gurgaon and as faculty at FIITJEE Kalu Sarai.',
      ],
    },
    syllabusHighlights: [
      {
        title: 'Physical Chemistry',
        items: 'Mole Concept, Thermodynamics, Chemical & Ionic Equilibrium, Electrochemistry, Kinetics, Solutions & numerical accuracy drills.',
      },
      {
        title: 'Organic Chemistry',
        items: 'Mechanism-first GOC, Isomerism, Hydrocarbons, Haloalkanes, Carbonyls, Amines & Biomolecules — zero rote memorization.',
      },
      {
        title: 'Inorganic Chemistry',
        items: 'Chemical Bonding (VSEPR, MOT), Periodic Trends, Coordination Compounds, d- & f-Block, and line-by-line NCERT revision.',
      },
    ],
    compare: [
      ['Subject focus', 'Dedicated JEE Main & Advanced Chemistry by BM Sir (no diluted multi-hall teaching).'],
      ['Who actually teaches', 'BM Sir teaches every JEE Chemistry class himself. Zero junior assistants.'],
      ['Batch size', '10–15 students, so every doubt is resolved the same day.'],
      ['Mock tests', 'JEE Main 2027 Chemistry crash course includes 20 full JEE Main mock papers.'],
      ['Reviews', 'Rated 4.9 on Google from 65 reviews (listed as “Chemistry By Bighnaraj Sir”).'],
      ['Location', `Three Gurugram centres, easy to reach from ${AREAS}.`],
    ],
    faq: [
      {
        q: 'Which is the best IIT JEE Chemistry coaching in Gurgaon?',
        a: 'BM Classes (Sector 45, Malibu Towne/47 & Sector 46, Gurugram) is led by Bighnaraj Mishra (BM Sir), former Academic Head at VMC Gurgaon and ex-FIITJEE faculty. Batches are capped at 10–15 students and rated 4.9★ on Google from 65 reviews.',
      },
      {
        q: 'Does BM Classes teach full PCM or specialize in Chemistry for JEE?',
        a: 'For JEE Main & Advanced we specialize in Chemistry (Physical, Organic & Inorganic) so students get deep mastery in the highest-scoring subject. We also offer Class 10 Science & Maths and 1-on-1 Science for Classes 9–12.',
      },
      {
        q: 'When does the next JEE Main 2027 Chemistry batch start?',
        a: 'Rolling batches run through Jan 2027 alongside hybrid online/offline access: 40 hours of focused classes plus 20 JEE Main mock papers.',
      },
      {
        q: 'Can I attend a free demo class before joining?',
        a: 'Yes. Book a free demo class and optional 30-min diagnostic basics check on our website or WhatsApp +91 98998 18241.',
      },
    ],
  },

  'neet-coaching-gurgaon': {
    path: '/neet-coaching-gurgaon',
    nav: 'NEET coaching in Gurgaon',
    metaTitle: 'NEET Chemistry & Biology Coaching in Gurgaon — Small Batches',
    metaDescription:
      'Small-batch NEET Chemistry (BM Sir) & Biology (Konika Ma’am) coaching in Gurgaon. 20+ yrs experience, 10–15 per batch, hybrid, 4.9★ Google. Book a free demo.',
    badge: 'NEET Chemistry & Biology · Gurgaon',
    title: 'NEET Chemistry & Biology',
    soft: 'in Gurgaon (Gurugram).',
    subtitle:
      'Biology & Chemistry make up 75% of NEET (540/720 marks). Learn both directly from BM Sir and Konika Ma’am in batches of 10–15 at three Gurugram centres.',
    tint: 'bg-[#eef7ea]',
    facts: [
      { label: 'NEET weightage covered', value: '75%' },
      { label: 'mock papers', value: '20' },
    ],
    courseIds: ['neet-2027-chemistry', 'board-2027-biology', 'one-on-one-science'],
    faculty: ['Bighnaraj Mishra', 'Konika', 'Chumki'],
    intro: {
      heading: 'Why focus on Biology & Chemistry for NEET in Gurgaon?',
      paras: [
        'In NEET UG, Biology (360 marks) and Chemistry (180 marks) together decide 540 out of 720 marks. That is the exact two-subject strength BM Classes is built around.',
        'NEET Chemistry is taught by BM Sir (20+ years, former Academic Head at VMC Gurgaon). Biology is taught by Konika Ma’am (20 years, ex-FIITJEE KVPY batch & DPS Sushant Lok). Both teach small batches of 10–15 with zero junior substitutes.',
      ],
    },
    syllabusHighlights: [
      {
        title: 'NEET Chemistry',
        items: 'NCERT line-by-line Inorganic, reaction-mechanism Organic, and quick-formula Physical Chemistry drills for high accuracy.',
      },
      {
        title: 'NEET & Board Biology',
        items: 'Botany & Zoology diagrams, Genetics, Biotechnology, Human Physiology, and assertion-reason NCERT statement practice.',
      },
      {
        title: 'Exam Stamina',
        items: '20 NEET-pattern mock papers plus same-day doubt clearing so students gain speed without careless negative marking.',
      },
    ],
    compare: [
      ['Subject focus', 'Dedicated NEET Chemistry (BM Sir) & Biology (Konika Ma’am) — 75% of the NEET paper.'],
      ['Batch size', '10–15 students per batch.'],
      ['Mock tests', 'NEET 2027 Chemistry & Board Biology crash courses include 20 mock papers each.'],
      ['Boards too', 'Parallel CBSE Class 12 Board preparation so school exams and NEET never clash.'],
      ['Reviews', 'Rated 4.9 on Google from 65 reviews (as “Chemistry By Bighnaraj Sir”).'],
      ['Location', `Three Gurugram centres, easy to reach from ${AREAS}.`],
    ],
    faq: [
      {
        q: 'Which is the best NEET Chemistry & Biology coaching in Gurgaon?',
        a: 'BM Classes pairs two senior educators — BM Sir for Chemistry (20+ years) and Konika Ma’am for Biology (20 years) — in capped batches of 10–15 students, rated 4.9★ on Google from 65 reviews.',
      },
      {
        q: 'Do you cover NEET Physics as well?',
        a: 'Our core NEET classroom batches specialize in Chemistry & Biology (75% of the NEET paper). For Classes 9–12 general Science, Chumki Ma’am also runs online 1-on-1 sessions.',
      },
      {
        q: 'Is NEET coaching available online?',
        a: 'Yes. Every crash course is hybrid, so you can attend in person in Gurugram or live online from anywhere in Delhi NCR.',
      },
      {
        q: 'When is NEET UG 2027?',
        a: 'NEET UG 2027 is tentatively expected on Sunday, 2 May 2027. Check our /exam-calendar page to download a .ics reminder.',
      },
    ],
  },

  'chemistry-classes-gurgaon': {
    path: '/chemistry-classes-gurgaon',
    nav: 'Chemistry classes in Gurgaon',
    metaTitle: 'Chemistry Classes in Gurgaon & Delhi NCR — BM Sir',
    metaDescription:
      'Small-batch Chemistry classes in Gurgaon & online across Delhi NCR by BM Sir (20+ yrs, ex-VMC Academic Head, ex-FIITJEE). Boards, JEE & NEET. 4.9★ Google.',
    badge: 'Chemistry By Bighnaraj Sir',
    title: 'Chemistry classes',
    soft: 'in Gurgaon & Delhi NCR.',
    subtitle:
      'CBSE Boards, JEE Main/Advanced, and NEET Chemistry with BM Sir — known on Google Maps as “Chemistry By Bighnaraj Sir”. Offline in Gurugram or live online.',
    tint: 'bg-[#fdf4e6]',
    facts: [
      { label: 'years teaching', value: '20+' },
      { label: 'on Google', value: '4.9★' },
    ],
    courseIds: ['board-2027-chemistry', 'jee-main-2027-chemistry', 'neet-2027-chemistry'],
    faculty: ['Bighnaraj Mishra'],
    intro: {
      heading: 'Looking for the best chemistry classes in Gurgaon or Delhi NCR?',
      paras: [
        'BM Classes grew out of “Chemistry By Bighnaraj Sir”, and Chemistry remains our flagship discipline. BM Sir (Bighnaraj Mishra) has taught Physical, Organic, and Inorganic Chemistry for over 20 years — including as Academic Head at VMC Gurgaon and faculty at FIITJEE Kalu Sarai.',
        'Students join in person at Sector 45, Malibu Towne (Sector 47), or Sector 46 in Gurugram — or attend hybrid live online classes from Delhi, Noida, Faridabad, and across NCR.',
      ],
    },
    syllabusHighlights: [
      {
        title: 'Class 12 Boards',
        items: '35 focused hours + 20 CBSE-pattern mock papers, practical viva support, and step-by-step board answer writing.',
      },
      {
        title: 'JEE Main & Advanced',
        items: '40 hours + 20 mock papers focusing on electron-push Organic mechanisms, numerical Physical accuracy & NCERT Inorganic.',
      },
      {
        title: 'NEET Chemistry',
        items: 'Rapid calculation tricks, NCERT exceptions, previous-year questions, and dedicated doubt solving every session.',
      },
    ],
    compare: [
      ['Who actually teaches', 'BM Sir teaches every Chemistry class himself — zero junior substitutes.'],
      ['Boards', '12th Board 2027 Chemistry: 35 hours of classes + 20 mock papers.'],
      ['JEE & NEET', 'JEE Main & NEET 2027 Chemistry: 40 hours + 20 mock papers each.'],
      ['Batch size', 'Strictly 10–15 students per batch.'],
      ['Reviews', 'Rated 4.9 on Google from 65 reviews.'],
      ['Across NCR', 'Hybrid mode: join at a Gurugram centre or live online from anywhere in Delhi NCR.'],
    ],
    faq: [
      {
        q: 'Who is the best chemistry teacher in Gurgaon?',
        a: 'BM Sir (Bighnaraj Mishra) of BM Classes has 20+ years of experience (former Academic Head at VMC Gurgaon, former FIITJEE Kalu Sarai faculty) and is rated 4.9★ on Google from 65 reviews as “Chemistry By Bighnaraj Sir”.',
      },
      {
        q: 'Are there separate batches for Class 12 Boards vs JEE/NEET?',
        a: 'Yes — focused crash courses exist separately for 12th Boards (35 hrs), JEE Main (40 hrs), and NEET (40 hrs), each with 20 targeted mock papers.',
      },
      {
        q: 'Can students from Delhi or Noida join?',
        a: 'Yes. Every Chemistry crash course runs in hybrid mode, so students anywhere in Delhi NCR can attend live online.',
      },
      {
        q: 'Where are the offline Chemistry classes held?',
        a: 'At Sector 45 (near DPS), Malibu Towne (Sector 47), and Sector 46 in Gurugram.',
      },
    ],
  },
};
