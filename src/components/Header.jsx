import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, ClipboardList, Search, Menu } from 'lucide-react';
import { motion, useScroll, useMotionValueEvent } from 'framer-motion';

const Header = () => {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious();
    // Hide header if scrolling down and past 100px
    if (latest > previous && latest > 100) {
      setHidden(true);
    } 
    // Show header if scrolling up
    else {
      setHidden(false);
    }
  });

  return (
    <motion.header 
      variants={{
        visible: { y: 0 },
        hidden: { y: "-100%" }
      }}
      animate={hidden ? "hidden" : "visible"}
      transition={{ duration: 0.35, ease: "easeInOut" }}
      className="bg-white/95 backdrop-blur-md shadow-sm fixed top-0 w-full z-50 border-b border-gray-100"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          {/* Logo Container (Ready for /assets/logo.svg) */}
          <div className="flex-shrink-0 flex items-center">
            <Link to="/" className="flex items-center gap-3">
              <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center overflow-hidden">
                {/* Fallback textual logo, replace img src when ready */}
                <img src="/assets/logo.svg" alt="" className="hidden" onError={(e) => e.target.style.display='none'} />
                <span className="text-white font-bold text-xl">E</span>
              </div>
              <span className="text-2xl font-bold text-text-main tracking-tight">ELIXIR IMPEX</span>
            </Link>
          </div>
          
          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            <Link to="/" className="text-text-main hover:text-accent font-medium transition-colors">Home</Link>
            <Link to="/about" className="text-text-main hover:text-accent font-medium transition-colors">About</Link>
            <Link to="/products" className="text-text-main hover:text-accent font-medium transition-colors">Products</Link>
            <Link to="/categories" className="text-text-main hover:text-accent font-medium transition-colors">Categories</Link>
          </nav>

          {/* Actions */}
          <div className="hidden md:flex items-center space-x-6">
            <button aria-label="Search" className="text-text-main hover:text-accent transition-colors">
              <Search size={20} />
            </button>
            <Link to="/enquiry" className="text-text-main hover:text-accent transition-colors flex items-center gap-2" title="Bulk Enquiry">
              <ClipboardList size={20} />
              <span className="text-sm font-medium">Enquiry</span>
            </Link>
            <Link to="/cart" className="text-text-main hover:text-accent transition-colors flex items-center gap-2" title="Cart">
              <ShoppingCart size={20} />
              <span className="text-sm font-medium">Cart</span>
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button className="text-text-main hover:text-accent p-2">
              <Menu size={24} />
            </button>
          </div>
        </div>
      </div>
    </motion.header>
  );
};

export default Header;
