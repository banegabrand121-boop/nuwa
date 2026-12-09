import React, { useEffect, useRef, useState } from 'react';
import './ClinicStatsSection.css';

const CLINIC_STATS = [
  {
    step: '01',
    tag: 'EXPERIENCE',
    value: 14,
    suffix: '+',
    label: 'Years of experience',
    desc: 'Board-certified dermatology and hair restoration expertise built over a decade.',
  },
  {
    step: '02',
    tag: 'CONSULTATIONS',
    value: 30,
    suffix: 'k+',
    label: 'Patients consulted',
    desc: 'Individualised clinical evaluations crafted around safety, clarity and natural outcomes.',
  },
  {
    step: '03',
    tag: 'PROCEDURES',
    value: 22,
    suffix: 'k+',
    label: 'Treatments performed',
    desc: 'Evidence-led skin, hair and laser protocols delivered with measurable precision.',
  },
  {
    step: '04',
    tag: 'PRESENCE',
    value: 3,
    suffix: '',
    label: 'Clinic locations',
    desc: 'Modern clinical spaces welcoming patients across New Delhi, Hyderabad and Noida.',
  },
];

const ClinicStatsSection = () => {
  const sectionRef = useRef(null);
  const bgRef = useRef(null);
  const [isInView, setIsInView] = useState(false);
  const [counts, setCounts] = useState(() => CLINIC_STATS.map(() => 0));

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setIsInView(true);
      setCounts(CLINIC_STATS.map((item) => item.value));
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
      },
      { threshold: 0.16 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Smooth scroll-linked parallax for full-width background image
  useEffect(() => {
    const sectionEl = sectionRef.current;
    const bgEl = bgRef.current;
    if (!sectionEl || !bgEl) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      bgEl.style.setProperty('--stats-parallax-y', '0px');
      return;
    }

    let rafId = null;

    const updateParallax = () => {
      rafId = null;
      const rect = sectionEl.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      // Normalized progress from -1 (below viewport) to 1 (above viewport)
      const centerOffset = (rect.top + rect.height / 2 - vh / 2) / vh;
      const clamped = Math.max(-1.2, Math.min(1.2, centerOffset));
      const shiftPx = clamped * -64;
      bgEl.style.setProperty('--stats-parallax-y', `${shiftPx.toFixed(2)}px`);
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = requestAnimationFrame(updateParallax);
      }
    };

    updateParallax();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, []);

  // Smooth count-up animation replays every time section enters view (matching Hero)
  useEffect(() => {
    if (!isInView) {
      setCounts(CLINIC_STATS.map(() => 0));
      return;
    }

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setCounts(CLINIC_STATS.map((item) => item.value));
      return;
    }

    let rafId = null;
    const duration = 1250;

    const delayTimer = setTimeout(() => {
      const startTime = performance.now();
      const tick = (now) => {
        const progress = Math.min((now - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        setCounts(CLINIC_STATS.map((item) => Math.round(item.value * eased)));
        if (progress < 1) {
          rafId = requestAnimationFrame(tick);
        }
      };
      rafId = requestAnimationFrame(tick);
    }, 180);

    return () => {
      clearTimeout(delayTimer);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, [isInView]);

  return (
    <section
      id="nuwa-clinic-stats"
      ref={sectionRef}
      className={`nuwa-stats-section ${isInView ? 'is-inview' : ''}`}
      aria-labelledby="nuwa-stats-heading"
    >
      {/* Full-Width Scroll-Linked Parallax Background Image */}
      <div ref={bgRef} className="nuwa-stats-parallax-bg" aria-hidden="true" />
      <div className="nuwa-stats-overlay" aria-hidden="true" />
      <div className="nuwa-stats-glow" aria-hidden="true" />

      {/* Content Aligned Strictly to Top Header Container (max-width: 1220px) */}
      <div className="nuwa-stats-container">
        <div className="nuwa-stats-header">
          <span className="nuwa-stats-pill">Clinic statistics</span>

          <h2 id="nuwa-stats-heading" className="nuwa-stats-heading">
            <span className="nuwa-stats-line">
              <span className="nuwa-stats-word nuwa-stats-word--light nuwa-stats-word--1">
                Growing trust through
              </span>
            </span>
            <span className="nuwa-stats-line">
              <span className="nuwa-stats-word nuwa-stats-word--gold nuwa-stats-word--accent nuwa-stats-word--2">
                measurable care.
                <svg
                  className="nuwa-stats-underline"
                  viewBox="0 0 100 12"
                  fill="none"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path
                    className="nuwa-stats-underline-path"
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
        </div>

        {/* 4-Step Ascending Staircase Layout matching Figma Reference */}
        <div className="nuwa-stats-staircase" role="list" aria-label="Nuwa Clinic key metrics">
          {CLINIC_STATS.map((item, idx) => (
            <article
              key={item.step}
              role="listitem"
              className={`nuwa-stat-step nuwa-stat-step--${idx + 1}`}
            >
              <div className="nuwa-stat-step-meta">
                <span className="nuwa-stat-step-dot" aria-hidden="true" />
                <span className="nuwa-stat-step-code">
                  {item.step} — {item.tag}
                </span>
              </div>

              <div className="nuwa-stat-step-value" aria-label={`${item.value}${item.suffix} ${item.label}`}>
                <span className="nuwa-stat-step-num">{counts[idx]}</span>
                {item.suffix && (
                  <span className="nuwa-stat-step-suffix">{item.suffix}</span>
                )}
              </div>

              <h3 className="nuwa-stat-step-label">{item.label}</h3>
              <p className="nuwa-stat-step-desc">{item.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ClinicStatsSection;
