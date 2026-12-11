import React, { useEffect, useRef, useState } from 'react';
import { CalendarDays, HeartHandshake, ShieldCheck } from 'lucide-react';
import ConsultationForm from '../../common/ConsultationForm';

const CONSULTATION_BENEFITS = [
  { Icon: CalendarDays, text: 'Same-week consultation windows.' },
  { Icon: ShieldCheck, text: 'Safe, medically informed care pathways.' },
  { Icon: HeartHandshake, text: 'Guidance before, during and after treatment.' },
];

export default function ConsultationSection() {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const [isInView, setIsInView] = useState(false);
  const [isHeadingInView, setIsHeadingInView] = useState(false);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') {
      setIsInView(true);
      setIsHeadingInView(true);
      return;
    }

    const heading = headingRef.current;
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.target === heading) {
          setIsHeadingInView(entry.intersectionRatio >= 0.12);
        } else {
          setIsInView(entry.isIntersecting);
        }
      }
    }, { threshold: [0, 0.12] });
    observer.observe(sectionRef.current);
    observer.observe(heading);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="nuwa-book-consultation"
      ref={sectionRef}
      className={`nuwa-consultation${isInView ? ' is-inview' : ''}`}
      aria-labelledby="nuwa-consultation-heading"
    >
      <div className="nuwa-consultation-layout">
        <header className="nuwa-consultation-intro">
          <span className="nuwa-consultation-pill">Book a consultation</span>
          <h2 id="nuwa-consultation-heading" ref={headingRef} className={isHeadingInView ? 'is-inview' : undefined}>
            <span className="nuwa-consultation-heading-line">Start with a personalised</span>{' '}
            <span className="nuwa-consultation-heading-line">
              treatment{' '}
              <span className="nuwa-consultation-accent">
                plan
                <svg className="nuwa-doctors-underline" viewBox="0 0 100 12" fill="none" preserveAspectRatio="none" aria-hidden="true">
                  <path className="nuwa-doctors-underline-path" d="M2 9C25 3 75 3 98 9" pathLength="100" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                </svg>
              </span>.
            </span>
          </h2>

          <ul className="nuwa-consultation-benefits" role="list">
            {CONSULTATION_BENEFITS.map(({ Icon, text }) => (
              <li key={text}>
                <span className="nuwa-consultation-icon" aria-hidden="true"><Icon size={17} /></span>
                <span>{text}</span>
              </li>
            ))}
          </ul>
        </header>

        <ConsultationForm />
      </div>
    </section>
  );
}
