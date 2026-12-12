import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, ChevronDown, Phone, Mail, MapPin, ArrowUpRight } from 'lucide-react';
import nuwaLogo from '../../assets/nuwaclinicLogo.png';
import { ConsultationTrigger } from './ConsultationModal';

const TREATMENT_LINKS = [
  { label: 'All Treatments', href: '/treatments' },
  { label: 'Hair Transplant', href: '/treatments/hair-transplant' },
  { label: 'Hair Treatments', href: '/treatments/hair-fall-treatment' },
  { label: 'Skin Treatments', href: '/treatments/acne-treatment' },
  { label: 'Laser Treatments', href: '/treatments/laser-skin-treatment' },
  { label: 'Aesthetic Treatments', href: '/treatments/lip-fillers' },
];

const NAV_LINKS = [
  { label: 'Home', href: '/', compactVisible: true },
  { label: 'About Us', href: '/about', compactVisible: true },
  { label: 'Treatments', href: '/treatments', hasDropdown: true, compactVisible: true },
  { label: 'Blogs', href: '/blogs', compactVisible: true },
  { label: 'Contact Us', href: '/contact', compactVisible: true },
];

const Header = ({ activePath = '/' }) => {
  const [isPastTopbar, setIsPastTopbar] = useState(false);
  const [isScrolledPastHero, setIsScrolledPastHero] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [desktopDropdownOpen, setDesktopDropdownOpen] = useState(false);
  const [mobileTreatmentsOpen, setMobileTreatmentsOpen] = useState(true);
  const dropdownRef = useRef(null);
  const burgerRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      setIsPastTopbar(scrollY > 36);

      const heroEl = document.getElementById('nuwa-hero');
      if (heroEl) {
        const heroRect = heroEl.getBoundingClientRect();
        // Shrink into the compact floating pill when scrolling down near/below the hero section
        setIsScrolledPastHero(heroRect.bottom <= window.innerHeight * 0.55 || scrollY > 380);
      } else {
        setIsScrolledPastHero(scrollY > 360);
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDesktopDropdownOpen(false);
      }
    };
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
        setDesktopDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  return (
    <>
      {/* Top Clinic Info Bar — sits outside and above the Hero section */}
      <div className="nuwa-topbar-outer" aria-label="Clinic contact details">
        <div className="nuwa-topbar">
          <div className="nuwa-topbar-left">
            <a href="tel:+919876543210" className="nuwa-topbar-item">
              <Phone size={13} />
              <span>+91 98765 43210</span>
            </a>
            <span className="nuwa-topbar-divider" aria-hidden="true" />
            <a href="mailto:hello@nuwa-clinic.com" className="nuwa-topbar-item">
              <Mail size={13} />
              <span>hello@nuwa-clinic.com</span>
            </a>
            <span className="nuwa-topbar-divider" aria-hidden="true" />
            <span className="nuwa-topbar-item nuwa-topbar-cities">
              <MapPin size={13} />
              <span>New Delhi • Hyderabad • Noida</span>
            </span>
          </div>

          <div className="nuwa-topbar-right">
            <a href="/contact" className="nuwa-topbar-link">
              Get a callback
            </a>
            <span className="nuwa-topbar-divider" aria-hidden="true" />
            <ConsultationTrigger className="nuwa-topbar-link nuwa-topbar-link--accent">
              Book Appointment
            </ConsultationTrigger>
          </div>
        </div>
      </div>

      {/* Main Floating Navbar (#531422) — sits cleanly at top of hero, shrinks on scroll below hero */}
      <header
        className={`nuwa-header-root ${isPastTopbar ? 'is-pinned' : ''} ${
          isScrolledPastHero ? 'is-scrolled' : ''
        }`}
      >
        <nav className="nuwa-navbar" aria-label="Primary navigation">
          <a href="/" className="nuwa-brand-link" aria-label="NUWA Dermatology Clinic Home">
            <img src={nuwaLogo} alt="Nuwa Clinic — Skin, Hair, Laser, Wellness" className="nuwa-brand-logo" />
          </a>

          <ul className="nuwa-nav-desktop">
            {NAV_LINKS.map((item) => {
              if (item.hasDropdown) {
                return (
                  <li
                    key={item.label}
                    ref={dropdownRef}
                    className={`nuwa-dropdown ${desktopDropdownOpen ? 'is-open' : ''}`}
                    onMouseEnter={() => setDesktopDropdownOpen(true)}
                    onMouseLeave={() => setDesktopDropdownOpen(false)}
                  >
                    <button
                      type="button"
                      className={`nuwa-nav-link nuwa-dropdown-trigger ${activePath === '/treatments' ? 'is-active' : ''}`}
                      aria-expanded={desktopDropdownOpen}
                      aria-haspopup="true"
                      onClick={() => setDesktopDropdownOpen((prev) => !prev)}
                    >
                      <span>{item.label}</span>
                      <ChevronDown size={15} className="nuwa-dropdown-chevron" />
                    </button>

                    <div className="nuwa-dropdown-menu" role="menu">
                      {TREATMENT_LINKS.map((treatment) => (
                        <a
                          key={treatment.label}
                          href={treatment.href}
                          className="nuwa-dropdown-item"
                          role="menuitem"
                          onClick={() => setDesktopDropdownOpen(false)}
                        >
                          <span>{treatment.label}</span>
                          <span className="nuwa-dropdown-dot" aria-hidden="true" />
                        </a>
                      ))}
                    </div>
                  </li>
                );
              }

              return (
                <li
                  key={item.label}
                  className={!item.compactVisible ? 'nuwa-nav-link--compact-hide' : ''}
                >
                  <a
                    href={item.href}
                    className={`nuwa-nav-link ${item.href === activePath ? 'is-active' : ''}`}
                    aria-current={item.href === activePath ? 'page' : undefined}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="nuwa-header-actions">
            <ConsultationTrigger className="nuwa-cta-group">
              <span className="nuwa-cta-main">Book Consultation</span>
              <span className="nuwa-cta-arrow" aria-hidden="true">
                <ArrowUpRight size={17} />
              </span>
            </ConsultationTrigger>

            <button
              type="button"
              ref={burgerRef}
              className="nuwa-burger-btn"
              aria-label="Open navigation menu"
              aria-expanded={mobileMenuOpen}
              aria-controls="nuwa-mobile-drawer"
              onClick={() => setMobileMenuOpen(true)}
            >
              <Menu size={22} />
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Left-to-Right Navigation Drawer */}
      <div
        className={`nuwa-mobile-backdrop ${mobileMenuOpen ? 'is-open' : ''}`}
        aria-hidden={!mobileMenuOpen}
        onClick={() => setMobileMenuOpen(false)}
      />

      <aside
        id="nuwa-mobile-drawer"
        className={`nuwa-mobile-drawer ${mobileMenuOpen ? 'is-open' : ''}`}
        aria-label="Mobile navigation menu"
        aria-hidden={!mobileMenuOpen}
        inert={!mobileMenuOpen}
      >
        <div className="nuwa-drawer-head">
          <a href="/" onClick={() => setMobileMenuOpen(false)} aria-label="Nuwa Clinic Home">
            <img src={nuwaLogo} alt="Nuwa Clinic" className="nuwa-drawer-logo" />
          </a>
          <button
            type="button"
            className="nuwa-drawer-close"
            aria-label="Close navigation menu"
            onClick={() => setMobileMenuOpen(false)}
          >
            <X size={20} />
          </button>
        </div>

        <nav className="nuwa-drawer-body">
          <a href="/" className="nuwa-drawer-link" aria-current={activePath === '/' ? 'page' : undefined} onClick={() => setMobileMenuOpen(false)}>
            Home
          </a>
          <a href="/about" className="nuwa-drawer-link" aria-current={activePath === '/about' ? 'page' : undefined} onClick={() => setMobileMenuOpen(false)}>
            About Us
          </a>

          <div>
            <button
              type="button"
              className="nuwa-drawer-accordion-btn"
              aria-expanded={mobileTreatmentsOpen}
              onClick={() => setMobileTreatmentsOpen((prev) => !prev)}
            >
              <span>Treatments</span>
              <ChevronDown
                size={17}
                style={{
                  transform: mobileTreatmentsOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                  transition: 'transform 0.25s ease',
                }}
              />
            </button>
            <div className={`nuwa-drawer-submenu ${mobileTreatmentsOpen ? 'is-open' : ''}`}>
              <div className="nuwa-drawer-submenu-inner">
                {TREATMENT_LINKS.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    className="nuwa-drawer-sublink"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <a href="/blogs" className="nuwa-drawer-link" aria-current={activePath === '/blogs' ? 'page' : undefined} onClick={() => setMobileMenuOpen(false)}>
            Blogs
          </a>
          <a href="/contact" className="nuwa-drawer-link" aria-current={activePath === '/contact' ? 'page' : undefined} onClick={() => setMobileMenuOpen(false)}>
            Contact Us
          </a>
        </nav>

        <div className="nuwa-drawer-footer">
          <div className="nuwa-drawer-contact">
            <a href="tel:+919876543210">
              <Phone size={14} />
              <span>+91 98765 43210</span>
            </a>
            <a href="mailto:hello@nuwa-clinic.com">
              <Mail size={14} />
              <span>hello@nuwa-clinic.com</span>
            </a>
            <span className="nuwa-drawer-cities">New Delhi • Hyderabad • Noida</span>
          </div>

          <ConsultationTrigger
            className="nuwa-drawer-btn-primary"
            onClick={() => setMobileMenuOpen(false)}
            returnFocusRef={burgerRef}
          >
            Book Consultation
          </ConsultationTrigger>
        </div>
      </aside>
    </>
  );
};

export default Header;
