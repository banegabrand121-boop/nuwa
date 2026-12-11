import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, CalendarDays, HeartHandshake, ShieldCheck } from 'lucide-react';
import './DoctorsSection.css';
import './ConsultationSection.css';

const TREATMENT_CATEGORIES = [
  'Hair Transplant',
  'Hair Fall Treatment',
  'PRP Treatment',
  'Acne Treatment',
  'Pigmentation Treatment',
  'Laser Hair Removal',
  'Skin Rejuvenation',
];

const CLINIC_LOCATIONS = ['Milan Clinic', 'Sapphire Centre', 'Rosewood Skin Studio'];

const CONSULTATION_BENEFITS = [
  { Icon: CalendarDays, text: 'Same-week consultation windows.' },
  { Icon: ShieldCheck, text: 'Safe, medically informed care pathways.' },
  { Icon: HeartHandshake, text: 'Guidance before, during and after treatment.' },
];

const ENQUIRY_FIELDS = [
  ['fullName', 'Full Name'],
  ['mobile', 'Mobile Number'],
  ['email', 'Email Address'],
  ['treatment', 'Treatment Category'],
  ['location', 'Preferred Clinic Location'],
  ['date', 'Preferred Date'],
  ['time', 'Preferred Time'],
  ['message', 'Message'],
];

export default function ConsultationSection() {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const [isInView, setIsInView] = useState(false);
  const [isHeadingInView, setIsHeadingInView] = useState(false);
  const [hasPreparedEnquiry, setHasPreparedEnquiry] = useState(false);
  const now = new Date();
  const today = new Date(now.getTime() - now.getTimezoneOffset() * 60_000).toISOString().slice(0, 10);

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

  function handleSubmit(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const details = ENQUIRY_FIELDS.flatMap(([name, label]) => {
      const value = data.get(name)?.trim();
      return value ? [`${label}: ${value}`] : [];
    });
    const subject = encodeURIComponent('Nuwa Clinic consultation enquiry');
    const body = encodeURIComponent([
      'Hello Nuwa Clinic,',
      '',
      'I would like to request a consultation.',
      '',
      ...details,
      '',
      'I consent to being contacted about this enquiry.',
    ].join('\r\n'));

    setHasPreparedEnquiry(true);
    window.location.href = `mailto:hello@nuwa-clinic.com?subject=${subject}&body=${body}`;
  }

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

        <form className="nuwa-consultation-form" aria-labelledby="nuwa-consultation-form-heading" onSubmit={handleSubmit}>
          <h3 id="nuwa-consultation-form-heading">Your consultation details</h3>
          <div className="nuwa-consultation-fields">
            <label>
              Full Name
              <input name="fullName" autoComplete="name" type="text" placeholder="Enter your full name" maxLength={100} required />
            </label>
            <label>
              Mobile Number
              <input name="mobile" autoComplete="tel" type="tel" placeholder="Enter your mobile number" minLength={7} maxLength={24} required />
            </label>
            <label className="nuwa-consultation-field-wide">
              Email Address
              <input name="email" autoComplete="email" type="email" placeholder="you@example.com" maxLength={254} required />
            </label>
            <label>
              Treatment Category
              <select name="treatment" defaultValue="" required>
                <option value="" disabled>Select a treatment</option>
                {TREATMENT_CATEGORIES.map((category) => <option key={category}>{category}</option>)}
              </select>
            </label>
            <label>
              Preferred Clinic Location
              <select name="location" defaultValue="" required>
                <option value="" disabled>Select a clinic</option>
                {CLINIC_LOCATIONS.map((location) => <option key={location}>{location}</option>)}
              </select>
            </label>
            <label>
              <span>Preferred Date <small>(optional)</small></span>
              <input name="date" type="date" min={today} />
            </label>
            <label>
              <span>Preferred Time <small>(optional)</small></span>
              <input name="time" type="time" />
            </label>
            <label className="nuwa-consultation-field-wide">
              <span>Message <small>(optional)</small></span>
              <textarea name="message" rows={3} maxLength={450} />
            </label>
          </div>

          <label className="nuwa-consultation-consent">
            <input name="consent" type="checkbox" required />
            <span>I consent to being contacted by Nuwa Clinic regarding my enquiry and understand that my data will be handled securely.</span>
          </label>

          <div className="nuwa-consultation-actions">
            <button type="submit" className="nuwa-doctors-cta-group">
              <span className="nuwa-doctors-cta-main">Book Consultation</span>
              <span className="nuwa-doctors-cta-arrow" aria-hidden="true"><ArrowUpRight size={19} /></span>
            </button>
            <p role="status">
              {hasPreparedEnquiry ? 'Send the draft from your email app to complete your enquiry.' : 'Opens a draft in your email app.'}
            </p>
          </div>
        </form>
      </div>
    </section>
  );
}
