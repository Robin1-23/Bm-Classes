'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Phone, MapPin } from 'lucide-react';
import WhatsAppIcon from '@/components/WhatsAppIcon';
import { CENTER_INFO } from '@/data/contentData';

const SLIDES = [
  {
    badge: '2027 Batches',
    badgeClass: 'bg-indigo-600 text-white',
    text: 'All subjects enrolling: JEE Main & Adv, NEET, 12th PCMB, Class 9 & 10',
    cta: 'View batches',
    href: '/#batches',
  },
  {
    badge: 'Free Demo',
    badgeClass: 'bg-emerald-600 text-white',
    text: 'Sit in on a real class + free 30-min diagnostic check with the HODs',
    cta: 'Book free slot',
    href: '/#book-demo',
  },
  {
    badge: '2027 Dates',
    badgeClass: 'bg-amber-500 text-slate-950',
    text: 'JEE Main starts 20 Jan · CBSE Boards 16 Feb · Download .ics calendar',
    cta: 'Exam calendar',
    href: '/exam-calendar',
  },
];

export default function AnnouncementBar({ hidden = false }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % SLIDES.length);
    }, 5200);
    return () => clearInterval(timer);
  }, [paused]);

  const slide = SLIDES[index];

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className={`max-w-7xl mx-auto mt-2 transition-all duration-300 pointer-events-auto ${
        hidden ? 'opacity-0 -translate-y-2 pointer-events-none h-0 overflow-hidden mt-0' : 'opacity-100 translate-y-0'
      }`}
    >
      <div className="rounded-full bg-[#fdf4e6] border border-amber-200/80 shadow-xs px-3.5 sm:px-5 py-1.5 flex items-center justify-between gap-3 text-xs">
        {/* Left: dots + rotating announcement */}
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="hidden sm:flex items-center gap-1 shrink-0" role="tablist" aria-label="Announcements">
            {SLIDES.map((s, i) => (
              <button
                key={s.badge}
                type="button"
                role="tab"
                aria-selected={i === index}
                aria-label={`Show announcement: ${s.badge}`}
                onClick={() => setIndex(i)}
                className={`h-1.5 rounded-full transition-all cursor-pointer ${
                  i === index ? 'w-4 bg-slate-900' : 'w-1.5 bg-slate-400/60 hover:bg-slate-600'
                }`}
              />
            ))}
          </div>

          <span className={`shrink-0 px-2 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider ${slide.badgeClass}`}>
            {slide.badge}
          </span>

          <p className="text-slate-800 font-semibold truncate">{slide.text}</p>

          <Link
            href={slide.href}
            className="shrink-0 inline-flex items-center gap-1 font-bold text-indigo-700 hover:text-indigo-900 underline-offset-2 hover:underline"
          >
            <span className="hidden xs:inline">{slide.cta}</span>
            <ArrowRight className="w-3 h-3" />
          </Link>
        </div>

        {/* Right: direct 3-centre contact links */}
        <div className="hidden lg:flex items-center gap-3 shrink-0 text-[11px] font-semibold text-slate-700">
          <Link href="/#location" className="inline-flex items-center gap-1 hover:text-slate-950 transition-colors">
            <MapPin className="w-3 h-3 text-indigo-600" />
            <span>3 Centres</span>
          </Link>
          <span className="text-slate-300">|</span>
          <a href={`tel:${CENTER_INFO.phoneRaw}`} className="inline-flex items-center gap-1 hover:text-slate-950 transition-colors">
            <Phone className="w-3 h-3 text-slate-600" />
            <span>{CENTER_INFO.phone}</span>
          </a>
          <a
            href={CENTER_INFO.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-emerald-700 hover:text-emerald-800 font-bold transition-colors"
          >
            <WhatsAppIcon className="w-3 h-3 text-[#25D366]" />
            <span>WhatsApp</span>
          </a>
        </div>
      </div>
    </div>
  );
}
