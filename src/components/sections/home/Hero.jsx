import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Sparkles,
  HeartPulse,
  ShieldCheck,
  Sun,
  Gem,
  Droplets,
  Award,
  Stethoscope,
} from 'lucide-react';
import hospitalImg from '../../../assets/hospital.png';
import { ConsultationTrigger } from '../../common/ConsultationModal';

const MARQUEE_ITEMS = [
  { label: 'Hair Transplant', href: '/treatments/hair-transplant', Icon: ShieldCheck },
  { label: 'Hair Treatments', href: '/treatments', Icon: Sparkles },
  { label: 'Skin Treatments', href: '/treatments/acne-treatment', Icon: Droplets },
  { label: 'Laser Treatments', href: '/treatments/laser-skin-treatment', Icon: Sun },
  { label: 'Aesthetic Treatments', href: '/treatments/lip-fillers', Icon: Gem },
  { label: 'Laser Hair Removal', href: '/treatments/laser-hair-removal', Icon: Award },
  { label: 'Pigmentation Care', href: '/treatments/pigmentation-treatment', Icon: HeartPulse },
  { label: 'Clinical Dermatology', href: '/about', Icon: Stethoscope },
];

const STATS = [
  { value: 10, suffix: '+', label: 'Years of Experience', Icon: Award },
  { value: 50, suffix: '+', label: 'Certified Specialists', Icon: Stethoscope },
  { value: 98, suffix: '%', label: 'Client Satisfaction', Icon: Sparkles },
];

const PATIENT_AVATARS = [
  {
    src: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80',
    alt: 'Nuwa Clinic patient portrait 1',
    initials: 'AR',
  },
  {
    src: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80',
    alt: 'Nuwa Clinic patient portrait 2',
    initials: 'MK',
  },
  {
    src: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=120&q=80',
    alt: 'Nuwa Clinic patient portrait 3',
    initials: 'PS',
  },
];

