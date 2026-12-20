'use client';

import React from 'react';
import HeroSection from '@/components/HeroSection';
import ExamCountdownStrip from '@/components/ExamCountdownStrip';
import ResultsSection from '@/components/ResultsSection';
import ReelShowcaseSection from '@/components/ReelShowcaseSection';
import FacultyIntroVideoCard from '@/components/FacultyIntroVideoCard';
import FacultySection from '@/components/FacultySection';
import ProgramsSection from '@/components/ProgramsSection';
import BatchesStatusSection from '@/components/BatchesStatusSection';
import WhySection from '@/components/WhySection';
import AcademicTimelineSection from '@/components/AcademicTimelineSection';
import AdmissionJourneySection from '@/components/AdmissionJourneySection';
import DemoBookingSection from '@/components/DemoBookingSection';
import CenterLocationSection from '@/components/CenterLocationSection';
import GuidesPreviewSection from '@/components/GuidesPreviewSection';
import FaqSection from '@/components/FaqSection';
import { useModal } from '@/context/ModalContext';

// Order: promise → countdown → proof → people → programs → batches → reasons → school-safe plan → process → demo → visit → guides → faq
export default function Home() {
  const { openRegister } = useModal();

  return (
    <>
      <HeroSection onOpenRegister={openRegister} />
      <ExamCountdownStrip />
      <ResultsSection />
      <ReelShowcaseSection />
      <FacultyIntroVideoCard />
      <FacultySection onOpenRegister={openRegister} />
      <ProgramsSection onOpenRegister={openRegister} />
      <BatchesStatusSection />
      <WhySection />
      <AcademicTimelineSection />
      <AdmissionJourneySection onOpenRegister={openRegister} />
      <DemoBookingSection />
      <CenterLocationSection />
      <GuidesPreviewSection />
      <FaqSection />
    </>
  );
}
