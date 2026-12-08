import { Link } from 'react-router-dom';
import HeroMedicineAnimation from './HeroMedicineAnimation';

/**
 * Hero Section (Exact 100% 1:1 Match to Inspiration Video)
 * - Warm Cream Canvas (#EEEDE7) with soft ambient lighting & gentle foliage shadow
 * - Photorealistic Amber Glass Medicine Bottle in top-right with floating breathe animation
 * - Luxury Editorial Serif <h1>: "Bridging Indian \n Excellence with \n Global Healthcare"
 * - Dual action CTAs directly below headline: [ Learn More ] + [ Learn More → ]
 * - 4-point sparkle icon at bottom right
 */
const Hero = () => {
  return (
    <section className="relative w-full min-h-[580px] lg:min-h-[660px] bg-[#EEEDE7] flex items-center overflow-hidden border-b border-[#183E33]/15">
      
      {/* ── 1. Soft Studio Sunlight & Subtle Foliage Shadow ── */}
      <div 
        className="absolute inset-0 pointer-events-none select-none z-0 opacity-40 mix-blend-multiply"
        style={{
          background: `
            radial-gradient(ellipse at 20% 30%, rgba(255, 255, 255, 0.75) 0%, transparent 65%),
            linear-gradient(135deg, rgba(24, 62, 51, 0.03) 0%, transparent 40%, rgba(24, 62, 51, 0.02) 65%, transparent 85%, rgba(24, 62, 51, 0.04) 100%)
          `,
        }}
      />

      {/* Gentle out-of-focus leaf silhouette on left (Video Match) */}
      <div 
        className="absolute -top-16 -left-16 w-[500px] h-[500px] pointer-events-none select-none z-0 opacity-10 mix-blend-multiply filter blur-[36px]"
        style={{
          background: 'radial-gradient(circle at 40% 40%, #183E33 0%, transparent 60%)',
        }}
      />

      {/* ── 2. Photorealistic Amber Glass Medicine Bottle (Top-Right) ── */}
      <div className="absolute -top-4 -right-8 sm:-right-2 md:right-0 lg:right-4 xl:right-8 z-20 pointer-events-none select-none">
        <img
          id="hero-medicine-bottle"
          src="/hero-bottle.png"
          alt="Elixir Impex Pharmaceutical Medicine Bottle"
          className="w-[230px] sm:w-[350px] md:w-[460px] lg:w-[540px] xl:w-[600px] h-auto object-contain drop-shadow-[0_20px_45px_rgba(24,62,51,0.22)]"
          style={{
            animation: 'bottleBreathe 6s ease-in-out infinite',
          }}
        />
      </div>

      {/* ── 2.5. Medicine Movement Inside Bottle & Cascading Spilling Stream (z-22) ── */}
      <HeroMedicineAnimation />

      {/* ── 3. Main Hero Content Layout Grid (z-[30]) ── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 w-full py-16 sm:py-20 lg:py-26 relative z-[30]">
        <div className="max-w-xs sm:max-w-xl lg:max-w-2xl space-y-7 sm:space-y-8 lg:space-y-10">
          
          <h1 className="font-serif text-[38px] sm:text-[54px] lg:text-[72px] xl:text-[80px] text-[#183E33] leading-[1.10] sm:leading-[1.08] font-normal tracking-[-0.015em]">
            Bridging Indian<br />
            Excellence with<br />
            Global Healthcare
          </h1>

          {/* Dual CTAs (Exact match to video: directly beneath heading) */}
          <div className="flex flex-wrap items-center gap-6 pt-1">
            <Link
              to="/about"
              className="inline-flex items-center justify-center bg-[#183E33] hover:bg-[#123027] text-white px-8 py-3.5 rounded-full text-sm sm:text-base font-medium tracking-wide transition-all duration-300 shadow-sm hover:shadow-md hover:scale-[1.02] active:scale-[0.98]"
            >
              Learn More
            </Link>

            <Link
              to="/products"
              className="inline-flex items-center gap-1.5 text-[#183E33] hover:text-[#123027] text-sm sm:text-base font-medium tracking-wide transition-colors group"
            >
              <span>Learn More</span>
              <span className="transform transition-transform duration-200 group-hover:translate-x-1">→</span>
            </Link>
          </div>

        </div>

        {/* ── 4-Point Sparkle Icon (Exact Video Match) ── */}
        <div className="absolute bottom-6 right-6 lg:bottom-10 lg:right-10 text-[#183E33]/30 pointer-events-none select-none">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 0L14 9.5L24 12L14 14.5L12 24L10 14.5L12 0Z" />
          </svg>
        </div>

      </div>

      <style>{`
        @keyframes bottleBreathe {
          0%, 100% {
            transform: translateY(0px) rotate(0deg);
          }
          50% {
            transform: translateY(-6px) rotate(0.6deg);
          }
        }
      `}</style>
    </section>
  );
};

export default Hero;
