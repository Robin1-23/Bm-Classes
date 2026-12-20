import React from 'react';
import Link from 'next/link';
import { ArrowRight, BookOpen } from 'lucide-react';
import PageHeader from '@/components/ui/PageHeader';
import DemoBookingSection from '@/components/DemoBookingSection';
import { GUIDES } from '@/data/guides';
import { JsonLd, breadcrumbJsonLd, pageMetadata } from '@/data/seo';

export const metadata = pageMetadata({
  title: 'Parent & Student Guides: JEE, NEET & CBSE Boards 2027',
  description:
    'Honest Gurugram parent guides and 2027 exam strategies for JEE Main Chemistry, NEET Biology, and CBSE Class 12 Boards—written by senior BM Classes faculty.',
  path: '/guides',
});

export default function GuidesIndexPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd('Guides', '/guides')} />
      <PageHeader
        breadcrumb="Guides"
        badgeText="Parent & Student Guides"
        title="Honest exam guides"
        soft="for Gurgaon families."
        subtitle="Practical, no-hype advice on picking the right coaching, mastering Chemistry & Biology, and balancing CBSE Boards with 2027 entrances."
        tint="bg-[#f3f1ff]"
        facts={[
          { label: 'guides published', value: `${GUIDES.length}` },
          { label: '2027 dates', value: 'Verified' },
        ]}
        wide={{ label: 'Quick companion', value: 'Pair these with our 2027 Exam Calendar (.ics)', href: '/exam-calendar' }}
      />

      <section className="bg-[#f5f7ff] py-16 lg:py-24 border-b border-[#e3e8f5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid md:grid-cols-3 gap-6">
          {GUIDES.map((g) => (
            <Link
              key={g.slug}
              href={`/guides/${g.slug}`}
              className="group rounded-[28px] bg-white p-2 border border-slate-200/70 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_45px_-28px_rgba(15,23,42,0.3)] flex"
            >
              <article className={`w-full rounded-[22px] ${g.tint} p-6 sm:p-7 flex flex-col`}>
                <div className="flex items-center justify-between gap-2">
                  <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${g.badgeClass}`}>
                    {g.category}
                  </span>
                  <span className="text-xs font-semibold text-slate-600">{g.readTime}</span>
                </div>
                <h2 className="font-heading font-extrabold text-xl sm:text-2xl tracking-[-0.02em] text-slate-950 mt-5 leading-snug">
                  {g.title}
                </h2>
                <p className="text-sm text-slate-700 leading-relaxed mt-3">{g.excerpt}</p>
                <span className="mt-auto pt-6 inline-flex items-center gap-1.5 text-sm font-bold text-slate-950 group-hover:text-indigo-700 transition-colors">
                  <BookOpen className="w-4 h-4" />
                  Read guide
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                </span>
              </article>
            </Link>
          ))}
        </div>
      </section>

      <DemoBookingSection />
    </>
  );
}
