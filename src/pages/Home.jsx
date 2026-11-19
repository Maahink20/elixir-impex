import { ArrowRight, ShieldCheck, Globe, Activity, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Hero from '../components/Hero/Hero';

/* ─── Static data ────────────────────────────────────────────────── */
const CATEGORIES = [
  { name: 'Generic Medicines',  slug: 'generic'     },
  { name: 'Branded Medicines',  slug: 'branded'     },
  { name: 'Injectables',        slug: 'injectables' },
  { name: 'OTC Medicines',      slug: 'otc'         },
];

const STATS = [
  { value: 'XX+',  label: 'Countries Served' },
  { value: 'XXX+', label: 'Products'         },
  { value: 'XX+',  label: 'B2B Partners'     },
  { value: '100%', label: 'Quality Assured'  },
];

const WHY_FEATURES = [
  {
    Icon:  ShieldCheck,
    title: 'Quality Assurance',
    desc:  'Sourced from WHO-GMP compliant facilities.',
  },
  {
    Icon:  Globe,
    title: 'Global Reach',
    desc:  'Seamless international logistics and export expertise.',
  },
  {
    Icon:  Activity,
    title: 'Product Authenticity',
    desc:  '100% genuine products with verifiable origins.',
  },
  {
    Icon:  Users,
    title: 'B2B Partnership',
    desc:  'Dedicated account managers for wholesale clients.',
  },
];

/* ─── Shared scroll-triggered entrance animation ─────────────────── */
const fadeUp = {
  initial:     { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0  },
  viewport:    { once: true, margin: '-72px' },
  transition:  { duration: 0.55, ease: 'easeOut' },
};

/* stagger parent — wraps child cards */
const staggerParent = {
  hidden:  {},
  visible: { transition: { staggerChildren: 0.09 } },
};
const staggerChild = {
  hidden:  { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: 'easeOut' } },
};