const Hero = () => {
  const headlineRef = useRef(null);
  const leftRef = useRef(null);
  const statsRef = useRef(null);

  const [isHeadingInView, setIsHeadingInView] = useState(false);
  const [isLeftInView, setIsLeftInView] = useState(false);
  const [isStatsInView, setIsStatsInView] = useState(false);
  const [counts, setCounts] = useState(() => STATS.map(() => 0));

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') {
      setIsHeadingInView(true);
      setIsLeftInView(true);
      setIsStatsInView(true);
      setCounts(STATS.map((s) => s.value));
      return;
    }

    const observeElement = (ref, setter, options) => {
      const el = ref.current;
      if (!el) return null;
      const obs = new IntersectionObserver(([entry]) => {
        setter(entry.isIntersecting);
      }, options);
      obs.observe(el);
      return obs;
    };

    const obsHeadline = observeElement(headlineRef, setIsHeadingInView, {
      threshold: 0.25,
    });
    const obsLeft = observeElement(leftRef, setIsLeftInView, {
      threshold: 0.25,
      rootMargin: '-6% 0px -6% 0px',
    });
    const obsStats = observeElement(statsRef, setIsStatsInView, {
      threshold: 0.3,
      rootMargin: '-8% 0px -8% 0px',
    });

    return () => {
      obsHeadline?.disconnect();
      obsLeft?.disconnect();
      obsStats?.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!isStatsInView) {
      setCounts(STATS.map(() => 0));
      return;
    }

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setCounts(STATS.map((s) => s.value));
      return;
    }

    let rafId;
    const duration = 1050;
    const startTime = performance.now();

    const step = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCounts(STATS.map((s) => Math.round(s.value * eased)));
      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      }
    };

    const delayTimer = setTimeout(() => {
      rafId = requestAnimationFrame(step);
    }, 220);

    return () => {
      clearTimeout(delayTimer);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [isStatsInView]);

  return (
    <section id="nuwa-hero" className="nuwa-hero-outer" aria-label="Hero showcase">
      <div className="nuwa-hero-card">
        {/* Two-Line Editorial Headline in Batica Sans: Replays whenever entering view */}
        <div
          ref={headlineRef}
          className={`nuwa-hero-headline-wrap ${isHeadingInView ? 'is-inview' : ''}`}
        >
          <h1 className="nuwa-hero-title" aria-label="Clinical care. Natural confidence.">
            <span className="nuwa-hero-line nuwa-hero-line--first">
              <span className="nuwa-hero-word nuwa-hero-word--brand nuwa-hero-word--1">Clinical</span>
              <span className="nuwa-hero-word nuwa-hero-word--dark nuwa-hero-word--2">care.</span>
            </span>
            <span className="nuwa-hero-line nuwa-hero-line--second">
              <span className="nuwa-hero-word nuwa-hero-word--dark nuwa-hero-word--3">Natural</span>
              <span className="nuwa-hero-word nuwa-hero-word--brand nuwa-hero-word--accent nuwa-hero-word--4">
                confidence.
                <svg
                  className="nuwa-hero-underline"
                  viewBox="0 0 100 12"
                  fill="none"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path
                    className="nuwa-hero-underline-path"
                    d="M2 9C25 3 75 3 98 9"
                    pathLength="100"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </span>
          </h1>
        </div>

        {/* Lower Hero Grid: Left Content + Right Stat Cards */}
        <div className="nuwa-hero-grid">
          {/* Left Column: Social Proof + Value Prop + CTA + Apps */}
          <div ref={leftRef} className={`nuwa-hero-left ${isLeftInView ? 'is-inview' : ''}`}>
            <div className="nuwa-trust-row">
              <div className="nuwa-avatar-stack">
                {PATIENT_AVATARS.map((avatar) => (
                  <span key={avatar.initials} className="nuwa-avatar-item">
                    <img src={avatar.src} alt={avatar.alt} loading="lazy" />
                  </span>
                ))}
              </div>
              <span className="nuwa-trust-text">Trusted by thousands of patients</span>
            </div>

            <div className="nuwa-hero-copy-block">
              <p className="nuwa-hero-subcopy">
                Expert dermatologists and clear next steps, when your skin &amp; hair need care most.
              </p>

              <div className="nuwa-hero-btn-group">
                <ConsultationTrigger className="nuwa-hero-cta-group">
                  <span className="nuwa-hero-cta-main">Book Appointment</span>
                  <span className="nuwa-hero-cta-arrow" aria-hidden="true">
                    <ArrowUpRight size={19} />
                  </span>
                </ConsultationTrigger>
                <a href="/contact" className="nuwa-hero-btn-ghost">
                  Get a callback
                </a>
              </div>
            </div>

            <div className="nuwa-apps-block">
              <span className="nuwa-apps-title">Download Our Apps</span>
              <a href="/contact" className="nuwa-appstore-btn" aria-label="Download Nuwa Clinic on the App Store">
                <span className="nuwa-appstore-meta">
                  <span className="nuwa-appstore-small">Download on the</span>
                  <span className="nuwa-appstore-big">App Store</span>
                </span>
              </a>
              <span className="nuwa-hero-locations">New Delhi • Hyderabad • Noida</span>
            </div>
          </div>

          {/* Right Column: 3 Staggered Frosted Glass Stat Cards animated on Hero entry */}
          <div
            ref={statsRef}
            className={`nuwa-hero-right ${isStatsInView ? 'is-inview' : ''}`}
            aria-label="Clinic highlights"
          >
            {STATS.map(({ label, suffix, Icon }, index) => (
              <div
                key={label}
                className={`nuwa-stat-card nuwa-stat-card--${index + 1}`}
              >
                <span className="nuwa-stat-icon" aria-hidden="true">
                  <Icon size={18} strokeWidth={1.9} />
                </span>
                <div className="nuwa-stat-body">
                  <span className="nuwa-stat-value">
                    {counts[index]}
                    <span className="nuwa-stat-suffix">{suffix}</span>
                  </span>
                  <span className="nuwa-stat-label">{label}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Exact Bottom-Center Absolute Hospital Image extending slightly below Hero */}
        <div className="nuwa-hero-center">
          <img
            src={hospitalImg}
            alt="Nuwa Clinic — Modern Dermatology & Wellness Center"
            className="nuwa-hospital-img"
          />
        </div>
      </div>

      {/* Continuous Auto-Scroll Treatment Marquee Strip directly below Hero */}
      <div className="nuwa-marquee-strip" aria-label="Nuwa Clinic core treatments">
        <div className="nuwa-marquee-viewport">
          <div className="nuwa-marquee-track">
            {[0, 1].map((copyIdx) => (
              <div
                key={copyIdx}
                className="nuwa-marquee-group"
                aria-hidden={copyIdx === 1}
              >
                {MARQUEE_ITEMS.map(({ label, href, Icon }) => (
                  <a
                    key={`${copyIdx}-${label}`}
                    href={href}
                    className="nuwa-marquee-item"
                    tabIndex={copyIdx === 1 ? -1 : 0}
                  >
                    <span className="nuwa-marquee-icon-wrap" aria-hidden="true">
                      <Icon size={17} strokeWidth={1.9} />
                    </span>
                    <span className="nuwa-marquee-text">{label}</span>
                    <span className="nuwa-marquee-sep" aria-hidden="true" />
                  </a>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
