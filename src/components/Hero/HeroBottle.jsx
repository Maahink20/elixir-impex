import { motion, useTransform } from 'framer-motion';

const HeroBottle = ({ scrollYProgress, reducedMotion }) => {
  // Animation values mapped to scroll
  // Scroll 0 -> 0.4: Tilt bottle to pour
  // Scroll 0.4 -> 0.8: Hold pour position
  // Scroll 0.8 -> 1.0: Move away and fade
  
  const rotate = useTransform(scrollYProgress, [0, 0.4, 0.8, 1], [-15, -110, -110, -130]);
  const y = useTransform(scrollYProgress, [0, 0.4, 0.8, 1], ['-10%', '15%', '15%', '-20%']);
  const x = useTransform(scrollYProgress, [0, 0.4, 0.8, 1], ['15%', '-5%', '-5%', '-20%']);
  const opacity = useTransform(scrollYProgress, [0, 0.8, 1], [1, 1, 0]);

  // If reduced motion, just show a static elegant bottle
  const style = reducedMotion 
    ? { rotate: -15, y: '-10%', x: '15%' } 
    : { rotate, y, x, opacity };

  return (
    <motion.div 
      style={style}
      className="absolute top-10 right-0 w-[40%] max-w-[350px] aspect-[1/2.5] z-10 hidden md:block"
      // Note: Replace the inner structure with <img src="/assets/bottle-render.png" /> when high-res 3D asset is available
    >
      {/* CSS-rendered placeholder for premium 3D bottle */}
      <div className="relative w-full h-full drop-shadow-2xl">
        {/* Cap */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[60%] h-[15%] bg-gradient-to-r from-[#C9BDC9] via-white to-[#8D7A8F] rounded-t-xl border-b-2 border-[#8D7A8F]/30 shadow-inner overflow-hidden">
          {/* Cap ridges */}
          <div className="absolute inset-0 bg-[repeating-linear-gradient(90deg,transparent,transparent_4px,rgba(0,0,0,0.05)_4px,rgba(0,0,0,0.05)_8px)]"></div>
        </div>
        
        {/* Neck */}
        <div className="absolute top-[15%] left-1/2 -translate-x-1/2 w-[55%] h-[5%] bg-gradient-to-r from-[#F4EFEA] via-white to-[#C9BDC9] border-x border-[#8D7A8F]/20"></div>

        {/* Body */}
        <div className="absolute top-[20%] left-0 w-full h-[80%] bg-gradient-to-r from-white via-[#F4EFEA] to-[#E5E0E5] rounded-3xl rounded-t-2xl shadow-[inset_-20px_0_40px_rgba(141,122,143,0.1),inset_20px_0_20px_rgba(255,255,255,1)] border border-[#8D7A8F]/20 overflow-hidden flex flex-col items-center justify-center pt-10">
          
          {/* Label */}
          <div className="w-[90%] h-[70%] bg-white rounded-xl shadow-md border border-gray-100 p-4 flex flex-col relative overflow-hidden">
             {/* Subtle label background pattern */}
             <div className="absolute inset-0 opacity-[0.02]" style={{ backgroundImage: 'radial-gradient(#5C7A4F 1px, transparent 1px)', backgroundSize: '10px 10px' }} />
             
             <div className="text-[10px] font-bold text-accent tracking-widest mb-1">ELIXIR IMPEX</div>
             <div className="w-full h-0.5 bg-accent/20 mb-3"></div>
             <div className="flex-grow flex flex-col justify-center items-center text-center">
               <div className="text-secondary/30 font-bold text-4xl mb-2">Rx</div>
               <div className="w-16 h-2 bg-gray-100 rounded-full mb-2"></div>
               <div className="w-12 h-2 bg-gray-100 rounded-full"></div>
             </div>
          </div>
          
          {/* Glass reflection highlight */}
          <div className="absolute top-0 left-[10%] w-[15%] h-full bg-gradient-to-r from-transparent via-white to-transparent opacity-60 skew-x-12"></div>
        </div>
      </div>
    </motion.div>
  );
};

export default HeroBottle;
