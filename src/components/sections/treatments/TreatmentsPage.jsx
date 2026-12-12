import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowUpRight,
  CalendarCheck,
  CheckCircle2,
  Clock3,
  FileText,
  ScanFace,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  X,
} from 'lucide-react';
import { ConsultationTrigger } from '../../common/ConsultationModal';
import ProblemsSection from '../home/ProblemsSection';

const TREATMENTS_CATALOG = [
  {
    slug: 'hair-transplant',
    name: 'Hair Transplant',
    category: 'Hair Treatments',
    categoryKey: 'hair',
    tags: ['hair'],
    duration: 'Day procedure',
    sessions: '1 primary session',
    highlights: ['Natural hairline design', 'High-density grafting'],
    description:
      'Restore hair density with precision-led follicular restoration for natural, long-term coverage.',
    overview:
      'Our dermatologist-led follicular restoration combines digital scalp mapping, careful donor preservation and artistic hairline planning so transplanted hair grows naturally in angle, direction and density.',
    idealFor: [
      'Pattern hair thinning or receding hairlines',
      'Crown thinning with healthy donor density',
      'Patients seeking a permanent, low-maintenance restoration',
    ],
    image:
      'https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&w=1000&q=85',
  },
  {
    slug: 'hair-fall-treatment',
    name: 'Hair Fall Treatment',
    category: 'Hair Treatments',
    categoryKey: 'hair',
    tags: ['hair'],
    duration: '30–45 mins',
    sessions: 'Custom monthly plan',
    highlights: ['Scalp trichoscopy', 'Root-cause protocol'],
    description:
      'Personalised programs to address shedding, scalp inflammation and pattern loss.',
    overview:
      'Every hair fall journey starts with high-resolution trichoscopy and medical history review to uncover nutritional, hormonal, stress-related or scalp-health triggers before building a sustainable protocol.',
    idealFor: [
      'Sudden or seasonal increased shedding',
      'Scalp sensitivity, flaking or inflammation',
      'Early-stage thinning needing medical stabilisation',
    ],
    image:
      'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1000&q=85',
  },
  {
    slug: 'prp-hair-treatment',
    name: 'PRP Treatment',
    category: 'Hair Treatments',
    categoryKey: 'hair',
    tags: ['hair'],
    duration: '45 mins',
    sessions: '4–6 sessions',
    highlights: ['Autologous growth factors', 'Minimal downtime'],
    description:
      'Platelet-rich plasma therapy to support healthier scalp stimulation and growth cycles.',
    overview:
      'PRP concentrates regenerative platelets from your own blood and delivers them cleanly into thinning scalp zones to nourish weakened follicles and support thicker hair shafts over structured sessions.',
    idealFor: [
      'Early-to-moderate hair thinning',
      'Post-shedding density recovery',
      'Supportive care alongside hair transplant recovery',
    ],
    image:
      'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1000&q=85',
  },
  {
    slug: 'gfc-hair-treatment',
    name: 'GFC Treatment',
    category: 'Hair Treatments',
    categoryKey: 'hair',
    tags: ['hair'],
    duration: '45 mins',
    sessions: '3–4 sessions',
    highlights: ['Concentrated growth factors', 'Gentle comfort protocol'],
    description:
      'Growth factor therapy designed for progressive thinning and stronger follicles.',
    overview:
      'Growth Factor Concentrate (GFC) extracts high-purity acellular growth factors for targeted scalp revitalisation with reduced post-session tenderness and consistent follicular support.',
    idealFor: [
      'Progressive thinning and miniaturised strands',
      'Patients seeking concentrated non-surgical hair support',
      'Men and women in early stages of pattern loss',
    ],
    image:
      'https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=1000&q=85',
  },
  {
    slug: 'exosome-therapy',
    name: 'Exosome Therapy',
    category: 'Hair Treatments',
    categoryKey: 'hair',
    tags: ['hair'],
    duration: '45–60 mins',
    sessions: '2–3 sessions',
    highlights: ['Regenerative signalling', 'Scalp environment care'],
    description:
      'Advanced regenerative care to strengthen the scalp environment and support recovery.',
    overview:
      'Clinically formulated regenerative therapy designed to calm scalp inflammation, support cellular renewal around dormant follicles and complement modern hair restoration plans.',
    idealFor: [
      'Stubborn thinning needing advanced regenerative care',
      'Compromised scalp vitality or slow growth response',
      'Patients seeking minimal-downtime intensive scalp support',
    ],
    image:
      'https://images.unsplash.com/photo-1556228578-8c89e6adf883?auto=format&fit=crop&w=1000&q=85',
  },
  {
    slug: 'laser-hair-removal',
    name: 'Laser Hair Removal',
    category: 'Hair Treatments',
    categoryKey: 'hair',
    tags: ['hair', 'laser'],
    duration: '20–60 mins',
    sessions: '6–8 sessions',
    highlights: ['US-FDA approved laser', 'Cooling comfort tip'],
    description: 'Long-term hair reduction with precise, skin-safe technology.',
    overview:
      'Calibrated multi-wavelength diode and Nd:YAG laser platforms tailored to Indian skin tones for smooth, long-term reduction across face and body with integrated contact cooling.',
    idealFor: [
      'Unwanted facial or body hair',
      'Recurring ingrown hairs and razor bumps',
      'Patients wanting predictable, smooth long-term care',
    ],
    image:
      'https://images.unsplash.com/photo-1560750588-73207b1ef5b8?auto=format&fit=crop&w=1000&q=85',
  },
  {
    slug: 'acne-treatment',
    name: 'Acne Treatment',
    category: 'Skin Treatments',
    categoryKey: 'skin',
    tags: ['skin'],
    duration: '30–45 mins',
    sessions: 'Staged care plan',
    highlights: ['Medical-grade peels', 'Barrier-safe plans'],
    description:
      'Evidence-based solutions for active breakouts, texture concerns and post-acne marks.',
    overview:
      'Targeted dermatology care combining clinical assessment, non-irritating home formulations and in-clinic anti-inflammatory peels or light therapy to calm active acne and prevent future scarring.',
    idealFor: [
      'Active whiteheads, blackheads and inflammatory acne',
      'Adult or hormonal breakouts',
      'Oily congestion and lingering red or brown marks',
    ],
    image:
      'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=1000&q=85',
  },
  {
    slug: 'acne-scar-treatment',
    name: 'Acne Scar Treatment',
    category: 'Skin Treatments',
    categoryKey: 'skin',
    tags: ['skin', 'laser'],
    duration: '45–60 mins',
    sessions: '4–6 sessions',
    highlights: ['Multi-modal resurfacing', 'Collagen remodelling'],
    description:
      'Multi-modal treatments to smooth uneven texture and improve skin clarity.',
    overview:
      'Because scars vary between rolling, boxcar and ice-pick patterns, our doctors combine subcision, microneedling RF and fractional resurfacing tailored to your scar depth and skin tone.',
    idealFor: [
      'Indented post-acne scars and uneven skin texture',
      'Enlarged pores and rough cheek zones',
      'Patients seeking steady collagen remodelling',
    ],
    image:
      'https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&w=1000&q=85',
  },
  {
    slug: 'pigmentation-treatment',
    name: 'Pigmentation Treatment',
    category: 'Skin Treatments',
    categoryKey: 'skin',
    tags: ['skin', 'laser'],
    duration: '35–45 mins',
    sessions: '4–6 sessions',
    highlights: ['Melasma-safe protocols', 'Even luminous tone'],
    description: 'Tailored protocols to target melasma, dark spots and uneven tone.',
    overview:
      'Gentle Q-switched laser toning, brightening peels and pigment-regulating home regimens carefully balanced to fade stubborn spots without triggering rebound darkening.',
    idealFor: [
      'Melasma, sun spots and post-inflammatory darkening',
      'Uneven skin tone and dull complexion',
      'Sun-damaged facial and neck skin',
    ],
    image:
      'https://images.unsplash.com/photo-1596755389378-c31d21fd1273?auto=format&fit=crop&w=1000&q=85',
  },
  {
    slug: 'laser-skin-treatment',
    name: 'Laser Skin Treatment',
    category: 'Skin Treatments',
    categoryKey: 'skin',
    tags: ['skin', 'laser'],
    duration: '40–50 mins',
    sessions: '3–5 sessions',
    highlights: ['Precision resurfacing', 'Clarity & glow'],
    description: 'Clinically guided laser care for resurfacing, clarity and rejuvenation.',
    overview:
      'Dermatologist-calibrated laser platforms designed to refine open pores, brighten uneven tone, soften fine lines and refresh overall radiance with predictable recovery windows.',
    idealFor: [
      'Dull, sun-stressed skin and enlarged pores',
      'Early fine lines and uneven surface texture',
      'Patients looking for clinically guided skin renewal',
    ],
    image:
      'https://images.unsplash.com/photo-1552693673-1bf958298935?auto=format&fit=crop&w=1000&q=85',
  },
  {
    slug: 'lip-fillers',
    name: 'Lip Fillers',
    category: 'Skin Treatments',
    categoryKey: 'skin',
    tags: ['skin', 'laser'],
    duration: '30–40 mins',
    sessions: '1 session',
    highlights: ['Natural facial harmony', 'Hyaluronic precision'],
    description: 'Balanced, subtle enhancement designed to support natural facial harmony.',
    overview:
      'Performed exclusively by trained aesthetic doctors using premium hyaluronic acid micro-placement to restore hydration, soften lip borders and enhance natural proportion without overfilling.',
    idealFor: [
      'Subtle volume restoration and lip hydration',
      'Balancing natural lip symmetry and contour',
      'Patients seeking understated, natural-looking results',
    ],
    image:
      'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=1000&q=85',
  },
  {
    slug: 'hifu-treatment',
    name: 'HIFU Treatment',
    category: 'Skin Treatments',
    categoryKey: 'skin',
    tags: ['skin', 'laser'],
    duration: '45–60 mins',
    sessions: '1–2 sessions / year',
    highlights: ['Non-surgical lifting', 'Zero downtime'],
    description: 'Non-surgical lifting therapy to tighten skin and refine facial contours.',
    overview:
      'High-Intensity Focused Ultrasound delivers controlled micro-thermal energy to deeper structural layers, stimulating progressive collagen tightening along the jawline, cheeks and neck.',
    idealFor: [
      'Mild-to-moderate skin laxity along jawline or neck',
      'Non-invasive facial contour refinement',
      'Patients wanting gradual tightening with no downtime',
    ],
    image:
      'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&w=1000&q=85',
  },
];

