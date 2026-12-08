import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const NAV_ITEMS = [
  { label: 'Home',     to: '/' },
  { label: 'Services', to: '/categories' },
  { label: 'Products', to: '/products' },
  { label: 'Contact',  to: '/enquiry' },
];

const Header = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  // Close mobile drawer on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-50 w-full bg-[#EEEDE7]/95 backdrop-blur-md border-b border-[#183E33]/20 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex justify-between items-center h-16 sm:h-18">
          
          {/* ── Brand Logo (Exact Video Match) ── */}
          <Link to="/" className="flex items-center gap-3 group">
            {/* Dark green square with white serif 'E' */}
            <div className="w-8 h-8 sm:w-9 sm:h-9 bg-[#183E33] rounded-[4px] flex items-center justify-center shadow-xs transition-transform duration-200 group-hover:scale-105">
              <span className="text-white font-serif font-bold text-lg leading-none">E</span>
            </div>
            <span className="font-sans font-bold text-base sm:text-lg text-[#183E33] tracking-[0.14em] uppercase">
              ELIXIR IMPEX
            </span>
          </Link>

          {/* ── Desktop Navigation Links ── */}
          <nav className="hidden md:flex items-center space-x-9">
            {NAV_ITEMS.map(({ label, to }) => {
              const isActive = location.pathname === to || (to === '/' && location.pathname === '/');
              return (
                <NavLink
                  key={label}
                  to={to}
                  className={({ isActive: linkActive }) => {
                    const active = linkActive || (to === '/' && location.pathname === '/');
                    return [
                      'relative py-1 text-sm font-medium tracking-wide transition-colors duration-200',
                      active ? 'text-[#183E33] font-semibold' : 'text-[#183E33]/80 hover:text-[#183E33]',
                    ].join(' ');
                  }}
                >
                  {({ isActive: linkActive }) => {
                    const active = linkActive || (to === '/' && location.pathname === '/');
                    return (
                      <>
                        <span>{label}</span>
                        {active && (
                          <motion.div
                            layoutId="navUnderline"
                            className="absolute -bottom-1 left-0 right-0 h-[2px] bg-[#183E33]"
                            transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                          />
                        )}
                      </>
                    );
                  }}
                </NavLink>
              );
            })}
          </nav>

          {/* ── Mobile Menu Toggle Button ── */}
          <div className="flex md:hidden items-center">
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="p-2 text-[#183E33] rounded-md hover:bg-[#183E33]/10 transition-colors"
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {/* ── Mobile Navigation Drawer ── */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="md:hidden border-t border-[#183E33]/15 bg-[#EEEDE7] overflow-hidden"
          >
            <div className="px-6 py-6 space-y-4">
              {NAV_ITEMS.map(({ label, to }) => {
                const active = location.pathname === to || (to === '/' && location.pathname === '/');
                return (
                  <Link
                    key={label}
                    to={to}
                    onClick={() => setMobileOpen(false)}
                    className={[
                      'block py-2 text-base font-medium transition-colors',
                      active ? 'text-[#183E33] font-semibold pl-2 border-l-2 border-[#183E33]' : 'text-[#183E33]/80 hover:text-[#183E33]',
                    ].join(' ')}
                  >
                    {label}
                  </Link>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;