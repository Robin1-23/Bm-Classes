import { GUIDES } from '@/data/guides';
import { CENTRES } from '@/data/siteContent';

export default function sitemap() {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.bm-classes.com';
  const lastModified = new Date('2026-12-20');

  return [
    { url: `${baseUrl}`, lastModified, changeFrequency: 'weekly', priority: 1.0 },
    ...[
      '/programs',
      '/why-us',
      '/results',
      '/faculty',
      '/contact',
      '/exam-calendar',
      '/guides',
      '/jee-coaching-gurgaon',
      '/neet-coaching-gurgaon',
      '/chemistry-classes-gurgaon',
    ].map((path) => ({
      url: `${baseUrl}${path}`,
      lastModified,
      changeFrequency: 'weekly',
      priority: 0.9,
    })),
    ...CENTRES.map((c) => ({
      url: `${baseUrl}/centres/${c.slug}`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.85,
    })),
    ...GUIDES.map((g) => ({
      url: `${baseUrl}/guides/${g.slug}`,
      lastModified: new Date(g.publishedAt),
      changeFrequency: 'monthly',
      priority: 0.8,
    })),
  ];
}
