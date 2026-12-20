import React from 'react';
import PageHeader from '@/components/ui/PageHeader';
import ExamCalendarClient from '@/components/ExamCalendarClient';
import DemoBookingSection from '@/components/DemoBookingSection';
import { JsonLd, breadcrumbJsonLd, pageMetadata } from '@/data/seo';

export const metadata = pageMetadata({
  title: '2027 Exam Calendar: JEE Main, JEE Advanced, NEET, CBSE Boards & CUET',
  description:
    'Live countdowns and official 2027 exam dates for JEE Main, JEE Advanced, NEET UG, CBSE Class 10 & 12 Boards, and CUET. Download one-click .ics reminders for Google, Apple, or Outlook Calendar.',
  path: '/exam-calendar',
});

export default function ExamCalendarPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd('Exam Calendar 2027', '/exam-calendar')} />
      <PageHeader
        breadcrumb="Exam Calendar"
        badgeText="2027 Academic & Entrance Schedule"
        title="Every 2027 exam date."
        soft="In one calm calendar."
        subtitle="Track JEE Main, JEE Advanced, NEET UG, CBSE Class 10 & 12 Boards, and CUET UG—and add automatic 7-day reminders to your phone calendar with one click."
        tint="bg-[#eef4ff]"
        facts={[
          { label: 'JEE Main S1', value: '20 Jan' },
          { label: 'CBSE Boards', value: '16 Feb' },
        ]}
        wide={{ label: 'Calendar reminders', value: 'One-click .ics download for Google, Apple & Outlook' }}
      />
      <ExamCalendarClient />
      <DemoBookingSection />
    </>
  );
}
