import { pageMetadata, breadcrumbJsonLd, JsonLd } from '@/data/seo';

export const metadata = pageMetadata({
  title: "Why Small-Batch JEE & NEET Coaching Works",
  description: "Why batches of 10–15 taught by ex-VMC & ex-FIITJEE faculty beat large coaching halls: weekly check-ups, same-day doubts, and school-safe breaks.",
  path: '/why-us',
});

export default function WhyUsLayout({ children }) {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd("Why us", '/why-us')} />
      {children}
    </>
  );
}
