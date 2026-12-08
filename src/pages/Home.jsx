import { useEffect } from 'react';
import Lenis from 'lenis';
import Hero from '../components/Hero';
import MedicineCatalogue from '../components/MedicineCatalogue';
import GlobalReachMap from '../components/GlobalReachMap';

/**
 * 3 Architectural Offerings Data (Exact Match to Inspiration Video)
 */
const OFFERINGS = [
  {
    title: 'APIs & Intermediates',
    description:
      'High-purity active pharmaceutical ingredients and advanced intermediates manufactured in certified synthesis facilities.',
    icon: (
      <svg className="w-10 h-10 text-[#183E33]" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M14 26L26 14C29.3137 10.6863 34.6863 10.6863 38 14C41.3137 17.3137 41.3137 22.6863 38 26L26 38C22.6863 41.3137 17.3137 41.3137 14 38C10.6863 34.6863 10.6863 29.3137 14 26Z" />
        <line x1="20" y1="20" x2="32" y2="32" />
        <circle cx="16" cy="34" r="8" />
        <line x1="10" y1="34" x2="22" y2="34" />
      </svg>
    ),
  },
  {
    title: 'Finished Formulations',
    description:
      'Complete finished dosage forms including tablets, capsules, injectables, and oral liquids ready for international distribution.',
    icon: (
      <svg className="w-10 h-10 text-[#183E33]" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="16" y="16" width="16" height="24" rx="2" />
        <path d="M20 16V10H28V16" />
        <line x1="18" y1="10" x2="30" y2="10" />
        <line x1="21" y1="26" x2="27" y2="26" />
        <line x1="24" y1="23" x2="24" y2="29" />
        <path d="M34 26C38 24 42 27 40 33C36 33 34 30 34 26Z" />
      </svg>
    ),
  },
  {
    title: 'Phytochemicals & Extracts',
    description:
      'Standardized herbal extracts, phytochemicals, and natural therapeutic derivatives adhering to strict pharmacopeial standards.',
    icon: (
      <svg className="w-10 h-10 text-[#183E33]" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M24 10V22M24 22L14 38H34L24 22Z" />
        <path d="M24 14C24 14 18 10 18 6C22 6 24 10 24 10Z" />
        <circle cx="21" cy="32" r="1.5" />
        <circle cx="27" cy="34" r="2" />
        <circle cx="23" cy="27" r="1" />
      </svg>
    ),
  },
];

