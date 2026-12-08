import React from 'react';
import { Header, Hero, Footer } from './components/common';
import AboutSection from './components/sections/AboutSection';
import DoctorsSection from './components/sections/DoctorsSection';
import WhyChooseSection from './components/sections/WhyChooseSection';

function App() {
  return (
    <div className="app-shell">
      <Header />
      <main className="app-main">
        <Hero />
        <AboutSection />
        <DoctorsSection />
        <WhyChooseSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
