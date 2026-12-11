import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Calendar, X } from 'lucide-react';
import blogBannerImg from '../../../assets/blogbgimges.png';
import { ConsultationTrigger } from '../../common/ConsultationModal';

const BLOG_POSTS = [
  {
    id: 'scalp-care-before-hair-transplant',
    number: '01',
    category: 'Hair Health',
    date: '26 Jun 2025',
    title: 'Scalp care before a hair transplant',
    excerpt:
      'Understand the basics of scalp preparation, hygiene routines and treatment planning before transplant work.',
    image:
      'https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&w=1000&q=85',
    imageAlt: 'Healthy scalp and hair preparation guidance',
    article: [
      'Preparing the scalp properly in the weeks leading up to a hair transplant helps create a calm, healthy environment for both donor extraction and graft placement.',
      'Your dermatologist will review any active flaking, redness or scalp sensitivity and recommend a gentle cleansing routine while advising which styling products or topical treatments to pause ahead of the procedure.',
      'Clear pre-procedure planning also covers hairline design, realistic density expectations and a structured post-care recovery timeline so you feel confident at every stage.',
    ],
  },
  {
    id: 'managing-acne-marks-with-clinical-guidance',
    number: '02',
    category: 'Skin Care',
    date: '12 May 2025',
    title: 'Managing acne marks with clinical guidance',
    excerpt:
      'Learn how evidence-led treatments can help reduce macules, texture and uneven tone over time.',
    image:
      'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=1000&q=85',
    imageAlt: 'Dermatology skincare consultation for clear skin texture',
    article: [
      'Post-acne marks and uneven texture respond best when treatment distinguishes between flat dark or red macules and deeper textural scarring.',
      'Clinical plans often combine gentle medical-grade topicals, targeted chemical peels, microneedling or laser resurfacing phased carefully to protect your skin barrier and suit your skin tone.',
      'Consistent daily photoprotection and patience across staged sessions help deliver gradual, natural-looking clarity without unnecessary irritation.',
    ],
  },
  {
    id: 'is-prp-right-for-your-hair-concerns',
    number: '03',
    category: 'Hair Restoration',
    date: '8 Apr 2025',
    title: 'Is PRP right for your hair concerns?',
    excerpt:
      'A patient-first look at how PRP works, who may be suitable and how expectations are set before treatment.',
    image:
      'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1000&q=85',
    imageAlt: 'Clinical hair restoration consultation and PRP care',
    article: [
      'Platelet-rich plasma (PRP) therapy concentrates growth factors from your own blood to support follicle vitality and encourage healthier hair growth cycles.',
      'It is typically most effective for individuals experiencing early-to-moderate thinning or active shedding rather than areas with long-standing follicular loss.',
      'During your consultation, your specialist evaluates scalp health, medical history and shedding patterns to determine whether PRP alone or alongside supportive therapies is the right path.',
    ],
  },
];

