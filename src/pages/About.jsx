import { Shield, Target, Globe, HeartHandshake } from 'lucide-react';
import { Link } from 'react-router-dom';

const About = () => {
  return (
    <div className="flex flex-col min-h-screen bg-primary">
      {/* Hero Section */}
      <section className="bg-secondary text-white py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">About Elixir Impex</h1>
          <p className="text-xl text-secondary-light max-w-3xl mx-auto leading-relaxed">
            A premier international pharmaceutical supplier connecting high-quality Indian manufacturing with global healthcare needs.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
            <div>
              <h2 className="text-3xl font-bold text-text-main mb-6">Who We Are</h2>
              <p className="text-text-muted mb-4 leading-relaxed">
                Elixir Impex is a dedicated pharmaceutical import and export company based in India. We specialize in bridging the gap between world-class Indian pharmaceutical manufacturers and international markets, ensuring that quality healthcare products are accessible globally.
              </p>
              <p className="text-text-muted leading-relaxed">
                With a focus on long-term B2B relationships, we serve pharmaceutical distributors, wholesalers, pharmacies, and institutional buyers worldwide. Our commitment to reliability and quality has made us a trusted partner in the global pharmaceutical supply chain.
              </p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-lg border border-primary-dark">
              <h3 className="text-2xl font-bold text-accent mb-4">Our Mission</h3>
              <p className="text-text-muted mb-6 leading-relaxed">
                To provide seamless, reliable, and compliant access to high-quality pharmaceutical products from India to every corner of the world, fostering healthier communities globally.
              </p>
              <h3 className="text-2xl font-bold text-accent mb-4">Our Vision</h3>
              <p className="text-text-muted leading-relaxed">
                To be the most trusted and efficient global B2B pharmaceutical partner, known for uncompromised quality and exceptional service.
              </p>
            </div>
          </div>
          
          {/* Values Grid */}
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-text-main mb-4">Our Core Values</h2>
          </div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: <Shield size={32} />, title: "Quality Focus", desc: "Rigorous adherence to international standards and authentic sourcing." },
              { icon: <Globe size={32} />, title: "International Supply", desc: "Expertise in global logistics, export regulations, and seamless delivery." },
              { icon: <Target size={32} />, title: "Reliability", desc: "Consistent supply chain management and transparent communication." },
              { icon: <HeartHandshake size={32} />, title: "B2B Relationships", desc: "Building enduring partnerships based on trust and mutual growth." }
            ].map((value, idx) => (
              <div key={idx} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 text-center hover:shadow-md transition-shadow">
                <div className="text-accent mb-4 flex justify-center">{value.icon}</div>
                <h3 className="text-xl font-bold text-text-main mb-2">{value.title}</h3>
                <p className="text-text-muted">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary-dark py-20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-text-main mb-6">Partner With Us Today</h2>
          <p className="text-lg text-text-muted mb-8">
            Looking for a reliable pharmaceutical supplier? Contact us to discuss your wholesale requirements.
          </p>
          <Link to="/enquiry" className="inline-block bg-accent hover:bg-accent/90 text-white font-bold py-4 px-8 rounded-lg transition-colors">
            Contact for Business
          </Link>
        </div>
      </section>
    </div>
  );
};

export default About;
