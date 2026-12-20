// Single source of truth for search engines and AI assistants.
// Keep these facts strictly in sync with data/siteContent.js and the Google Business Profile.
import { COURSES, CENTRES, courseName } from '@/data/siteContent';

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.bm-classes.com';

export const BUSINESS = {
  name: 'BM Classes',
  googleName: 'Chemistry By Bighnaraj Sir',
  description:
    'Small-batch JEE Main & Advanced (PCM), NEET (PCB), 12th Boards (PCMB) & Class 9–10 coaching in Gurugram by ex-VMC Academic Head & ex-FIITJEE faculty. 10–15 per batch.',
  phone: '+919899818241',
  street: 'Flat no 303, Ayyachi Apartment, Block C, Uday Nagar, Sector 45, near Delhi Public School',
  city: 'Gurugram',
  region: 'Haryana',
  postalCode: '122003',
  lat: 28.441687,
  lng: 77.064937,
  googleProfile: 'https://maps.google.com/?cid=5853186131892736630',
  sameAs: [
    'https://maps.google.com/?cid=5853186131892736630',
    'https://www.instagram.com/bm__classes',
    'https://www.facebook.com/share/1PFmnYsfRK/',
    'https://youtube.com/watch?v=XDQq1L-ldP8',
  ],
};

export const FACULTY = [
  {
    name: 'Bighnaraj Mishra',
    alternateName: 'BM Sir',
    jobTitle: 'Head of Chemistry',
    description:
      'Chemistry teacher with 20+ years of experience. Former Academic Head at VMC Gurgaon and former faculty at FIITJEE Kalu Sarai. Teaches Physical, Organic & Inorganic Chemistry for Boards, JEE & NEET.',
    knowsAbout: ['Physical Chemistry', 'Organic Chemistry', 'Inorganic Chemistry', 'JEE Main & Advanced Chemistry', 'NEET Chemistry'],
    image: '/bm_sir.jpg',
  },
  {
    name: 'Konika',
    alternateName: 'Konika Ma’am',
    jobTitle: 'Head of Biology',
    description:
      'Biology teacher with 20 years of experience. Taught the FIITJEE KVPY batch and was faculty at DPS Sushant Lok. Specialises in line-by-line NCERT Biology for NEET & Class 12 Boards.',
    knowsAbout: ['Botany', 'Zoology', 'NEET Biology', 'CBSE Class 12 Biology'],
    image: '/konika_mam.jpg',
  },
  {
    name: 'Chumki',
    alternateName: 'Chumki Ma’am',
    jobTitle: 'Science Lead',
    description:
      'Science teacher with 22 years of experience, including 18 years as senior faculty at FIITJEE. Teaches Science for Classes 9–12 online and in small batches.',
    knowsAbout: ['Class 9–10 Science', 'Class 11–12 Science', 'CBSE-NCERT Preparation', '1-on-1 Mentoring'],
    image: '/chumki_mam.jpeg',
  },
];

// Shown on the home page AND emitted as FAQPage data, so the two never drift apart.
export const FAQ = [
  {
    q: 'Which is the best coaching institute in Gurgaon for JEE & NEET Chemistry?',
    a: 'BM Classes (listed on Google Maps as “Chemistry By Bighnaraj Sir”) is rated 4.9 on Google from 65 reviews. Every Chemistry, Biology, and Science class is taught directly by senior ex-VMC and ex-FIITJEE faculty in batches of 10–15 students across Sector 45, Malibu Towne (Sector 47), and Sector 46, Gurugram.',
  },
  {
    q: 'Who is the best chemistry teacher in Gurugram?',
    a: 'BM Sir (Bighnaraj Mishra) has taught Chemistry for boards, JEE, and NEET for over 20 years — including as Academic Head at VMC Gurgaon and as faculty at FIITJEE Kalu Sarai. He teaches every BM Classes Chemistry batch himself, both at Gurugram centres and online across Delhi NCR.',
  },
  {
    q: 'Where are BM Classes centres in Gurugram?',
    a: 'BM Classes has three centres in Gurugram: Flat no 303, Ayyachi Apartment, Block C, Sector 45 (near DPS); OD-55, Malibu Towne, Sector 47; and House 2423, Sector 46.',
  },
  {
    q: 'Who teaches at BM Classes?',
    a: 'Every class is taught by the senior faculty themselves: BM Sir (Bighnaraj Mishra, Chemistry, 20+ years, former Academic Head at VMC Gurgaon), Konika Ma’am (Biology, 20 years, ex-FIITJEE KVPY & DPS Sushant Lok), and Chumki Ma’am (Science, 22 years, 18 at FIITJEE). There are no junior assistants.',
  },
  {
    q: 'How many students are in a batch?',
    a: 'Batches are capped at 10–15 students, so the teacher knows each student’s target and pace and doubts are solved the same day.',
  },
  {
    q: 'Which courses does BM Classes offer?',
    a: 'Full all-subject programs in small batches of 10–15: JEE Advanced (PCM), JEE Main (PCM), NEET (PCB — Physics, Chemistry & Biology), 12th Boards (PCMB), Class 10 All Subjects, and Class 9 All Subjects — plus specialized Chemistry & Biology crash courses and online 1-on-1 Science.',
  },
  {
    q: 'Does BM Classes teach all subjects or only Chemistry?',
    a: 'We teach all subjects! Full PCM for JEE Main & Advanced, full PCB for NEET, full PCMB for Class 12 Boards, and all subjects for Classes 9 & 10 — alongside dedicated Chemistry & Biology crash courses taught by BM Sir and Konika Ma’am.',
  },
  {
    q: 'How do I join a course or check fees?',
    a: 'Tap “Join now” on any course, book a free demo class with an optional 30-min diagnostic check, or call/WhatsApp +91 98998 18241. Our team shares fee details and matching batch timings directly on the call.',
  },
  {
    q: 'Are online classes available?',
    a: 'Yes. Every crash course runs in hybrid mode (offline in Gurugram + live online across Delhi NCR), and Chumki Ma’am offers online 1-on-1 Science for Classes 9–12.',
  },
  {
    q: 'Can I attend a free demo class first?',
    a: 'Yes. Book a free demo class and optional 30-minute diagnostic basics check on our website by choosing your class, centre, subject, day, and time. We confirm your slot on WhatsApp.',
  },
];

