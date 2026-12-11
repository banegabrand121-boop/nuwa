import React from 'react';
import { Header, Hero, Footer } from './components/common';
import AboutSection from './components/sections/AboutSection';
import DoctorsSection from './components/sections/DoctorsSection';
import WhyChooseSection from './components/sections/WhyChooseSection';
import ClinicStatsSection from './components/sections/ClinicStatsSection';
import HairSkinSection from './components/sections/HairSkinSection';
import TestimonialsSection from './components/sections/TestimonialsSection';
import ConsultationSection from './components/sections/ConsultationSection';
import ProblemsSection from './components/sections/ProblemsSection';

function App() {
  return (
    <div className="app-shell">
      <Header />
      <main className="app-main">
        <Hero />
        <AboutSection />
        <DoctorsSection />
        <WhyChooseSection />
        <ClinicStatsSection />
        <HairSkinSection />
        <TestimonialsSection />
        <ConsultationSection />
        <ProblemsSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
