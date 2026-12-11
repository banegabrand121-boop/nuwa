import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  ChevronDown,
  UserCheck,
  HeartHandshake,
  Headphones,
  Sparkles,
} from 'lucide-react';
import { ConsultationTrigger } from '../../common/ConsultationModal';

const WHY_FEATURES = [
  {
    id: 'experts',
    title: 'Expert Doctors',
    desc: 'Our qualified dermatologists and hair restoration specialists are board-certified in their specialty.',
    Icon: UserCheck,
  },
  {
    id: 'patient-care',
    title: 'Patient Centered Care',
    desc: 'Calm clinical spaces and individualized treatment plans designed around safety, comfort, and clarity.',
    Icon: HeartHandshake,
  },
  {
    id: 'support',
    title: '24/7 Support',
    desc: 'Dedicated post-procedure guidance and responsive clinical follow-ups whenever you need care.',
    Icon: Headphones,
  },
];

const WhyChooseSection = () => {
  const sectionRef = useRef(null);
  const [isInView, setIsInView] = useState(false);
  const [openId, setOpenId] = useState('experts');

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
      { threshold: 0.14 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const toggleItem = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="nuwa-why-choose"
      ref={sectionRef}
      className={`nuwa-why-outer ${isInView ? 'is-inview' : ''}`}
      aria-labelledby="nuwa-why-heading"
    >
      <div className="nuwa-why-banner">
        {/* Two Opposing Translucent Half-Circle Arcs matching Figma Reference */}
        <span className="nuwa-why-arc nuwa-why-arc--top" aria-hidden="true" />
        <span className="nuwa-why-arc nuwa-why-arc--bottom" aria-hidden="true" />

        {/* Centered Top Header Block */}
        <div className="nuwa-why-header">
          <span className="nuwa-why-pill">Why choose Nuwa Clinic</span>

          <h2 id="nuwa-why-heading" className="nuwa-why-heading">
            <span className="nuwa-why-line">
              <span className="nuwa-why-word nuwa-why-word--dark nuwa-why-word--1">
                Personalised care
              </span>
            </span>
            <span className="nuwa-why-line">
              <span className="nuwa-why-word nuwa-why-word--dark nuwa-why-word--2">
                at every
              </span>{' '}
              <span className="nuwa-why-word nuwa-why-word--brand nuwa-why-word--accent nuwa-why-word--3">
                step.
                <svg
                  className="nuwa-why-underline"
                  viewBox="0 0 100 12"
                  fill="none"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path
                    className="nuwa-why-underline-path"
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

          <ConsultationTrigger className="nuwa-why-cta-group">
            <span className="nuwa-why-cta-main">Book Appointment</span>
            <span className="nuwa-why-cta-arrow" aria-hidden="true">
              <ArrowUpRight size={19} />
            </span>
          </ConsultationTrigger>
        </div>

        {/* Center Floating Pure White Card with Protruding Oval Portrait */}
        <div className="nuwa-why-card">
          {/* Left Column: Brand Pill + Heading + Copy */}
          <div className="nuwa-why-card-left">
            <div className="nuwa-why-brand-lockup">
              <span className="nuwa-why-brand-icon" aria-hidden="true">
                <Sparkles size={14} strokeWidth={2.1} />
              </span>
              <span className="nuwa-why-brand-tag">Nuwa Clinic</span>
            </div>

            <h3 className="nuwa-why-card-title">
              Outstanding Care for Every Patient
            </h3>

            <p className="nuwa-why-card-desc">
              Experience personalized dermatology and hair restoration care designed for your
              comfort. Our dedicated team focuses on your needs for safe, natural results.
            </p>
          </div>

          {/* Center Column: Tall Protruding Oval Portrait matching Figma */}
          <div className="nuwa-why-oval-wrap">
            <div className="nuwa-why-oval-frame">
              <img
                src="https://images.unsplash.com/photo-1582750433449-648ed127bb54?auto=format&fit=crop&w=700&q=85"
                alt="Nuwa Clinic specialist consulting with patient"
                className="nuwa-why-oval-img"
                loading="lazy"
              />
            </div>
          </div>

          {/* Right Column: Interactive Accordion List matching Figma */}
          <div className="nuwa-why-accordion">
            {WHY_FEATURES.map(({ id, title, desc, Icon }) => {
              const isOpen = openId === id;
              return (
                <div
                  key={id}
                  className={`nuwa-why-acc-item ${isOpen ? 'is-open' : ''}`}
                >
                  <button
                    type="button"
                    className="nuwa-why-acc-trigger"
                    aria-expanded={isOpen}
                    onClick={() => toggleItem(id)}
                  >
                    <span className="nuwa-why-acc-left">
                      <span className="nuwa-why-acc-icon" aria-hidden="true">
                        <Icon size={17} strokeWidth={1.9} />
                      </span>
                      <span className="nuwa-why-acc-title">{title}</span>
                    </span>
                    <ChevronDown size={17} className="nuwa-why-acc-chevron" />
                  </button>

                  <div className="nuwa-why-acc-panel">
                    <div className="nuwa-why-acc-panel-inner">
                      <p className="nuwa-why-acc-desc">{desc}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseSection;
