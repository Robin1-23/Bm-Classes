import React from 'react';
import Link from 'next/link';
import { BookOpen, ArrowRight } from 'lucide-react';
import SectionHeader from '@/components/ui/SectionHeader';
import ScrollReveal from '@/components/ScrollReveal';
import { GUIDES } from '@/data/guides';

export default function GuidesPreviewSection() {
  return (
    <section className="bg-[#f5f7ff] text-slate-950 py-20 lg:py-24 border-b border-[#e3e8f5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <SectionHeader
            badgeIcon={BookOpen}
            badgeText="PARENT & STUDENT GUIDES"
            title="Clear guidance before you decide."
            subtitle="Practical reads for Gurugram parents navigating JEE, NEET, and CBSE Class 12 Boards."
            className="!text-left !mx-0 !mb-0 max-w-2xl"
          />
          <Link
            href="/guides"
            className="shrink-0 w-fit h-11 px-5 rounded-full bg-slate-950 hover:bg-indigo-600 text-white text-sm font-semibold inline-flex items-center gap-1.5 transition-colors"
          >
            All guides <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          {GUIDES.map((g, idx) => (
            <ScrollReveal key={g.slug} delay={70 * idx} direction="up" className="flex">
              <Link
                href={`/guides/${g.slug}`}
                className="group w-full rounded-[28px] bg-white p-2 border border-slate-200/70 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_45px_-28px_rgba(15,23,42,0.3)] flex"
              >
                <article className={`w-full rounded-[22px] ${g.tint} p-6 flex flex-col`}>
                  <div className="flex items-center justify-between gap-2">
                    <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${g.badgeClass}`}>
                      {g.category}
                    </span>
                    <span className="text-xs font-semibold text-slate-600">{g.readTime}</span>
                  </div>
                  <h3 className="font-heading font-bold text-xl tracking-[-0.015em] text-slate-950 mt-4 leading-snug">
                    {g.title}
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed mt-2.5">{g.excerpt}</p>
                  <span className="mt-auto pt-5 inline-flex items-center gap-1.5 text-sm font-bold text-slate-950 group-hover:text-indigo-700">
                    Read guide <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </article>
              </Link>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
