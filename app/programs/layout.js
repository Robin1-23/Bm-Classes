import { pageMetadata, breadcrumbJsonLd, JsonLd, courseListJsonLd } from '@/data/seo';

export const metadata = pageMetadata({
  title: "Courses 2027: JEE, NEET, 12th PCMB, Class 9 & 10 (All Subjects)",
  description: "All-subject small-batch courses for JEE Advanced (PCM), JEE Main (PCM), NEET (PCB), 12th Boards (PCMB), Class 9 & 10, plus crash courses in Gurugram & online.",
  path: '/programs',
});

export default function ProgramsLayout({ children }) {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd("Programs", '/programs')} />
      <JsonLd data={courseListJsonLd()} />
      {children}
    </>
  );
}
