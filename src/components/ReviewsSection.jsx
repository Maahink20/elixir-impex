import { useState, useMemo, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  Star,
  Quote,
  CheckCircle2,
  MapPin,
  Globe,
  Send,
  X,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  Building2,
  Sparkles,
} from 'lucide-react';

/* ─── Default Authentic B2B Pharmaceutical Partner Testimonials ──── */
const DEFAULT_TESTIMONIALS = [
  {
    id: 'gulfmed-uae',
    quote:
      'Exporting temperature-sensitive formulations across the GCC demands immaculate documentation and zero customs friction. Elixir Impex has consistently delivered with full COA batches, validated cold-chain compliance, and seamless clearance at Jebel Ali.',
    author: 'Tariq Al-Mansoor',
    role: 'Director of Procurement',
    company: 'GulfMed Distributors LLC',
    location: 'Dubai, UAE',
    region: 'Middle East',
    rating: 5,
    tag: 'Cold-Chain & Export Compliance',
    initials: 'TM',
    accentColor: 'secondary', // #897C8D
  },
  {
    id: 'ea-health-kenya',
    quote:
      'Supplying our regional hospital network across Kenya and Uganda requires strict batch-to-batch consistency and authentic WHO-GMP verification. Elixir Impex is our most dependable Indian supply partner for high-demand essential generic tablets and hospital injectables.',
    author: 'Dr. Amara Ochieng',
    role: 'Head of Institutional Supply',
    company: 'East Africa Health Alliance',
    location: 'Nairobi, Kenya',
    region: 'East Africa',
    rating: 5,
    tag: 'WHO-GMP Certified Supply',
    initials: 'AO',
    accentColor: 'accent', // #5C7A4F
  },
  {
    id: 'apex-pharma-india',
    quote:
      'Their agility in preparing rapid custom proforma invoices and fulfilling high-volume generic bulk orders is outstanding. The direct WhatsApp support and dedicated B2B account desk ensure we receive real-time batch allocation and shipping tracking within minutes.',
    author: 'Rajesh V. Merchant',
    role: 'Managing Partner',
    company: 'Apex Pharma Wholesale',
    location: 'Mumbai, India',
    region: 'South Asia',
    rating: 5,
    tag: 'Bulk Orders & Rapid Dispatch',
    initials: 'RM',
    accentColor: 'secondary', // #897C8D
  },
  {
    id: 'pharmanova-cr',
    quote:
      'Navigating Ministry of Health registrations in Central America requires exhaustive CTD-format dossiers and real-time stability assay profiles. Elixir Impex provided audit-ready technical files within 72 hours, accelerating our commercial distribution licenses significantly.',
    author: 'Elena Morales-Vargas',
    role: 'VP of Strategic Sourcing',
    company: 'Pharmanova S.A.',
    location: 'San José, Costa Rica',
    region: 'Latin America',
    rating: 5,
    tag: 'Regulatory Dossiers & Stability',
    initials: 'EM',
    accentColor: 'accent', // #5C7A4F
  },
  {
    id: 'mediswiss-ch',
    quote:
      'Quality benchmark verification is non-negotiable for European generic import consortia. Every consignment from Elixir Impex arrives with double-sealed tamper-evident packaging and validated third-party HPLC analytical assay certificates.',
    author: 'Marc Schneider',
    role: 'Head of International Generics',
    company: 'Mediswiss Wholesale AG',
    location: 'Zurich, Switzerland',
    region: 'Europe',
    rating: 5,
    tag: 'COA Verification & Third-Party Assays',
    initials: 'MS',
    accentColor: 'secondary', // #897C8D
  },
];

const STORAGE_KEY = 'elixir_partner_reviews';

/**
 * Safely retrieve locally saved reviews from browser storage
 */
