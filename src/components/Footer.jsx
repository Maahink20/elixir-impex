import { Link } from 'react-router-dom';
import { MessageCircle } from 'lucide-react';
import { getWhatsAppUrl } from '../utils/whatsapp';

const FOOTER_LINKS = [
  { label: 'Terms of Service', to: '/terms' },
  { label: 'Privacy Policy', to: '/privacy' },
  { label: 'Regulatory Compliance', to: '/about' },
  { label: 'Contact Impex', to: '/enquiry' },
];

const Footer = () => {
  return (
    <footer className="w-full bg-[#EEEDE7] text-[#183E33] relative z-20 border-t border-[#183E33]/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        
        {/* ── 1. Centered Pagination Indicator Dots (Exact Match) ── */}
        <div className="flex justify-center items-center gap-2.5 pt-12 pb-6">
          <span className="w-2 h-2 rounded-full bg-[#183E33]" />
          <span className="w-2 h-2 rounded-full bg-[#183E33]/30" />
          <span className="w-2 h-2 rounded-full bg-[#183E33]/30" />
          <span className="w-2 h-2 rounded-full bg-[#183E33]/30" />
          <span className="w-2 h-2 rounded-full bg-[#183E33]/30" />
          <span className="w-2 h-2 rounded-full bg-[#183E33]/30" />
        </div>

        {/* ── 2. Pre-Footer Split CTA Row ── */}
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8 py-10 lg:py-14">
          <div className="max-w-xl text-center lg:text-left">
            <p className="text-xl sm:text-2xl lg:text-[26px] leading-[1.35] font-normal text-[#183E33] tracking-tight">
              Ready to elevate your global pharmaceutical supply chain? Let&apos;s build healthy futures together.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3.5 shrink-0">
            <Link
              to="/enquiry"
              className="inline-flex items-center justify-center bg-[#183E33] hover:bg-[#123027] text-white px-9 sm:px-12 py-4 min-h-[52px] rounded-full text-sm sm:text-base font-medium tracking-[0.12em] uppercase transition-all duration-300 shadow-md hover:shadow-lg hover:scale-[1.02] active:scale-[0.98]"
            >
              PARTNER WITH US
            </Link>

            <a
              href={getWhatsAppUrl('Hello Elixir Impex, I would like to partner for B2B pharmaceutical supply.')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 border border-[#183E33]/35 hover:border-[#183E33] hover:bg-[#183E33]/5 text-[#183E33] px-7 sm:px-9 py-4 min-h-[52px] rounded-full text-sm sm:text-base font-medium tracking-[0.10em] uppercase transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#183E33]"
            >
              <MessageCircle size={18} aria-hidden="true" />
              <span>WhatsApp Us</span>
            </a>
          </div>
        </div>

        {/* ── 3. Hairline Divider with Subtle Star Accent ── */}
        <div className="relative border-t border-[#183E33]/20 w-full pt-8 pb-6">
          {/* Subtle 4-point star accent matching video frame */}
          <div className="absolute -top-3.5 right-4 sm:right-8 text-[#183E33]/35 select-none pointer-events-none">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0L14 9.5L24 12L14 14.5L12 24L10 14.5L0 12L10 9.5L12 0Z" />
            </svg>
          </div>

          {/* ── 4. Footer Links Row ── */}
          <div className="flex flex-wrap items-center justify-start gap-y-3 gap-x-8 text-xs sm:text-sm text-[#183E33]/85 font-medium">
            {FOOTER_LINKS.map(({ label, to }, idx) => (
              <span key={label} className="inline-flex items-center gap-6">
                <Link to={to} className="hover:text-[#183E33] transition-colors underline-offset-4 hover:underline">
                  {label}
                </Link>
                {idx < FOOTER_LINKS.length - 1 && (
                  <span className="text-[#183E33]/30 hidden sm:inline">|</span>
                )}
              </span>
            ))}
          </div>
        </div>

        {/* ── 5. Bottom Copyright Bar ── */}
        <div className="border-t border-[#183E33]/15 pt-6 pb-20 sm:pb-6 sm:pr-44 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#183E33]/70 font-medium">
          <div className="flex items-center gap-2.5">
            <div className="w-5 h-5 bg-[#183E33] rounded-[3px] flex items-center justify-center">
              <span className="text-white font-serif font-bold text-xs leading-none">E</span>
            </div>
            <span>ELIXIR IMPEX &copy; 2026. All Rights Reserved</span>
          </div>

          <div className="text-right">
            <span>ELIXIR IMPEX &copy; 2026. All Rights Reserved</span>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;