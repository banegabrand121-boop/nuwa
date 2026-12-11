import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { ConsultationTrigger } from '../../common/ConsultationModal';

const TREATMENT_ITEMS = [
  {
    name: 'Hair Transplant',
    category: 'Hair Treatments',
    categoryKey: 'hair',
    description:
      'Restore hair density with precision-led follicular restoration for natural, long-term coverage.',
    icon: 'cross',
    image:
      'https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&w=900&q=85',
    tint: '#e6d8cc',
  },
  {
    name: 'Hair Fall Treatment',
    category: 'Hair Treatments',
    categoryKey: 'hair',
    description:
      'Personalised programs to address shedding, scalp inflammation and pattern loss.',
    icon: 'globe',
    image:
      'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=900&q=85',
    tint: '#dfd0c3',
  },
  {
    name: 'PRP Treatment',
    category: 'Hair Treatments',
    categoryKey: 'hair',
    description:
      'Platelet-rich plasma therapy to support healthier scalp stimulation and growth cycles.',
    icon: 'cross',
    image:
      'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=900&q=85',
    tint: '#e9dad3',
  },
  {
    name: 'GFC Treatment',
    category: 'Hair Treatments',
    categoryKey: 'hair',
    description:
      'Growth factor therapy designed for progressive thinning and stronger follicles.',
    icon: 'globe',
    image:
      'https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=900&q=85',
    tint: '#e4d5c6',
  },
  {
    name: 'Exosome Therapy',
    category: 'Hair Treatments',
    categoryKey: 'hair',
    description:
      'Advanced regenerative care to strengthen the scalp environment and support recovery.',
    icon: 'cross',
    image:
      'https://images.unsplash.com/photo-1556228578-8c89e6adf883?auto=format&fit=crop&w=900&q=85',
    tint: '#ece0d6',
  },
  {
    name: 'Laser Hair Removal',
    category: 'Hair Treatments',
    categoryKey: 'hair',
    description: 'Long-term hair reduction with precise, skin-safe technology.',
    icon: 'globe',
    image:
      'https://images.unsplash.com/photo-1560750588-73207b1ef5b8?auto=format&fit=crop&w=900&q=85',
    tint: '#e3d3c8',
  },
  {
    name: 'Acne Treatment',
    category: 'Skin Treatments',
    categoryKey: 'skin',
    description:
      'Evidence-based solutions for active breakouts, texture concerns and post-acne marks.',
    icon: 'cross',
    image:
      'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=900&q=85',
    tint: '#e8dbd2',
  },
  {
    name: 'Acne Scar Treatment',
    category: 'Skin Treatments',
    categoryKey: 'skin',
    description:
      'Multi-modal treatments to smooth uneven texture and improve skin clarity.',
    icon: 'globe',
    image:
      'https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&w=900&q=85',
    tint: '#e2d2c7',
  },
  {
    name: 'Pigmentation Treatment',
    category: 'Skin Treatments',
    categoryKey: 'skin',
    description:
      'Tailored protocols to target melasma, dark spots and uneven tone.',
    icon: 'cross',
    image:
      'https://images.unsplash.com/photo-1596755389378-c31d21fd1273?auto=format&fit=crop&w=900&q=85',
    tint: '#eadbd0',
  },
  {
    name: 'Laser Skin Treatment',
    category: 'Skin Treatments',
    categoryKey: 'skin',
    description:
      'Clinically guided laser care for resurfacing, clarity and rejuvenation.',
    icon: 'globe',
    image:
      'https://images.unsplash.com/photo-1552693673-1bf958298935?auto=format&fit=crop&w=900&q=85',
    tint: '#dfd1c8',
  },
  {
    name: 'Lip Fillers',
    category: 'Skin Treatments',
    categoryKey: 'skin',
    description:
      'Balanced, subtle enhancement designed to support natural facial harmony.',
    icon: 'cross',
    image:
      'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=900&q=85',
    tint: '#ebd8d1',
  },
  {
    name: 'HIFU Treatment',
    category: 'Skin Treatments',
    categoryKey: 'skin',
    description:
      'Non-surgical lifting therapy to tighten skin and refine facial contours.',
    icon: 'globe',
    image:
      'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&w=900&q=85',
    tint: '#e5d8c8',
  },
];