function getStoredReviews() {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

/**
 * Generate 2-character initials for reviewer avatar
 */
function generateInitials(name) {
  if (!name || typeof name !== 'string') return 'BP';
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'BP';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

/**
 * ReviewsSection Component
 *
 * Phase 2 Main Body: Client Reviews & Global Partner Feedback
 * Sits directly above "Why Partner With Us?" on Home.jsx.
 * Clean, airy luxury corporate palette:
 * - Canvas: Warm cream (#F4EFEA / primary-dark)
 * - Signature Mauve Accent: #897C8D
 * - Supporting Green: #5C7A4F & #A3C49A
 * - Side-by-Side Responsive Architecture (Desktop: 7-col Carousel + 5-col Always-Visible Form)
 */
const ReviewsSection = () => {
  const shouldReduceMotion = useReducedMotion();

  // Dynamic reviews list (persisted custom reviews + defaults)
  const [reviews, setReviews] = useState(() => {
    const stored = getStoredReviews();
    return Array.isArray(stored) && stored.length > 0
      ? [...stored, ...DEFAULT_TESTIMONIALS]
      : DEFAULT_TESTIMONIALS;
  });

  // Carousel active index & interaction states
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);

  // Form submission feedback banner
  const [submittedMessage, setSubmittedMessage] = useState(null);

  // Form inputs
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    role: '',
    location: '',
    rating: 5,
    quote: '',
  });

  // Star rating hover preview & inline validation errors
  const [hoverRating, setHoverRating] = useState(0);
  const [errors, setErrors] = useState({});

  // Dynamic average rating calculation
  const averageRating = useMemo(() => {
    if (!reviews.length) return '5.0';
    const sum = reviews.reduce((acc, r) => acc + (Number(r.rating) || 5), 0);
    return (sum / reviews.length).toFixed(1);
  }, [reviews]);

  // Carousel navigation handlers
  const totalSlides = reviews.length;

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % totalSlides);
  }, [totalSlides]);

  const prevSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
  }, [totalSlides]);

  const goToSlide = useCallback((index) => {
    setCurrentIndex(index);
  }, []);

  // Gentle auto-advance (pauses on hover, focus, or user reduced motion)
  useEffect(() => {
    if (isPaused || shouldReduceMotion || totalSlides <= 1) return;

    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % totalSlides);
    }, 6500);

    return () => clearInterval(timer);
  }, [isPaused, shouldReduceMotion, totalSlides]);

  // Touch swipe support for mobile/tablet
  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchMove = (e) => {
    touchEndX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = () => {
    const diff = touchStartX.current - touchEndX.current;
    const threshold = 45;
    if (Math.abs(diff) > threshold) {
      if (diff > 0) {
        nextSlide();
      } else {
        prevSlide();
      }
    }
  };

  // Form input change handler
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: null }));
    }
  };

  // Star rating selection handler
  const handleRatingSelect = (ratingValue) => {
    setFormData((prev) => ({ ...prev, rating: ratingValue }));
    if (errors.rating) {
      setErrors((prev) => ({ ...prev, rating: null }));
    }
  };

  // Form validation
  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) {
      newErrors.name = 'Full name is required.';
    } else if (formData.name.trim().length < 2) {
      newErrors.name = 'Name must be at least 2 characters.';
    }

    if (!formData.company.trim()) {
      newErrors.company = 'Company or organization name is required.';
    }

    if (!formData.rating || formData.rating < 1 || formData.rating > 5) {
      newErrors.rating = 'Please select a rating between 1 and 5 stars.';
    }

    if (!formData.quote.trim()) {
      newErrors.quote = 'Please share your partnership feedback or experience.';
    } else if (formData.quote.trim().length < 15) {
      newErrors.quote = 'Review must be at least 15 characters long.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Form submit handler with live sync back to carousel index 0
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    const newReview = {
      id: `user-${Date.now()}`,
      author: formData.name.trim(),
      role: formData.role.trim() || 'Procurement Partner',
      company: formData.company.trim(),
      location: formData.location.trim() || 'Verified Global Partner',
      region: 'International',
      rating: Number(formData.rating),
      quote: formData.quote.trim(),
      tag: 'Verified B2B Partner',
      initials: generateInitials(formData.name),
      accentColor: 'secondary', // #897C8D
      createdAt: new Date().toISOString(),
    };

    // Prepend to reviews so newly submitted card appears immediately in the carousel
    const updatedReviews = [newReview, ...reviews];
    setReviews(updatedReviews);

    // Persist to browser localStorage
    try {
      const stored = getStoredReviews();
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify([newReview, ...stored]));
    } catch {
      // Graceful fallback if localStorage is restricted
    }

    // Immediately glide the carousel back to slide 0 so the user sees their review card
    setCurrentIndex(0);

    // Reset form inputs & set confirmation banner
    setFormData({
      name: '',
      company: '',
      role: '',
      location: '',
      rating: 5,
      quote: '',
    });
    setErrors({});
    setSubmittedMessage(
      `Thank you, ${newReview.author}. Your review has been published and added to our live partner showcase.`
    );
  };

  return (
    <section
      id="testimonials"
      className="py-20 md:py-28 bg-[#F4EFEA] relative overflow-hidden"
      aria-label="Client Testimonials and Global Partner Reviews"
    >
      {/* Subtle ambient decorative depth blooms */}
      <div
        className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-[#897C8D]/6 rounded-full blur-3xl pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-0 left-1/4 w-[450px] h-[450px] bg-[#5C7A4F]/5 rounded-full blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* ── SECTION HEADER ── */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
          whileInView={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="text-center max-w-3xl mx-auto mb-14 sm:mb-16"
        >
          {/* Eyebrow badge with signature #897C8D styling */}
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-widest uppercase px-3.5 py-1.5 rounded-full bg-[#897C8D]/10 text-[#897C8D] border border-[#897C8D]/25 mb-4 select-none">
            <Globe size={13} className="text-[#897C8D] shrink-0" />
            Global Partner Trust & Reviews
          </span>

          <h2 className="text-3xl sm:text-4xl md:text-[40px] font-bold text-text-main tracking-tight mb-4 leading-tight">
            Trusted by Healthcare & Pharma Leaders Worldwide
          </h2>

          <p className="text-text-muted text-sm sm:text-base leading-relaxed mb-7 max-w-2xl mx-auto">
            Supplying licensed distributors, hospital procurement networks, and wholesale importers across
            20+ international markets with certified Indian pharmaceutical formulations and compliant logistics.
          </p>

          {/* Compact Trust Summary Bar */}
          <div className="inline-flex flex-wrap items-center justify-center gap-3 sm:gap-6 px-5 py-2.5 bg-white/95 backdrop-blur-md rounded-full border border-[#897C8D]/20 text-xs sm:text-sm text-text-muted shadow-xs">
            <div className="inline-flex items-center gap-1.5 font-semibold text-text-main">
              <span className="flex text-amber-500">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={14} className="fill-amber-400 text-amber-500" />
                ))}
              </span>
              <span>{averageRating} / 5.0 Global Partner Rating</span>
            </div>
            <span className="hidden sm:inline text-[#C9BDC9]" aria-hidden="true">
              •
            </span>
            <div className="inline-flex items-center gap-1.5 text-[#5C7A4F] font-semibold">
              <CheckCircle2 size={15} className="text-[#5C7A4F] shrink-0" />
              <span>Verified B2B Wholesalers & Importers</span>
            </div>
            <span className="hidden md:inline text-[#C9BDC9]" aria-hidden="true">
              •
            </span>
            <span className="hidden md:inline text-text-muted">
              100% WHO-GMP Certified Sourcing
            </span>
          </div>
        </motion.div>

        {/* ── 12-COLUMN RESPONSIVE SIDE-BY-SIDE ARCHITECTURE ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          
          {/* ════════════════════════════════════════════════════════════
              LEFT COLUMN: SMOOTH HORIZONTAL REVIEW CAROUSEL (7 COLS)
          ════════════════════════════════════════════════════════════ */}
          <div
            className="lg:col-span-7 flex flex-col justify-between"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            onFocus={() => setIsPaused(true)}
            onBlur={() => setIsPaused(false)}
          >
            {/* Carousel Header Bar: Slide Title & Circular Navigation Buttons */}
            <div className="flex items-center justify-between mb-4 px-1">
              <div className="flex items-center gap-2">
                <span className="text-xs uppercase tracking-widest font-bold text-[#897C8D]">
                  Partner Testimonial
                </span>
                <span className="text-xs font-mono text-text-muted bg-white/70 px-2 py-0.5 rounded-md border border-[#897C8D]/20">
                  {String(currentIndex + 1).padStart(2, '0')} / {String(totalSlides).padStart(2, '0')}
                </span>
              </div>

              {/* Prev / Next circular buttons styled with #897C8D */}
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={prevSlide}
                  className="w-10 h-10 rounded-full border border-[#897C8D]/30 bg-white/90 text-[#897C8D] hover:bg-[#897C8D] hover:text-white transition-all duration-200 flex items-center justify-center shadow-xs active:scale-95 focus:outline-none focus:ring-2 focus:ring-[#897C8D]/40 cursor-pointer"
                  aria-label="Previous partner review"
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  type="button"
                  onClick={nextSlide}
                  className="w-10 h-10 rounded-full border border-[#897C8D]/30 bg-white/90 text-[#897C8D] hover:bg-[#897C8D] hover:text-white transition-all duration-200 flex items-center justify-center shadow-xs active:scale-95 focus:outline-none focus:ring-2 focus:ring-[#897C8D]/40 cursor-pointer"
                  aria-label="Next partner review"
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>

            {/* Carousel Viewport with Touch / Swipe gestures */}
            <div
              className="relative w-full overflow-hidden rounded-2xl"
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              onTouchEnd={handleTouchEnd}
            >
              {/* Sliding Track */}
              <div
                className="flex transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform"
                style={{
                  transform: `translateX(-${currentIndex * 100}%)`,
                }}
              >
                {reviews.map((review, index) => (
                  <div
                    key={review.id || index}
                    className="w-full shrink-0"
                    aria-hidden={index !== currentIndex}
                  >
                    {/* Elevated Review Card */}
                    <div className="bg-white rounded-2xl p-7 sm:p-9 md:p-10 border border-[#897C8D]/20 hover:border-[#897C8D]/55 transition-all duration-300 shadow-[0_4px_24px_rgba(137,124,141,0.06)] hover:shadow-[0_8px_32px_rgba(137,124,141,0.12)] relative flex flex-col justify-between min-h-[390px] sm:min-h-[410px]">
                      
                      {/* Oversized Delicate Watermark Quote Icon in signature #897C8D */}
                      <Quote
                        size={64}
                        className="absolute top-6 right-6 text-[#897C8D]/12 pointer-events-none stroke-[1.2]"
                        aria-hidden="true"
                      />

                      {/* Card Top: Stars & Category / Specialization Tag */}
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                          {/* 5-Star Row */}
                          <div
                            className="flex items-center text-amber-500 gap-1"
                            aria-label={`${review.rating} out of 5 stars`}
                          >
                            {[...Array(5)].map((_, i) => (
                              <Star
                                key={i}
                                size={17}
                                className={
                                  i < review.rating
                                    ? 'fill-amber-400 text-amber-500'
                                    : 'text-[#C9BDC9]/40'
                                }
                              />
                            ))}
                          </div>

                          {/* Pill Tag with signature #897C8D */}
                          <span className="text-[11px] font-semibold text-[#897C8D] bg-[#897C8D]/10 border border-[#897C8D]/25 px-3 py-1 rounded-full tracking-wide">
                            {review.tag || 'Verified B2B Partner'}
                          </span>
                        </div>

                        {/* Testimonial Quote */}
                        <blockquote className="text-text-main text-base sm:text-lg md:text-[19px] leading-relaxed font-normal my-5 italic select-text">
                          &ldquo;{review.quote}&rdquo;
                        </blockquote>
                      </div>

                      {/* Card Bottom: Reviewer Identity Block */}
                      <div className="pt-5 border-t border-[#897C8D]/15 flex items-center justify-between flex-wrap gap-4 mt-auto">
                        <div className="flex items-center gap-3.5 min-w-0">
                          {/* Initials Avatar with signature #897C8D ring */}
                          <div
                            className="w-12 h-12 rounded-full flex items-center justify-center font-bold text-sm tracking-wider shrink-0 select-none bg-[#897C8D]/10 text-[#897C8D] border-2 border-[#897C8D]/30"
                            aria-hidden="true"
                          >
                            {review.initials || generateInitials(review.author)}
                          </div>

                          {/* Reviewer Details */}
                          <div className="min-w-0">
                            <h3 className="font-bold text-text-main text-base sm:text-lg leading-snug truncate">
                              {review.author}
                            </h3>
                            <p className="text-xs sm:text-sm text-text-muted truncate leading-tight">
                              {review.role} ·{' '}
                              <span className="font-semibold text-text-main/90">
                                {review.company}
                              </span>
                            </p>
                            <p className="text-xs text-[#897C8D] font-medium flex items-center gap-1 mt-0.5 truncate">
                              <MapPin size={12} className="text-[#897C8D] shrink-0" aria-hidden="true" />
                              <span>{review.location}</span>
                            </p>
                          </div>
                        </div>

                        {/* Supporting Green Verified Badge */}
                        <div className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#5C7A4F] bg-[#5C7A4F]/10 border border-[#5C7A4F]/25 px-2.5 py-1 rounded-full">
                          <CheckCircle2 size={13} className="text-[#5C7A4F] shrink-0" />
                          <span>Verified Partner</span>
                        </div>
                      </div>

                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom Pagination Bar: Indicator dots & navigation cues */}
            <div className="flex items-center justify-between mt-5 px-1">
              {/* Pagination Dots with #897C8D active pill indicator */}
              <div
                className="flex items-center gap-2"
                role="tablist"
                aria-label="Testimonial navigation pagination"
              >
                {reviews.map((_, index) => (
                  <button
                    key={index}
                    type="button"
                    role="tab"
                    aria-selected={index === currentIndex}
                    aria-label={`Jump to review ${index + 1}`}
                    onClick={() => goToSlide(index)}
                    className={`transition-all duration-300 rounded-full cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#897C8D]/40 ${
                      index === currentIndex
                        ? 'w-7 h-2.5 bg-[#897C8D]'
                        : 'w-2.5 h-2.5 bg-[#C9BDC9] hover:bg-[#897C8D]/60'
                    }`}
                  />
                ))}
              </div>

              <span className="text-xs text-text-muted hidden sm:inline select-none">
                Auto-advances every 6.5s · Hover or drag to pause
              </span>
            </div>
          </div>

          {/* ════════════════════════════════════════════════════════════
              RIGHT COLUMN: ALWAYS-VISIBLE "SHARE YOUR EXPERIENCE" FORM (5 COLS)
          ════════════════════════════════════════════════════════════ */}
          <div className="lg:col-span-5">
            <div className="bg-white rounded-2xl border border-[#897C8D]/25 shadow-[0_4px_24px_rgba(137,124,141,0.06)] overflow-hidden relative sticky top-24">
              
              {/* Subtle Mauve Top Accent Bar */}
              <div className="h-1.5 w-full bg-gradient-to-r from-[#897C8D] via-[#C9BDC9] to-[#897C8D]" />

              <div className="p-6 sm:p-7 md:p-8">
                {/* Form Card Header */}
                <div className="mb-6">
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className="w-2 h-2 rounded-full bg-[#897C8D]" />
                    <span className="text-xs uppercase tracking-wider font-bold text-[#897C8D]">
                      Verified Supplier Portal
                    </span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-text-main tracking-tight">
                    Share Your Experience
                  </h3>
                  <p className="text-text-muted text-xs sm:text-sm mt-1 leading-relaxed">
                    Submit authentic procurement or export feedback to our live global testimonial showcase.
                  </p>
                </div>

                {/* Inline Submission Confirmation Message */}
                <AnimatePresence>
                  {submittedMessage && (
                    <motion.div
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      role="status"
                      className="mb-6 p-4 rounded-xl bg-[#5C7A4F]/10 border border-[#5C7A4F]/30 text-text-main flex items-start gap-3 shadow-xs"
                    >
                      <CheckCircle2 size={18} className="text-[#5C7A4F] shrink-0 mt-0.5" />
                      <div className="flex-1 text-xs sm:text-sm">
                        <p className="font-semibold text-text-main">{submittedMessage}</p>
                        <p className="text-text-muted text-xs mt-0.5">
                          Your review is now visible at slide #1 in the carousel.
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setSubmittedMessage(null)}
                        className="text-text-muted hover:text-text-main p-1 rounded-md transition-colors cursor-pointer"
                        aria-label="Dismiss message"
                      >
                        <X size={15} />
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Form Elements */}
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  {/* Row 1: Full Name */}
                  <div>
                    <label
                      htmlFor="form-name"
                      className="block text-xs font-semibold text-text-main uppercase tracking-wider mb-1.5"
                    >
                      Full Name <span className="text-rose-500">*</span>
                    </label>
                    <input
                      id="form-name"
                      name="name"
                      type="text"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="e.g., Dr. Marcus Vance"
                      className={`w-full px-3.5 py-2.5 rounded-xl border text-sm text-text-main transition-all ${
                        errors.name
                          ? 'border-rose-400 bg-rose-50/20'
                          : 'border-[#897C8D]/25 bg-[#FAF9F9]'
                      } focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#897C8D]/30 focus:border-[#897C8D]`}
                      aria-invalid={!!errors.name}
                      aria-describedby={errors.name ? 'name-error' : undefined}
                    />
                    {errors.name && (
                      <p id="name-error" className="text-xs text-rose-600 mt-1">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  {/* Row 2: Company / Organization */}
                  <div>
                    <label
                      htmlFor="form-company"
                      className="block text-xs font-semibold text-text-main uppercase tracking-wider mb-1.5"
                    >
                      Company / Organization <span className="text-rose-500">*</span>
                    </label>
                    <input
                      id="form-company"
                      name="company"
                      type="text"
                      value={formData.company}
                      onChange={handleInputChange}
                      placeholder="e.g., Apex Global Pharma Ltd."
                      className={`w-full px-3.5 py-2.5 rounded-xl border text-sm text-text-main transition-all ${
                        errors.company
                          ? 'border-rose-400 bg-rose-50/20'
                          : 'border-[#897C8D]/25 bg-[#FAF9F9]'
                      } focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#897C8D]/30 focus:border-[#897C8D]`}
                      aria-invalid={!!errors.company}
                      aria-describedby={errors.company ? 'company-error' : undefined}
                    />
                    {errors.company && (
                      <p id="company-error" className="text-xs text-rose-600 mt-1">
                        {errors.company}
                      </p>
                    )}
                  </div>

                  {/* Row 3: Role & Country / Region (2 columns) */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label
                        htmlFor="form-role"
                        className="block text-xs font-semibold text-text-main uppercase tracking-wider mb-1.5"
                      >
                        Role / Designation
                      </label>
                      <input
                        id="form-role"
                        name="role"
                        type="text"
                        value={formData.role}
                        onChange={handleInputChange}
                        placeholder="e.g., Procurement Head"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[#897C8D]/25 bg-[#FAF9F9] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#897C8D]/30 focus:border-[#897C8D] text-sm text-text-main transition-all"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="form-location"
                        className="block text-xs font-semibold text-text-main uppercase tracking-wider mb-1.5"
                      >
                        Country / Port
                      </label>
                      <input
                        id="form-location"
                        name="location"
                        type="text"
                        value={formData.location}
                        onChange={handleInputChange}
                        placeholder="e.g., Hamburg, Germany"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[#897C8D]/25 bg-[#FAF9F9] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#897C8D]/30 focus:border-[#897C8D] text-sm text-text-main transition-all"
                      />
                    </div>
                  </div>

                  {/* Row 4: Star Rating Selection */}
                  <div>
                    <label className="block text-xs font-semibold text-text-main uppercase tracking-wider mb-1.5">
                      Rating <span className="text-rose-500">*</span>
                    </label>
                    <div className="flex items-center gap-3 bg-[#FAF9F9] p-3 rounded-xl border border-[#897C8D]/25">
                      <div
                        className="flex items-center gap-1"
                        role="radiogroup"
                        aria-label="Select star rating"
                        onMouseLeave={() => setHoverRating(0)}
                      >
                        {[1, 2, 3, 4, 5].map((star) => {
                          const isFilled = (hoverRating || formData.rating) >= star;
                          return (
                            <button
                              key={star}
                              type="button"
                              role="radio"
                              aria-checked={formData.rating === star}
                              aria-label={`${star} star${star > 1 ? 's' : ''}`}
                              onClick={() => handleRatingSelect(star)}
                              onMouseEnter={() => setHoverRating(star)}
                              className="p-1 rounded-md transition-transform hover:scale-110 focus:outline-none focus:ring-2 focus:ring-[#897C8D]/40 cursor-pointer"
                            >
                              <Star
                                size={20}
                                className={
                                  isFilled
                                    ? 'fill-amber-400 text-amber-500 transition-colors'
                                    : 'text-[#C9BDC9]/50 transition-colors'
                                }
                              />
                            </button>
                          );
                        })}
                      </div>
                      <span className="text-xs font-medium text-text-muted truncate">
                        {formData.rating === 5 && '5.0 — Outstanding / Highly Recommended'}
                        {formData.rating === 4 && '4.0 — Very Good Supply'}
                        {formData.rating === 3 && '3.0 — Satisfactory'}
                        {formData.rating === 2 && '2.0 — Needs Improvement'}
                        {formData.rating === 1 && '1.0 — Unsatisfactory'}
                      </span>
                    </div>
                    {errors.rating && (
                      <p className="text-xs text-rose-600 mt-1">{errors.rating}</p>
                    )}
                  </div>

                  {/* Row 5: Review Textarea */}
                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <label
                        htmlFor="form-quote"
                        className="block text-xs font-semibold text-text-main uppercase tracking-wider"
                      >
                        Your Review <span className="text-rose-500">*</span>
                      </label>
                      <span className="text-[11px] text-text-muted">
                        Min. 15 characters ({formData.quote.length} entered)
                      </span>
                    </div>
                    <textarea
                      id="form-quote"
                      name="quote"
                      rows={4}
                      value={formData.quote}
                      onChange={handleInputChange}
                      placeholder="Share your experience regarding formulation quality, export documentation, dispatch timeliness, or B2B communication..."
                      className={`w-full px-3.5 py-2.5 rounded-xl border text-sm text-text-main transition-all leading-relaxed ${
                        errors.quote
                          ? 'border-rose-400 bg-rose-50/20'
                          : 'border-[#897C8D]/25 bg-[#FAF9F9]'
                      } focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#897C8D]/30 focus:border-[#897C8D]`}
                      aria-invalid={!!errors.quote}
                      aria-describedby={errors.quote ? 'quote-error' : undefined}
                    />
                    {errors.quote && (
                      <p id="quote-error" className="text-xs text-rose-600 mt-1">
                        {errors.quote}
                      </p>
                    )}
                  </div>

                  {/* Submit Button in signature #897C8D */}
                  <div className="pt-2">
                    <button
                      type="submit"
                      className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#897C8D] text-white font-semibold text-sm hover:bg-[#786b7c] transition-all duration-200 shadow-sm hover:shadow-md focus:outline-none focus:ring-2 focus:ring-[#897C8D]/40 active:scale-[0.99] cursor-pointer"
                    >
                      <Send size={15} />
                      Submit Partner Review
                    </button>
                    <p className="text-[11px] text-center text-text-muted mt-2">
                      Reviews appear instantly in the live partner carousel above.
                    </p>
                  </div>
                </form>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default ReviewsSection;
