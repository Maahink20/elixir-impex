import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-secondary text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-white rounded flex items-center justify-center">
                <span className="text-secondary font-bold text-lg">E</span>
              </div>
              <span className="text-2xl font-bold tracking-tight">Elixir Impex</span>
            </div>
            <p className="text-secondary-light leading-relaxed">
              Bridging Indian Excellence with Global Healthcare. We are a premier international pharmaceutical import/export company supplying high-quality products worldwide.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-4">Quick Links</h3>
            <ul className="space-y-3">
              <li><Link to="/about" className="text-secondary-light hover:text-white transition-colors">About Us</Link></li>
              <li><Link to="/products" className="text-secondary-light hover:text-white transition-colors">All Products</Link></li>
              <li><Link to="/categories" className="text-secondary-light hover:text-white transition-colors">Categories</Link></li>
              <li><Link to="/enquiry" className="text-secondary-light hover:text-white transition-colors">Request a Quote</Link></li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-lg font-bold mb-4">Top Categories</h3>
            <ul className="space-y-3">
              <li><Link to="/products?category=generic" className="text-secondary-light hover:text-white transition-colors">Generic Medicines</Link></li>
              <li><Link to="/products?category=branded" className="text-secondary-light hover:text-white transition-colors">Branded Medicines</Link></li>
              <li><Link to="/products?category=injectables" className="text-secondary-light hover:text-white transition-colors">Injectables</Link></li>
              <li><Link to="/products?category=otc" className="text-secondary-light hover:text-white transition-colors">OTC Medicines</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-bold mb-4">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="text-accent-light shrink-0 mt-1" size={18} />
                <span className="text-secondary-light">
                  [Company Address Placeholder]<br />
                  India
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="text-accent-light shrink-0" size={18} />
                <a href="tel:+918087513449" className="text-secondary-light hover:text-white transition-colors">+91 80875 13449</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="text-accent-light shrink-0" size={18} />
                <a href="mailto:info@elixirimpex.com" className="text-secondary-light hover:text-white transition-colors">info@elixirimpex.com</a>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-secondary-light/30 pt-8 flex flex-col md:flex-row justify-between items-center text-secondary-light text-sm">
          <p>&copy; {new Date().getFullYear()} Elixir Impex. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link to="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
