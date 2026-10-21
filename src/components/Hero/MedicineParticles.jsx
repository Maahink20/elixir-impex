import { useMemo } from 'react';
import { motion, useTransform } from 'framer-motion';

const PILL_COUNT = 35;

// Pre-calculate random paths so they don't change on re-render
const generateParticles = () => {
  return Array.from({ length: PILL_COUNT }).map((_, i) => {
    // 0 = tablet, 1 = capsule
    const type = Math.random() > 0.4 ? 'tablet' : 'capsule';
    
    // Starting position (near the bottle mouth on upper right)
    const startX = 70 + Math.random() * 10; // 70vw to 80vw
    const startY = 10 + Math.random() * 10; // 10vh to 20vh
    
    // Ending position (scattered across screen)
    // Most should fall left and down to create depth around the text
    const endX = startX - (Math.random() * 60 + 20); // Move left by 20-80vw
    const endY = startY + (Math.random() * 80 + 20); // Move down by 20-100vh
    
    // Layering: some in front of text (z-30), some behind (z-10)
    const zIndex = Math.random() > 0.6 ? 30 : 10;
    
    // Rotation and scale for 3D feel
    const startRot = Math.random() * 360;
    const endRot = startRot + (Math.random() * 720 - 360);
    const scale = 0.5 + Math.random() * 1.2;
    
    // Delay: map scroll progress to when this pill starts falling
    // Some fall early (0.1), some late (0.4)
    const startProgress = 0.1 + Math.random() * 0.3;
    const endProgress = startProgress + 0.4 + Math.random() * 0.2; // They finish falling around 0.7-0.9
    
    return { id: i, type, startX, startY, endX, endY, zIndex, startRot, endRot, scale, startProgress, endProgress };
  });
};

const Particle = ({ data, scrollYProgress }) => {
  // Map this specific pill's trajectory to the global scroll progress
  const x = useTransform(scrollYProgress, [data.startProgress, data.endProgress], [`${data.startX}vw`, `${data.endX}vw`]);
  const y = useTransform(scrollYProgress, [data.startProgress, data.endProgress], [`${data.startY}vh`, `${data.endY}vh`]);
  const rotate = useTransform(scrollYProgress, [data.startProgress, data.endProgress], [data.startRot, data.endRot]);
  
  // Opacity: Fade in slightly as they "exit" the bottle, stay solid, then fade out at the very end
  const opacity = useTransform(
    scrollYProgress, 
    [data.startProgress, data.startProgress + 0.05, 0.8, 1], 
    [0, 1, 1, 0]
  );

  return (
    <motion.div
      style={{ x, y, rotate, opacity, scale: data.scale, zIndex: data.zIndex }}
      className="absolute top-0 left-0 will-change-transform"
    >
      {data.type === 'tablet' ? (
        // Round Tablet
        <div className="w-6 h-6 rounded-full bg-white shadow-[inset_-2px_-2px_6px_rgba(0,0,0,0.1),2px_4px_8px_rgba(0,0,0,0.1)] border border-gray-100 flex items-center justify-center">
          <div className="w-full h-[1px] bg-gray-200 shadow-sm"></div>
        </div>
      ) : (
        // Capsule
        <div className="w-4 h-10 rounded-full flex flex-col shadow-[2px_4px_8px_rgba(0,0,0,0.15)] overflow-hidden border border-white/50">
          <div className="w-full h-1/2 bg-accent shadow-[inset_-2px_2px_4px_rgba(255,255,255,0.4)]"></div>
          <div className="w-full h-1/2 bg-[#F4EFEA] shadow-[inset_-2px_-2px_4px_rgba(0,0,0,0.1)]"></div>
        </div>
      )}
    </motion.div>
  );
};

const MedicineParticles = ({ scrollYProgress }) => {
  const particles = useMemo(() => generateParticles(), []);

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden md:overflow-visible">
      {particles.map((p) => (
        <Particle key={p.id} data={p} scrollYProgress={scrollYProgress} />
      ))}
    </div>
  );
};

export default MedicineParticles;
