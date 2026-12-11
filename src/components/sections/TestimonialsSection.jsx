import React, { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import './DoctorsSection.css';
import './TestimonialsSection.css';

const TESTIMONIALS = [
  {
    name: 'Aisha Khan',
    initials: 'AK',
    treatment: 'Hair Transplant',
    quote: 'The clinic was thoughtful from consultation to follow-up. I appreciated the clear treatment plan and the natural outcome.',
  },
  {
    name: 'Rahul S.',
    initials: 'RS',
    treatment: 'Acne Scar Treatment',
    quote: 'The team explained each step and made the process comfortable. My skin texture has improved steadily over time.',
  },
  {
    name: 'Naina R.',
    initials: 'NR',
    treatment: 'Skin Rejuvenation',
    quote: 'The results have been subtle and beautiful. I feel refreshed without looking overdone.',
  },
  {
    name: 'Anonymous Patient',
    initials: 'AP',
    treatment: 'PRP Treatment',
    quote: 'The care plan was personalised, realistic and professional. I noticed healthier scalp condition after a few sessions.',
  },
];

const AUTOPLAY_INTERVAL = 5000;
const AVATAR_URL = 'https://api.dicebear.com/10.x/notionists/webp?size=96&backgroundColor=e9dad3';

function scrollTestimonials(track, direction, reducedMotion) {
  const [firstCard, secondCard] = track.children;
  const step = secondCard.offsetLeft - firstCard.offsetLeft;
  const maxScroll = track.scrollWidth - track.clientWidth;
  const current = Math.round(track.scrollLeft / step);
  const last = Math.round(maxScroll / step);
  const next = (current + direction + last + 1) % (last + 1);
  const singleCardView = getComputedStyle(track).getPropertyValue('--cards-per-view').trim() === '1';

  track.scrollTo({
    left: Math.min(next * step, maxScroll),
    behavior: reducedMotion || singleCardView ? 'instant' : 'smooth',
  });
}

export default function TestimonialsSection() {
  const headerRef = useRef(null);
  const trackRef = useRef(null);
  const [headingInView, setHeadingInView] = useState(false);
  const [trackInView, setTrackInView] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [trackFocused, setTrackFocused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updatePreference = (event) => setReducedMotion(event.matches);
    preference.addEventListener('change', updatePreference);
    return () => preference.removeEventListener('change', updatePreference);
  }, []);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') {
      setHeadingInView(true);
      setTrackInView(true);
      return;
    }

    const header = headerRef.current;
    const track = trackRef.current;
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.target === header) {
          setHeadingInView(entry.isIntersecting);
        } else if (entry.target === track) {
          setTrackInView(entry.isIntersecting);
        } else {
          entry.target.classList.toggle('is-inview', entry.isIntersecting);
        }
      }
    }, { threshold: 0.2 });

    observer.observe(header);
    observer.observe(track);
    for (const card of track.children) observer.observe(card);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!trackInView || isHovered || trackFocused || reducedMotion) return;

    const interval = window.setInterval(() => {
      if (!document.hidden) scrollTestimonials(trackRef.current, 1, false);
    }, AUTOPLAY_INTERVAL);

    return () => window.clearInterval(interval);
  }, [trackInView, isHovered, trackFocused, reducedMotion]);

  const move = (direction) => scrollTestimonials(trackRef.current, direction, reducedMotion);
  const handleTrackKeyDown = (event) => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    move(event.key === 'ArrowRight' ? 1 : -1);
  };

  return (
    <section
      id="nuwa-testimonials"
      className={`nuwa-testimonials-section${headingInView ? ' is-inview' : ''}`}
      aria-labelledby="nuwa-testimonials-heading"
    >
      <div className="nuwa-doctors-container">
        <header ref={headerRef} className="nuwa-doctors-header nuwa-testimonials-header">
          <div className="nuwa-doctors-header-left">
            <span className="nuwa-doctors-pill">Testimonials</span>
            <h2 id="nuwa-testimonials-heading" className="nuwa-doctors-heading">
              <span className="nuwa-doctors-word nuwa-doctors-word--dark nuwa-doctors-word--1">
                Patient stories from
              </span>{' '}
              <span className="nuwa-doctors-word nuwa-doctors-word--brand nuwa-doctors-word--2">
                thoughtful care{' '}
                <span className="nuwa-doctors-word--accent">
                  journeys
                  <svg className="nuwa-doctors-underline" viewBox="0 0 100 12" fill="none" preserveAspectRatio="none" aria-hidden="true">
                    <path className="nuwa-doctors-underline-path" d="M2 9C25 3 75 3 98 9" pathLength="100" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                  </svg>
                </span>.
              </span>
            </h2>
          </div>
          <div className="nuwa-doctors-header-right">
            <p className="nuwa-doctors-intro">
              Hear from patients about their experience with hair restoration, skin treatments, and follow-up care.
            </p>
          </div>
        </header>

        <div className="nuwa-testimonials-carousel" role="group" aria-roledescription="carousel" aria-label="Patient stories">
          <ul
            id="nuwa-testimonials-track"
            ref={trackRef}
            className="nuwa-testimonials-track"
            role="list"
            aria-label="Testimonials. Use the left and right arrow keys to browse."
            tabIndex={0}
            onKeyDown={handleTrackKeyDown}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            onFocus={() => setTrackFocused(true)}
            onBlur={() => setTrackFocused(false)}
          >
            {TESTIMONIALS.map(({ name, initials, treatment, quote }, index) => (
              <li key={name} className="nuwa-testimonial-card">
                <figure>
                  <Quote className="nuwa-testimonial-mark" size={30} strokeWidth={1.6} aria-hidden="true" />
                  <blockquote>“{quote}”</blockquote>
                  <figcaption className="nuwa-testimonial-patient">
                    <span className="nuwa-testimonial-avatar" aria-hidden="true">
                      {initials}
                      <img
                        src={`${AVATAR_URL}&seed=nuwa-story-${index + 1}`}
                        alt=""
                        width={46}
                        height={46}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        onError={(event) => { event.currentTarget.hidden = true; }}
                      />
                    </span>
                    <span>
                      <strong>{name}</strong>
                      <span className="nuwa-testimonial-treatment">{treatment}</span>
                    </span>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>

          <div className="nuwa-testimonials-controls">
            <p>Browse patient stories</p>
            <div className="nuwa-testimonials-buttons">
              <button type="button" className="nuwa-testimonials-arrow" aria-label="Previous testimonial" aria-controls="nuwa-testimonials-track" onClick={() => move(-1)}>
                <ChevronLeft size={22} aria-hidden="true" />
              </button>
              <button type="button" className="nuwa-testimonials-arrow" aria-label="Next testimonial" aria-controls="nuwa-testimonials-track" onClick={() => move(1)}>
                <ChevronRight size={22} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