export default function BlogPage() {
  const bannerRef = useRef(null);
  const gridRef = useRef(null);
  const articleDialogRef = useRef(null);

  const [isBannerInView, setIsBannerInView] = useState(false);
  const [isGridInView, setIsGridInView] = useState(false);
  const [selectedPost, setSelectedPost] = useState(null);

  useEffect(() => {
    document.title = 'Blogs | Nuwa Clinic';
  }, []);

  useEffect(() => {
    const bannerEl = bannerRef.current;
    const gridEl = gridRef.current;
    if (typeof IntersectionObserver === 'undefined') {
      setIsBannerInView(true);
      setIsGridInView(true);
      return;
    }

    const bannerObserver = new IntersectionObserver(
      ([entry]) => setIsBannerInView(entry.isIntersecting),
      { threshold: 0.22 }
    );

    const gridObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsGridInView(true);
      },
      { threshold: 0.02, rootMargin: '0px 0px 80px 0px' }
    );

    if (bannerEl) bannerObserver.observe(bannerEl);
    if (gridEl) gridObserver.observe(gridEl);

    return () => {
      bannerObserver.disconnect();
      gridObserver.disconnect();
    };
  }, []);

  useEffect(() => {
    const dialog = articleDialogRef.current;
    if (!dialog) return;

    if (selectedPost) {
      if (!dialog.open) dialog.showModal?.();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [selectedPost]);

  const handleDialogBackdropClick = (event) => {
    if (event.target === event.currentTarget) {
      setSelectedPost(null);
    }
  };

  return (
    <section className="nuwa-blog" aria-labelledby="nuwa-blog-heading">
      <div className="nuwa-blog-layout">
        {/* Centered Header matching Contact Page */}
        <header className="nuwa-blog-header">
          <span className="nuwa-consultation-pill">Insights &amp; education</span>
          <h1 id="nuwa-blog-heading">
            Helpful guidance for
            <br />
            skin, hair and{' '}
            <span className="nuwa-consultation-accent">
              self-care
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
            Dermatologist-reviewed articles on scalp diagnosis, hair transplant planning, laser therapy
            and everyday clinical skincare.
          </p>
        </header>
      </div>

      {/* Full-Width Clinical Banner using blogbgimges.png */}
      <section
        ref={bannerRef}
        className={`nuwa-blog-banner${isBannerInView ? ' is-inview' : ''}`}
        aria-label="Nuwa Clinic dermatology and hair care banner"
      >
        <img
          src={blogBannerImg}
          alt="Nuwa Clinic dermatology, scalp diagnosis and skin care treatments"
          className="nuwa-blog-banner-bg"
        />
      </section>

      <div className="nuwa-blog-layout">
        {/* 3 Blog Cards in One Row — Redesigned Editorial Overlap UI */}
        <section
          ref={gridRef}
          className={`nuwa-blog-list-section${isGridInView ? ' is-inview' : ''}`}
          aria-labelledby="nuwa-blog-list-heading"
        >
          <h2 id="nuwa-blog-list-heading" className="nuwa-blog-sr-only">
            Latest clinical articles
          </h2>

          <div className="nuwa-blog-grid">
            {BLOG_POSTS.map((post, index) => (
              <article
                key={post.id}
                className="nuwa-blog-card"
                style={{ '--blog-delay': `${index * 0.1}s` }}
              >
                <div className="nuwa-blog-card-media">
                  <img
                    src={post.image}
                    alt={post.imageAlt}
                    loading="lazy"
                    decoding="async"
                    className="nuwa-blog-card-img"
                  />
                  <span className="nuwa-blog-card-index" aria-hidden="true">
                    {post.number}
                  </span>
                  <span className="nuwa-blog-card-date-chip">
                    <Calendar size={12} strokeWidth={2} aria-hidden="true" />
                    <time>{post.date}</time>
                  </span>
                </div>

                <div className="nuwa-blog-card-body">
                  <div className="nuwa-blog-card-cat-row">
                    <span className="nuwa-blog-card-dot" aria-hidden="true" />
                    <span className="nuwa-blog-card-cat-label">{post.category}</span>
                  </div>

                  <h3 className="nuwa-blog-card-title">{post.title}</h3>
                  <p className="nuwa-blog-card-excerpt">{post.excerpt}</p>

                  <div className="nuwa-blog-card-footer">
                    <button
                      type="button"
                      className="nuwa-blog-read-btn"
                      onClick={() => setSelectedPost(post)}
                    >
                      <span>Read More</span>
                      <span className="nuwa-blog-read-arrow" aria-hidden="true">
                        <ArrowUpRight size={15} strokeWidth={2.1} />
                      </span>
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>

      {/* In-page Article Reader Modal */}
      <dialog
        ref={articleDialogRef}
        className="nuwa-blog-dialog"
        aria-labelledby="nuwa-blog-dialog-title"
        onClick={handleDialogBackdropClick}
        onClose={() => setSelectedPost(null)}
      >
        {selectedPost && (
          <div className="nuwa-blog-dialog-inner">
            <header className="nuwa-blog-dialog-header">
              <div className="nuwa-blog-dialog-meta">
                <span className="nuwa-blog-card-category nuwa-blog-card-category--inline">
                  {selectedPost.category}
                </span>
                <span className="nuwa-blog-card-meta">
                  <Calendar size={14} strokeWidth={1.9} aria-hidden="true" />
                  <time>{selectedPost.date}</time>
                </span>
              </div>
              <button
                type="button"
                className="nuwa-consultation-dialog-close"
                aria-label="Close article"
                onClick={() => setSelectedPost(null)}
              >
                <X size={20} aria-hidden="true" />
              </button>
            </header>

            <div className="nuwa-blog-dialog-media">
              <img
                src={selectedPost.image}
                alt={selectedPost.imageAlt}
                className="nuwa-blog-dialog-img"
              />
            </div>

            <div className="nuwa-blog-dialog-content">
              <h2 id="nuwa-blog-dialog-title">{selectedPost.title}</h2>
              <p className="nuwa-blog-dialog-lead">{selectedPost.excerpt}</p>
              {selectedPost.article.map((paragraph, idx) => (
                <p key={idx} className="nuwa-blog-dialog-copy">
                  {paragraph}
                </p>
              ))}

              <div className="nuwa-blog-dialog-cta">
                <ConsultationTrigger
                  className="nuwa-doctors-cta-group"
                  onClick={() => setSelectedPost(null)}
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
    </section>
  );
}
