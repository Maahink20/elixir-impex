import { useRef } from 'react';
import { useScroll, useReducedMotion } from 'framer-motion';
import HeroContent from './HeroContent';
import HeroMedicineAnimation from './HeroMedicineAnimation';
// Keep HeroImage available as backup
// import HeroImage from './HeroImage';
// HeroScene (3D WebGL) kept available for future re-activation
// import HeroScene from './HeroScene';

const Hero = () => {
  const containerRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  // Track scroll progress as the hero section scrolls up and out of view
  // 0 = Hero is at the top of the viewport
  // 1 = Hero has scrolled completely out of view at the top
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  return (
    <section 
      ref={containerRef}
      className="relative w-full h-[100vh] min-h-[800px] flex items-center overflow-hidden bg-[#FAF9F9]"
    >
      {/* Background Elements */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        {/* Subtle grid */}
        <div 
          className="absolute inset-0 opacity-[0.03]" 
          style={{ 
            backgroundImage: 'linear-gradient(#8D7A8F 1px, transparent 1px), linear-gradient(90deg, #8D7A8F 1px, transparent 1px)',
            backgroundSize: '40px 40px' 
          }}
        />
        
        {/* Subtle gradient blobs — adjusted to complement image on the right */}
        <div className="absolute top-0 right-0 w-[700px] h-[700px] bg-gradient-radial from-[#F4EFEA] to-transparent opacity-60 blur-3xl transform translate-x-1/4 -translate-y-1/4" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-gradient-radial from-[#C9BDC9] to-transparent opacity-30 blur-3xl transform -translate-x-1/4 translate-y-1/4" />
        <div className="absolute top-1/2 left-1/4 w-[500px] h-[500px] bg-gradient-radial from-[#A3C49A] to-transparent opacity-10 blur-3xl" />
      </div>

      {/* Main Split Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative h-full flex flex-col md:flex-row items-center gap-8 md:gap-0">
        
        {/* Left: Text & CTA */}
        <div className="w-full md:w-1/2 relative z-20 pt-24 md:pt-0 flex-shrink-0">
          <HeroContent scrollYProgress={scrollYProgress} reducedMotion={prefersReducedMotion} />
        </div>

        {/* Right: Pharmaceutical bottle & cascade animation */}
        <div className="w-full md:w-1/2 relative z-10 flex items-start justify-center md:justify-end flex-1 md:h-full overflow-visible">
          <HeroMedicineAnimation scrollYProgress={scrollYProgress} reducedMotion={prefersReducedMotion} />
        </div>
      </div>
    </section>
  );
};

export default Hero;