const CATEGORIES = [
  { key: 'all', label: 'All Treatments' },
  { key: 'hair', label: 'Hair Treatments' },
  { key: 'skin', label: 'Skin Treatments' },
];

const MIN_ITEMS = 24;
const ASPECT = 1.34;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

export default function TreatmentsSliderSection({ speed = 0.4 }) {
  const sectionRef = useRef(null);
  const containerRef = useRef(null);
  const itemRefs = useRef([]);
  const navControlRef = useRef(null);

  const [isInView, setIsInView] = useState(false);
  const [activeCategory, setActiveCategory] = useState('all');
  const [activeIndex, setActiveIndex] = useState(0);
  const [height, setHeight] = useState(340);

  const filteredItems = useMemo(() => {
    if (activeCategory === 'all') return TREATMENT_ITEMS;
    return TREATMENT_ITEMS.filter((item) => item.categoryKey === activeCategory);
  }, [activeCategory]);

  const loop = useMemo(() => {
    const reps = Math.max(1, Math.ceil(MIN_ITEMS / filteredItems.length));
    return Array.from({ length: filteredItems.length * reps }, (_, i) => ({
      ...filteredItems[i % filteredItems.length],
      sourceIndex: i % filteredItems.length,
      key: `${activeCategory}-${i}`,
      clone: i >= filteredItems.length,
    }));
  }, [filteredItems, activeCategory]);

  const N = loop.length;

  useEffect(() => {
    setActiveIndex(0);
  }, [activeCategory]);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setIsInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => setIsInView(entry.isIntersecting),
      { threshold: 0.14 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const reduce =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let dims = { cw: 0, wMax: 180, gap: 12, pitch: 160 };
    let s = 0;
    let vel = speed;
    let snapTarget = null;
    let dragging = false;
    let hovering = false;
    let visible = true;
    let downX = 0;
    let movedDist = 0;
    let downCardIndex = null;
    let lastX = 0;
    let lastT = 0;
    let lastReportedIndex = 0;
    let raf;

    const mod = (n) => ((n % N) + N) % N;

    const widthAt = (a) => {
      const { wMax } = dims;
      const wMin = wMax * 0.36;
      return wMin + (wMax - wMin) * Math.exp(-a / 2.4);
    };

    const layout = () => {
      const { cw, gap } = dims;
      if (!cw) return;
      const half = N / 2;

      const dist = new Array(N);
      const ws = new Array(N);
      for (let i = 0; i < N; i++) {
        let d = (((i - s) % N) + N) % N;
        if (d >= half) d -= N;
        dist[i] = d;
        ws[i] = widthAt(Math.abs(d));
      }

      const spacing = (j, k) => (ws[j] + ws[k]) / 2 + gap;

      const rounded = Math.round(s);
      const a = mod(rounded);
      const frac = s - rounded;
      const xs = new Array(N);
      xs[a] =
        frac >= 0
          ? -frac * spacing(a, mod(a + 1))
          : -frac * spacing(mod(a - 1), a);

      const right = Math.floor(N / 2);
      const left = N - 1 - right;
      for (let k = 1; k <= right; k++) {
        const idx = mod(a + k);
        xs[idx] = xs[mod(a + k - 1)] + spacing(mod(a + k - 1), idx);
      }
      for (let k = 1; k <= left; k++) {
        const idx = mod(a - k);
        xs[idx] = xs[mod(a - k + 1)] - spacing(idx, mod(a - k + 1));
      }

      const cx = cw / 2;
      for (let i = 0; i < N; i++) {
        const el = itemRefs.current[i];
        if (!el) continue;
        const w = ws[i];
        const h = w * ASPECT;
        const t = Math.abs(xs[i]) / cx;
        const o = clamp(1 - ((t - 0.72) / 0.28) * 0.8, 0.2, 1);

        el.style.width = `${w}px`;
        el.style.height = `${h}px`;
        el.style.transform = `translate3d(${cx + xs[i] - w / 2}px,0,0)`;
        el.style.opacity = o.toFixed(3);
        el.style.zIndex = String(Math.round(100 - Math.abs(dist[i]) * 5));
        el.classList.toggle('is-center', i === a);
      }

      const currentSourceIndex = a % filteredItems.length;
      if (currentSourceIndex !== lastReportedIndex) {
        lastReportedIndex = currentSourceIndex;
        setActiveIndex(currentSourceIndex);
      }
    };

    const measure = () => {
      const cw = container.clientWidth;
      const wMax = clamp(cw * 0.17, 150, 240);
      const gap = clamp(cw * 0.011, 8, 14);
      dims = { cw, wMax, gap, pitch: wMax * 0.9 + gap };
      setHeight(Math.round(wMax * ASPECT + 52));
      layout();
    };

    navControlRef.current = {
      step: (delta) => {
        const base = snapTarget !== null ? snapTarget : Math.round(s);
        snapTarget = base + delta;
        vel = 0;
      },
      focusCard: (loopIndex) => {
        let delta = (((loopIndex - s) % N) + N) % N;
        if (delta >= N / 2) delta -= N;
        snapTarget = s + delta;
        vel = 0;
      },
    };

    const ro = new ResizeObserver(measure);
    ro.observe(container);
    measure();

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
      },
      { threshold: 0 }
    );
    io.observe(container);

    let last = performance.now();
    const tick = (now) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;

      if (visible) {
        if (!dragging) {
          if (snapTarget !== null) {
            const diff = snapTarget - s;
            if (Math.abs(diff) < 0.008) {
              s = snapTarget;
              snapTarget = null;
            } else {
              s += diff * Math.min(1, dt * 8);
            }
          } else {
            const target = hovering || reduce ? 0 : speed;
            vel += (target - vel) * Math.min(1, dt * 4);
            s += vel * dt;
          }
        }
        if (snapTarget === null) {
          s = ((s % N) + N) % N;
        }
        layout();
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    const onDown = (e) => {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      const card = e.target?.closest?.('[data-loop-index]');
      downCardIndex = card ? Number(card.getAttribute('data-loop-index')) : null;
      dragging = true;
      snapTarget = null;
      downX = e.clientX;
      movedDist = 0;
      lastX = e.clientX;
      lastT = performance.now();
      vel = 0;
      container.setPointerCapture?.(e.pointerId);
    };
    const onMove = (e) => {
      if (!dragging) return;
      const now = performance.now();
      const dtm = Math.max(1, now - lastT) / 1000;
      const dx = e.clientX - lastX;
      movedDist = Math.max(movedDist, Math.abs(e.clientX - downX));
      const ds = -dx / dims.pitch;
      s += ds;
      vel = clamp(0.6 * vel + 0.4 * (ds / dtm), -8, 8);
      lastX = e.clientX;
      lastT = now;
    };
    const onUp = () => {
      if (!dragging) return;
      dragging = false;
      if (movedDist < 6 && downCardIndex !== null && !Number.isNaN(downCardIndex)) {
        navControlRef.current?.focusCard(downCardIndex);
      }
      downCardIndex = null;
    };
    const onEnter = (e) => {
      if (e.pointerType === 'mouse') hovering = true;
    };
    const onLeave = () => {
      hovering = false;
    };

    container.addEventListener('pointerdown', onDown);
    container.addEventListener('pointermove', onMove);
    container.addEventListener('pointerup', onUp);
    container.addEventListener('pointercancel', onUp);
    container.addEventListener('pointerenter', onEnter);
    container.addEventListener('pointerleave', onLeave);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      navControlRef.current = null;
      container.removeEventListener('pointerdown', onDown);
      container.removeEventListener('pointermove', onMove);
      container.removeEventListener('pointerup', onUp);
      container.removeEventListener('pointercancel', onUp);
      container.removeEventListener('pointerenter', onEnter);
      container.removeEventListener('pointerleave', onLeave);
    };
  }, [N, speed, filteredItems.length, activeCategory]);

  const activeItem = filteredItems[activeIndex] ?? filteredItems[0];
  const displayIndex = String(activeIndex + 1).padStart(2, '0');
  const displayTotal = String(filteredItems.length).padStart(2, '0');

  return (
    <section
      id="nuwa-treatments-slider"
      ref={sectionRef}
      className={`nuwa-tslider-section${isInView ? ' is-inview' : ''}`}
      aria-labelledby="nuwa-tslider-heading"
    >
      <div className="nuwa-tslider-header-wrap">
        <div className="nuwa-tslider-header">
          <div className="nuwa-tslider-header-left">
            <span className="nuwa-tslider-pill">
              <span className="nuwa-tslider-pill-dot" aria-hidden="true" />
              Treatments &amp; Care
            </span>
            <h2 id="nuwa-tslider-heading" className="nuwa-tslider-heading">
              <span className="nuwa-tslider-line">
                <span className="nuwa-tslider-word nuwa-tslider-word--dark nuwa-tslider-word--1">
                  Clinical solutions for
                </span>
              </span>{' '}
              <span className="nuwa-tslider-line">
                <span className="nuwa-tslider-word nuwa-tslider-word--dark nuwa-tslider-word--2">
                  hair &amp;
                </span>{' '}
                <span className="nuwa-tslider-word nuwa-tslider-word--brand nuwa-tslider-word--accent nuwa-tslider-word--3">
                  skin renewal.
                  <svg
                    className="nuwa-tslider-underline"
                    viewBox="0 0 100 12"
                    fill="none"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <path
                      className="nuwa-tslider-underline-path"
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

          <div className="nuwa-tslider-header-right">
            <p className="nuwa-tslider-intro">
              Explore dermatologist-led hair restoration and skin rejuvenation protocols tailored for natural, lasting results.
            </p>

            <div className="nuwa-tslider-tabs" role="tablist" aria-label="Treatment categories">
              {CATEGORIES.map(({ key, label }) => (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === key}
                  className={`nuwa-tslider-tab${activeCategory === key ? ' is-active' : ''}`}
                  onClick={() => setActiveCategory(key)}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Infinite center-scaled carousel */}
      <div
        ref={containerRef}
        aria-roledescription="carousel"
        aria-label="Nuwa Clinic Hair and Skin Treatments"
        className="nuwa-tslider-stage"
        style={{ height }}
      >
        {loop.map((item, i) => (
          <div
            key={item.key}
            ref={(el) => {
              itemRefs.current[i] = el;
            }}
            data-loop-index={i}
            aria-hidden={item.clone || undefined}
            className="nuwa-tslider-slide"
            style={{ width: 0, height: 0, opacity: 0 }}
          >
            {/* Label above the card */}
            <div className="nuwa-tslider-label">
              <span className="nuwa-tslider-label-dot" aria-hidden="true" />
              <span>{item.name}</span>
            </div>

            {/* Card */}
            <div className="nuwa-tslider-card" style={{ background: item.tint }}>
              <img
                src={item.image}
                alt={item.clone ? '' : `${item.name} — ${item.category}`}
                draggable="false"
                loading="lazy"
                decoding="async"
                className="nuwa-tslider-img"
              />
            </div>
          </div>
        ))}
      </div>

      {/* Active Treatment Spotlight & Controls */}
      <div className="nuwa-tslider-footer-wrap">
        <div className="nuwa-tslider-spotlight" aria-live="polite">
          <div className="nuwa-tslider-spotlight-meta">
            <span className="nuwa-tslider-spotlight-cat">{activeItem.category}</span>
            <span className="nuwa-tslider-spotlight-count">
              {displayIndex} / {displayTotal}
            </span>
          </div>

          <div className="nuwa-tslider-spotlight-body">
            <div className="nuwa-tslider-spotlight-copy" key={activeItem.name}>
              <h3 className="nuwa-tslider-spotlight-title">{activeItem.name}</h3>
              <p className="nuwa-tslider-spotlight-desc">{activeItem.description}</p>
            </div>

            <div className="nuwa-tslider-spotlight-actions">
              <div className="nuwa-tslider-nav" aria-label="Slider controls">
                <button
                  type="button"
                  className="nuwa-tslider-nav-btn"
                  aria-label="Previous treatment"
                  onClick={() => navControlRef.current?.step(-1)}
                >
                  <ChevronLeft size={18} strokeWidth={2} />
                </button>
                <button
                  type="button"
                  className="nuwa-tslider-nav-btn"
                  aria-label="Next treatment"
                  onClick={() => navControlRef.current?.step(1)}
                >
                  <ChevronRight size={18} strokeWidth={2} />
                </button>
              </div>

              <ConsultationTrigger className="nuwa-doctors-cta-group nuwa-tslider-cta">
                <span className="nuwa-doctors-cta-main">Book Consultation</span>
                <span className="nuwa-doctors-cta-arrow" aria-hidden="true">
                  <ArrowUpRight size={19} />
                </span>
              </ConsultationTrigger>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