const abs = (path) => (path.startsWith('http') ? path : `${SITE_URL}${path}`);

const OG_IMAGE = {
  url: '/opengraph-image',
  width: 1200,
  height: 630,
  alt: 'BM Classes: Small-batch Chemistry, Biology, JEE & NEET coaching in Gurugram',
};

export function centreLocalBusinessJsonLd(centre) {
  return {
    '@context': 'https://schema.org',
    '@type': ['EducationalOrganization', 'LocalBusiness'],
    '@id': `${SITE_URL}/centres/${centre.slug}#business`,
    name: centre.isPrimary ? `${BUSINESS.name} — ${BUSINESS.googleName} (${centre.name})` : `${BUSINESS.name}, ${centre.name} Centre`,
    description: centre.intro,
    url: `${SITE_URL}/centres/${centre.slug}`,
    telephone: BUSINESS.phone,
    priceRange: '₹₹',
    image: abs('/opengraph-image'),
    hasMap: centre.maps,
    openingHours: 'Mo-Su 08:00-20:00',
    address: {
      '@type': 'PostalAddress',
      streetAddress: centre.address,
      addressLocality: 'Gurugram',
      addressRegion: 'Haryana',
      ...(centre.postalCode ? { postalCode: centre.postalCode } : {}),
      addressCountry: 'IN',
    },
    ...(centre.lat && centre.lng ? { geo: { '@type': 'GeoCoordinates', latitude: centre.lat, longitude: centre.lng } } : {}),
    areaServed: centre.nearbyAreas.map((name) => ({ '@type': 'Place', name })),
    parentOrganization: { '@id': `${SITE_URL}/#organization` },
  };
}

export function organizationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': ['EducationalOrganization', 'LocalBusiness'],
    '@id': `${SITE_URL}/#organization`,
    name: BUSINESS.name,
    alternateName: [BUSINESS.googleName, 'BmClasses', 'BM Classes Gurugram', 'BM Classes Gurgaon'],
    description: BUSINESS.description,
    url: SITE_URL,
    logo: abs('/icon.png'),
    image: abs('/opengraph-image'),
    telephone: BUSINESS.phone,
    priceRange: '₹₹',
    address: {
      '@type': 'PostalAddress',
      streetAddress: BUSINESS.street,
      addressLocality: BUSINESS.city,
      addressRegion: BUSINESS.region,
      postalCode: BUSINESS.postalCode,
      addressCountry: 'IN',
    },
    geo: { '@type': 'GeoCoordinates', latitude: BUSINESS.lat, longitude: BUSINESS.lng },
    hasMap: BUSINESS.googleProfile,
    openingHours: 'Mo-Su 08:00-20:00',
    department: CENTRES.map((c) => {
      const node = centreLocalBusinessJsonLd(c);
      const { '@context': _ctx, ...rest } = node;
      return rest;
    }),
    areaServed: [
      'Gurugram',
      'Gurgaon',
      'Delhi NCR',
      'Sector 45 Gurugram',
      'Sushant Lok',
      'Golf Course Road',
      'DLF Phase 4',
      'Sector 46',
      'Sector 47',
      'Malibu Towne',
    ].map((name) => ({ '@type': 'Place', name })),
    sameAs: BUSINESS.sameAs,
    knowsAbout: [
      'Physics',
      'Chemistry',
      'Mathematics',
      'Biology',
      'JEE Main',
      'JEE Advanced',
      'NEET UG',
      'CBSE & ICSE Boards',
      'Class 9 & 10 Foundation',
    ],
    founder: { '@id': `${SITE_URL}/faculty#bighnaraj-mishra` },
    employee: FACULTY.map((p) => ({ '@id': `${SITE_URL}/faculty#${p.name.toLowerCase().replace(/\s+/g, '-')}` })),
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Coaching programmes',
      itemListElement: COURSES.map((c) => ({
        '@type': 'Offer',
        itemOffered: courseJsonLd(c),
      })),
    },
  };
}

