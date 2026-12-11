import React, { useEffect, useRef, useState } from 'react';
import {
  Building2,
  Compass,
  Eye,
  HeartHandshake,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import clinicInteriorPhoto from '../../../assets/hospitalaboutr.png';
import clinicalTeamPhoto from '../../../assets/nuwa-clinical-team.jpg';

const PHILOSOPHY_PILLARS = [
  {
    title: 'Patient-first philosophy',
    description:
      'Every treatment starts with listening, evaluating and aligning the plan to personal goals.',
    Icon: HeartHandshake,
  },
  {
    title: 'Modern clinical spaces',
    description: 'Comfort-focused infrastructure and carefully managed treatment protocols.',
    Icon: Building2,
  },
  {
    title: 'Safe, transparent care',
    description: 'Clear expectations, careful case selection and evidence-based planning.',
    Icon: ShieldCheck,
  },
];

const PURPOSE_CARDS = [
  {
    number: '01',
    title: 'Our mission',
    description:
      'To help patients feel confident through clinically informed, personalised dermatology and hair care.',
    Icon: Compass,
  },
  {
    number: '02',
    title: 'Our vision',
    description:
      'To set a premium standard for modern skin and hair treatment experiences rooted in trust and results.',
    Icon: Eye,
  },
  {
    number: '03',
    title: 'Our promise',
    description:
      'Clear guidance, ethical care and thoughtful clinical decisions at every touchpoint.',
    Icon: Sparkles,
  },
];

export default function AboutPage() {
  const storyRef = useRef(null);
  const purposeRef = useRef(null);

  const [isStoryInView, setIsStoryInView] = useState(false);
  const [isPurposeInView, setIsPurposeInView] = useState(false);

  useEffect(() => {
    document.title = 'About Us | Nuwa Clinic';
  }, []);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') {
      setIsStoryInView(true);
      setIsPurposeInView(true);
      return;
    }

    const observeOnce = (el, setter) => {
      if (!el) return null;
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setter(true);
            observer.disconnect();
          }
        },
        { threshold: 0.08, rootMargin: '0px 0px 60px 0px' }
      );
      observer.observe(el);
      return observer;
    };

    const obs1 = observeOnce(storyRef.current, setIsStoryInView);
    const obs2 = observeOnce(purposeRef.current, setIsPurposeInView);

    return () => {
      obs1?.disconnect();
      obs2?.disconnect();
    };
  }, []);

  return (
    <div className="nuwa-aboutpage">
      {/* Top Centered Header matching Contact & Blog Pages */}
      <section className="nuwa-aboutpage-hero" aria-labelledby="nuwa-aboutpage-heading">
        <div className="nuwa-aboutpage-container">
          <header className="nuwa-aboutpage-header">
            <span className="nuwa-consultation-pill">About us</span>
            <h1 id="nuwa-aboutpage-heading">
              Thoughtful dermatology
              <br />
              and{' '}
              <span className="nuwa-consultation-accent">
                aesthetic care
                <svg
                  className="nuwa-doctors-underline"
                  viewBox="0 0 100 12"
                  fill="none"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path
                    className="nuwa-doctors-underline-path"
                    d="M2 9C25 3 75 3 98 9"
                    pathLength="100"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
              .
            </h1>
            <p>
              Nuwa Clinic was built to bring premium, clinically informed care to patients seeking
              clear guidance across skin, hair and confidence-related concerns. We focus on
              thoughtful assessment, safe treatment planning and modern clinical experience from
              first consultation to follow-up.
            </p>
          </header>

          {/* Editorial Clinical Story + 3 Philosophy Pillars */}
          <div
            ref={storyRef}
            className={`nuwa-aboutpage-story${isStoryInView ? ' is-inview' : ''}`}
          >
            <div className="nuwa-aboutpage-media">
              <div className="nuwa-aboutpage-photo-main">
                <img
                  src={clinicInteriorPhoto}
                  alt="Nuwa Clinic modern dermatology and hair care space"
                  loading="eager"
                  decoding="async"
                />
              </div>
              <div className="nuwa-aboutpage-photo-accent">
                <img
                  src={clinicalTeamPhoto}
                  alt="Nuwa Clinic dermatology specialists"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </div>

            <div className="nuwa-aboutpage-pillars" role="list" aria-label="Our clinical pillars">
              {PHILOSOPHY_PILLARS.map(({ title, description, Icon }, index) => (
                <article
                  key={title}
                  role="listitem"
                  className="nuwa-aboutpage-pillar"
                  style={{ '--about-delay': `${index * 0.1}s` }}
                >
                  <span className="nuwa-aboutpage-pillar-icon" aria-hidden="true">
                    <Icon size={20} strokeWidth={1.85} />
                  </span>
                  <div className="nuwa-aboutpage-pillar-copy">
                    <h2>{title}</h2>
                    <p>{description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Our Mission, Vision & Promise Band */}
      <section
        ref={purposeRef}
        className={`nuwa-aboutpage-purpose${isPurposeInView ? ' is-inview' : ''}`}
        aria-label="Our mission, vision and promise"
      >
        <div className="nuwa-aboutpage-container">
          <div className="nuwa-aboutpage-purpose-grid">
            {PURPOSE_CARDS.map(({ number, title, description, Icon }, index) => (
              <article
                key={title}
                className="nuwa-aboutpage-purpose-card"
                style={{ '--about-delay': `${index * 0.1}s` }}
              >
                <div className="nuwa-aboutpage-purpose-top">
                  <span className="nuwa-aboutpage-purpose-icon" aria-hidden="true">
                    <Icon size={19} strokeWidth={1.85} />
                  </span>
                  <span className="nuwa-aboutpage-purpose-num" aria-hidden="true">
                    {number}
                  </span>
                </div>
                <h2>{title}</h2>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
