import React from 'react';
import Image from 'next/image';
import { CalendarRange, Phone } from 'lucide-react';
import SectionHeader from '@/components/ui/SectionHeader';
import ScrollReveal from '@/components/ScrollReveal';
import WhatsAppIcon from '@/components/WhatsAppIcon';
import { ACADEMIC_TIMELINE } from '@/data/batches';
import { CENTER_INFO } from '@/data/contentData';

export default function AcademicTimelineSection() {
  return (
    <section
      id="academic-year"
      className="bg-white text-slate-950 py-20 lg:py-28 border-b border-[#e3e8f5] scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <SectionHeader
          badgeIcon={CalendarRange}
          badgeText="ACADEMIC YEAR PLAN"
          title="Coaching that respects your school calendar."
          subtitle="Planned breaks for summer travel, September mid-terms, and Diwali—so boards and JEE/NEET never clash."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {ACADEMIC_TIMELINE.map((item, idx) => (
            <ScrollReveal key={item.period} delay={60 * idx} direction="up" className="flex">
              {item.dark ? (
                <article className="w-full rounded-[28px] bg-[#0b1020] text-white p-7 sm:p-8 flex flex-col">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold uppercase tracking-[0.14em] text-amber-300">{item.period}</span>
                    <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-white/10 text-white/80">
                      {item.tag}
                    </span>
                  </div>
                  <h3 className="font-heading font-bold text-2xl tracking-[-0.02em] mt-5">{item.title}</h3>
                  <p className="text-[15px] text-white/70 leading-relaxed mt-3">{item.desc}</p>
                </article>
              ) : (
                <article className="w-full rounded-[28px] bg-white p-2 border border-slate-200/70 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_45px_-28px_rgba(15,23,42,0.3)] flex">
                  <div className={`w-full rounded-[22px] ${item.tint} p-6 sm:p-7 flex flex-col`}>
                    <div className="flex items-center justify-between gap-2">
                      <span className={`text-xs font-bold uppercase tracking-[0.14em] ${item.accent}`}>
                        {item.period}
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-white text-slate-700 border border-slate-200/60">
                        {item.tag}
                      </span>
                    </div>
                    <h3 className="font-heading font-bold text-2xl tracking-[-0.02em] text-slate-950 mt-5">
                      {item.title}
                    </h3>
                    <p className="text-[15px] text-slate-700 leading-relaxed mt-3">{item.desc}</p>
                  </div>
                </article>
              )}
            </ScrollReveal>
          ))}
        </div>

        {/* Low-pressure 15-minute reassurance block */}
        <ScrollReveal delay={180} direction="up">
          <div className="mt-12 rounded-[32px] bg-[#0a0a0a] text-white p-7 sm:p-10 lg:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-2xl">
              <div className="flex items-center gap-3 mb-5">
                <div className="flex -space-x-2">
                  {['/bm_sir.jpg', '/konika_mam.jpg', '/chumki_mam.jpeg'].map((src) => (
                    <Image
                      key={src}
                      src={src}
                      alt=""
                      width={72}
                      height={72}
                      className="w-10 h-10 rounded-full object-cover object-top ring-2 ring-[#0a0a0a]"
                    />
                  ))}
                </div>
                <span className="text-xs font-bold uppercase tracking-[0.16em] text-amber-300">
                  No pushy sales calls
                </span>
              </div>

              <h3 className="font-heading font-extrabold text-3xl sm:text-4xl tracking-[-0.03em] leading-[1.08]">
                Confused which batch fits?
                <span className="block text-white/45">A 15-minute talk is usually enough.</span>
              </h3>
              <p className="text-white/70 mt-4 leading-relaxed max-w-xl">
                Speak directly with BM Sir, Konika Ma’am, or Chumki Ma’am. We’ll look at your child’s current preparation and honestly suggest the right batch—even if it’s just a single subject or a free demo first.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0">
              <a
                href={CENTER_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="h-12 px-6 rounded-full bg-[#25D366] hover:bg-[#1ebe5a] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
              >
                <WhatsAppIcon className="w-4 h-4" />
                Message on WhatsApp
              </a>
              <a
                href={`tel:${CENTER_INFO.phoneRaw}`}
                className="h-12 px-6 rounded-full bg-white hover:bg-amber-300 text-slate-950 text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
              >
                <Phone className="w-4 h-4" />
                Call {CENTER_INFO.phone}
              </a>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
