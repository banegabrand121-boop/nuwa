import React from 'react';
import { Header, Footer } from './components/common';
import { ConsultationModalProvider } from './components/common/ConsultationModal';
import HomePage from './components/sections/home/HomePage';
import ContactPage from './components/sections/contact/ContactPage';
import BlogPage from './components/sections/blog/BlogPage';

function App() {
  const pathname = globalThis.location?.pathname ?? '/';
  const isContactPage = /^\/contact\/?$/.test(pathname);
  const isBlogPage = /^\/blogs?\/?$/.test(pathname);
  const activePath = isContactPage ? '/contact' : isBlogPage ? '/blogs' : '/';

  return (
    <div className="app-shell">
      <ConsultationModalProvider>
        <Header activePath={activePath} />
        <main className="app-main">
          {isContactPage ? <ContactPage /> : isBlogPage ? <BlogPage /> : <HomePage />}
        </main>
        <Footer />
      </ConsultationModalProvider>
    </div>
  );
}

export default App;
