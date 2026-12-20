
import { CENTRES } from '@/data/siteContent';

export const CENTER_INFO = {
  name: 'BM CLASSES',
  tagline: 'Learn Today, Lead Tomorrow',
  mainLocation: 'Gurgaon, Haryana',
  phone: '+91 98998 18241',
  phoneRaw: '+919899818241',
  additionalPhones: [
    { label: 'Primary Contact', number: '+91 98998 18241', raw: '+919899818241' },
    { label: 'Admissions Desk', number: '+91 99994 95938', raw: '+919999495938' },
    { label: 'Counseling Cell', number: '+91 96256 84092', raw: '+919625684092' },
  ],
  whatsappRegistration: '+91 98998 18241',
  whatsappUrl: 'https://wa.me/919899818241?text=Hi%20BM%20CLASSES%2C%20I%20would%20like%20to%20know%20more%20about%20your%20coaching%20programs.',
  email: 'info@bm-classes.com',
  instagram: '@bm__classes',
  instagramUrl: 'https://www.instagram.com/bm__classes',
  hours: 'Mon - Sun: 8:00 AM - 8:00 PM',
  rating: '4.9/5',
  reviewsCount: '65 Google reviews',
  // Google Business Profile ("Chemistry By Bighnaraj Sir"). Update rating/count as reviews grow.
  googleRating: '4.9',
  googleReviewCount: '65',
  googleReviewsUrl: 'https://maps.google.com/?cid=5853186131892736630',
  googleWriteReviewUrl: 'https://maps.google.com/?cid=5853186131892736630',
  googleMapsUrl: 'https://maps.google.com/?cid=5853186131892736630',
  
  centres: CENTRES.map((c) => ({
    id: c.id,
    name: c.name === 'Sector 45' ? 'Chemistry By Bighnaraj Sir' : `BM Classes, ${c.name}`,
    address: c.address,
    tag: c.label,
    landmark: c.short,
  })),
};

export const MENTORS_DATA = [
  {
    id: 'bm-sir',
    initials: 'BM',
    image: '/bm_sir.jpg',
    name: 'Bighnaraj Mishra (BM Sir)',
    role: 'HOD Chemistry',
    exp: '20+ years',
    subject: 'Physical, Organic & Inorganic',
    badgeBg: 'bg-cyan-400 text-slate-950',
    highlights: ['Former Academic Head, VMC Gurgaon', 'Former faculty, FIITJEE Kalu Sarai', 'Mentored 100%ile & AIR 198, 285, 300'],
    tagline: 'Master Organic chemistry via electron push mechanisms. Zero memorization.',
    approach: 'Teaches organic chemistry through reaction mechanisms, so you understand why a reaction happens instead of memorising it.',
  },
  {
    id: 'konika-maam',
    initials: 'KM',
    image: '/konika_mam.jpg',
    name: 'Konika Ma\'am',
    role: 'Head of Biology',
    exp: '20 years',
    subject: 'NEET Botany, Zoology & Boards',
    badgeBg: 'bg-emerald-400 text-slate-950',
    highlights: ['Taught the FIITJEE KVPY batch', 'Former faculty, DPS Sushant Lok', 'NEET Botany specialist (350+ scorers)'],
    tagline: 'Interactive digital board classes for line-by-line NCERT mastery.',
    approach: 'Takes NCERT Biology line by line on an interactive digital board, so no diagram or detail slips past you.',
  },
  {
    id: 'chumki-maam',
    initials: 'CM',
    image: '/chumki_mam.jpeg',
    name: 'Chumki Ma\'am',
    role: 'Science Lead',
    exp: '22 years',
    subject: 'Science · Classes 9–12 · Online',
    badgeBg: 'bg-pink-400 text-slate-950',
    highlights: [
      '18 years as senior faculty, FIITJEE',
      '2 years at NIIT e-Gurucool',
      '2 years at PMT Oasis',
    ],
    tagline: 'Online Science classes for Classes 9–12, 1-on-1 or in small groups.',
    approach: 'Teaches Science online for Classes 9 to 12, one-on-one or in small groups, at the pace each student needs.',
  },
];