const Home = () => {
  // ── Silky-Smooth Inertia Scrolling via Lenis ──
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      lerp: 0.08,
      duration: 1.25,
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.4,
    });

    let rafId;
    function raf(time) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  return (
    <div className="relative w-full bg-[#EEEDE7] overflow-hidden">
      
      {/* ══════════════════════════════════════════════════════════════
          SECTION 1: HERO SECTION
      ══════════════════════════════════════════════════════════════ */}
      <Hero />

      {/* ══════════════════════════════════════════════════════════════
          SECTION 2: 50/50 SPLIT VALUE PROPOSITION BANNER
      ══════════════════════════════════════════════════════════════ */}
      <section className="w-full border-b border-[#183E33]/20 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 w-full">
          
          {/* Left Block: Deep Forest Green (#183E33) */}
          <div className="bg-[#183E33] text-white p-10 sm:p-14 lg:p-18 xl:p-22 flex flex-col justify-center">
            <span className="text-xs uppercase tracking-[0.22em] text-white/75 font-semibold">
              GLOBAL DISTRIBUTION
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[44px] font-normal mt-4 text-white leading-[1.18] tracking-tight">
              Seamless Export Solutions
            </h2>
          </div>

          {/* Right Block: Warm Cream (#EEEDE7) */}
          <div className="bg-[#EEEDE7] text-[#183E33] p-10 sm:p-14 lg:p-18 xl:p-22 flex flex-col justify-center border-t md:border-t-0 md:border-l border-[#183E33]/20">
            <span className="text-xs uppercase tracking-[0.22em] text-[#183E33]/70 font-semibold">
              QUALITY ASSURED
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[44px] font-normal mt-4 text-[#183E33] leading-[1.18] tracking-tight">
              WHO-GMP Certified Facilities
            </h2>
          </div>

        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════
          SECTION 3: 3-COLUMN ARCHITECTURAL OFFERINGS GRID
      ══════════════════════════════════════════════════════════════ */}
      <section className="w-full bg-[#EEEDE7] border-b border-[#183E33]/20 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-16 lg:py-24">
          
          {/* Framed 3-column architectural border grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 border border-[#183E33]/25 bg-white/40 divide-y md:divide-y-0 md:divide-x divide-[#183E33]/25 shadow-xs">
            {OFFERINGS.map(({ title, description, icon }) => (
              <div
                key={title}
                className="p-8 sm:p-10 lg:p-12 flex flex-col justify-between space-y-8 hover:bg-white/70 transition-colors duration-300"
              >
                <div>
                  <h3 className="font-serif text-2xl sm:text-[26px] text-[#183E33] font-normal leading-snug">
                    {title}
                  </h3>
                  
                  <div className="my-6">
                    {icon}
                  </div>
                </div>

                <p className="text-sm sm:text-[15px] leading-relaxed text-[#183E33]/80 font-normal">
                  {description}
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════
          SECTION 3.5: MEDICINE CATALOGUE (ABOVE GLOBAL REACH)
      ══════════════════════════════════════════════════════════════ */}
      <MedicineCatalogue />

      {/* ══════════════════════════════════════════════════════════════
          SECTION 4: "OUR GLOBAL REACH" DARK FOREST GREEN SECTION
      ══════════════════════════════════════════════════════════════ */}
      <section className="w-full bg-[#183E33] text-white py-16 lg:py-24 relative z-10 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          
          {/* Top-Left Uppercase Serif Heading */}
          <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl text-[#EEEDE7] tracking-[0.04em] uppercase font-normal mb-8 lg:mb-12">
            OUR GLOBAL REACH
          </h2>

          {/* 2-Column Grid: Map on Left (65%), High-Impact Stats on Right (35%) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center relative">
            
            {/* World Map with Trade Arcs from India */}
            <div className="lg:col-span-8 w-full">
              <GlobalReachMap />
            </div>

            {/* Stacked Stats Column with Concentric Radar Background */}
            <div className="lg:col-span-4 flex flex-col justify-center space-y-10 lg:space-y-14 lg:pl-6 relative">
              
              {/* Concentric orbital radar circles (Video Match) */}
              <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[340px] h-[340px] pointer-events-none select-none opacity-20">
                <svg viewBox="0 0 300 300" className="w-full h-full" fill="none" stroke="#7E9B87">
                  <circle cx="150" cy="150" r="60" strokeWidth="0.8" strokeDasharray="3 4" />
                  <circle cx="150" cy="150" r="100" strokeWidth="0.8" />
                  <circle cx="150" cy="150" r="140" strokeWidth="0.8" strokeDasharray="5 5" />
                  <line x1="150" y1="10" x2="150" y2="290" strokeWidth="0.5" />
                  <line x1="10" y1="150" x2="290" y2="150" strokeWidth="0.5" />
                </svg>
              </div>

              {/* Stat 1 */}
              <div className="border-l-2 border-[#7E9B87]/40 pl-6 relative z-10">
                <div className="font-serif text-5xl sm:text-6xl lg:text-[72px] text-white font-normal leading-none tracking-tight">
                  50+
                </div>
                <div className="text-sm sm:text-base uppercase tracking-[0.16em] text-[#7E9B87] mt-3 font-medium">
                  Countries Served
                </div>
              </div>

              {/* Stat 2 */}
              <div className="border-l-2 border-[#7E9B87]/40 pl-6 relative z-10">
                <div className="font-serif text-5xl sm:text-6xl lg:text-[72px] text-white font-normal leading-none tracking-tight">
                  100%
                </div>
                <div className="text-sm sm:text-base uppercase tracking-[0.16em] text-[#7E9B87] mt-3 font-medium">
                  Quality Guaranteed
                </div>
              </div>

            </div>

          </div>

          {/* 4-point sparkle icon at bottom right of section */}
          <div className="absolute bottom-6 right-6 lg:bottom-10 lg:right-10 text-[#7E9B87]/30 pointer-events-none select-none">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0L14 9.5L24 12L14 14.5L12 24L10 14.5L12 0Z" />
            </svg>
          </div>

        </div>
      </section>

    </div>
  );
};

export default Home;
