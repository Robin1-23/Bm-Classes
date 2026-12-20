import { pageMetadata, breadcrumbJsonLd, facultyJsonLd, videoListJsonLd, JsonLd } from '@/data/seo';

export const metadata = pageMetadata({
  title: 'Faculty: Ex-VMC Academic Head & Ex-FIITJEE Teachers',
  description:
    'Meet BM Sir (Chemistry, 20+ yrs, ex-VMC Gurgaon Academic Head), Konika Ma’am (Biology, 20 yrs) & Chumki Ma’am (Science, 22 yrs). They teach every class.',
  path: '/faculty',
});

export default function FacultyLayout({ children }) {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd('Faculty', '/faculty')} />
      <JsonLd data={facultyJsonLd()} />
      <JsonLd data={videoListJsonLd()} />
      {children}
    </>
  );
}
