import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowUpRight,
  Award,
  Calendar,
  CalendarCheck,
  Compass,
  Eye,
  FileText,
  GraduationCap,
  HeartHandshake,
  MoonStar,
  Plus,
  Quote,
  ScanFace,
  ShieldCheck,
  Sparkles,
  Star,
  Users,
} from 'lucide-react';
import founderPhoto from '../../../assets/doc1.png';
import hospitalPhoto from '../../../assets/hospital.png';
import { ConsultationTrigger } from '../../common/ConsultationModal';

const DIAGNOSTICS_PHOTO =
  'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=900&q=85';

const FOUNDER_CREDENTIALS = [
  { label: 'MD (Dermatology)', Icon: GraduationCap },
  { label: 'Fellowship in Hair Restoration', Icon: Award },
  { label: '14+ Years Clinical Practice', Icon: ShieldCheck },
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

const CARE_BAR_STATS = [
  { value: '2015', label: 'Caring since', Icon: Calendar },
  { value: '30k+', label: 'Patients cared for', Icon: HeartHandshake },
  { value: '12+', label: 'Specialists', Icon: Users },
  { value: '4.9', label: 'Google rating', Icon: Star },
  { value: 'Same-week', label: 'Consultations', Icon: Sparkles },
];

const BENTO_SIMPLE_CARDS = [
  {
    id: 'calm',
    areaClass: 'nuwa-bento-card--calm',
    title: 'Calm, comfort-led sessions',
    description:
      'Ask about gentle comfort options when you book; our specialists walk you through every step first.',
    Icon: MoonStar,
  },
  {
    id: 'personalised',
    areaClass: 'nuwa-bento-card--family',
    title: 'Personalised hair & skin care',
    description:
      'Thoughtful assessments for every age and concern, with time to settle in and ask every question.',
    Icon: Users,
  },
  {
    id: 'appointments',
    areaClass: 'nuwa-bento-card--appointments',
    title: 'Same-week appointments',
    description:
      'Get in touch across New Delhi, Hyderabad or Noida and we will find a consultation slot that fits your week.',
    Icon: CalendarCheck,
  },
  {
    id: 'protocols',
    areaClass: 'nuwa-bento-card--safety',
    title: 'US-FDA approved technology',
    description:
      'Clinically validated lasers, PRP/GFC protocols and strict hygiene standards reviewed with you upfront.',
    Icon: ShieldCheck,
  },
];

export default function AboutPage() {
  const founderRef = useRef(null);
  const purposeRef = useRef(null);
  const careBandRef = useRef(null);
  const bentoRef = useRef(null);

  const [isFounderInView, setIsFounderInView] = useState(false);
  const [isPurposeInView, setIsPurposeInView] = useState(false);
  const [isCareBandInView, setIsCareBandInView] = useState(false);
  const [isBentoInView, setIsBentoInView] = useState(false);
  const [activeStatIndex, setActiveStatIndex] = useState(0);

  useEffect(() => {
    document.title = 'About Us | Nuwa Clinic';
  }, []);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') {
      setIsFounderInView(true);
      setIsPurposeInView(true);
      setIsCareBandInView(true);
      setIsBentoInView(true);
      return;
    }

    const observeSection = (el, setter, threshold = 0.14) => {
      if (!el) return null;
      const observer = new IntersectionObserver(
        ([entry]) => setter(entry.isIntersecting),
        { threshold }
      );
      observer.observe(el);
      return observer;
    };

    const obs0 = observeSection(founderRef.current, setIsFounderInView, 0.12);
    const obs2 = observeSection(purposeRef.current, setIsPurposeInView, 0.14);
    const obs3 = observeSection(careBandRef.current, setIsCareBandInView, 0.14);
    const obs4 = observeSection(bentoRef.current, setIsBentoInView, 0.1);

    return () => {
      obs0?.disconnect();
      obs2?.disconnect();
      obs3?.disconnect();
      obs4?.disconnect();
    };
  }, []);

  return (
    <div className="nuwa-aboutpage">
      {/* Founder Section */}
      <section
        ref={founderRef}
        className={`nuwa-founder-section${isFounderInView ? ' is-inview' : ''}`}
        aria-labelledby="nuwa-founder-heading"
      >
        <div className="nuwa-aboutpage-container">
          <div className="nuwa-founder-grid">
            {/* Left: Sculpted Founder Portrait */}
            <div className="nuwa-founder-media">
              <div className="nuwa-founder-portrait-frame">
                <img
                  src={founderPhoto}
                  alt="Dr. Sarita Sharma — Founder and Lead Dermatologist at Nuwa Clinic"
                  className="nuwa-founder-portrait"
                  loading="eager"
                  decoding="async"
                />
              </div>

              <div className="nuwa-founder-badge">
                <span className="nuwa-founder-badge-icon" aria-hidden="true">
                  <Award size={18} strokeWidth={1.9} />
                </span>
                <div>
                  <strong>14+ Years</strong>
                  <span>Dermatology &amp; Hair Care</span>
                </div>
              </div>
            </div>

            {/* Right: Founder Story, Quote & Credentials */}
            <div className="nuwa-founder-content">
              <span className="nuwa-consultation-pill">Founder &amp; Medical Director</span>

              <h1 id="nuwa-founder-heading" className="nuwa-founder-heading">
                <span className="nuwa-careband-line">
                  <span className="nuwa-founder-word nuwa-founder-word--1">
                    Meet the founder
                  </span>
                </span>
                <span className="nuwa-careband-line">
                  <span className="nuwa-founder-word nuwa-founder-word--2">
                    behind{' '}
                    <span className="nuwa-consultation-accent">
                      Nuwa Clinic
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
                  </span>
                </span>
              </h1>

              <div className="nuwa-founder-identity">
                <h2>Dr. Sarita Sharma</h2>
                <span>MD (Dermatology), Fellowship in Hair Restoration</span>
              </div>

              <blockquote className="nuwa-founder-quote">
                <Quote size={20} strokeWidth={1.8} className="nuwa-founder-quote-icon" aria-hidden="true" />
                <p>
                  “Thoughtful dermatology begins with listening deeply, diagnosing honestly, and
                  designing safe, personalised plans that respect your natural confidence—from first
                  consultation to follow-up.”
                </p>
              </blockquote>

              <p className="nuwa-founder-bio">
                Founded in 2015, Nuwa Clinic reflects Dr. Sharma’s vision of bringing board-led
                dermatology, hair restoration and modern clinical spaces together with clear
                expectations and ethical care across New Delhi, Hyderabad and Noida.
              </p>

              <ul className="nuwa-founder-creds" role="list" aria-label="Founder credentials">
                {FOUNDER_CREDENTIALS.map(({ label, Icon }) => (
                  <li key={label} className="nuwa-founder-cred">
                    <Icon size={15} strokeWidth={2} aria-hidden="true" />
                    <span>{label}</span>
                  </li>
                ))}
              </ul>

              <div className="nuwa-founder-actions">
                <ConsultationTrigger className="nuwa-doctors-cta-group">
                  <span className="nuwa-doctors-cta-main">Book a Consultation</span>
                  <span className="nuwa-doctors-cta-arrow" aria-hidden="true">
                    <ArrowUpRight size={19} />
                  </span>
                </ConsultationTrigger>
              </div>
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
        <span className="nuwa-why-arc nuwa-why-arc--top nuwa-aboutpage-arc--top" aria-hidden="true" />
        <span className="nuwa-why-arc nuwa-why-arc--bottom nuwa-aboutpage-arc--bottom" aria-hidden="true" />

        <div className="nuwa-aboutpage-container nuwa-aboutpage-purpose-inner">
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

      {/* Figma Section 1: Editorial Care Intro + 5-Column Dark Highlight Stats Bar */}
      <section
        ref={careBandRef}
        className={`nuwa-aboutpage-careband${isCareBandInView ? ' is-inview' : ''}`}
        aria-labelledby="nuwa-careband-heading"
      >
        <div className="nuwa-aboutpage-container">
          <div className="nuwa-careband-top">
            <div className="nuwa-careband-left">
              <span className="nuwa-careband-eyebrow">
                <Sparkles size={14} strokeWidth={2} aria-hidden="true" />
                <span>About Nuwa Clinic</span>
              </span>
              <h2 id="nuwa-careband-heading" className="nuwa-careband-heading">
                <span className="nuwa-careband-line">
                  <span className="nuwa-careband-word nuwa-careband-word--1">
                    Gentle dermatology with
                  </span>
                </span>
                <span className="nuwa-careband-line">
                  <span className="nuwa-careband-word nuwa-careband-word--2">
                    <span className="nuwa-consultation-accent nuwa-careband-accent">
                      care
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
                    </span>{' '}
                    for every journey
                  </span>
                </span>
              </h2>
            </div>

            <div className="nuwa-careband-right">
              <p className="nuwa-careband-copy">
                Since 2015 we have guided patients across New Delhi, Hyderabad and Noida. Calm
                clinical suites, unhurried specialist appointments and a clear, written plan before
                any treatment begins—from scalp restoration to complete skin renewal.
              </p>

              <div className="nuwa-careband-actions">
                <ConsultationTrigger className="nuwa-doctors-cta-group">
                  <span className="nuwa-doctors-cta-main">Book a visit</span>
                  <span className="nuwa-doctors-cta-arrow" aria-hidden="true">
                    <ArrowUpRight size={18} />
                  </span>
                </ConsultationTrigger>

                <a
                  href="#nuwa-about-different"
                  className="nuwa-careband-scroll-btn"
                  aria-label="Explore what makes Nuwa Clinic different"
                >
                  <ArrowDown size={17} strokeWidth={2} />
                </a>
              </div>
            </div>
          </div>

          <div className="nuwa-careband-bar" role="list" aria-label="Nuwa Clinic key milestones">
            {CARE_BAR_STATS.map(({ value, label, Icon }, index) => (
              <div
                key={label}
                role="listitem"
                className={`nuwa-careband-stat${activeStatIndex === index ? ' is-highlighted' : ''}`}
                onMouseEnter={() => setActiveStatIndex(index)}
                onFocus={() => setActiveStatIndex(index)}
                tabIndex={0}
              >
                <span className="nuwa-careband-stat-icon" aria-hidden="true">
                  <Icon size={17} strokeWidth={1.85} />
                </span>
                <div className="nuwa-careband-stat-meta">
                  <span className="nuwa-careband-stat-val">{value}</span>
                  <span className="nuwa-careband-stat-label">{label}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Figma Section 2: "What makes Nuwa different" — 6-Card Asymmetric Bento Grid */}
      <section
        id="nuwa-about-different"
        ref={bentoRef}
        className={`nuwa-aboutpage-different${isBentoInView ? ' is-inview' : ''}`}
        aria-labelledby="nuwa-different-heading"
      >
        <div className="nuwa-aboutpage-container">
          <header className="nuwa-different-header">
            <span className="nuwa-different-eyebrow">
              <ShieldCheck size={14} strokeWidth={2} aria-hidden="true" />
              <span>Why patients stay</span>
            </span>
            <h2 id="nuwa-different-heading" className="nuwa-different-heading">
              What makes Nuwa
              <br />
              <span className="nuwa-consultation-accent">
                different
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
            </h2>
          </header>

          <div className="nuwa-bento-grid">
            {/* Card 1: Tall Featured Left Card */}
            <article className="nuwa-bento-card nuwa-bento-card--featured" style={{ '--bento-delay': '0s' }}>
              <div className="nuwa-bento-card-top">
                <span className="nuwa-bento-icon" aria-hidden="true">
                  <ScanFace size={19} strokeWidth={1.85} />
                </span>
                <ConsultationTrigger className="nuwa-bento-plus-btn">
                  <Plus size={17} strokeWidth={2.2} aria-hidden="true" />
                  <span className="nuwa-blog-sr-only">Book a consultation</span>
                </ConsultationTrigger>
              </div>

              <div className="nuwa-bento-featured-media">
                <img
                  src={DIAGNOSTICS_PHOTO}
                  alt="Digital scalp trichoscopy and clinical skin assessment at Nuwa Clinic"
                  loading="lazy"
                  decoding="async"
                />
              </div>

              <div className="nuwa-bento-card-copy">
                <h3>Digital trichoscopy &amp; skin scans</h3>
                <p>
                  High-resolution scalp analysis and clinical skin imaging before any plan begins.
                  You see exactly what our doctors see, on screen, while we explain it.
                </p>
              </div>

              <span className="nuwa-bento-tag">Part of every first consultation</span>
            </article>

            {/* Card 2: Wide Top-Center Horizontal Image Card */}
            <article className="nuwa-bento-card nuwa-bento-card--wide" style={{ '--bento-delay': '0.08s' }}>
              <div className="nuwa-bento-wide-left">
                <span className="nuwa-bento-icon" aria-hidden="true">
                  <FileText size={19} strokeWidth={1.85} />
                </span>
                <div className="nuwa-bento-card-copy">
                  <h3>Written plans before treatment</h3>
                  <p>
                    An itemised clinical roadmap and transparent pricing to take home. No surprises
                    at the front desk.
                  </p>
                </div>
              </div>

              <div className="nuwa-bento-wide-media">
                <img
                  src={hospitalPhoto}
                  alt="Nuwa Clinic specialist consultation suite"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </article>

            {/* Cards 3–6: Compact Editorial Bento Cards */}
            {BENTO_SIMPLE_CARDS.map(({ id, areaClass, title, description, Icon }, idx) => (
              <article
                key={id}
                className={`nuwa-bento-card ${areaClass}`}
                style={{ '--bento-delay': `${0.14 + idx * 0.06}s` }}
              >
                <span className="nuwa-bento-icon" aria-hidden="true">
                  <Icon size={19} strokeWidth={1.85} />
                </span>
                <div className="nuwa-bento-card-copy">
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
