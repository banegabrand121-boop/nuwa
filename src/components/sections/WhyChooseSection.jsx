import React, { useEffect, useRef, useState } from 'react';
import { HeartHandshake, Hospital, Microscope, Stethoscope } from 'lucide-react';
import clinicalTeam from '../../assets/nuwa-clinical-team.jpg';
import './WhyChooseSection.css';

const CARE_FEATURES = [
  { title: 'Experienced medical professionals', Icon: Stethoscope },
  { title: 'Modern medical infrastructure', Icon: Hospital },
  { title: 'Scientific, personalized approach', Icon: Microscope },
  { title: 'Patient-first treatment plans', Icon: HeartHandshake },
];

const FEATURE_DESCRIPTION = 'Long-term care, modern infrastructure and realistic treatment planning support better patient confidence.';

export default function WhyChooseSection() {
  const headerRef = useRef(null);
  const gridRef = useRef(null);
  const [headingInView, setHeadingInView] = useState(false);
  const [gridInView, setGridInView] = useState(false);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') {
      setHeadingInView(true);
      setGridInView(true);
      return;
    }

    const header = headerRef.current;
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.target === header) {
          setHeadingInView(entry.isIntersecting);
        } else {
          setGridInView(entry.isIntersecting);
        }
      }
    }, { threshold: 0.15 });

    observer.observe(header);
    observer.observe(gridRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="nuwa-why-choose" className="nuwa-why-outer" aria-labelledby="nuwa-why-heading">
      <div className="nuwa-why-container">
        <header ref={headerRef} className={`nuwa-why-header${headingInView ? ' is-inview' : ''}`}>
          <span className="nuwa-why-pill">Why choose Nuwa</span>
          <h2 id="nuwa-why-heading" className="nuwa-why-heading">
            <span className="nuwa-why-word">A premium clinical experience</span>{' '}
            <span className="nuwa-why-word nuwa-why-word--accent">
              built around trust.
              <svg className="nuwa-why-underline" viewBox="0 0 100 12" fill="none" preserveAspectRatio="none" aria-hidden="true">
                <path className="nuwa-why-underline-path" d="M2 9C25 3 75 3 98 9" pathLength="100" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
              </svg>
            </span>
          </h2>
        </header>

        <div ref={gridRef} className={`nuwa-why-grid${gridInView ? ' is-inview' : ''}`}>
          <figure className="nuwa-why-team">
            <img
              src={clinicalTeam}
              alt="Clinical team walking together in a modern clinic corridor"
              width={1122}
              height={1402}
              loading="lazy"
              decoding="async"
            />
          </figure>
          {CARE_FEATURES.map(({ title, Icon }) => (
            <article key={title} className="nuwa-why-feature">
              <span className="nuwa-why-feature-icon" aria-hidden="true">
                <Icon size={23} strokeWidth={1.9} />
              </span>
              <div>
                <h3>{title}</h3>
                <p className="nuwa-why-card-desc">{FEATURE_DESCRIPTION}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
