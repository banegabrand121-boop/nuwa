import React, { useEffect, useRef, useState } from 'react';
import {
  Instagram,
  Linkedin,
  Facebook,
  Twitter,
  Mail,
  Phone,
  MapPin,
  ChevronRight,
} from 'lucide-react';
import nuwaLogo from '../../assets/nuwaclinicLogo.png';
import './Footer.css';

const FooterHeadingUnderline = () => (
  <svg
    className="nuwa-footer-underline"
    viewBox="0 0 100 12"
    fill="none"
    preserveAspectRatio="none"
    aria-hidden="true"
  >
    <path
      className="nuwa-footer-underline-path"
      d="M2 9C25 3 75 3 98 9"
      pathLength="100"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
    />
  </svg>
);

const QUICK_LINKS = [
  { label: 'About', href: '/about' },
  { label: 'Results', href: '/results' },
  { label: 'Blogs', href: '/blogs' },
  { label: 'Media', href: '/media' },
  { label: 'Contact', href: '/contact' },
];

const TREATMENT_LINKS = [
  { label: 'Hair Transplant', href: '/treatments/hair-transplant' },
  { label: 'Acne Treatment', href: '/treatments/acne-treatment' },
  { label: 'Laser Hair Removal', href: '/treatments/laser-hair-removal' },
  { label: 'Pigmentation', href: '/treatments/pigmentation-treatment' },
  { label: 'Aesthetic Fillers', href: '/treatments/lip-fillers' },
];

const FOOTER_WORDMARK = 'NUWA CLINIC';

const Footer = () => {
  const footerRef = useRef(null);
  const [isFooterInView, setIsFooterInView] = useState(false);

  useEffect(() => {
    const el = footerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setIsFooterInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsFooterInView(entry.isIntersecting);
      },
      { threshold: 0.16 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <footer
      ref={footerRef}
      className={`nuwa-footer-section ${isFooterInView ? 'is-inview' : ''}`}
      aria-label="Site footer"
    >
      {/* Giant Translucent Watermark Wordmark */}
      <div className="nuwa-footer-watermark" aria-hidden="true">
        {Array.from(FOOTER_WORDMARK, (letter, index) => (
          letter === ' ' ? ' ' : (
            <span
              key={index}
              className="nuwa-footer-watermark-letter"
              style={{ '--letter-index': index }}
            >
              {letter}
            </span>
          )
        ))}
      </div>

      {/* Main Floating Pure White Card */}
      <div className="nuwa-footer-card">
        {/* Middle Row: Brand Bio & Socials + 3 Link Columns */}
        <div className="nuwa-footer-mid-grid">
          <div className="nuwa-footer-brand-cell">
            <div>
              <a href="/" className="nuwa-footer-logo-wrap" aria-label="NUWA Clinic Home">
                <img src={nuwaLogo} alt="Nuwa Clinic" className="nuwa-footer-logo-img" />
              </a>
              <p className="nuwa-footer-desc" style={{ marginTop: '16px' }}>
                Premium dermatology and hair transplant care designed around patient trust, modern
                science and natural aesthetics.
              </p>
            </div>

            <div className="nuwa-footer-socials" aria-label="Social media links">
              <a href="https://instagram.com" target="_blank" rel="noreferrer" className="nuwa-social-btn" aria-label="Instagram">
                <Instagram size={16} />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="nuwa-social-btn" aria-label="LinkedIn">
                <Linkedin size={16} />
              </a>
              <a href="https://facebook.com" target="_blank" rel="noreferrer" className="nuwa-social-btn" aria-label="Facebook">
                <Facebook size={16} />
              </a>
              <a href="https://x.com" target="_blank" rel="noreferrer" className="nuwa-social-btn" aria-label="Twitter">
                <Twitter size={16} />
              </a>
            </div>
          </div>

          <div className="nuwa-footer-links-cell">
            <div className="nuwa-footer-col nuwa-footer-col--bordered nuwa-footer-col--hide-mobile">
              <h3 className="nuwa-footer-col-title">
                Quick{' '}
                <span className="nuwa-footer-col-title-text">
                  links
                  <FooterHeadingUnderline />
                </span>
              </h3>
              <ul className="nuwa-footer-link-list">
                {QUICK_LINKS.map((item) => (
                  <li key={item.label}>
                    <a href={item.href} className="nuwa-footer-link">
                      <span>{item.label}</span>
                      <ChevronRight size={15} strokeWidth={2.2} className="nuwa-footer-link-arrow" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="nuwa-footer-col nuwa-footer-col--bordered nuwa-footer-col--hide-mobile">
              <h3 className="nuwa-footer-col-title">
                <span className="nuwa-footer-col-title-text">
                  Treatments
                  <FooterHeadingUnderline />
                </span>
              </h3>
              <ul className="nuwa-footer-link-list">
                {TREATMENT_LINKS.map((item) => (
                  <li key={item.label}>
                    <a href={item.href} className="nuwa-footer-link">
                      <span>{item.label}</span>
                      <ChevronRight size={15} strokeWidth={2.2} className="nuwa-footer-link-arrow" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="nuwa-footer-col">
              <h3 className="nuwa-footer-col-title">
                <span className="nuwa-footer-col-title-text">
                  Contact
                  <FooterHeadingUnderline />
                </span>
              </h3>
              <ul className="nuwa-footer-link-list">
                <li>
                  <a href="mailto:hello@nuwa-clinic.com" className="nuwa-footer-link">
                    <span className="nuwa-footer-link-inner">
                      <Mail size={14} />
                      <span>hello@nuwa-clinic.com</span>
                    </span>
                    <ChevronRight size={15} strokeWidth={2.2} className="nuwa-footer-link-arrow" />
                  </a>
                </li>
                <li>
                  <a href="tel:+919876543210" className="nuwa-footer-link">
                    <span className="nuwa-footer-link-inner">
                      <Phone size={14} />
                      <span>+91 98765 43210</span>
                    </span>
                    <ChevronRight size={15} strokeWidth={2.2} className="nuwa-footer-link-arrow" />
                  </a>
                </li>
                <li className="nuwa-footer-contact-text">
                  <span className="nuwa-footer-link-inner">
                    <MapPin size={14} />
                    <span>New Delhi • Hyderabad • Noida</span>
                  </span>
                </li>
                <li className="nuwa-footer-contact-text">India</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Legal Row */}
        <div className="nuwa-footer-bottom">
          <p>© 2025 Nuwa Clinic. All rights reserved.</p>
          <p className="nuwa-footer-credit">
            Created by{' '}
            <a
              href="https://www.launchveda.com/"
              target="_blank"
              rel="noreferrer"
              className="nuwa-footer-credit-link"
            >
              Launchveda
            </a>
          </p>
          <div className="nuwa-footer-legal">
            <a href="/privacy">Privacy Policy</a>
            <a href="/terms">Terms &amp; Conditions</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
