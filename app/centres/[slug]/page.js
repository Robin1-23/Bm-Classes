import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { MapPin, Phone, Navigation, Clock, Users, ArrowRight, ChevronDown } from 'lucide-react';
import PageHeader from '@/components/ui/PageHeader';
import DemoBookingSection from '@/components/DemoBookingSection';
import WhatsAppIcon from '@/components/WhatsAppIcon';
import { CENTRES } from '@/data/siteContent';
import { BATCH_GROUPS, BATCH_BADGE_STYLES } from '@/data/batches';
import { CENTER_INFO } from '@/data/contentData';
import { JsonLd, breadcrumbJsonLd, centreLocalBusinessJsonLd, faqJsonLd, pageMetadata } from '@/data/seo';

export function generateStaticParams() {
  return CENTRES.map((c) => ({ slug: c.slug }));
}

export function generateMetadata({ params }) {
  const centre = CENTRES.find((c) => c.slug === params.slug);
  if (!centre) return {};
  return pageMetadata({
    title: `BM Classes ${centre.name}, Gurugram — JEE, NEET & Chemistry Centre`,
    description: `Small-batch Chemistry, Biology, JEE & NEET coaching at BM Classes ${centre.name}, Gurugram (${centre.short}). 10–15 per batch, 4.9★ Google. Book a free demo.`,
    path: `/centres/${centre.slug}`,
  });
}