/* ═══════════════════════════════════════════════════════════════════
   HOME PAGE
═══════════════════════════════════════════════════════════════════ */
const Home = () => (
  <div className="flex flex-col min-h-screen">

    {/* ── 1. HERO — approved in Phase 1, untouched ──────────────── */}
    <Hero />

    {/* ══════════════════════════════════════════════════════════════
        2. THERAPEUTIC CATEGORIES  (IMAGE 2 — top half)
           White background · centred heading · 4-col dark-gradient cards
    ══════════════════════════════════════════════════════════════ */}
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section heading */}
        <motion.div {...fadeUp} className="text-center mb-12">
          <h2 className="text-3xl font-bold text-text-main mb-3">
            Therapeutic Categories
          </h2>
          <p className="text-text-muted max-w-xl mx-auto leading-relaxed text-sm">
            Comprehensive range of pharmaceutical formulations catering to diverse
            medical needs globally.
          </p>
        </motion.div>

        {/* 4-column card grid */}
        <motion.div
          variants={staggerParent}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
        >
          {CATEGORIES.map(({ name, slug }) => (
            <motion.div key={slug} variants={staggerChild}>
              <Link
                to={`/products?category=${slug}`}
                className="group relative rounded-2xl overflow-hidden aspect-[4/3] flex items-end p-5 block"
              >
                {/*
                  Gradient card background — matches Image 2 exactly:
                  lighter mid-gray at top, graduating to near-black at bottom.
                  The name text sits at bottom-left over the dark region.
                */}
                <div className="absolute inset-0 bg-gradient-to-b from-[#9a9a9a] to-[#1c1c1c] group-hover:scale-[1.03] transition-transform duration-500 ease-out" />

                {/* Subtle sheen overlay for depth */}
                <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <h3 className="relative z-10 text-white font-bold text-lg leading-tight">
                  {name}
                </h3>
              </Link>
            </motion.div>
          ))}
        </motion.div>

        {/* View all categories link */}
        <motion.div {...fadeUp} className="text-center mt-10">
          <Link
            to="/categories"
            className="text-accent font-semibold hover:underline inline-flex items-center gap-1.5 transition-colors"
          >
            View All Categories <ArrowRight size={16} />
          </Link>
        </motion.div>

      </div>
    </section>

    {/* ══════════════════════════════════════════════════════════════
        3. STATS BAR  (IMAGE 2 — bottom half)
           Muted lavender bg (#8D7A8F = secondary) · green numbers · 4 cols
    ══════════════════════════════════════════════════════════════ */}
    <section className="py-20 bg-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={staggerParent}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center"
        >
          {STATS.map(({ value, label }) => (
            <motion.div key={label} variants={staggerChild} className="p-4">
              {/* Large green number */}
              <div className="text-5xl md:text-6xl font-bold text-accent-light mb-3 leading-none">
                {value}
              </div>
              {/* Uppercase muted label */}
              <div className="text-secondary-light font-medium uppercase tracking-widest text-xs mt-2">
                {label}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>

    {/* ══════════════════════════════════════════════════════════════
        4. WHY PARTNER WITH US  (IMAGE 3)
           Off-white bg (primary #FAF9F9) · 2-col: text left, circle right
    ══════════════════════════════════════════════════════════════ */}
    <section className="py-24 bg-primary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-16 items-center">

          {/* ── Left column — heading + feature list ─────────────── */}
          <motion.div {...fadeUp}>
            <h2 className="text-3xl md:text-4xl font-bold text-text-main mb-5">
              Why Partner With Us?
            </h2>
            <p className="text-text-muted mb-10 leading-relaxed">
              We are committed to delivering excellence in every shipment. Our
              robust supply chain and stringent quality checks make us the preferred
              partner for global pharmaceutical needs.
            </p>

            <ul className="space-y-7">
              {WHY_FEATURES.map(({ Icon, title, desc }) => (
                <li key={title} className="flex items-start gap-4">
                  {/* Icon — accent green, matches Image 3 */}
                  <div className="mt-0.5 shrink-0">
                    <Icon size={20} className="text-accent" />
                  </div>
                  <div>
                    <h4 className="font-bold text-text-main text-base mb-0.5">
                      {title}
                    </h4>
                    <p className="text-text-muted text-sm leading-relaxed">
                      {desc}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* ── Right column — circle graphic ─────────────────────── */}
          <motion.div
            {...fadeUp}
            className="flex items-center justify-center"
          >
            {/*
              Circular graphic — Image 3 reference:
              • Outer ring: thick, gray gradient (light → dark, top to bottom)
              • Inner: white circle, centred
              • Centre badge: purple shield-check icon + "PREMIUM QUALITY" text

              Technique: outer container has the ring bg-gradient + rounded-full + padding.
              The inner div fills the padding hole with bg-white to create the ring effect.
            */}
            <div className="relative w-72 h-72 sm:w-80 sm:h-80 md:w-96 md:h-96">
              {/* Ring layer */}
              <div
                className="absolute inset-0 rounded-full p-10"
                style={{
                  background: 'linear-gradient(160deg, #d4d4d4 0%, #b0b0b0 40%, #868686 100%)',
                  boxShadow: 'inset 0 2px 12px rgba(0,0,0,0.08), 0 8px 32px rgba(0,0,0,0.08)',
                }}
              >
                {/* Inner white circle */}
                <div className="w-full h-full rounded-full bg-white shadow-md flex items-center justify-center">
                  {/* Badge content — matches Image 3 centre */}
                  <div className="text-center select-none px-4">
                    <ShieldCheck
                      size={44}
                      strokeWidth={1.5}
                      className="mx-auto mb-3"
                      style={{ color: '#8D7A8F', opacity: 0.65 }}
                    />
                    <p
                      className="font-semibold uppercase tracking-widest text-xs"
                      style={{ color: '#8D7A8F', opacity: 0.65 }}
                    >
                      Premium Quality
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>

  </div>
);

export default Home;
