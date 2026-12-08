import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Stethoscope, Building2 } from 'lucide-react';
import './AboutSection.css';

const ABOUT_PILLARS = [
  {
    title: 'Medical expertise',
    desc: 'Board-led clinical care with treatment plans tailored to your goals.',
    Icon: Stethoscope,
  },
  {
    title: 'Modern infrastructure',
    desc: 'Clean, comfortable spaces and technology-led care pathways.',
    Icon: Building2,
  },
];

const AboutSection = () => {
  const sectionRef = useRef(null);
  const mediaRef = useRef(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setIsInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Scroll-linked reveal: left photo starts tucked behind right photo and glides smoothly to its position on scroll
  useEffect(() => {
    const mediaEl = mediaRef.current;
    if (!mediaEl) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      mediaEl.style.setProperty('--about-fan', '0');
      return;
    }

    let rafId = null;

    const updateProgress = () => {
      rafId = null;
      const rect = mediaEl.getBoundingClientRect();
      const vh = window.innerHeight || 900;

      const startY = vh * 0.92;
      const endY = vh * 0.34;
      const raw = (rect.top - endY) / (startY - endY);
      const clamped = Math.max(0, Math.min(1, raw));
      const eased = clamped * clamped * (3 - 2 * clamped);
      mediaEl.style.setProperty('--about-fan', eased.toFixed(4));
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = requestAnimationFrame(updateProgress);
      }
    };

    updateProgress();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section
      id="nuwa-about"
      ref={sectionRef}
      className={`nuwa-about-section ${isInView ? 'is-inview' : ''}`}
      aria-labelledby="nuwa-about-heading"
    >
      <div className="nuwa-about-container">
        {/* Left Side: Staggered Dual-Image Collage — left photo glides out from behind right photo on scroll */}
        <div ref={mediaRef} className="nuwa-about-media" style={{ '--about-fan': 1 }}>
          <div className="nuwa-about-photo nuwa-about-photo--left">
            <img
              src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=640&q=85"
              alt="Nuwa Clinic dermatologist specialist"
              loading="lazy"
            />
          </div>

          <div className="nuwa-about-photo-right-wrap">
            <div className="nuwa-about-photo nuwa-about-photo--right">
              <img
                src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=760&q=85"
                alt="Patient-centered consultation at Nuwa Clinic"
                loading="lazy"
              />
            </div>

            {/* Circular Experience Stamp Badge notched at bottom-right matching Figma */}
            <div className="nuwa-exp-badge" aria-label="10 plus years of experience">
              <svg
                className="nuwa-exp-ring"
                viewBox="0 0 120 120"
                aria-hidden="true"
              >
                <defs>
                  <path
                    id="nuwaExpCirclePath"
                    d="M 60, 60 m -42, 0 a 42,42 0 1,1 84,0 a 42,42 0 1,1 -84,0"
                  />
                </defs>
                <text className="nuwa-exp-ring-text">
                  <textPath href="#nuwaExpCirclePath" startOffset="0%">
                    YEARS OF EXPERIENCE • YEARS OF EXPERIENCE •
                  </textPath>
                </text>
              </svg>
              <span className="nuwa-exp-number">10+</span>
            </div>
          </div>
        </div>

        {/* Right Side: Eyebrow Pill + Batica Sans Heading + Body + Feature Pillars + Split CTA */}
        <div className="nuwa-about-content">
          <span className="nuwa-about-pill">About the clinic</span>

          <h2 id="nuwa-about-heading" className="nuwa-about-heading">
            <span className="nuwa-about-word nuwa-about-heading--dark nuwa-about-word--1">
              A calm, medically guided approach to
            </span>{' '}
            <span className="nuwa-about-word nuwa-about-heading--brand nuwa-about-word--2">
              skin and hair{' '}
              <span className="nuwa-about-word--accent">
                confidence.
                <svg
                  className="nuwa-about-underline"
                  viewBox="0 0 100 12"
                  fill="none"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path
                    className="nuwa-about-underline-path"
                    d="M2 9C25 3 75 3 98 9"
                    pathLength="100"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </span>
          </h2>

          <p className="nuwa-about-desc">
            Nuwa Clinic combines advanced clinical care with a patient-first philosophy. From scalp
            health to skin rejuvenation, every treatment is designed around trust, safety and
            authentic, natural-looking progress.
          </p>

          <div className="nuwa-about-pillars">
            {ABOUT_PILLARS.map(({ title, desc, Icon }) => (
              <div key={title} className="nuwa-about-pillar-card">
                <span className="nuwa-about-pillar-icon" aria-hidden="true">
                  <Icon size={16} strokeWidth={1.9} />
                </span>
                <div>
                  <h3 className="nuwa-about-pillar-title">{title}</h3>
                  <p className="nuwa-about-pillar-desc">{desc}</p>
                </div>
              </div>
            ))}
          </div>

          <a href="/about" className="nuwa-about-cta-group">
            <span className="nuwa-about-cta-main">Learn More</span>
            <span className="nuwa-about-cta-arrow" aria-hidden="true">
              <ArrowUpRight size={19} />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
