'use client';

import React from 'react';
import PageHeader from '@/components/ui/PageHeader';
import ResultsBoard from '@/components/ResultsBoard';
import ResultsSection from '@/components/ResultsSection';
import FacultySection from '@/components/FacultySection';
import { useModal } from '@/context/ModalContext';

export default function ResultsPage() {
  const { openRegister } = useModal();

  return (
    <>
      <PageHeader
        breadcrumb="Results"
        badgeText="JEE & NEET results"
        title="JEE results & student reviews."
        soft="Our toppers did the talking."
        subtitle="Real results and real video reviews from BM Classes students and parents."
        tint="bg-[#fbf0ee]"
        ctaHref="/#book-demo"
        facts={[{"label":"JEE Main 2024","value":"100.00%ile"},{"label":"JEE Advanced","value":"AIR 198"}]}
        wide={{"label":"Perfect 100.00 Percentile","value":"Shivansh Nair & Shayna Sinha (96.6% Boards)"}}
      />
      <ResultsBoard />
      <ResultsSection />
      <FacultySection onOpenRegister={openRegister} />
    </>
  );
}
