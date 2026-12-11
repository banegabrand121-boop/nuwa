import React, { useEffect, useRef, useState } from 'react';
import {
  Sparkles,
  ShieldCheck,
  Sun,
  SunMedium,
  Clock,
  Layers,
  Eye,
  Droplets,
  HeartPulse,
  Wind,
  Crown,
  TrendingUp,
  Activity,
  Feather,
  Zap,
  CheckCircle2,
  Flame,
  Gem,
} from 'lucide-react';
import './ProblemsSection.css';

const ROW_ONE_PROBLEMS = [
  { label: 'Acne & Breakouts', tag: 'Skin Care', href: '/treatments/acne-treatment', Icon: Sparkles },
  { label: 'Acne Scars & Marks', tag: 'Skin Repair', href: '/treatments/acne-treatment', Icon: ShieldCheck },
  { label: 'Melasma & Pigmentation', tag: 'Tone Care', href: '/treatments/pigmentation-treatment', Icon: Sun },
  { label: 'Dark Spots & Tanning', tag: 'Brightening', href: '/treatments/pigmentation-treatment', Icon: SunMedium },
  { label: 'Fine Lines & Wrinkles', tag: 'Anti-Aging', href: '/treatments/lip-fillers', Icon: Clock },
  { label: 'Open Pores & Texture', tag: 'Resurfacing', href: '/treatments/laser-skin-treatment', Icon: Layers },
  { label: 'Dark Circles & Under-Eye', tag: 'Eye Rejuvenation', href: '/treatments/lip-fillers', Icon: Eye },
  { label: 'Dull & Dehydrated Skin', tag: 'Hydration', href: '/treatments/acne-treatment', Icon: Droplets },
  { label: 'Rosacea & Redness', tag: 'Sensitive Care', href: '/treatments/laser-skin-treatment', Icon: HeartPulse },
];

const ROW_TWO_PROBLEMS = [
  { label: 'Hair Fall & Thinning', tag: 'Hair Care', href: '/treatments', Icon: Wind },
  { label: 'Pattern Baldness', tag: 'Hair Transplant', href: '/treatments/hair-transplant', Icon: Crown },
  { label: 'Receding Hairline', tag: 'Restoration', href: '/treatments/hair-transplant', Icon: TrendingUp },
  { label: 'Alopecia & Patchy Loss', tag: 'Scalp Clinic', href: '/treatments', Icon: Activity },
  { label: 'Dandruff & Scalp Issues', tag: 'Scalp Health', href: '/treatments', Icon: Feather },
  { label: 'Unwanted Body Hair', tag: 'Laser Care', href: '/treatments/laser-hair-removal', Icon: Zap },
  { label: 'Ingrown Hair & Bumps', tag: 'Laser Smooth', href: '/treatments/laser-hair-removal', Icon: CheckCircle2 },
  { label: 'Sun Damage & Photoaging', tag: 'Laser Revival', href: '/treatments/laser-skin-treatment', Icon: Flame },
  { label: 'Stretch Marks & Scars', tag: 'Body Renewal', href: '/treatments/laser-skin-treatment', Icon: Gem },
];

const MarqueeRow = ({ items, direction, ariaLabel }) => (
  <div className="nuwa-problems-row" aria-label={ariaLabel}>
    <div
      className={`nuwa-problems-track ${
        direction === 'ltr' ? 'nuwa-problems-track--ltr' : 'nuwa-problems-track--rtl'
      }`}
    >
      {[0, 1].map((copyIdx) => (
        <div
          key={copyIdx}
          className="nuwa-problems-group"
          aria-hidden={copyIdx === 1}
        >
          {items.map(({ label, tag, href, Icon }) => (
            <a
              key={`${copyIdx}-${label}`}
              href={href}
              className="nuwa-problem-pill"
              tabIndex={copyIdx === 1 ? -1 : 0}
            >
              <span className="nuwa-problem-pill-icon" aria-hidden="true">
                <Icon size={17} strokeWidth={1.85} />
              </span>
              <span className="nuwa-problem-pill-text">
                <span className="nuwa-problem-pill-title">{label}</span>
                <span className="nuwa-problem-pill-tag">{tag}</span>
              </span>
            </a>
          ))}
        </div>
      ))}
    </div>
  </div>
);

const ProblemsSection = () => {
  const sectionRef = useRef(null);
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
      { threshold: 0.16 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="nuwa-problems"
      ref={sectionRef}
      className={`nuwa-problems-section ${isInView ? 'is-inview' : ''}`}
      aria-labelledby="nuwa-problems-heading"
    >
      <div className="nuwa-problems-header">
        <span className="nuwa-problems-eyebrow">What We Solve</span>

        <h2 id="nuwa-problems-heading" className="nuwa-problems-heading">
          <span className="nuwa-problems-line">
            <span className="nuwa-problems-word nuwa-problems-word--dark nuwa-problems-word--1">
              Concerns We
            </span>{' '}
            <span className="nuwa-problems-word nuwa-problems-word--brand nuwa-problems-word--2">
              Clinically{' '}
              <span className="nuwa-problems-word--accent">
                Solve
                <svg
                  className="nuwa-problems-underline"
                  viewBox="0 0 100 12"
                  fill="none"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path
                    className="nuwa-problems-underline-path"
                    d="M2 9C25 3 75 3 98 9"
                    pathLength="100"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </span>
          </span>
        </h2>

        <p className="nuwa-problems-subcopy">
          Targeted dermatology, hair restoration, and laser protocols tailored to resolve your
          most persistent skin and scalp concerns.
        </p>
      </div>

      {/* Full-Width Two-Row Marquee with Left & Right Edge Fade Only */}
      <div className="nuwa-problems-marquee-shell">
        <MarqueeRow
          items={ROW_ONE_PROBLEMS}
          direction="ltr"
          ariaLabel="Skin and aesthetic problems we solve"
        />
        <MarqueeRow
          items={ROW_TWO_PROBLEMS}
          direction="rtl"
          ariaLabel="Hair, scalp, and laser problems we solve"
        />
      </div>
    </section>
  );
};

export default ProblemsSection;
