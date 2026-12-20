// 2027 national & board exam calendar (official NTA/CBSE dates verified Dec 2026;
// tentative entries clearly marked where official brochures are pending).

export const EXAM_CATEGORIES = [
  { id: 'all', label: 'All exams' },
  { id: 'jee', label: 'JEE' },
  { id: 'neet', label: 'NEET' },
  { id: 'boards', label: 'CBSE Boards' },
  { id: 'cuet', label: 'CUET' },
];

export const EXAM_EVENTS = [
  {
    id: 'cbse-practicals-2027',
    title: 'CBSE Practical Exams 2027',
    shortTitle: 'CBSE Practicals',
    category: 'boards',
    authority: 'CBSE',
    status: 'Official',
    dateStart: '2027-01-01',
    dateEnd: '2027-02-13',
    displayDate: '1 Jan – 13 Feb 2027',
    summary: 'Class 10 & 12 internal assessments and lab practical exams for regular schools.',
    details: 'Complete practical files and viva preparation before mid-January so theory revision stays uninterrupted.',
    officialUrl: 'https://www.cbse.gov.in',
    tint: 'bg-[#fdf4e6]',
    badgeColor: 'bg-amber-100 text-amber-800 border-amber-200',
    featured: false,
  },
  {
    id: 'jee-main-s1-2027',
    title: 'JEE Main 2027 — Session 1',
    shortTitle: 'JEE Main (S1)',
    category: 'jee',
    authority: 'NTA',
    status: 'Official',
    dateStart: '2027-01-20',
    dateEnd: '2027-01-28',
    displayDate: '20 – 28 Jan 2027',
    summary: 'First CBT attempt for B.E./B.Tech admissions (NITs, IIITs, GFTIs) and JEE Advanced eligibility.',
    details: 'Scheduled across Jan 20, 21, 22, 23, 24 and 28, 2027. High-scoring Chemistry revision can boost percentile quickly.',
    officialUrl: 'https://jeemain.nta.nic.in',
    tint: 'bg-[#eef4ff]',
    badgeColor: 'bg-sky-100 text-sky-800 border-sky-200',
    featured: true,
  },
  {
    id: 'cbse-10-boards-2027',
    title: 'CBSE Class 10 Board Exams',
    shortTitle: 'Class 10 Boards',
    category: 'boards',
    authority: 'CBSE',
    status: 'Official',
    dateStart: '2027-02-16',
    dateEnd: '2027-03-09',
    displayDate: '16 Feb – 9 Mar 2027',
    summary: 'Class 10 theory board examinations including Science and Mathematics.',
    details: 'Focus on NCERT exemplars, diagrams, and timed sample-paper practice for full board confidence.',
    officialUrl: 'https://www.cbse.gov.in',
    tint: 'bg-[#fdf4e6]',
    badgeColor: 'bg-amber-100 text-amber-800 border-amber-200',
    featured: false,
  },
  {
    id: 'cbse-12-boards-2027',
    title: 'CBSE Class 12 Board Exams',
    shortTitle: 'Class 12 Boards',
    category: 'boards',
    authority: 'CBSE',
    status: 'Official',
    dateStart: '2027-02-16',
    dateEnd: '2027-04-09',
    displayDate: '16 Feb – 9 Apr 2027',
    summary: 'Class 12 theory examinations for Chemistry, Biology, Physics, Maths, and core subjects.',
    details: 'BM Classes runs parallel board crash batches (35 hrs + 20 mock papers) so school boards never clash with entrances.',
    officialUrl: 'https://www.cbse.gov.in',
    tint: 'bg-[#fdf4e6]',
    badgeColor: 'bg-amber-100 text-amber-800 border-amber-200',
    featured: true,
  },
  {
    id: 'jee-main-s2-2027',
    title: 'JEE Main 2027 — Session 2',
    shortTitle: 'JEE Main (S2)',
    category: 'jee',
    authority: 'NTA',
    status: 'Official',
    dateStart: '2027-04-02',
    dateEnd: '2027-04-07',
    displayDate: '2 – 7 Apr 2027',
    summary: 'Second CBT attempt right as Class 12 boards conclude; best of Session 1 & 2 counts.',
    details: 'Key opportunity to improve percentile after completing boards with full-length JEE Main mock tests.',
    officialUrl: 'https://jeemain.nta.nic.in',
    tint: 'bg-[#f3f1ff]',
    badgeColor: 'bg-indigo-100 text-indigo-800 border-indigo-200',
    featured: false,
  },
  {
    id: 'neet-ug-2027',
    title: 'NEET UG 2027',
    shortTitle: 'NEET UG',
    category: 'neet',
    authority: 'NTA',
    status: 'Tentative',
    dateStart: '2027-05-02',
    dateEnd: '2027-05-02',
    displayDate: '2 May 2027 (expected)',
    summary: 'National entrance exam for MBBS, BDS, AYUSH, and allied medical seats across India.',
    details: 'Follows NTA’s standard first-Sunday-of-May schedule; formal brochure expected Feb 2027. Biology & Chemistry form 75% of the paper.',
    officialUrl: 'https://nta.ac.in',
    tint: 'bg-[#eef7ea]',
    badgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-200',
    featured: true,
  },
  {
    id: 'cuet-ug-2027',
    title: 'CUET UG 2027',
    shortTitle: 'CUET UG',
    category: 'cuet',
    authority: 'NTA',
    status: 'Tentative',
    dateStart: '2027-05-15',
    dateEnd: '2027-06-05',
    displayDate: 'May – Jun 2027 (expected)',
    summary: 'Common University Entrance Test for DU, BHU, central, and partner universities.',
    details: 'Strong NCERT Class 12 Chemistry, Biology, Physics, and Maths mastery covers domain tests directly.',
    officialUrl: 'https://nta.ac.in',
    tint: 'bg-[#fbf0ee]',
    badgeColor: 'bg-rose-100 text-rose-800 border-rose-200',
    featured: false,
  },
  {
    id: 'jee-advanced-2027',
    title: 'JEE Advanced 2027',
    shortTitle: 'JEE Advanced',
    category: 'jee',
    authority: 'IIT Delhi',
    status: 'Official',
    dateStart: '2027-05-23',
    dateEnd: '2027-05-23',
    displayDate: '23 May 2027 (Sun)',
    summary: 'Final entrance for IIT admissions — Paper 1 (9:00 AM–12:00 PM) & Paper 2 (2:30 PM–5:30 PM).',
    details: 'Organised by IIT Delhi. Demands deep mechanism-level Chemistry and multi-concept problem solving.',
    officialUrl: 'https://jeeadv.ac.in',
    tint: 'bg-[#f3f1ff]',
    badgeColor: 'bg-indigo-100 text-indigo-800 border-indigo-200',
    featured: true,
  },
];

