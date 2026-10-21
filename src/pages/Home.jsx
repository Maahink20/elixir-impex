import { ArrowRight, ShieldCheck, Globe, Activity, Users, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import Hero from '../components/Hero/Hero';

const Home = () => {
  return (
    <div className="flex flex-col min-h-screen">
      
      {/* 1. Hero Section (Redesigned) */}
      <Hero />

      {/* 2. Featured Categories Placeholder */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-text-main mb-4">Therapeutic Categories</h2>
            <p className="text-text-muted max-w-2xl mx-auto">Comprehensive range of pharmaceutical formulations catering to diverse medical needs globally.</p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {['Generic Medicines', 'Branded Medicines', 'Injectables', 'OTC Medicines'].map((cat, i) => (
              <Link to={`/products?category=${cat.toLowerCase()}`} key={i} className="group relative rounded-2xl overflow-hidden bg-primary-dark aspect-[4/3] flex items-end p-6 hover:shadow-xl transition-all">
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent z-10"></div>
                {/* Image Placeholder */}
                <div className="absolute inset-0 bg-secondary-light/30 group-hover:scale-105 transition-transform duration-500"></div>
                <h3 className="relative z-20 text-white font-bold text-xl group-hover:text-accent-light transition-colors">{cat}</h3>
              </Link>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link to="/categories" className="text-accent font-bold hover:underline inline-flex items-center gap-1">
              View All Categories <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* 3. Business Statistics */}
      <section className="py-20 bg-secondary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="p-4">
              <div className="text-4xl md:text-5xl font-bold text-accent-light mb-2">XX+</div>
              <div className="text-secondary-light font-medium uppercase tracking-wide">Countries Served</div>
            </div>
            <div className="p-4">
              <div className="text-4xl md:text-5xl font-bold text-accent-light mb-2">XXX+</div>
              <div className="text-secondary-light font-medium uppercase tracking-wide">Products</div>
            </div>
            <div className="p-4">
              <div className="text-4xl md:text-5xl font-bold text-accent-light mb-2">XX+</div>
              <div className="text-secondary-light font-medium uppercase tracking-wide">B2B Partners</div>
            </div>
            <div className="p-4">
              <div className="text-4xl md:text-5xl font-bold text-accent-light mb-2">100%</div>
              <div className="text-secondary-light font-medium uppercase tracking-wide">Quality Assured</div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Why Elixir Impex */}
      <section className="py-24 bg-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-text-main mb-6">Why Partner With Us?</h2>
              <p className="text-text-muted mb-8 leading-relaxed text-lg">
                We are committed to delivering excellence in every shipment. Our robust supply chain and stringent quality checks make us the preferred partner for global pharmaceutical needs.
              </p>
              
              <ul className="space-y-4">
                {[
                  { icon: <ShieldCheck className="text-accent" />, title: 'Quality Assurance', desc: 'Sourced from WHO-GMP compliant facilities.' },
                  { icon: <Globe className="text-accent" />, title: 'Global Reach', desc: 'Seamless international logistics and export expertise.' },
                  { icon: <Activity className="text-accent" />, title: 'Product Authenticity', desc: '100% genuine products with verifiable origins.' },
                  { icon: <Users className="text-accent" />, title: 'B2B Partnership', desc: 'Dedicated account managers for wholesale clients.' }
                ].map((item, i) => (
                  <li key={i} className="flex gap-4 p-4 rounded-xl hover:bg-white transition-colors">
                    <div className="mt-1">{item.icon}</div>
                    <div>
                      <h4 className="font-bold text-text-main text-lg">{item.title}</h4>
                      <p className="text-text-muted">{item.desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative">
              {/* Premium abstract graphic placeholder */}
              <div className="aspect-square rounded-full bg-gradient-to-tr from-accent/20 to-secondary/20 p-8">
                <div className="w-full h-full rounded-full bg-white shadow-2xl border border-primary-dark flex items-center justify-center">
                   <div className="text-center text-secondary">
                     <ShieldCheck size={64} className="mx-auto mb-4 opacity-50" />
                     <p className="font-bold uppercase tracking-widest text-sm opacity-50">Premium Quality</p>
                   </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Home;
