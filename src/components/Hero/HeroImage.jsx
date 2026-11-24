import { motion, useTransform } from 'framer-motion';
import bottleImg from '/pharma-bottle.png';

/**
 * HeroImage — Static pharmaceutical bottle & cascade image for the right-side
 * of the Hero section. Animation-ready: accepts scrollYProgress for subtle
 * parallax and reducedMotion flag.
 *
 * Visual enhancements (v2):
 *  • Layered filter: drop-shadow() for realistic 3D depth & ambient occlusion.
 *    Three shadow passes are stacked — a wide soft ambient pass, a mid-range
 *    directional pass, and a close contact-shadow pass — keeping total opacity
 *    very low so the effect reads as natural depth rather than a heavy shadow.
 *  • Additional medicine elements are composited into the PNG asset itself
 *    (pharma-bottle.png) for pixel-perfect style consistency.
 */

/*
  Shadow design rationale:
  ─────────────────────────
  filter: drop-shadow() respects PNG alpha, so the shadow hugs the
  actual silhouette of the bottle and each individual pill.

  Three layers (applied left → right inside the CSS filter chain):

  1. Wide ambient haze  — offset(8px,24px), blur 48px, opacity 7%
     Simulates indirect environmental light scatter, the "floating" halo.

  2. Mid directional    — offset(4px,16px), blur 24px, opacity 10%
     Mimics a soft key-light from upper-left (matches site's existing blob gradient).

  3. Contact/occlusion  — offset(2px,6px),  blur 8px,  opacity 9%
     Adds subtle sharpness just beneath each object — simulates contact shadows
     where the bottle and pills are closest to the imaginary surface.

  Combined result: a believable, premium pharmaceutical 3D depth that is
  "almost unnoticeable at first glance" but meaningfully elevates the visual.
*/
const SHADOW_FILTER = [
  'drop-shadow(8px 24px 48px rgba(60,40,20,0.07))',   // 1. wide ambient haze
  'drop-shadow(4px 16px 24px rgba(40,30,15,0.10))',   // 2. mid directional
  'drop-shadow(2px  6px  8px rgba(30,20,10,0.09))',   // 3. contact occlusion
].join(' ');

const HeroImage = ({ scrollYProgress, reducedMotion }) => {
  // Subtle upward parallax as hero scrolls out
  const y = useTransform(scrollYProgress, [0, 1], [0, -60]);

  return (
    <motion.div
      style={reducedMotion ? {} : { y }}
      className="w-full h-full flex items-center justify-end pr-0 md:pr-4 lg:pr-0"
      aria-hidden="true"
    >
      <motion.img
        src={bottleImg}
        alt="Pharmaceutical bottle with colourful medicines and capsules"
        loading="eager"
        draggable={false}
        /* Entrance animation — fades + slides in from the right */
        initial={{ opacity: 0, x: 40, scale: 0.95 }}
        animate={{ opacity: 1, x: 0,  scale: 1 }}
        transition={{ duration: 1.1, ease: 'easeOut', delay: 0.3 }}
        className={[
          /* Responsive sizing — object-fit:contain preserves aspect ratio */
          'object-contain select-none pointer-events-none',
          /* Mobile: centred below text, constrained */
          'w-[70vw] max-w-[300px]',
          /* Tablet: wider */
          'sm:w-[48vw] sm:max-w-[400px]',
          /* Desktop: fills right column comfortably */
          'md:w-[40vw] md:max-w-[520px]',
          'lg:w-[38vw] lg:max-w-[560px]',
        ].join(' ')}
        style={{
          /* Vertically centre within the right column */
          transform: 'translateY(-4%)',
          /*
           * Layered drop-shadow — applied to the transparent PNG's real silhouette.
           * Three passes: wide ambient haze + mid directional + contact occlusion.
           * Total perceived opacity is kept very low for a premium, natural result.
           */
          filter: SHADOW_FILTER,
          /* GPU-composite hint — avoids layout shifts on animation */
          willChange: 'transform, filter',
        }}
      />
    </motion.div>
  );
};

export default HeroImage;

