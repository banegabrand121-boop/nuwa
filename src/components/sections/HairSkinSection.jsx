import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Droplets, ScanFace, Scissors, Sparkles } from 'lucide-react';
import clinicalTeam from '../../assets/nuwa-clinical-team.jpg';
import './DoctorsSection.css';
import './HairSkinSection.css';

const TREATMENTS = [
  {
    category: 'Hair',
    title: 'Hair Fall Treatment',
    description: 'Explore what may be behind increased shedding, scalp irritation or gradual thinning. An assessment of your scalp and hair-loss history helps guide a personalised plan.',
    topics: ['Shedding pattern', 'Scalp assessment'],
    Icon: Droplets,
  },
  {
    category: 'Hair',
    title: 'Hair Transplant',
    description: 'Discuss whether follicular restoration is suitable for your pattern of hair loss. Your consultation can cover donor hair, hairline goals and the recovery timeline.',
    topics: ['Donor hair', 'Hairline planning'],
    Icon: Scissors,
  },
  {
    category: 'Skin',
    title: 'Acne Treatment',
    description: 'Get a personalised plan for active breakouts and lingering post-acne marks. Care starts by identifying the types of breakouts you have and reviewing your current skincare routine.',
    topics: ['Breakout types', 'Skincare review'],
    Icon: ScanFace,
  },
  {
    category: 'Skin',
    title: 'Acne Scar Treatment',
    description: 'Explore options for uneven texture left by acne. The type of scarring and your skin tone help guide a treatment plan, which may combine approaches.',
    topics: ['Scar type', 'Skin tone'],
    Icon: Sparkles,
  },
];

export default function HairSkinSection() {
  const sectionRef = useRef(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') {
      setIsInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => setIsInView(entry.isIntersecting),
      { threshold: 0.12 },
    );
    observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="nuwa-hair-skin"
      ref={sectionRef}
      className={`nuwa-hair-skin${isInView ? ' is-inview' : ''}`}
      aria-labelledby="nuwa-hair-skin-heading"
    >
      <div className="nuwa-hair-skin-container">
        <header className="nuwa-hair-skin-header">
          <span className="nuwa-hair-skin-pill">Explore treatments</span>
          <h2 id="nuwa-hair-skin-heading">
            <span>Evidence-led care for</span>{' '}
            <span className="nuwa-hair-skin-accent">
              hair, skin and{' '}
              <span className="nuwa-hair-skin-underlined-word">
                confidence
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
          </h2>

          <a href="/results" className="nuwa-doctors-cta-group nuwa-hair-skin-cta">
            <span className="nuwa-doctors-cta-main">View All Cases</span>
            <span className="nuwa-doctors-cta-arrow" aria-hidden="true">
              <ArrowUpRight size={19} />
            </span>
          </a>
        </header>

        <div className="nuwa-hair-skin-grid">
          <img
            className="nuwa-hair-skin-photo"
            src={clinicalTeam}
            alt="Clinical team walking together in a clinic corridor"
            width={1122}
            height={1402}
            loading="lazy"
            decoding="async"
          />

          {TREATMENTS.map(({ title, category, description, topics, Icon }) => (
            <article className="nuwa-hair-skin-card" key={title}>
              <header className="nuwa-hair-skin-card-heading">
                <span className="nuwa-hair-skin-icon" aria-hidden="true">
                  <Icon size={22} strokeWidth={1.9} />
                </span>
                <div>
                  <span className="nuwa-hair-skin-category">{category}</span>
                  <h3>{title}</h3>
                </div>
              </header>
              <p className="nuwa-hair-skin-card-copy">{description}</p>
              <ul className="nuwa-hair-skin-topics" aria-label={`${title} consultation topics`} role="list">
                {topics.map((topic) => <li key={topic}><span>{topic}</span></li>)}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
