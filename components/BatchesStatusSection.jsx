'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Layers, ArrowRight, Phone, MapPin, Users } from 'lucide-react';
import SectionHeader from '@/components/ui/SectionHeader';
import ScrollReveal from '@/components/ScrollReveal';
import WhatsAppIcon from '@/components/WhatsAppIcon';
import { useModal } from '@/context/ModalContext';
import { BATCH_GROUPS, BATCH_BADGE_STYLES } from '@/data/batches';
import { CENTER_INFO } from '@/data/contentData';

const FILTERS = [
  { id: 'all', label: 'All centres' },
  ...BATCH_GROUPS.map((g) => ({ id: g.id, label: g.name })),
];

export default function BatchesStatusSection() {
  const { openRegister } = useModal();
  const [selected, setSelected] = useState('all');

  const visibleGroups = BATCH_GROUPS.filter((g) => selected === 'all' || g.id === selected);

  return (
    <section id="batches" className="bg-[#f5f7ff] text-slate-950 py-20 lg:py-28 border-b border-[#e3e8f5] scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <SectionHeader
          badgeIcon={Layers}
          badgeText="LIVE BATCH STATUS"
          title="Batches running right now."
          subtitle="We keep batches to 10–15 students and run only what our senior teachers can teach themselves. Pick your nearest centre."
          className="!mb-10"
        />

        {/* Centre Filter Pills */}
        <div className="flex gap-2 mb-10 overflow-x-auto no-scrollbar sm:justify-center pb-1">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setSelected(f.id)}
              className={`shrink-0 h-10 px-5 rounded-full text-sm font-semibold transition-colors cursor-pointer ${
                selected === f.id
                  ? 'bg-slate-950 text-white'
                  : 'bg-white text-slate-700 border border-slate-200 hover:border-slate-400'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Grouped Batch Cards */}
        <div className={`grid gap-5 ${visibleGroups.length === 1 ? 'max-w-3xl mx-auto' : 'md:grid-cols-2'}`}>
          {visibleGroups.map((group, gIdx) => (
            <ScrollReveal key={group.id} delay={70 * gIdx} direction="up" className="flex">
              <div className="w-full rounded-[28px] bg-white p-2 border border-slate-200/70 flex flex-col">
                <div className={`rounded-[22px] ${group.tint} px-5 sm:px-6 py-4 flex items-center justify-between gap-3`}>
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="w-10 h-10 rounded-2xl bg-white text-slate-900 flex items-center justify-center shrink-0">
                      <MapPin className="w-4 h-4 text-indigo-600" />
                    </span>
                    <div className="min-w-0">
                      <h3 className="font-heading font-bold text-xl tracking-[-0.02em] text-slate-950 leading-tight">
                        {group.name}
                      </h3>
                      <p className="text-xs font-semibold text-slate-600 truncate">{group.subtitle}</p>
                    </div>
                  </div>
                  <span className="shrink-0 text-xs font-bold px-3 py-1 rounded-full bg-white text-slate-700 border border-slate-200/70">
                    {group.batches.length} {group.batches.length === 1 ? 'batch' : 'batches'}
                  </span>
                </div>

                <ul className="divide-y divide-slate-200/70 px-3 sm:px-4 pt-2 pb-1 flex-1">
                  {group.batches.map((b) => {
                    const style = BATCH_BADGE_STYLES[b.status] || BATCH_BADGE_STYLES.Enrolling;
                    return (
                      <li key={b.id} className="py-4 flex flex-col sm:flex-row sm:items-center gap-3.5 justify-between">
                        <div className="flex items-start gap-3 min-w-0">
                          <Image
                            src={b.face}
                            alt={b.teacher}
                            width={80}
                            height={80}
                            className="w-10 h-10 rounded-full object-cover object-top ring-2 ring-white border border-slate-200/70 shrink-0 mt-0.5"
                          />
                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-2">
                              <p className="text-[15px] font-bold text-slate-950 leading-snug">{b.course}</p>
                              <span
                                className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${style.pill}`}
                              >
                                <span className={`w-1.5 h-1.5 rounded-full ${style.dot}`} />
                                {b.status}
                              </span>
                            </div>
                            <p className="text-xs font-semibold text-slate-600 mt-1">{b.teacher} · {b.schedule}</p>
                            <p className="inline-flex items-center gap-1 text-xs text-slate-500 mt-1">
                              <Users className="w-3 h-3" /> {b.seats}
                            </p>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => openRegister(`${b.course} (${group.name})`)}
                          className="shrink-0 w-fit inline-flex items-center gap-1.5 h-9 px-4 rounded-full bg-slate-950 hover:bg-indigo-600 text-white text-xs font-semibold transition-colors cursor-pointer"
                        >
                          <span>Ask seat</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Bottom quick action strip */}
        <ScrollReveal delay={180} direction="up">
          <div className="mt-8 rounded-[24px] bg-white border border-slate-200/70 px-5 sm:px-7 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-sm text-slate-700 font-semibold">
              Need exact weekday or weekend timings for your school schedule?
            </p>
            <div className="flex flex-wrap gap-2.5 shrink-0">
              <a
                href={`tel:${CENTER_INFO.phoneRaw}`}
                className="h-10 px-4 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-900 text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 transition-colors border border-slate-200"
              >
                <Phone className="w-3.5 h-3.5 text-indigo-600" />
                {CENTER_INFO.phone}
              </a>
              <a
                href={CENTER_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="h-10 px-4 rounded-full bg-[#25D366] hover:bg-[#1ebe5a] text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 transition-colors"
              >
                <WhatsAppIcon className="w-3.5 h-3.5" />
                Check seats on WhatsApp
              </a>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
