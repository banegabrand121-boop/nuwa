import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import firstDoctorPhoto from '../../assets/doc1.png';
import secondDoctorPhoto from '../../assets/doc2.png';
import './DoctorsSection.css';

const DOCTORS = [
  {
    name: 'Dr. Sarita Sharma',
    specialty: 'Hair restoration and scalp disorders',
    credentials: 'MD (Dermatology), Fellowship in Hair Restoration',
    bio: 'Dr. Sharma combines detailed scalp analysis with evidence-led care to create tailored treatment plans for lasting confidence.',
    experience: '14+ years',
    profileUrl: '/doctors/dr-sarita-sharma',
    image: firstDoctorPhoto,
  },
  {
    name: 'Dr. Anirudh Mehra',
    specialty: 'Laser, pigmentation and skin rejuvenation',
    credentials: 'MS, Aesthetic Dermatology',
    bio: 'Dr. Mehra focuses on advanced, minimal-downtime skin procedures for modern, patient-first outcomes.',
    experience: '11+ years',
    profileUrl: '/doctors/dr-anirudh-mehra',
    image: secondDoctorPhoto,
  },
];

const DoctorsSection = () => {
  const sectionRef = useRef(null);
  const gridRef = useRef(null);
  const [isInView, setIsInView] = useState(false);
  const [isGridInView, setIsGridInView] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    const grid = gridRef.current;
    if (!section || !grid || typeof IntersectionObserver === 'undefined') {
      setIsInView(true);
      setIsGridInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.target === section) {
            setIsInView(entry.isIntersecting);
          } else {
            setIsGridInView(entry.isIntersecting);
          }
        }
      },
      { threshold: 0.14 }
    );

    observer.observe(section);
    observer.observe(grid);
    return () => observer.disconnect();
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
                <span className="nuwa-doctors-word nuwa-doctors-word--brand nuwa-doctors-word--3">
                  patient-first{' '}
                  <span className="nuwa-doctors-word--accent">
                    lens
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
                  </span>.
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

        <div ref={gridRef} className={`nuwa-doctors-grid${isGridInView ? ' is-inview' : ''}`}>
          {DOCTORS.map((doc) => (
            <article key={doc.name} className="nuwa-doctor-card">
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
                <div className="nuwa-doctor-identity">
                  <h3 className="nuwa-doctor-name">{doc.name}</h3>
                  <p className="nuwa-doctor-specialty">{doc.specialty}</p>
                  <p className="nuwa-doctor-credentials">{doc.credentials}</p>
                </div>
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
