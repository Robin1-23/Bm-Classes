import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, CheckCircle2, ChevronDown, CalendarDays } from 'lucide-react';
import DemoBookingSection from '@/components/DemoBookingSection';
import { GUIDES } from '@/data/guides';
import { SITE_URL, JsonLd, breadcrumbJsonLd, faqJsonLd, pageMetadata } from '@/data/seo';

export function generateStaticParams() {
  return GUIDES.map((g) => ({ slug: g.slug }));
}

export function generateMetadata({ params }) {
  const guide = GUIDES.find((g) => g.slug === params.slug);
  if (!guide) return {};
  return pageMetadata({
    title: guide.shortTitle,
    description: guide.metaDescription,
    path: `/guides/${guide.slug}`,
  });
}

export default function GuideArticlePage({ params }) {
  const guide = GUIDES.find((g) => g.slug === params.slug);
  if (!guide) notFound();

  const others = GUIDES.filter((g) => g.slug !== guide.slug);

  const articleLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: guide.title,
    description: guide.metaDescription,
    datePublished: guide.publishedAt,
    dateModified: guide.publishedAt,
    mainEntityOfPage: `${SITE_URL}/guides/${guide.slug}`,
    author: { '@id': `${SITE_URL}/faculty#bighnaraj-mishra` },
    publisher: { '@id': `${SITE_URL}/#organization` },
  };

  return (
    <>
      <JsonLd data={breadcrumbJsonLd(guide.shortTitle, `/guides/${guide.slug}`)} />
      <JsonLd data={articleLd} />
      <JsonLd data={faqJsonLd(guide.faq)} />

      <article className="bg-white pt-32 sm:pt-36 pb-16 lg:pb-24 border-b border-[#e3e8f5]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <Link
            href="/guides"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 hover:text-slate-950 mb-6"
          >
            <ArrowLeft className="w-4 h-4" /> All guides
          </Link>

          <div className="flex flex-wrap items-center gap-2.5 mb-4">
            <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold border ${guide.badgeClass}`}>
              {guide.category}
            </span>
            <span className="text-xs font-semibold text-slate-500">{guide.readTime}</span>
            <span className="text-slate-300">·</span>
            <span className="text-xs font-semibold text-slate-500">Updated Dec 2026</span>
          </div>

          <h1 className="font-heading font-extrabold text-3xl sm:text-5xl tracking-[-0.03em] leading-[1.08] text-slate-950">
            {guide.title}
          </h1>
          <p className="text-lg text-slate-600 leading-relaxed mt-5">{guide.excerpt}</p>

          {/* Key Takeaways */}
          <div className={`mt-8 rounded-[28px] ${guide.tint} p-6 sm:p-8 border border-slate-200/70`}>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-indigo-700 mb-4">Key Takeaways</p>
            <ul className="space-y-3">
              {guide.takeaways.map((t) => (
                <li key={t} className="flex items-start gap-2.5 text-[15px] font-semibold text-slate-800 leading-snug">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Article Sections */}
          <div className="mt-10 space-y-9">
            {guide.sections.map((s) => (
              <section key={s.heading}>
                <h2 className="font-heading font-extrabold text-2xl tracking-[-0.02em] text-slate-950">
                  {s.heading}
                </h2>
                {s.body.map((p) => (
                  <p key={p.slice(0, 24)} className="text-[16px] text-slate-700 leading-relaxed mt-3">
                    {p}
                  </p>
                ))}
              </section>
            ))}
          </div>

          {/* Helpful companion links */}
          <div className="mt-10 rounded-[24px] bg-[#0a0a0a] text-white p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-amber-300">Next step</p>
              <p className="font-heading font-bold text-xl mt-1">Track every 2027 exam date with .ics reminders.</p>
            </div>
            <Link
              href="/exam-calendar"
              className="shrink-0 w-fit h-11 px-5 rounded-full bg-white text-slate-950 hover:bg-amber-300 text-sm font-semibold inline-flex items-center gap-1.5 transition-colors"
            >
              <CalendarDays className="w-4 h-4" />
              Exam Calendar
            </Link>
          </div>

          {/* Article FAQ */}
          <div className="mt-12">
            <h2 className="font-heading font-extrabold text-2xl tracking-[-0.02em] text-slate-950">Quick questions</h2>
            <div className="mt-5 space-y-3">
              {guide.faq.map(({ q, a }) => (
                <details key={q} open className="group rounded-[22px] bg-[#f5f7ff] px-5 py-4 border border-[#e3e8f5]">
                  <summary className="flex items-center justify-between gap-4 cursor-pointer list-none font-semibold text-slate-950">
                    <h3>{q}</h3>
                    <ChevronDown className="w-5 h-5 shrink-0 text-slate-500 transition-transform group-open:rotate-180" />
                  </summary>
                  <p className="text-slate-600 leading-relaxed mt-3 text-[15px]">{a}</p>
                </details>
              ))}
            </div>
          </div>

          {/* Related guides */}
          <div className="mt-12 pt-10 border-t border-slate-200/70">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-slate-500 mb-4">More guides</p>
            <div className="grid sm:grid-cols-2 gap-4">
              {others.map((o) => (
                <Link
                  key={o.slug}
                  href={`/guides/${o.slug}`}
                  className="rounded-[24px] bg-white p-1.5 border border-slate-200/70 hover:border-slate-400 transition-colors"
                >
                  <span className={`block rounded-[18px] ${o.tint} p-5`}>
                    <span className="text-xs font-bold text-slate-600">{o.category} · {o.readTime}</span>
                    <span className="block font-heading font-bold text-lg text-slate-950 mt-1.5 leading-snug">
                      {o.shortTitle}
                    </span>
                    <span className="inline-flex items-center gap-1 text-sm font-semibold text-indigo-700 mt-3">
                      Read <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </article>

      <DemoBookingSection />
    </>
  );
}
