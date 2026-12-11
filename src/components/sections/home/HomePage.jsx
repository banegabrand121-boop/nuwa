import React from 'react';
import Hero from './Hero';
import AboutSection from './AboutSection';
import TreatmentsSliderSection from './TreatmentsSliderSection';
import DoctorsSection from './DoctorsSection';
import WhyChooseSection from './WhyChooseSection';
import ClinicStatsSection from './ClinicStatsSection';
import HairSkinSection from './HairSkinSection';
import TestimonialsSection from './TestimonialsSection';
import ConsultationSection from './ConsultationSection';
import ProblemsSection from './ProblemsSection';

export default function HomePage() {
  return (
    <>
      <Hero />
      <AboutSection />
      <TreatmentsSliderSection />
      <HairSkinSection />
      <DoctorsSection />
      <WhyChooseSection />
      <ClinicStatsSection />
      <TestimonialsSection />
      <ConsultationSection />
      <ProblemsSection />
    </>
  );
}
