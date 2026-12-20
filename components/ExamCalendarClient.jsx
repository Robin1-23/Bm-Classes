'use client';

import React, { useEffect, useState } from 'react';
import { Download, ExternalLink, CalendarDays, Info } from 'lucide-react';
import { EXAM_CATEGORIES, EXAM_EVENTS, daysUntil, downloadIcs } from '@/data/examCalendar';

export default function ExamCalendarClient() {
  const [category, setCategory] = useState('all');
  const [counts, setCounts] = useState({});

  useEffect(() => {
    const map = {};
    for (const ev of EXAM_EVENTS) {
      map[ev.id] = daysUntil(ev.dateStart);
    }
    setCounts(map);
  }, []);

  const visible = EXAM_EVENTS.filter((ev) => category === 'all' || ev.category === category);

  return (
    <section className="bg-[#f5f7ff] py-16 lg:py-24 border-b border-[#e3e8f5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Controls bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
          <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
            {EXAM_CATEGORIES.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => setCategory(c.id)}
                className={`shrink-0 h-10 px-5 rounded-full text-sm font-semibold transition-colors cursor-pointer ${
                  category === c.id
                    ? 'bg-slate-950 text-white'
                    : 'bg-white text-slate-700 border border-slate-200 hover:border-slate-400'
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() =>
              downloadIcs(
                category === 'all' ? 'bm-classes-2027-exam-calendar.ics' : `bm-classes-2027-${category}.ics`,
                visible
              )
            }
            className="shrink-0 w-fit h-11 px-5 rounded-full bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer shadow-sm"
          >
            <Download className="w-4 h-4" />
            Download {category === 'all' ? 'full 2027' : category.toUpperCase()} calendar (.ics)
          </button>
        </div>

        {/* Event Cards Grid */}
        <div className="grid md:grid-cols-2 gap-5">
          {visible.map((ev) => {
            const d = counts[ev.id];
            const countdownLabel =
              d === undefined ? '—' : d > 1 ? `${d} days left` : d === 1 ? 'Tomorrow' : d === 0 ? 'Today' : 'In progress / passed';

            return (
              <article
                key={ev.id}
                className="rounded-[28px] bg-white p-2 border border-slate-200/70 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_24px_45px_-28px_rgba(15,23,42,0.3)] flex"
              >
                <div className={`w-full rounded-[22px] ${ev.tint} p-6 sm:p-7 flex flex-col`}>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-white text-slate-800 border border-slate-200/70">
                        {ev.authority}
                      </span>
                      <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${ev.badgeColor}`}>
                        {ev.status}
                      </span>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-slate-900 bg-white px-3 py-1 rounded-full border border-slate-200/70">
                      <CalendarDays className="w-3.5 h-3.5 text-indigo-600" />
                      {countdownLabel}
                    </span>
                  </div>

                  <h2 className="font-heading font-extrabold text-2xl sm:text-[26px] tracking-[-0.025em] text-slate-950 mt-5 leading-tight">
                    {ev.title}
                  </h2>
                  <p className="text-sm font-bold text-indigo-700 mt-1.5">{ev.displayDate}</p>

                  <p className="text-[15px] text-slate-700 leading-relaxed mt-3">{ev.summary}</p>
                  <p className="text-sm text-slate-600 leading-relaxed mt-2">{ev.details}</p>

                  <div className="mt-auto pt-6 flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => downloadIcs(`${ev.id}.ics`, [ev])}
                      className="h-10 px-4 rounded-full bg-slate-950 hover:bg-indigo-600 text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5" />
                      Add to calendar (.ics)
                    </button>
                    <a
                      href={ev.officialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="h-10 px-4 rounded-full bg-white hover:bg-slate-50 text-slate-900 text-xs font-semibold inline-flex items-center gap-1.5 border border-slate-200 transition-colors"
                    >
                      Official site
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Disclaimer */}
        <div className="mt-10 rounded-[22px] bg-white border border-slate-200/70 p-5 sm:p-6 flex items-start gap-3">
          <Info className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5" />
          <p className="text-sm text-slate-600 leading-relaxed">
            <strong className="text-slate-900">How `.ics` works:</strong> Downloading adds all-day exam dates plus a 7-day reminder directly into Google Calendar, Apple Calendar, or Outlook. Entries marked <strong>Tentative</strong> (NEET UG &amp; CUET UG) reflect expected NTA windows—always verify final bulletins on the official portals above.
          </p>
        </div>
      </div>
    </section>
  );
}
