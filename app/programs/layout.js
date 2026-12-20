import { pageMetadata, breadcrumbJsonLd, JsonLd, courseListJsonLd } from '@/data/seo';

export const metadata = pageMetadata({
  title: "Courses 2027: Boards, JEE Main, NEET & Class 10",
  description: "2027 crash courses for 12th Board Chemistry & Biology, JEE Main & NEET Chemistry, Class 10 Science & Maths, and 1-on-1 Science in Gurugram & online.",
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
