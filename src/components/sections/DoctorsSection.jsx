import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import './DoctorsSection.css';

const DOCTORS = [
  {
    name: 'Dr. Sarita Sharma',
    specialty: 'Hair restoration and scalp disorders',
    credentials: 'MD (Dermatology), Fellowship in Hair Restoration',
    bio: 'Dr. Sharma combines detailed scalp analysis with evidence-led care to create tailored treatment plans for lasting confidence.',
    experience: '14+ years',
    profileUrl: '/doctors/dr-sarita-sharma',
    image:
      'https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=720&q=85',
  },
  {
    name: 'Dr. Anirudh Mehra',
    specialty: 'Laser, pigmentation and skin rejuvenation',
    credentials: 'MS, Aesthetic Dermatology',
    bio: 'Dr. Mehra focuses on advanced, minimal-downtime skin procedures for modern, patient-first outcomes.',
    experience: '11+ years',
    profileUrl: '/doctors/dr-anirudh-mehra',
    image:
      'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=720&q=85',
  },
  {
    name: 'Dr. Nisha Kapoor',
    specialty: 'Acne management and facial aesthetics',
    credentials: 'MBBS, DNB Dermatology',
    bio: 'Dr. Kapoor blends medical expertise with aesthetic precision to help patients achieve healthy, balanced skin.',
    experience: '9+ years',
    profileUrl: '/doctors/dr-nisha-kapoor',
    image:
      'https://images.unsplash.com/photo-1651008376811-b90baee60c1f?auto=format&fit=crop&w=720&q=85',
  },
  {
    name: 'Dr. Vikram Verma',
    specialty: 'Aesthetic injectables & anti-aging care',
    credentials: 'MD (Dermatology), Aesthetic Medicine',
    bio: 'Dr. Verma specializes in subtle, anatomically guided facial rejuvenation focused on natural, balanced clinical results.',
    experience: '12+ years',
    profileUrl: '/doctors/dr-vikram-verma',
    image:
      'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=720&q=85',
  },
];

const DoctorsSection = () => {
  const sectionRef = useRef(null);
  const gridRef = useRef(null);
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
      { threshold: 0.14 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Scroll-linked fan-out: cards start fanned/tilted together and glide into their exact 3-column positions as you scroll
  useEffect(() => {
    const gridEl = gridRef.current;
    if (!gridEl) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      gridEl.style.setProperty('--fan', '0');
      return;
    }

    let rafId = null;

    const updateFanProgress = () => {
      rafId = null;
      const rect = gridEl.getBoundingClientRect();
      const vh = window.innerHeight || 900;

      // Start fanned (1) when grid enters near bottom of viewport; fully settled (0) by upper-middle of viewport
      const startY = vh * 0.92;
      const endY = vh * 0.34;
      const raw = (rect.top - endY) / (startY - endY);
      const clamped = Math.max(0, Math.min(1, raw));
      // Smooth ease-in-out curve for luxury feel
      const eased = clamped * clamped * (3 - 2 * clamped);
      gridEl.style.setProperty('--fan', eased.toFixed(4));
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = requestAnimationFrame(updateFanProgress);
      }
    };

    updateFanProgress();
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
      id="nuwa-doctors"
      ref={sectionRef}
      className={`nuwa-doctors-section ${isInView ? 'is-inview' : ''}`}
      aria-labelledby="nuwa-doctors-heading"
    >
      <div className="nuwa-doctors-container">
        {/* Top Split Header Row matching Figma */}
        <div className="nuwa-doctors-header">
          <div className="nuwa-doctors-header-left">
            <span className="nuwa-doctors-pill">Doctors &amp; experts</span>

            <h2 id="nuwa-doctors-heading" className="nuwa-doctors-heading">
              <span className="nuwa-doctors-line">
                <span className="nuwa-doctors-word nuwa-doctors-word--dark nuwa-doctors-word--1">
                  Clinical specialists
                </span>
              </span>
              <span className="nuwa-doctors-line">
                <span className="nuwa-doctors-word nuwa-doctors-word--dark nuwa-doctors-word--2">
                  with a
                </span>{' '}
                <span className="nuwa-doctors-word nuwa-doctors-word--brand nuwa-doctors-word--accent nuwa-doctors-word--3">
                  patient-first lens.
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
              </span>
            </h2>
          </div>

          <div className="nuwa-doctors-header-right">
            <p className="nuwa-doctors-intro">
              Meet a dedicated clinical team committed to helping you make confident decisions about
              your skin and hair health, with clear guidance and individualized care.
            </p>

            <a href="/doctors" className="nuwa-doctors-cta-group">
              <span className="nuwa-doctors-cta-main">View all experts</span>
              <span className="nuwa-doctors-cta-arrow" aria-hidden="true">
                <ArrowUpRight size={19} />
              </span>
            </a>
          </div>
        </div>

        {/* 3-Card Grid: Starts fanned like a 3-card deck and glides into 3 columns on scroll */}
        <div ref={gridRef} className="nuwa-doctors-grid" style={{ '--fan': 1 }}>
          {DOCTORS.map((doc, index) => (
            <article
              key={doc.name}
              className={`nuwa-doctor-card nuwa-doctor-card--${index + 1}`}
            >
              <a
                href={doc.profileUrl}
                className="nuwa-doctor-photo-wrap"
                aria-label={`View profile of ${doc.name}`}
              >
                <img
                  src={doc.image}
                  alt={`${doc.name} — ${doc.specialty}`}
                  className="nuwa-doctor-photo"
                  loading="lazy"
                />
              </a>

              <div className="nuwa-doctor-info">
                <h3 className="nuwa-doctor-name">{doc.name}</h3>
                <p className="nuwa-doctor-specialty">{doc.specialty}</p>
                <p className="nuwa-doctor-credentials">{doc.credentials}</p>
                <p className="nuwa-doctor-bio">{doc.bio}</p>

                <div className="nuwa-doctor-card-footer">
                  <span className="nuwa-doctor-exp-meta">{doc.experience} experience</span>
                  <a href={doc.profileUrl} className="nuwa-doctor-profile-link">
                    <span>View Profile</span>
                    <ArrowUpRight size={15} />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DoctorsSection;