export default function CentreDetailPage({ params }) {
  const centre = CENTRES.find((c) => c.slug === params.slug);
  if (!centre) notFound();

  const group = BATCH_GROUPS.find((g) => g.id === centre.id);
  const others = CENTRES.filter((c) => c.slug !== centre.slug);
  const waHref = `https://wa.me/919899818241?text=${encodeURIComponent(
    `Hi BM Classes, I’d like to visit your ${centre.name} centre in Gurugram. When can I come for a demo?`
  )}`;

  return (
    <>
      <JsonLd data={breadcrumbJsonLd(`${centre.name} Centre`, `/centres/${centre.slug}`)} />
      <JsonLd data={centreLocalBusinessJsonLd(centre)} />
      <JsonLd data={faqJsonLd(centre.faq)} />

      <PageHeader
        breadcrumb={centre.name}
        badgeText={`Gurugram Centre · ${centre.label}`}
        title={`BM Classes ${centre.name},`}
        soft="Gurugram."
        subtitle={centre.intro}
        tint={centre.tint}
        facts={[
          { label: 'students per batch', value: '10–15' },
          { label: 'Google rating', value: `${CENTER_INFO.googleRating} ★` },
        ]}
        wide={{ label: centre.landmark, value: centre.hours }}
      />

      {/* Map + Centre Details */}
      <section className="bg-white py-16 lg:py-24 border-b border-[#e3e8f5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-5 flex flex-col gap-5">
            <div className="rounded-[28px] bg-[#f5f7ff] border border-[#e3e8f5] p-6 sm:p-8 flex-1">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-indigo-700">Visit this centre</p>
              <h2 className="font-heading font-extrabold text-2xl sm:text-3xl tracking-[-0.025em] text-slate-950 mt-2">
                {centre.name} Address &amp; Timings
              </h2>

              <dl className="mt-6 space-y-4 text-sm text-slate-700">
                <div className="flex gap-3">
                  <MapPin className="w-4 h-4 text-indigo-600 shrink-0 mt-1" />
                  <div>
                    <dt className="font-bold text-slate-950">Full address</dt>
                    <dd className="mt-0.5 leading-relaxed">{centre.address}</dd>
                  </div>
                </div>
                <div className="flex gap-3">
                  <Clock className="w-4 h-4 text-indigo-600 shrink-0 mt-1" />
                  <div>
                    <dt className="font-bold text-slate-950">Hours</dt>
                    <dd className="mt-0.5">{centre.hours}</dd>
                  </div>
                </div>
                <div className="flex gap-3">
                  <Navigation className="w-4 h-4 text-indigo-600 shrink-0 mt-1" />
                  <div>
                    <dt className="font-bold text-slate-950">How to reach</dt>
                    <dd className="mt-0.5 leading-relaxed">{centre.directions}</dd>
                  </div>
                </div>
              </dl>

              <div className="flex flex-wrap gap-2 mt-6">
                {centre.nearbyAreas.map((area) => (
                  <span
                    key={area}
                    className="px-3 py-1 rounded-full bg-white border border-slate-200 text-xs font-semibold text-slate-700"
                  >
                    {area}
                  </span>
                ))}
              </div>

              <div className="grid sm:grid-cols-3 gap-2.5 mt-7">
                <a
                  href={centre.maps}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-11 rounded-full bg-indigo-600 hover:bg-indigo-700 text-white text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-1.5 transition-colors"
                >
                  <Navigation className="w-4 h-4" /> Directions
                </a>
                <a
                  href={`tel:${CENTER_INFO.phoneRaw}`}
                  className="h-11 rounded-full bg-slate-950 hover:bg-slate-800 text-white text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-1.5 transition-colors"
                >
                  <Phone className="w-4 h-4" /> Call
                </a>
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-11 rounded-full bg-[#25D366] hover:bg-[#1ebe5a] text-white text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-1.5 transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4" /> Visit
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 rounded-[28px] bg-white p-2 border border-slate-200/70 flex flex-col">
            <iframe
              title={`Map of BM Classes ${centre.name} centre, Gurugram`}
              src={centre.embed}
              className="w-full flex-1 min-h-[380px] rounded-[22px] border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </section>

      {/* Batches at this centre */}
      {group && (
        <section className="bg-[#f5f7ff] py-16 lg:py-24 border-b border-[#e3e8f5]">
          <div className="max-w-5xl mx-auto px-4 sm:px-6">
            <h2 className="font-heading font-extrabold text-3xl sm:text-4xl tracking-[-0.03em] text-slate-950">
              Batches running at {centre.name}.
              <span className="block text-slate-400">Small rooms of 10–15 students.</span>
            </h2>

            <div className="mt-8 rounded-[28px] bg-white p-2 border border-slate-200/70">
              <ul className="divide-y divide-slate-200/70 px-4 sm:px-6 py-2">
                {group.batches.map((b) => {
                  const style = BATCH_BADGE_STYLES[b.status] || BATCH_BADGE_STYLES.Enrolling;
                  return (
                    <li key={b.id} className="py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="flex items-start gap-3.5">
                        <Image
                          src={b.face}
                          alt={b.teacher}
                          width={80}
                          height={80}
                          className="w-11 h-11 rounded-full object-cover object-top ring-2 ring-white border border-slate-200 shrink-0"
                        />
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <h3 className="text-base font-bold text-slate-950">{b.course}</h3>
                            <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${style.pill}`}>
                              <span className={`w-1.5 h-1.5 rounded-full ${style.dot}`} />
                              {b.status}
                            </span>
                          </div>
                          <p className="text-sm text-slate-600 mt-1">{b.teacher} · {b.schedule}</p>
                          <p className="inline-flex items-center gap-1 text-xs text-slate-500 mt-1">
                            <Users className="w-3.5 h-3.5" /> {b.seats}
                          </p>
                        </div>
                      </div>
                      <a
                        href="#book-demo"
                        className="shrink-0 w-fit h-10 px-5 rounded-full bg-slate-950 hover:bg-indigo-600 text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-colors"
                      >
                        Book free demo <ArrowRight className="w-3.5 h-3.5" />
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </section>
      )}

      {/* Centre FAQ + Other Centres */}
      <section className="bg-white py-16 lg:py-24 border-b border-[#e3e8f5]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <h2 className="font-heading font-extrabold text-3xl tracking-[-0.03em] text-slate-950">
            Questions about {centre.name}
          </h2>
          <div className="mt-6 space-y-3">
            {centre.faq.map(({ q, a }) => (
              <details key={q} open className="group rounded-[22px] bg-[#f5f7ff] px-5 py-4 border border-[#e3e8f5]">
                <summary className="flex items-center justify-between gap-4 cursor-pointer list-none font-semibold text-slate-950">
                  <h3>{q}</h3>
                  <ChevronDown className="w-5 h-5 shrink-0 text-slate-500 transition-transform group-open:rotate-180" />
                </summary>
                <p className="text-slate-600 leading-relaxed mt-3 text-[15px]">{a}</p>
              </details>
            ))}
          </div>

          <div className="mt-12 pt-10 border-t border-slate-200/70">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-slate-500 mb-4">Our other Gurugram centres</p>
            <div className="grid sm:grid-cols-2 gap-4">
              {others.map((o) => (
                <Link
                  key={o.id}
                  href={`/centres/${o.slug}`}
                  className="rounded-[24px] bg-white p-1.5 border border-slate-200/70 hover:border-slate-400 transition-colors"
                >
                  <span className={`block rounded-[18px] ${o.tint} p-5`}>
                    <span className="text-xs font-semibold text-slate-600">{o.label}</span>
                    <span className="block font-heading font-bold text-xl text-slate-950 mt-1">{o.name}</span>
                    <span className="block text-sm text-slate-600 mt-0.5">{o.short}</span>
                    <span className="inline-flex items-center gap-1 text-sm font-semibold text-indigo-700 mt-3">
                      View centre <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <DemoBookingSection />
    </>
  );
}
