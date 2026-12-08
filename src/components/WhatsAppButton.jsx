import { MessageCircle } from 'lucide-react';
import { getWhatsAppUrl } from '../utils/whatsapp';

/**
 * Floating Editorial WhatsApp CTA
 * Uses Elixir Impex's forest green (#183E33) and warm cream (#EEEDE7) design tokens.
 */
const WhatsAppButton = () => {
  const whatsappUrl = getWhatsAppUrl(
    'Hello Elixir Impex, I would like to connect regarding your pharmaceutical export formulations and B2B pricing.'
  );

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="WhatsApp Export Desk — Chat on WhatsApp"
      className="fixed bottom-5 right-5 sm:bottom-7 sm:right-7 z-40 inline-flex items-center gap-2.5 bg-[#183E33] hover:bg-[#123027] text-[#EEEDE7] border border-[#EEEDE7]/25 px-4 sm:px-5 py-3 min-h-[48px] rounded-full shadow-[0_10px_28px_rgba(24,62,51,0.22)] transition-all duration-300 hover:scale-[1.03] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#183E33]"
    >
      <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#7E9B87] opacity-75 motion-reduce:hidden" />
        <span className="relative inline-flex rounded-full h-2 w-2 bg-[#7E9B87]" />
      </span>
      <MessageCircle size={18} aria-hidden="true" className="shrink-0" />
      <span className="text-xs sm:text-[13px] font-medium tracking-[0.08em] uppercase whitespace-nowrap">
        WhatsApp
      </span>
    </a>
  );
};

export default WhatsAppButton;
