import { motion, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, FileText } from 'lucide-react';
import { generateWhatsAppLink } from '../../utils/whatsapp';

const HeroContent = ({ scrollYProgress, reducedMotion }) => {
  // Subtly fade and translate out the content as it scrolls away
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const y = useTransform(scrollYProgress, [0, 0.5], [0, -50]);

  const whatsappLink = generateWhatsAppLink('enquiry', { 
    name: '[Your Name]', 
    company: '[Your Company]', 
    country: '[Your Country]', 
    whatsapp: '[Your WhatsApp]' 
  }, []); // Generic link for quick action

  return (
    <motion.div 
      style={reducedMotion ? {} : { opacity, y }}
      className="max-w-xl pointer-events-auto"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <span className="inline-block text-accent font-bold tracking-widest uppercase text-sm mb-4 px-3 py-1 bg-accent/10 rounded-full border border-accent/20">
          ELIXIR IMPEX
        </span>
        
        <h1 className="text-5xl md:text-6xl font-bold text-text-main tracking-tight mb-6 leading-[1.1]">
          Bridging Indian Excellence with <br className="hidden md:block" />
          <span className="text-accent relative inline-block">
            Global Healthcare
            {/* Subtle underline accent */}
            <span className="absolute -bottom-2 left-0 w-full h-1 bg-gradient-to-r from-accent to-accent-light rounded-full opacity-50"></span>
          </span>
        </h1>
        
        <p className="text-lg md:text-xl text-text-muted mb-10 leading-relaxed max-w-lg">
          We are a premier international pharmaceutical supplier, securely connecting world-class products sourced from India with demanding B2B markets worldwide.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4">
          <Link 
            to="/products" 
            className="bg-accent hover:bg-accent-light text-white px-6 py-4 rounded-xl font-bold text-base transition-all flex items-center justify-center gap-2 shadow-lg hover:shadow-xl hover:-translate-y-0.5"
          >
            Explore Products <ArrowRight size={18} />
          </Link>
          
          <Link 
            to="/enquiry" 
            className="bg-white text-text-main hover:text-accent border border-gray-200 px-6 py-4 rounded-xl font-bold text-base transition-all shadow-sm hover:shadow flex items-center justify-center gap-2 hover:-translate-y-0.5"
          >
            <FileText size={18} /> Request a Quote
          </Link>

          <a 
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#25D366]/10 text-[#128C7E] hover:bg-[#25D366]/20 px-6 py-4 rounded-xl font-bold text-base transition-all flex items-center justify-center gap-2 hover:-translate-y-0.5"
          >
            WhatsApp Us
          </a>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default HeroContent;