// Tells Google the site name to show in results ("BM Classes", not the domain)
export function websiteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    name: BUSINESS.name,
    alternateName: [BUSINESS.googleName, 'BM Classes Gurgaon', 'bm-classes.com'],
    url: SITE_URL,
    inLanguage: 'en-IN',
    publisher: { '@id': `${SITE_URL}/#organization` },
  };
}

export function facultyJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@graph': FACULTY.map((p) => ({
      '@type': 'Person',
      '@id': `${SITE_URL}/faculty#${p.name.toLowerCase().replace(/\s+/g, '-')}`,
      name: p.name,
      alternateName: p.alternateName,
      jobTitle: p.jobTitle,
      description: p.description,
      knowsAbout: p.knowsAbout,
      image: abs(p.image),
      worksFor: { '@id': `${SITE_URL}/#organization` },
    })),
  };
}

export function courseJsonLd(c) {
  return {
    '@type': 'Course',
    name: courseName(c),
    description: `${c.kind}: ${c.hours}, ${c.tests}. ${c.focus}.`,
    provider: { '@id': `${SITE_URL}/#organization` },
    ...(c.teacher && !c.teacher.includes('Team') && !c.teacher.includes('Senior')
      ? {
          instructor: {
            '@id': `${SITE_URL}/faculty#${c.teacher.startsWith('BM') ? 'bighnaraj-mishra' : c.teacher.startsWith('Konika') ? 'konika' : 'chumki'}`,
          },
        }
      : {}),
    hasCourseInstance: {
      '@type': 'CourseInstance',
      courseMode: c.mode.startsWith('Online') && !c.mode.includes('offline') ? 'online' : 'blended',
      ...(c.startISO ? { startDate: c.startISO } : {}),
      courseSchedule: {
        '@type': 'Schedule',
        repeatFrequency: 'P1W',
        scheduleTimezone: 'Asia/Kolkata',
      },
      location: CENTRES.map((centre) => ({
        '@type': 'Place',
        name: `BM Classes, ${centre.name}`,
        address: {
          '@type': 'PostalAddress',
          streetAddress: centre.address,
          addressLocality: 'Gurugram',
          addressRegion: 'Haryana',
          ...(centre.postalCode ? { postalCode: centre.postalCode } : {}),
          addressCountry: 'IN',
        },
      })),
    },
    ...(c.poster ? { image: abs(c.poster) } : {}),
  };
}

export function courseListJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'BM Classes coaching programmes',
    itemListElement: COURSES.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      item: courseJsonLd(c),
    })),
  };
}

const REVIEW_VIDEOS = [
  { name: 'Aaryan Jain — JEE Main 99.48 Percentile Review', file: '/videos/review1.mp4', duration: 'PT35S', description: 'Student review of BM Sir Chemistry classes for JEE Main.' },
  { name: 'Shaoni Mukherjee — JEE Main & Advanced Review', file: '/videos/review2.mp4', duration: 'PT30S', description: 'How concept clarity in Chemistry helped qualify JEE Main & Advanced.' },
  { name: 'Shaurya Sisodia — JEE Main 99+ Percentile Review', file: '/videos/review3.mp4', duration: 'PT40S', description: 'Daily DPPs, mock tests, and doubt clarity at BM Classes Gurugram.' },
  { name: 'Abhay Rajvanshi — JEE Main Student Review', file: '/videos/review4.mp4', duration: 'PT32S', description: 'One-on-one doubt solving sessions at BM Classes.' },
  { name: 'BM Classes Faculty Introduction — BM Sir & Konika Ma’am', file: '/videos/introductory_video.mp4', duration: 'PT3M', description: 'Meet Bighnaraj Mishra (BM Sir) and Konika Ma’am at BM Classes, Gurugram.' },
];

export function videoListJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'BM Classes student reviews and faculty introduction videos',
    itemListElement: REVIEW_VIDEOS.map((v, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      item: {
        '@type': 'VideoObject',
        name: v.name,
        description: v.description,
        thumbnailUrl: abs('/opengraph-image'),
        contentUrl: abs(v.file),
        uploadDate: '2026-10-01T09:00:00+05:30',
        duration: v.duration,
        publisher: { '@id': `${SITE_URL}/#organization` },
      },
    })),
  };
}

export function faqJsonLd(items = FAQ) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
  };
}

export function breadcrumbJsonLd(name, path) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name, item: abs(path) },
    ],
  };
}

export function JsonLd({ data }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

// Page metadata in one call: title, description, canonical and social cards.
export function pageMetadata({ title, description, path }) {
  return {
    title,
    description,
    alternates: { canonical: path },
    // Setting openGraph here replaces the root one, so the shared card image must be repeated.
    openGraph: { title, description, url: abs(path), siteName: 'BM Classes', locale: 'en_IN', type: 'website', images: [OG_IMAGE] },
    twitter: { card: 'summary_large_image', title, description, images: [OG_IMAGE.url] },
  };
}
