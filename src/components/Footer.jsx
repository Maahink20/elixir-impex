import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';

/* ─── Static data (consistent with Phase 2 approach) ─────────────── */
const QUICK_LINKS = [
  { label: 'About Us',        to: '/about'    },
  { label: 'All Products',    to: '/products' },
  { label: 'Categories',      to: '/categories' },
  { label: 'Request a Quote', to: '/enquiry'  },
];

const CATEGORY_LINKS = [
  { label: 'Generic Medicines',  to: '/products?category=generic'     },
  { label: 'Branded Medicines',  to: '/products?category=branded'     },
  { label: 'Injectables',        to: '/products?category=injectables' },
  { label: 'OTC Medicines',      to: '/products?category=otc'         },
];

/* ─── Shared link style ───────────────────────────────────────────── */
const linkClass = 'text-secondary-light hover:text-white transition-colors text-sm';

/* ─── Shared scroll-triggered entrance ───────────────────────────── */
const fadeUp = {
  initial:     { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0  },
  viewport:    { once: true, margin: '-40px' },
  transition:  { duration: 0.5, ease: 'easeOut' },
};

/* ═══════════════════════════════════════════════════════════════════
   FOOTER
   Background: bg-secondary (#8D7A8F) — same lavender as stats bar
   4-col grid on desktop, stacked on mobile
═══════════════════════════════════════════════════════════════════ */
const Footer = () => (
  <footer className="bg-secondary text-white pt-16 pb-8">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

      {/* ── Main 4-column grid ────────────────────────────────────── */}
      <motion.div
        initial="initial"
        whileInView="visible"
        viewport={{ once: true, margin: '-40px' }}
        variants={{ initial: {}, visible: { transition: { staggerChildren: 0.1 } } }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-16 mb-12"
      >

        {/* ── Col 1 — Brand ─────────────────────────────────────── */}
        <motion.div
          variants={{ initial: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5 } } }}
          className="space-y-4"
        >
          {/* Logo row — white tile "E" + "Elixir Impex" text */}
          <div className="flex items-center gap-2.5">
            {/*
              White square tile with "E" in secondary colour.
              Reference image: square tile, clearly sized, white bg,
              dark "E" letter — inverse of the header's green tile.
            */}
            <div className="w-9 h-9 bg-white rounded-md flex items-center justify-center shrink-0">
              <span className="text-secondary font-bold text-lg leading-none">E</span>
            </div>
            <span className="text-xl font-bold tracking-tight leading-tight">
              Elixir Impex
            </span>
          </div>

          {/* Description — matches Image 4 exactly */}
          <p className="text-secondary-light leading-relaxed text-sm">
            Bridging Indian Excellence with Global Healthcare. We are a premier
            international pharmaceutical import/export company supplying
            high-quality products worldwide.
          </p>
        </motion.div>

        {/* ── Col 2 — Quick Links ───────────────────────────────── */}
        <motion.div
          variants={{ initial: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5 } } }}
        >
          <h3 className="text-base font-bold mb-5 text-white">Quick Links</h3>
          <ul className="space-y-3">
            {QUICK_LINKS.map(({ label, to }) => (
              <li key={to}>
                <Link to={to} className={linkClass}>{label}</Link>
              </li>
            ))}
          </ul>
        </motion.div>

        {/* ── Col 3 — Top Categories ────────────────────────────── */}
        <motion.div
          variants={{ initial: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5 } } }}
        >
          <h3 className="text-base font-bold mb-5 text-white">Top Categories</h3>
          <ul className="space-y-3">
            {CATEGORY_LINKS.map(({ label, to }) => (
              <li key={to}>
                <Link to={to} className={linkClass}>{label}</Link>
              </li>
            ))}
          </ul>
        </motion.div>

        {/* ── Col 4 — Contact Us ────────────────────────────────── */}
        <motion.div
          variants={{ initial: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5 } } }}
        >
          <h3 className="text-base font-bold mb-5 text-white">Contact Us</h3>
          <ul className="space-y-4">

            {/* Address */}
            <li className="flex items-start gap-3">
              <MapPin
                size={16}
                className="text-secondary-light shrink-0 mt-0.5"
                strokeWidth={1.5}
              />
              <span className="text-secondary-light text-sm leading-relaxed">
                [Company Address Placeholder]<br />India
              </span>
            </li>

            {/* Phone */}
            <li className="flex items-center gap-3">
              <Phone
                size={16}
                className="text-secondary-light shrink-0"
                strokeWidth={1.5}
              />
              <a
                href="tel:+918087513449"
                className={linkClass}
              >
                +91 80875 13449
              </a>
            </li>

            {/* Email */}
            <li className="flex items-center gap-3">
              <Mail
                size={16}
                className="text-secondary-light shrink-0"
                strokeWidth={1.5}
              />
              <a
                href="mailto:info@elixirimpex.com"
                className={linkClass}
              >
                info@elixirimpex.com
              </a>
            </li>

          </ul>
        </motion.div>

      </motion.div>

      {/* ── Bottom bar — copyright + legal links ──────────────────── */}
      {/*
        Not visible in Image 4 (image is cropped at the macOS dock).
        Preserved as existing functionality — legal requirement.
      */}
      <div className="border-t border-secondary-light/25 pt-7 flex flex-col sm:flex-row justify-between items-center gap-4 text-secondary-light text-xs">
        <p>© {new Date().getFullYear()} Elixir Impex. All rights reserved.</p>
        <div className="flex gap-6">
          <Link to="/privacy" className="hover:text-white transition-colors">
            Privacy Policy
          </Link>
          <Link to="/terms" className="hover:text-white transition-colors">
            Terms of Service
          </Link>
        </div>
      </div>

    </div>
  </footer>
);

export default Footer;
