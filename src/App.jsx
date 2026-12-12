import React from 'react';
import { Header, Footer } from './components/common';
import { ConsultationModalProvider } from './components/common/ConsultationModal';
import HomePage from './components/sections/home/HomePage';
import AboutPage from './components/sections/about/AboutPage';
import TreatmentsPage from './components/sections/treatments/TreatmentsPage';
import ContactPage from './components/sections/contact/ContactPage';
import BlogPage from './components/sections/blog/BlogPage';

function App() {
  const pathname = (globalThis.location?.pathname ?? '/').toLowerCase();
  const isAboutPage = /^\/about\/?$/.test(pathname);
  const treatmentMatch = pathname.match(/^\/treatments(?:\/([^/]+))?\/?$/);
  const isTreatmentsPage = Boolean(treatmentMatch);
  const treatmentSlug = treatmentMatch?.[1] ?? null;
  const isContactPage = /^\/contact\/?$/.test(pathname);
  const isBlogPage = /^\/blogs?\/?$/.test(pathname);
  const activePath = isAboutPage
    ? '/about'
    : isTreatmentsPage
      ? '/treatments'
      : isContactPage
        ? '/contact'
        : isBlogPage
          ? '/blogs'
          : '/';

  return (
    <div className="app-shell">
      <ConsultationModalProvider>
        <Header activePath={activePath} />
        <main className="app-main">
          {isAboutPage ? (
            <AboutPage />
          ) : isTreatmentsPage ? (
            <TreatmentsPage initialSlug={treatmentSlug} />
          ) : isContactPage ? (
            <ContactPage />
          ) : isBlogPage ? (
            <BlogPage />
          ) : (
            <HomePage />
          )}
        </main>
        <Footer />
      </ConsultationModalProvider>
    </div>
  );
}

export default App;
