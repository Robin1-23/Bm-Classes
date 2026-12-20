'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { CalendarDays, ArrowRight, Download } from 'lucide-react';
import { EXAM_EVENTS, daysUntil, downloadIcs } from '@/data/examCalendar';

const FEATURED = EXAM_EVENTS.filter((e) => e.featured).slice(0, 4);

export default function ExamCountdownStrip() {
  // Compute countdowns on client so static HTML never displays stale days
  const [counts, setCounts] = useState({});

  useEffect(() => {
    const map = {};
    for (const ev of FEATURED) {
      map[ev.id] = daysUntil(ev.dateStart);
    }
    setCounts(map);
  }, []);

  return (
    <section className="bg-[#f5f7ff] border-b border-[#e3e8f5] py-10 sm:py-12" aria-label="2027 Exam Countdowns">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
          <div>
            <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.16em] text-indigo-700">
              <CalendarDays className="w-3.5 h-3.5" />
              2027 Exam Countdown
            </p>
            <h2 className="font-heading font-extrabold text-2xl sm:text-3xl tracking-[-0.03em] text-slate-950 mt-1">
              Key dates ahead. <span className="text-slate-400">Plan without panic.</span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => downloadIcs('bm-classes-2027-exam-calendar.ics', EXAM_EVENTS)}
              className="h-10 px-4 rounded-full bg-white border border-slate-200 hover:border-slate-400 text-slate-900 text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <Download className="w-3.5 h-3.5 text-indigo-600" />
              Save all (.ics)
            </button>
            <Link
              href="/exam-calendar"
              className="h-10 px-4 rounded-full bg-slate-950 hover:bg-indigo-600 text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 transition-colors"
            >
              Full exam calendar
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {FEATURED.map((ev) => {
            const d = counts[ev.id];
            const countdownLabel =
              d === undefined ? '—' : d > 1 ? `${d} days` : d === 1 ? 'Tomorrow' : d === 0 ? 'Today' : 'Started';

            return (
              <div
                key={ev.id}
                className="rounded-[24px] bg-white p-1.5 border border-slate-200/70 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_18px_36px_-24px_rgba(15,23,42,0.3)]"
              >
                <div className={`rounded-[18px] ${ev.tint} p-5 flex flex-col h-full`}>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-600">{ev.authority}</span>
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${ev.badgeColor}`}>
                      {ev.status}
                    </span>
                  </div>

                  <p className="font-heading font-extrabold text-3xl tracking-[-0.03em] text-slate-950 mt-3 leading-none">
                    {countdownLabel}
                  </p>
                  <h3 className="font-heading font-bold text-base text-slate-900 mt-2 leading-tight">
                    {ev.shortTitle}
                  </h3>
                  <div className="mt-auto pt-3 flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-slate-600">{ev.displayDate}</span>
                    <button
                      type="button"
                      onClick={() => downloadIcs(`${ev.id}.ics`, [ev])}
                      aria-label={`Download ${ev.shortTitle} .ics reminder`}
                      title="Add to calendar (.ics)"
                      className="w-8 h-8 rounded-full bg-white hover:bg-slate-950 hover:text-white text-slate-700 flex items-center justify-center transition-colors cursor-pointer shrink-0 border border-slate-200/70"
                    >
                      <Download className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