// Days remaining from local midnight (computed client-side so static builds never go stale)
export function daysUntil(isoDate) {
  const [y, m, d] = isoDate.split('-').map(Number);
  const target = new Date(y, m - 1, d);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return Math.ceil((target.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
}

function toIcsDate(iso) {
  return iso.replace(/-/g, '');
}

function nextDayIcs(iso) {
  const [y, m, d] = iso.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d + 1));
  const yy = dt.getUTCFullYear();
  const mm = String(dt.getUTCMonth() + 1).padStart(2, '0');
  const dd = String(dt.getUTCDate()).padStart(2, '0');
  return `${yy}${mm}${dd}`;
}

const escapeIcs = (str) =>
  String(str ?? '')
    .replace(/\\/g, '\\\\')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,')
    .replace(/\r?\n/g, '\\n');

// RFC 5545 .ics calendar generator compatible with Google, Apple, and Outlook Calendar
export function buildIcsContent(events) {
  const stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z');
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//BM Classes Gurugram//2027 Exam Calendar//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'X-WR-CALNAME:BM Classes — 2027 Exam Calendar',
    'X-WR-TIMEZONE:Asia/Kolkata',
  ];

  for (const ev of events) {
    lines.push(
      'BEGIN:VEVENT',
      `UID:${ev.id}@bm-classes.com`,
      `DTSTAMP:${stamp}`,
      `DTSTART;VALUE=DATE:${toIcsDate(ev.dateStart)}`,
      `DTEND;VALUE=DATE:${nextDayIcs(ev.dateEnd || ev.dateStart)}`,
      `SUMMARY:${escapeIcs(`${ev.title} (${ev.status})`)}`,
      `DESCRIPTION:${escapeIcs(`${ev.summary} ${ev.details} Official: ${ev.officialUrl} — Curated by BM Classes, Gurugram.`)}`,
      `URL:${ev.officialUrl}`,
      'BEGIN:VALARM',
      'ACTION:DISPLAY',
      `DESCRIPTION:${escapeIcs(`${ev.shortTitle} starts in 7 days!`)}`,
      'TRIGGER:-P7D',
      'END:VALARM',
      'END:VEVENT'
    );
  }

  lines.push('END:VCALENDAR');
  return lines.join('\r\n');
}

export function downloadIcs(filename, events) {
  const content = buildIcsContent(events);
  const blob = new Blob([content], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
