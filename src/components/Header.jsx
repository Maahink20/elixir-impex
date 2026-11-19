import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ShoppingCart, ClipboardList, Search, Menu, X } from 'lucide-react';
import { motion, useScroll, useMotionValueEvent, AnimatePresence } from 'framer-motion';

/* ─── Nav link definitions ──────────────────────────────────────── */
const NAV_LINKS = [
  { label: 'Home',       to: '/'           },
  { label: 'About',      to: '/about'       },
  { label: 'Products',   to: '/products'    },
  { label: 'Categories', to: '/categories'  },
];

const ACTION_LINKS = [
  { label: 'Enquiry', to: '/enquiry', icon: ClipboardList },
  { label: 'Cart',    to: '/cart',    icon: ShoppingCart  },
];

/* ─── Shared active-link style helper ───────────────────────────── */
const navLinkClass = ({ isActive }) =>
  isActive
    ? 'text-accent font-semibold transition-colors'
    : 'text-text-main hover:text-accent font-medium transition-colors';

const Header = () => {
  const { scrollY } = useScroll();
  const location   = useLocation();

  const [hidden,     setHidden]     = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  /* ── Hide on scroll-down, reveal on scroll-up ─────────────────── */
  useMotionValueEvent(scrollY, 'change', (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    if (latest > previous && latest > 100) {
      setHidden(true);
      setMobileOpen(false); // close drawer when hiding
    } else {
      setHidden(false);
    }
  });

  /* ── Close mobile menu on route change ────────────────────────── */
  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  /* ── Prevent body scroll when mobile menu is open ─────────────── */
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  return (
    <>
      {/* ══════════════════════════════════════════════════════════
          MAIN HEADER BAR
      ══════════════════════════════════════════════════════════ */}
      <motion.header
        variants={{
          visible: { y: 0 },
          hidden:  { y: '-100%' },
        }}
        animate={hidden ? 'hidden' : 'visible'}
        transition={{ duration: 0.35, ease: 'easeInOut' }}
        className="bg-white/95 backdrop-blur-md shadow-sm fixed top-0 w-full z-50 border-b border-gray-100"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20 items-center">

            {/* ── Logo ─────────────────────────────────────────── */}
            <div className="flex-shrink-0 flex items-center">
              <Link to="/" className="flex items-center gap-3">
                {/* Green square tile with "E" — matches reference exactly */}
                <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-xl leading-none">E</span>
                </div>
                <span className="text-2xl font-bold text-text-main tracking-tight">
                  ELIXIR IMPEX
                </span>
              </Link>
            </div>

            {/* ── Desktop Navigation ───────────────────────────── */}
            <nav className="hidden md:flex items-center space-x-8">
              {NAV_LINKS.map(({ label, to }) => (
                <NavLink
                  key={to}
                  to={to}
                  end={to === '/'}
                  className={navLinkClass}
                >
                  {label}
                </NavLink>
              ))}
            </nav>

            {/* ── Desktop Action Buttons ───────────────────────── */}
            <div className="hidden md:flex items-center space-x-6">
              {/* Search */}
              <button
                aria-label="Search"
                className="text-text-main hover:text-accent transition-colors p-1 rounded"
              >
                <Search size={20} />
              </button>

              {/* Enquiry & Cart */}
              {ACTION_LINKS.map(({ label, to, icon: Icon }) => (
                <NavLink
                  key={to}
                  to={to}
                  className={({ isActive }) =>
                    `flex items-center gap-1.5 transition-colors text-sm font-medium ${
                      isActive ? 'text-accent' : 'text-text-main hover:text-accent'
                    }`
                  }
                >
                  <Icon size={18} />
                  <span>{label}</span>
                </NavLink>
              ))}
            </div>

            {/* ── Mobile Hamburger ─────────────────────────────── */}
            <div className="md:hidden flex items-center">
              <button
                onClick={() => setMobileOpen((o) => !o)}
                aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={mobileOpen}
                className="text-text-main hover:text-accent p-2 rounded transition-colors"
              >
                {mobileOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>

          </div>
        </div>
      </motion.header>

      {/* ══════════════════════════════════════════════════════════
          MOBILE DRAWER  (slides down beneath the fixed header)
      ══════════════════════════════════════════════════════════ */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              key="mobile-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-40 bg-black/20 backdrop-blur-sm md:hidden"
              onClick={() => setMobileOpen(false)}
            />

            {/* Drawer panel */}
            <motion.div
              key="mobile-drawer"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              className="fixed top-20 left-0 right-0 z-40 bg-white border-b border-gray-100 shadow-xl md:hidden"
            >
              <div className="max-w-7xl mx-auto px-4 py-6 flex flex-col gap-1">

                {/* Nav links */}
                {NAV_LINKS.map(({ label, to }) => (
                  <NavLink
                    key={to}
                    to={to}
                    end={to === '/'}
                    className={({ isActive }) =>
                      `px-3 py-3 rounded-lg text-base font-medium transition-colors ${
                        isActive
                          ? 'text-accent bg-accent/5'
                          : 'text-text-main hover:text-accent hover:bg-gray-50'
                      }`
                    }
                  >
                    {label}
                  </NavLink>
                ))}

                {/* Divider */}
                <div className="my-2 border-t border-gray-100" />

                {/* Action links */}
                {ACTION_LINKS.map(({ label, to, icon: Icon }) => (
                  <NavLink
                    key={to}
                    to={to}
                    className={({ isActive }) =>
                      `px-3 py-3 rounded-lg text-base font-medium flex items-center gap-3 transition-colors ${
                        isActive
                          ? 'text-accent bg-accent/5'
                          : 'text-text-main hover:text-accent hover:bg-gray-50'
                      }`
                    }
                  >
                    <Icon size={18} />
                    {label}
                  </NavLink>
                ))}

                {/* Search row */}
                <button className="px-3 py-3 rounded-lg text-base font-medium flex items-center gap-3 text-text-main hover:text-accent hover:bg-gray-50 transition-colors w-full text-left">
                  <Search size={18} />
                  Search
                </button>

              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;
