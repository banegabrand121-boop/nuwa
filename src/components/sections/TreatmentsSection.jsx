import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import useCardFan from './useCardFan';
import './DoctorsSection.css';
import './TreatmentsSection.css';

const TREATMENT_GROUPS = [
  {
    category: 'Hair',
    intro: 'Explore hair restoration options for shedding and thinning, including hair transplant, PRP and GFC treatments.',
    treatments: [
      {
        name: 'Hair Transplant',
        slug: 'hair-transplant',
        description: 'Restore density with precision-led follicular restoration for natural, long-term coverage.',
        photo: '1522335789203-aabd1fc54bc9',
      },
      {
        name: 'Hair Fall Treatment',
        slug: 'hair-fall-treatment',
        description: 'Personalised programs to address shedding, scalp inflammation and pattern loss.',
        photo: '1515377905703-c4788e51af15',
      },
      {
        name: 'PRP Treatment',
        slug: 'prp-hair-treatment',
        description: 'Platelet-rich plasma to support healthier scalp stimulation and growth cycles.',
        photo: '1556228578-8c89e6adf883',
      },
      {
        name: 'GFC Treatment',
        slug: 'gfc-hair-treatment',
        description: 'Growth factor therapy designed for progressive thinning and stronger follicles.',
        photo: '1521590832167-7e2a8ef0fb4d',
      },
    ],
  },
  {
    category: 'Skin',
    intro: 'Explore treatments for active acne, acne scars and pigmentation, along with laser options for uneven skin texture.',
    treatments: [
      {
        name: 'Acne Treatment',
        slug: 'acne-treatment',
        description: 'Evidence-based solutions for active breakouts, texture concerns and post-acne marks.',
        photo: '1524504388940-b1c1722653e1',
      },
      {
        name: 'Acne Scar Treatment',
        slug: 'acne-scar-treatment',
        description: 'Multi-modal treatments to smooth uneven texture and improve skin clarity.',
        photo: '1517841905240-472988babdf9',
      },
      {
        name: 'Pigmentation Treatment',
        slug: 'pigmentation-treatment',
        description: 'Tailored protocols to target melasma, dark spots and uneven tone.',
        photo: '1522335789203-aabd1fc54bc9',
      },
      {
        name: 'Laser Skin Treatment',
        slug: 'laser-skin-treatment',
        description: 'Clinically guided laser care for resurfacing, clarity and rejuvenation.',
        photo: '1517841905240-472988babdf9',
      },
    ],
  },
];

function TreatmentRow({ category, treatments }) {
  const gridRef = useCardFan();

  return (
    <div ref={gridRef} className="nuwa-doctors-grid nuwa-treatment-row">
      {treatments.map(({ name, slug, description, photo }) => (
        <article key={slug} className="nuwa-doctor-card nuwa-treatment-card">
          <a href={`/treatments/${slug}`} className="nuwa-treatment-link">
            <div className="nuwa-doctor-photo-wrap">
              <img
                src={`https://images.unsplash.com/photo-${photo}?auto=format&fit=crop&w=1200&q=80`}
                className="nuwa-doctor-photo"
                alt=""
                loading="lazy"
              />
            </div>
            <div className="nuwa-doctor-info">
              <p className="nuwa-doctor-specialty">{category}</p>
              <h3 className="nuwa-doctor-name">{name}</h3>
              <p className="nuwa-doctor-bio">{description}</p>
              <div className="nuwa-doctor-card-footer" aria-hidden="true">
                <span className="nuwa-doctor-profile-link">
                  <span>View treatment</span>
                  <ArrowUpRight size={15} />
                </span>
              </div>
            </div>
          </a>
        </article>
      ))}
    </div>
  );
}

export default function TreatmentsSection() {
  const headerRef = useRef(null);
  const tabRefs = useRef([]);
  const [isInView, setIsInView] = useState(false);
  const [activeTab, setActiveTab] = useState(0);

  const handleTabKeyDown = (event, index) => {
    const lastTab = TREATMENT_GROUPS.length - 1;
    let nextTab;

    switch (event.key) {
      case 'ArrowLeft':
        nextTab = index === 0 ? lastTab : index - 1;
        break;
      case 'ArrowRight':
        nextTab = index === lastTab ? 0 : index + 1;
        break;
      case 'Home':
        nextTab = 0;
        break;
      case 'End':
        nextTab = lastTab;
        break;
      default:
        return;
    }

    event.preventDefault();
    setActiveTab(nextTab);
    tabRefs.current[nextTab]?.focus();
  };

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') {
      setIsInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => setIsInView(entry.isIntersecting),
      { threshold: 0.14 }
    );
    observer.observe(headerRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="nuwa-treatments"
      className={`nuwa-doctors-section nuwa-treatments-section ${isInView ? 'is-inview' : ''}`}
      aria-labelledby="nuwa-treatments-heading"
    >
      <div className="nuwa-doctors-container">
        <div ref={headerRef} className="nuwa-doctors-header">
          <div className="nuwa-doctors-header-left">
            <span className="nuwa-doctors-pill">Explore treatments</span>
            <h2 id="nuwa-treatments-heading" className="nuwa-doctors-heading">
              <span className="nuwa-doctors-line">
                <span className="nuwa-doctors-word nuwa-doctors-word--dark nuwa-doctors-word--1">
                  Evidence-led care for
                </span>
              </span>{' '}
              <span className="nuwa-doctors-line">
                <span className="nuwa-doctors-word nuwa-doctors-word--dark nuwa-doctors-word--2">
                  hair, skin and
                </span>{' '}
                <span className="nuwa-doctors-word nuwa-doctors-word--brand nuwa-doctors-word--accent nuwa-doctors-word--3">
                  confidence.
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
            <p className="nuwa-doctors-intro" aria-live="polite">
              {TREATMENT_GROUPS[activeTab].intro}
            </p>

            <div className="nuwa-treatment-tabs" role="tablist" aria-label="Treatment categories">
              {TREATMENT_GROUPS.map(({ category }, index) => (
                <button
                  key={category}
                  ref={(button) => { tabRefs.current[index] = button; }}
                  type="button"
                  role="tab"
                  id={`nuwa-treatment-tab-${index}`}
                  className="nuwa-doctors-cta-group nuwa-treatment-tab"
                  aria-selected={activeTab === index}
                  aria-controls={`nuwa-treatment-panel-${index}`}
                  tabIndex={activeTab === index ? 0 : -1}
                  onClick={() => setActiveTab(index)}
                  onKeyDown={(event) => handleTabKeyDown(event, index)}
                >
                  <span className="nuwa-doctors-cta-main">{category}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {TREATMENT_GROUPS.map(({ category, treatments }, index) => (
          <div
            key={category}
            id={`nuwa-treatment-panel-${index}`}
            role="tabpanel"
            aria-labelledby={`nuwa-treatment-tab-${index}`}
            hidden={activeTab !== index}
          >
            {activeTab === index && <TreatmentRow category={category} treatments={treatments} />}
          </div>
        ))}
      </div>
    </section>
  );
}
