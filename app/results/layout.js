import { pageMetadata, breadcrumbJsonLd, videoListJsonLd, JsonLd } from '@/data/seo';

export const metadata = pageMetadata({
  title: 'JEE Results & Student Video Reviews — Gurugram',
  description:
    'BM Classes student results: JEE Main 99+ percentile, JEE Advanced qualifiers, and 7 student video reviews. Rated 4.9★ on Google from 65 Gurugram reviews.',
  path: '/results',
});

export default function ResultsLayout({ children }) {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd('Results', '/results')} />
      <JsonLd data={videoListJsonLd()} />
      {children}
    </>
  );
}
