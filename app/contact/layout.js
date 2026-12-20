import { pageMetadata, breadcrumbJsonLd, JsonLd } from '@/data/seo';

export const metadata = pageMetadata({
  title: "Contact & 3 Centres: Sector 45, 46 & Malibu Towne",
  description: "Visit BM Classes in Gurugram: Sector 45 (near DPS), Malibu Towne (Sector 47), and Sector 46. Call +91 98998 18241 or book a free demo class.",
  path: '/contact',
});

export default function ContactLayout({ children }) {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd("Contact", '/contact')} />
      {children}
    </>
  );
}