const FILTER_TABS = [
  { key: 'all', shortLabel: 'All', suffix: ' Treatments', count: 12 },
  { key: 'hair', shortLabel: 'Hair', suffix: ' Treatments', count: 6 },
  { key: 'skin', shortLabel: 'Skin', suffix: ' Treatments', count: 6 },
];

const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Clinical assessment',
    description:
      'Digital trichoscopy or dermatological skin analysis to diagnose root causes before recommending care.',
    Icon: ScanFace,
  },
  {
    number: '02',
    title: 'Written roadmap',
    description:
      'Transparent treatment plan with session timelines, expected recovery and clear upfront guidance.',
    Icon: FileText,
  },
  {
    number: '03',
    title: 'Specialist procedure',
    description:
      'Performed in calm clinical suites with US-FDA approved devices and comfort-led protocols.',
    Icon: Stethoscope,
  },
  {
    number: '04',
    title: 'Guided follow-up',
    description:
      'Structured post-care routines and progress reviews to support steady, natural-looking outcomes.',
    Icon: CalendarCheck,
  },
];

export default function TreatmentsPage({ initialSlug = null }) {
  const heroRef = useRef(null);
  const catalogRef = useRef(null);
  const processRef = useRef(null);
  const detailDialogRef = useRef(null);

  const initialTreatment = useMemo(
    () =>
      initialSlug
        ? TREATMENTS_CATALOG.find((item) => item.slug === initialSlug.toLowerCase()) ?? null
        : null,
    [initialSlug]
  );

  const [activeFilter, setActiveFilter] = useState(
    initialTreatment ? initialTreatment.categoryKey : 'all'
  );
  const [selectedTreatment, setSelectedTreatment] = useState(null);
  const [isHeroInView, setIsHeroInView] = useState(false);
  const [isCatalogInView, setIsCatalogInView] = useState(false);
  const [isProcessInView, setIsProcessInView] = useState(false);

  const visibleTreatments = useMemo(() => {
    if (activeFilter === 'all') return TREATMENTS_CATALOG;
    return TREATMENTS_CATALOG.filter((item) => item.tags.includes(activeFilter));
  }, [activeFilter]);

  useEffect(() => {
    document.title = initialTreatment
      ? `${initialTreatment.name} | Treatments | Nuwa Clinic`
      : 'Treatments | Nuwa Clinic';
  }, [initialTreatment]);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') {
      setIsHeroInView(true);
      setIsCatalogInView(true);
      setIsProcessInView(true);
      return;
    }

    const observeSection = (el, setter, threshold = 0.08) => {
      if (!el) return null;
      const observer = new IntersectionObserver(
        ([entry]) => setter(entry.isIntersecting),
        { threshold }
      );
      observer.observe(el);
      return observer;
    };

    const obs1 = observeSection(heroRef.current, setIsHeroInView, 0.1);
    const obs2 = observeSection(catalogRef.current, setIsCatalogInView, 0.04);
    const obs3 = observeSection(processRef.current, setIsProcessInView, 0.12);

    return () => {
      obs1?.disconnect();
      obs2?.disconnect();
      obs3?.disconnect();
    };
  }, []);

  useEffect(() => {
    const dialog = detailDialogRef.current;
    if (!dialog) return;

    if (selectedTreatment) {
      if (!dialog.open) dialog.showModal?.();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [selectedTreatment]);

  const handleDialogBackdropClick = (event) => {
    if (event.target === event.currentTarget) {
      setSelectedTreatment(null);
    }
  };

  return (
    <div className="nuwa-tpage">
      {/* Centered Hero Header + Category Filters */}
      <section
        ref={heroRef}
        className={`nuwa-tpage-hero${isHeroInView ? ' is-inview' : ''}`}
        aria-labelledby="nuwa-tpage-heading"
      >
        <div className="nuwa-tpage-container">
          <header className="nuwa-tpage-header">
            <span className="nuwa-consultation-pill">Clinical Treatments</span>
            <h1 id="nuwa-tpage-heading">
              Evidence-led care for
              <br />
              hair, skin and{' '}
              <span className="nuwa-consultation-accent">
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
              </span>
              .
            </h1>
            <p>
              Dermatologist-guided hair restoration, clinical skincare, medical lasers and subtle
              aesthetic procedures tailored to your individual goals.
            </p>
          </header>

          {/* Featured Spotlight Banner when visiting a specific /treatments/:slug URL */}
          {initialTreatment && (
            <article className="nuwa-tpage-spotlight" aria-label={initialTreatment.name}>
              <div className="nuwa-tpage-spotlight-media">
                <img
                  src={initialTreatment.image}
                  alt={initialTreatment.name}
                  loading="eager"
                  decoding="async"
                />
                <span className="nuwa-tpage-spotlight-cat">{initialTreatment.category}</span>
              </div>

              <div className="nuwa-tpage-spotlight-body">
                <div className="nuwa-tpage-spotlight-meta">
                  <span>
                    <Clock3 size={14} strokeWidth={2} aria-hidden="true" />
                    {initialTreatment.duration}
                  </span>
                  <span>
                    <Sparkles size={14} strokeWidth={2} aria-hidden="true" />
                    {initialTreatment.sessions}
                  </span>
                </div>

                <h2>{initialTreatment.name}</h2>
                <p className="nuwa-tpage-spotlight-desc">{initialTreatment.overview}</p>

                <ul className="nuwa-tpage-spotlight-list" role="list">
                  {initialTreatment.idealFor.map((point) => (
                    <li key={point}>
                      <CheckCircle2 size={15} strokeWidth={2} aria-hidden="true" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="nuwa-tpage-spotlight-actions">
                  <ConsultationTrigger className="nuwa-doctors-cta-group">
                    <span className="nuwa-doctors-cta-main">Book Consultation</span>
                    <span className="nuwa-doctors-cta-arrow" aria-hidden="true">
                      <ArrowUpRight size={19} />
                    </span>
                  </ConsultationTrigger>

                  <a href="/treatments" className="nuwa-tpage-all-link">
                    Explore all 12 treatments
                  </a>
                </div>
              </div>
            </article>
          )}

          {/* Category Filter Tabs — Always 3 tabs in 1 row */}
          <div className="nuwa-tpage-tabs" role="tablist" aria-label="Filter clinical treatments">
            {FILTER_TABS.map(({ key, shortLabel, suffix, count }) => (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={activeFilter === key}
                className={`nuwa-tpage-tab${activeFilter === key ? ' is-active' : ''}`}
                onClick={() => setActiveFilter(key)}
              >
                <span className="nuwa-tpage-tab-label">
                  {shortLabel}
                  <span className="nuwa-tpage-tab-suffix">{suffix}</span>
                </span>
                <span className="nuwa-tpage-tab-count">{count}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Treatments Catalog Grid */}
      <section
        ref={catalogRef}
        className={`nuwa-tpage-catalog${isCatalogInView ? ' is-inview' : ''}`}
        aria-label="Clinical treatments directory"
      >
        <div className="nuwa-tpage-container">
          <div className="nuwa-tpage-grid">
            {visibleTreatments.map((item, index) => (
              <article
                key={item.slug}
                className={`nuwa-tpage-card${
                  initialTreatment?.slug === item.slug ? ' is-highlighted' : ''
                }`}
                style={{
                  '--tcard-delay': `${(index % 3) * 0.08}s`,
                  '--tcard-stack-index': index,
                }}
              >
                <div className="nuwa-tpage-card-media">
                  <img
                    src={item.image}
                    alt={`${item.name} — ${item.category}`}
                    loading="lazy"
                    decoding="async"
                    className="nuwa-tpage-card-img"
                  />
                  <span className="nuwa-tpage-card-cat">{item.category}</span>
                  <span className="nuwa-tpage-card-time">
                    <Clock3 size={12} strokeWidth={2} aria-hidden="true" />
                    {item.duration}
                  </span>
                </div>

                <div className="nuwa-tpage-card-body">
                  <h2 className="nuwa-tpage-card-title">{item.name}</h2>
                  <p className="nuwa-tpage-card-desc">{item.description}</p>

                  <ul className="nuwa-tpage-card-chips" role="list">
                    {item.highlights.map((chip) => (
                      <li key={chip}>{chip}</li>
                    ))}
                  </ul>

                  <div className="nuwa-tpage-card-footer">
                    <button
                      type="button"
                      className="nuwa-tpage-detail-btn"
                      onClick={() => setSelectedTreatment(item)}
                    >
                      <span>View Details</span>
                      <span className="nuwa-blog-read-arrow" aria-hidden="true">
                        <ArrowUpRight size={15} strokeWidth={2.1} />
                      </span>
                    </button>

                    <ConsultationTrigger className="nuwa-tpage-book-pill">
                      Book
                    </ConsultationTrigger>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4-Step Clinical Journey Section (Why Choose Nuwa Clinic Arc Background) */}
      <section
        ref={processRef}
        className={`nuwa-tpage-process${isProcessInView ? ' is-inview' : ''}`}
        aria-labelledby="nuwa-tpage-process-heading"
      >
        <span className="nuwa-why-arc nuwa-why-arc--top nuwa-tpage-arc--top" aria-hidden="true" />
        <span className="nuwa-why-arc nuwa-why-arc--bottom nuwa-tpage-arc--bottom" aria-hidden="true" />

        <div className="nuwa-tpage-container nuwa-tpage-process-inner">
          <header className="nuwa-tpage-process-header">
            <span className="nuwa-different-eyebrow">
              <ShieldCheck size={14} strokeWidth={2} aria-hidden="true" />
              <span>Your clinical journey</span>
            </span>
            <h2 id="nuwa-tpage-process-heading" className="nuwa-tpage-process-heading">
              How every treatment
              <br />
              <span className="nuwa-consultation-accent">
                begins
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
            </h2>
          </header>

          <div className="nuwa-tpage-steps-grid">
            {PROCESS_STEPS.map(({ number, title, description, Icon }, idx) => (
              <article
                key={number}
                className="nuwa-tpage-step-card"
                style={{ '--step-delay': `${idx * 0.09}s` }}
              >
                <div className="nuwa-tpage-step-top">
                  <span className="nuwa-tpage-step-icon" aria-hidden="true">
                    <Icon size={19} strokeWidth={1.85} />
                  </span>
                  <span className="nuwa-tpage-step-num" aria-hidden="true">
                    {number}
                  </span>
                </div>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* What We Solve Marquee */}
      <ProblemsSection />

      {/* In-Page Treatment Detail Dialog */}
      <dialog
        ref={detailDialogRef}
        className="nuwa-blog-dialog nuwa-tpage-dialog"
        aria-labelledby="nuwa-tpage-dialog-title"
        onClick={handleDialogBackdropClick}
        onClose={() => setSelectedTreatment(null)}
      >
        {selectedTreatment && (
          <div className="nuwa-blog-dialog-inner">
            <header className="nuwa-blog-dialog-header">
              <div className="nuwa-blog-dialog-meta">
                <span className="nuwa-blog-card-category nuwa-blog-card-category--inline">
                  {selectedTreatment.category}
                </span>
                <span className="nuwa-blog-card-meta">
                  <Clock3 size={14} strokeWidth={1.9} aria-hidden="true" />
                  <span>{selectedTreatment.duration}</span>
                </span>
              </div>
              <button
                type="button"
                className="nuwa-consultation-dialog-close"
                aria-label="Close treatment details"
                onClick={() => setSelectedTreatment(null)}
              >
                <X size={20} aria-hidden="true" />
              </button>
            </header>

            <div className="nuwa-blog-dialog-media">
              <img
                src={selectedTreatment.image}
                alt={selectedTreatment.name}
                className="nuwa-blog-dialog-img"
              />
            </div>

            <div className="nuwa-blog-dialog-content">
              <h2 id="nuwa-tpage-dialog-title">{selectedTreatment.name}</h2>
              <p className="nuwa-blog-dialog-lead">{selectedTreatment.description}</p>
              <p className="nuwa-blog-dialog-copy">{selectedTreatment.overview}</p>

              <div className="nuwa-tpage-dialog-box">
                <h3>Ideal for</h3>
                <ul className="nuwa-tpage-spotlight-list" role="list">
                  {selectedTreatment.idealFor.map((point) => (
                    <li key={point}>
                      <CheckCircle2 size={15} strokeWidth={2} aria-hidden="true" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
                <p className="nuwa-tpage-dialog-plan">
                  <strong>Typical plan:</strong> {selectedTreatment.sessions} •{' '}
                  {selectedTreatment.duration}
                </p>
              </div>

              <div className="nuwa-blog-dialog-cta">
                <ConsultationTrigger
                  className="nuwa-doctors-cta-group"
                  onClick={() => setSelectedTreatment(null)}
                >
                  <span className="nuwa-doctors-cta-main">Book Consultation</span>
                  <span className="nuwa-doctors-cta-arrow" aria-hidden="true">
                    <ArrowUpRight size={19} />
                  </span>
                </ConsultationTrigger>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}
