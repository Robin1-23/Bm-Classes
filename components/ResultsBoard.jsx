'use client';

import React, { useState } from 'react';
import { Trophy, Play, X, Sparkles } from 'lucide-react';
import SectionHeader from '@/components/ui/SectionHeader';
import { SITE_CONTENT } from '@/data/siteContent';
import {
  JEE_MAIN_2024,
  JEE_ADVANCED_RANKS,
  JEE_MAIN_2022,
  TOP_RESULT_CARDS,
  RESULTS_ATTRIBUTION,
} from '@/data/results';

const TINTS = ['bg-[#f3f1ff]', 'bg-[#eef7ea]', 'bg-[#fdf4e6]', 'bg-[#eef4ff]', 'bg-[#fbf0ee]'];

const TABS = [
  { id: '2024', label: 'JEE Main 2024', count: JEE_MAIN_2024.length },
  { id: 'adv', label: 'JEE Advanced', count: JEE_ADVANCED_RANKS.length },
  { id: '2022', label: 'JEE Main 2022', count: JEE_MAIN_2022.length },
  { id: 'videos', label: 'Video Reviews', count: SITE_CONTENT.results.length },
];

const initials = (name) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join('');

function RankCard({ item, idx, accent = false }) {
  return (
    <article
      className={`group relative overflow-hidden rounded-[24px] p-5 sm:p-6 min-h-[175px] flex flex-col border transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_22px_40px_-24px_rgba(15,23,42,0.32)] ${
        accent
          ? 'bg-indigo-600 text-white border-indigo-600'
          : `${TINTS[idx % TINTS.length]} text-slate-950 border-slate-200/70`
      }`}
    >
      <span
        aria-hidden="true"
        className={`absolute -right-2 -bottom-6 font-heading font-extrabold text-[88px] sm:text-[100px] leading-none tracking-[-0.06em] select-none transition-transform duration-500 group-hover:-rotate-6 ${
          accent ? 'text-white/12' : 'text-slate-900/[0.06]'
        }`}
      >
        {initials(item.name)}
      </span>

      <div className="relative flex flex-wrap items-center justify-between gap-2">
        <span className={`text-[11px] font-bold uppercase tracking-wider ${accent ? 'text-indigo-100' : 'text-slate-600'}`}>
          {[item.exam, item.year].filter(Boolean).join(' · ')}
        </span>
        {item.board && (
          <span
            className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
              accent ? 'bg-white/20 text-white' : 'bg-white text-emerald-700 border border-emerald-200/70'
            }`}
          >
            {item.board}
          </span>
        )}
        {!item.board && item.cohort && (
          <span
            className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
              accent ? 'bg-white/20 text-white' : 'bg-white text-slate-600 border border-slate-200/70'
            }`}
          >
            {item.cohort}
          </span>
        )}
      </div>

      <p className="relative font-heading font-extrabold text-3xl sm:text-4xl tracking-[-0.03em] leading-none mt-3.5">
        {item.score}
        {item.unit && (
          <span className={`text-base sm:text-lg font-bold ml-1 ${accent ? 'text-indigo-200' : 'text-slate-500'}`}>
            {item.unit}
          </span>
        )}
      </p>

      <p className={`relative mt-auto pt-4 text-sm sm:text-[15px] font-bold ${accent ? 'text-white' : 'text-slate-900'}`}>
        {item.name}
      </p>
    </article>
  );
}

export default function ResultsBoard() {
  const { results } = SITE_CONTENT;
  const [tab, setTab] = useState('2024');
  const [video, setVideo] = useState(null);

  const activeList = tab === '2024' ? JEE_MAIN_2024 : tab === 'adv' ? JEE_ADVANCED_RANKS : JEE_MAIN_2022;

  return (
    <section id="toppers" className="bg-white py-20 lg:py-28 border-b border-[#e3e8f5] scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <SectionHeader
          badgeIcon={Trophy}
          badgeText="VERIFIED RESULTS WALL"
          title="Real names. Real ranks. Real scores."
          subtitle="Two 100.00 percentile scorers in JEE Main 2024, top JEE Advanced AIRs, and 20+ students above 99 percentile."
          className="!mb-10"
        />

        {/* 4 Highlight Stat Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {TOP_RESULT_CARDS.map((c) => (
            <div key={c.label} className={`rounded-[26px] border p-6 flex flex-col min-h-[168px] ${c.theme}`}>
              <p className={`text-xs font-bold uppercase tracking-[0.14em] ${c.subColor}`}>{c.label}</p>
              <p className="font-heading font-extrabold text-4xl sm:text-[42px] tracking-[-0.035em] leading-none mt-2.5">
                {c.value}
              </p>
              <p className={`text-xs font-semibold mt-1.5 ${c.subColor}`}>{c.sub}</p>
              <div className="mt-auto pt-4 flex flex-col gap-1">
                <p className="text-sm font-bold leading-snug">{c.names}</p>
                <span className={`w-fit px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${c.pillColor}`}>
                  {c.extra}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Category Filter Tabs */}
        <div className="flex gap-2 mb-8 overflow-x-auto no-scrollbar sm:justify-center pb-1">
          {TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`shrink-0 h-11 px-5 rounded-full text-sm font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer ${
                tab === t.id
                  ? 'bg-slate-950 text-white'
                  : 'bg-white text-slate-700 border border-slate-200 hover:border-slate-400'
              }`}
            >
              <span>{t.label}</span>
              <span
                className={`text-xs px-2 py-0.5 rounded-full font-bold ${
                  tab === t.id ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-600'
                }`}
              >
                {t.count}
              </span>
            </button>
          ))}
        </div>

        {/* Active Grid */}
        {tab === 'videos' ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {results.map((r, idx) => (
              <button
                key={r.id}
                onClick={() => setVideo(r)}
                className={`group relative overflow-hidden text-left rounded-[28px] p-5 sm:p-6 min-h-[240px] flex flex-col transition-all duration-300 cursor-pointer hover:-translate-y-1 hover:shadow-[0_28px_50px_-28px_rgba(15,23,42,0.4)] ${
                  idx === 0 ? 'bg-indigo-600 text-white' : `${TINTS[idx % TINTS.length]} text-slate-900`
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`absolute -right-3 -bottom-8 font-heading font-extrabold text-[110px] leading-none tracking-[-0.06em] select-none transition-transform duration-500 group-hover:-rotate-6 ${
                    idx === 0 ? 'text-white/15' : 'text-slate-900/[0.07]'
                  }`}
                >
                  {initials(r.name)}
                </span>
                <p className={`relative text-xs font-semibold ${idx === 0 ? 'text-indigo-100' : 'text-slate-600'}`}>
                  {r.exam}
                </p>
                <p className="relative font-heading font-extrabold text-2xl sm:text-3xl leading-[1.08] tracking-[-0.03em] mt-3">
                  {r.result}
                </p>
                <div className="relative mt-auto pt-6">
                  <p className="text-sm font-bold">{r.name}</p>
                  <span className="inline-flex items-center gap-2 mt-3 text-xs font-semibold uppercase tracking-wide">
                    <span
                      className={`w-9 h-9 rounded-full flex items-center justify-center transition-transform group-hover:scale-110 ${
                        idx === 0 ? 'bg-white text-indigo-700' : 'bg-slate-950 text-white'
                      }`}
                    >
                      <Play className={`w-3 h-3 ml-0.5 ${idx === 0 ? 'fill-indigo-700' : 'fill-white'}`} />
                    </span>
                    Watch
                  </span>
                </div>
              </button>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {activeList.map((item, idx) => (
              <RankCard key={item.id} item={item} idx={idx} accent={Boolean(item.featured)} />
            ))}

            {/* "And many more…" closing card */}
            <div className="rounded-[24px] bg-[#0b1020] text-white p-6 min-h-[175px] flex flex-col justify-between">
              <Sparkles className="w-6 h-6 text-amber-300" />
              <div>
                <p className="font-heading font-extrabold text-2xl tracking-[-0.02em]">And many more…</p>
                <p className="text-xs text-white/65 mt-1.5 leading-relaxed">
                  Consistent 99+ percentile &amp; top Board performers year after year.
                </p>
              </div>
            </div>
          </div>
        )}

        <p className="text-center text-xs sm:text-sm font-semibold text-slate-500 mt-8">{RESULTS_ATTRIBUTION}</p>
      </div>

      {video && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setVideo(null)}
          role="dialog"
          aria-label={`${video.name} video review`}
        >
          <div className="relative w-full max-w-sm" onClick={(e) => e.stopPropagation()}>
            <button
              onClick={() => setVideo(null)}
              aria-label="Close video"
              className="absolute -top-12 right-0 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <video src={video.video} controls autoPlay playsInline className="w-full max-h-[80vh] rounded-2xl bg-black" />
            <p className="text-white text-sm font-semibold mt-3">
              {video.name} · {video.result}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
