import { useState, useRef, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Check, MessageCircle, ArrowRight } from 'lucide-react';
import { mockCategories } from '../data/mockCategories';
import { mockProducts } from '../data/mockProducts';
import { useEnquiry } from '../context/EnquiryContext';
import { getWhatsAppUrl } from '../utils/whatsapp';

const CATALOGUE_SLUGS = ['medicine', 'capsule', 'injection', 'ayurvedic'];

const FILTER_TABS = [
  { slug: 'all', label: 'All' },
  { slug: 'medicine', label: 'Medicine' },
  { slug: 'capsule', label: 'Capsule' },
  { slug: 'injection', label: 'Injection' },
  { slug: 'ayurvedic', label: 'Ayurvedic' },
];

const MedicineCatalogue = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [addedIds, setAddedIds] = useState({});
  const tabRefs = useRef([]);
  const skuPanelRef = useRef(null);

  const { enquiryItems, openEnquiryModal } = useEnquiry();

  const categoryCards = useMemo(
    () => mockCategories.filter((c) => CATALOGUE_SLUGS.includes(c.slug)),
    []
  );

  // Curated 8-SKU symmetrical display for "All" (2 per category), or all 4 SKUs for a specific category
  const visibleProducts = useMemo(() => {
    if (activeCategory === 'all') {
      return CATALOGUE_SLUGS.flatMap((slug) =>
        mockProducts.filter((p) => p.catalogueGroup === slug).slice(0, 2)
      );
    }
    return mockProducts.filter((p) => p.catalogueGroup === activeCategory);
  }, [activeCategory]);

  const handleTabKeyDown = (e, index) => {
    let nextIndex = null;
    if (e.key === 'ArrowRight') nextIndex = (index + 1) % FILTER_TABS.length;
    else if (e.key === 'ArrowLeft') nextIndex = (index - 1 + FILTER_TABS.length) % FILTER_TABS.length;
    else if (e.key === 'Home') nextIndex = 0;
    else if (e.key === 'End') nextIndex = FILTER_TABS.length - 1;

    if (nextIndex !== null) {
      e.preventDefault();
      const nextSlug = FILTER_TABS[nextIndex].slug;
      setActiveCategory(nextSlug);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  const handleCategoryCardClick = (slug) => {
    setActiveCategory((prev) => (prev === slug ? 'all' : slug));
    skuPanelRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  };

  const handleAddToEnquiry = (product) => {
    openEnquiryModal(product, product.moq || 1);
    setAddedIds((prev) => ({ ...prev, [product.id]: true }));
    setTimeout(() => {
      setAddedIds((prev) => ({ ...prev, [product.id]: false }));
    }, 2000);
  };

  const getProductWhatsAppUrl = (product) => {
    const text = `Hello Elixir Impex, I would like a B2B export quotation for:\n• Product: ${product.name} (${product.strength})\n• Dosage Form: ${product.dosageForm}\n• Pack Size: ${product.packSize}\n• Target MOQ: ${product.moq} units`;
    return getWhatsAppUrl(text);
  };

  const activeTabLabel = FILTER_TABS.find((t) => t.slug === activeCategory)?.label || 'All';

  const getCategoryWhatsAppUrl = () => {
    const scope = activeCategory === 'all' ? 'full product catalogue' : `${activeTabLabel} formulations`;
    return getWhatsAppUrl(`Hello Elixir Impex, please share the B2B export price list and dossiers for your ${scope}.`);
  };

  return (
    <section
      id="medicine-catalogue"
      aria-labelledby="catalogue-heading"
      className="relative w-full bg-[#EEEDE7] text-[#183E33] border-b border-[#183E33]/20 overflow-x-clip z-10"
    >
      {/* ── Subtle Sunlit Window-Shadow Gradient Overlay ── */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none select-none z-0 opacity-50 mix-blend-multiply"
        style={{
          background: `
            radial-gradient(ellipse at 22% 18%, rgba(255, 255, 255, 0.72) 0%, transparent 55%),
            linear-gradient(128deg, rgba(24, 62, 51, 0.04) 0%, transparent 32%, rgba(24, 62, 51, 0.03) 56%, transparent 82%)
          `,
        }}
      />

      {/* ── Outer Architectural 1px Frame Container ── */}
      <div className="max-w-7xl mx-auto lg:border-x border-[#183E33]/20 relative z-10">
        
        {/* ── 1. Catalogue Header & Filter Pill Bar ── */}
        <div className="px-4 sm:px-8 lg:px-10 pt-14 lg:pt-18 pb-10 border-b border-[#183E33]/20 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="max-w-xl">
            <span className="text-[11px] sm:text-xs uppercase tracking-[0.22em] text-[#183E33]/75 font-semibold block">
              GLOBAL FORMULATIONS
            </span>
            <h2
              id="catalogue-heading"
              className="font-serif text-4xl sm:text-5xl lg:text-[54px] text-[#183E33] leading-[1.08] font-normal tracking-[-0.015em] mt-2.5"
            >
              Product Catalogue
            </h2>
            <p className="text-sm sm:text-[15px] text-[#183E33]/75 leading-relaxed mt-3 font-normal max-w-md">
              Export-ready WHO-GMP pharmaceutical dosages and standardized botanical formulations crafted with clinical precision.
            </p>
          </div>

          {/* ── Accessible Filter Tabs (Single Horizontal Row) ── */}
          <div
            role="tablist"
            aria-label="Filter product catalogue by dosage category"
            className="flex items-center gap-2 overflow-x-auto scroll-px-4 snap-x snap-proximity max-w-full pb-1 -mx-1 px-1"
          >
            {FILTER_TABS.map((tab, idx) => {
              const isSelected = activeCategory === tab.slug;
              return (
                <button
                  key={tab.slug}
                  ref={(el) => (tabRefs.current[idx] = el)}
                  id={`catalogue-tab-${tab.slug}`}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  tabIndex={isSelected ? 0 : -1}
                  onClick={() => setActiveCategory(tab.slug)}
                  onKeyDown={(e) => handleTabKeyDown(e, idx)}
                  className={[
                    'relative flex-none min-h-[44px] px-5 py-2 rounded-full text-sm font-medium tracking-wide whitespace-nowrap transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#183E33]',
                    isSelected
                      ? 'bg-[#183E33] text-[#EEEDE7] border border-[#183E33] after:content-[""] after:absolute after:bottom-1.5 after:left-4 after:right-4 after:border-b-2 after:border-current'
                      : 'bg-transparent text-[#183E33] border border-[#183E33]/25 hover:border-[#183E33]/65',
                  ].join(' ')}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* ── 2. 4-Column Architectural Category Photography Grid ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 bg-[#183E33]/20 gap-px border-b border-[#183E33]/20">
          {categoryCards.map((cat) => {
            const isSelected = activeCategory === cat.slug;
            return (
              <article
                key={cat.id}
                className={[
                  'bg-[#EEEDE7] transition-colors duration-300 flex flex-col',
                  isSelected ? 'bg-[#F3F2EC]' : 'hover:bg-[#F3F2EC]/60',
                ].join(' ')}
              >
                <button
                  type="button"
                  onClick={() => handleCategoryCardClick(cat.slug)}
                  aria-pressed={isSelected}
                  className="group w-full h-full p-6 sm:p-7 lg:p-8 flex flex-col justify-between text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#183E33]"
                >
                  <div>
                    {/* Square Studio Photography Frame — flat at rest, scale-105 on hover */}
                    <div className="aspect-square w-full overflow-hidden bg-[#EDEAE4]">
                      <img
                        src={cat.image}
                        alt={`${cat.name} — ${cat.subtitle}`}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                      />
                    </div>

                    <h3 className="font-serif text-2xl sm:text-[28px] text-[#183E33] font-normal mt-6 leading-tight flex items-center justify-between gap-2">
                      <span>{cat.name}</span>
                      {isSelected && (
                        <span
                          aria-hidden="true"
                          className="w-2 h-2 rounded-full bg-[#183E33] shrink-0"
                        />
                      )}
                    </h3>

                    <p className="text-sm text-[#183E33]/75 mt-1.5 font-normal">
                      {cat.subtitle}
                    </p>
                  </div>

                  {/* Animated Explore → CTA */}
                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-[#183E33]">
                    <span>{isSelected ? 'Showing Formulations' : 'Explore'}</span>
                    <span
                      aria-hidden="true"
                      className="inline-block transition-transform duration-300 ease-out group-hover:translate-x-1.5 motion-reduce:transition-none"
                    >
                      →
                    </span>
                  </span>
                </button>
              </article>
            );
          })}
        </div>

        {/* ── 3. Filtered Direct B2B Export SKU Panel ── */}
        <div
          ref={skuPanelRef}
          role="tabpanel"
          aria-labelledby={`catalogue-tab-${activeCategory}`}
          tabIndex={0}
          className="focus-visible:outline-none"
        >
          {/* Status Strip */}
          <div className="px-4 sm:px-8 lg:px-10 py-4 bg-[#EDEAE4]/70 border-b border-[#183E33]/20 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-3" aria-live="polite">
              <span className="text-[11px] uppercase tracking-[0.20em] text-[#183E33]/80 font-semibold">
                {activeCategory === 'all'
                  ? `FEATURED EXPORT SKUS (${visibleProducts.length})`
                  : `${activeTabLabel} FORMULATIONS (${visibleProducts.length})`}
              </span>
              {activeCategory !== 'all' && (
                <button
                  type="button"
                  onClick={() => setActiveCategory('all')}
                  className="text-xs font-medium text-[#183E33] underline underline-offset-4 hover:text-[#123027] cursor-pointer px-1 py-0.5"
                >
                  Reset Filter
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-3 sm:gap-5">
              {enquiryItems.length > 0 && (
                <Link
                  to="/enquiry"
                  className="inline-flex items-center gap-1.5 bg-[#183E33] text-[#EEEDE7] px-4 py-1.5 rounded-full text-xs font-medium tracking-wide hover:bg-[#123027] transition-colors"
                >
                  <span>Enquiry List ({enquiryItems.length})</span>
                  <ArrowRight size={13} aria-hidden="true" />
                </Link>
              )}

              <a
                href={getCategoryWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 border border-[#183E33]/30 hover:border-[#183E33] hover:bg-[#183E33]/5 text-[#183E33] px-4 py-1.5 rounded-full text-xs font-medium tracking-wide transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#183E33]"
              >
                <MessageCircle size={13} aria-hidden="true" />
                <span>WhatsApp Desk</span>
              </a>

              <Link
                to={
                  activeCategory === 'all'
                    ? '/products'
                    : `/products?category=${activeCategory}`
                }
                className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] font-semibold text-[#183E33] hover:text-[#123027] transition-colors group"
              >
                <span>Browse Full Catalogue</span>
                <span
                  aria-hidden="true"
                  className="transition-transform duration-200 group-hover:translate-x-1"
                >
                  →
                </span>
              </Link>
            </div>
          </div>

          {/* Hairline-Framed SKU Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 bg-[#183E33]/20 gap-px">
            {visibleProducts.map((product) => {
              const isAdded = Boolean(addedIds[product.id]);
              return (
                <div
                  key={product.id}
                  className="bg-[#EEEDE7] hover:bg-[#F3F2EC]/80 p-6 sm:p-7 flex flex-col justify-between transition-colors duration-200"
                >
                  <div>
                    {/* Category Eyebrow & Stock Dot */}
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] uppercase tracking-[0.18em] text-[#183E33]/65 font-semibold truncate">
                        {product.catalogueGroup}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#183E33]/80 shrink-0">
                        <span
                          aria-hidden="true"
                          className={[
                            'w-1.5 h-1.5 rounded-full',
                            product.availability === 'In Stock'
                              ? 'bg-[#7E9B87]'
                              : 'bg-[#C98E2E]',
                          ].join(' ')}
                        />
                        {product.availability}
                      </span>
                    </div>

                    {/* Serif Product Title */}
                    <Link
                      to={`/product/${product.id}`}
                      className="block mt-3 group/sku focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#183E33]"
                    >
                      <h4 className="font-serif text-xl sm:text-[22px] text-[#183E33] font-normal leading-snug group-hover/sku:underline underline-offset-4 decoration-[#183E33]/40">
                        {product.name}
                      </h4>
                    </Link>

                    <p className="text-xs text-[#183E33]/75 mt-1">
                      {product.genericName} •{' '}
                      <span className="font-medium text-[#183E33]">{product.strength}</span>
                    </p>

                    {/* Technical Export Specs */}
                    <div className="grid grid-cols-2 gap-3 mt-5 pt-3.5 border-t border-[#183E33]/15 text-xs">
                      <div>
                        <span className="block text-[10px] uppercase tracking-[0.14em] text-[#183E33]/60 font-medium">
                          Pack Size
                        </span>
                        <span className="text-[#183E33] font-medium mt-0.5 block truncate">
                          {product.packSize}
                        </span>
                      </div>
                      <div>
                        <span className="block text-[10px] uppercase tracking-[0.14em] text-[#183E33]/60 font-medium">
                          Export MOQ
                        </span>
                        <span className="text-[#183E33] font-medium mt-0.5 block">
                          {product.moq?.toLocaleString()} Units
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Direct B2B Actions */}
                  <div className="mt-6 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleAddToEnquiry(product)}
                      className={[
                        'flex-1 min-h-[44px] rounded-full text-[11px] font-medium tracking-[0.06em] uppercase px-3 py-2.5 whitespace-nowrap transition-colors duration-200 inline-flex items-center justify-center gap-1.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#183E33]',
                        isAdded
                          ? 'bg-[#3C6355] text-[#EEEDE7]'
                          : 'bg-[#183E33] hover:bg-[#123027] text-[#EEEDE7]',
                      ].join(' ')}
                    >
                      {isAdded ? (
                        <>
                          <Check size={14} aria-hidden="true" />
                          <span>Added</span>
                        </>
                      ) : (
                        <span>Add to Enquiry</span>
                      )}
                    </button>

                    <a
                      href={getProductWhatsAppUrl(product)}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`WhatsApp enquiry for ${product.name}`}
                      className="min-h-[44px] shrink-0 inline-flex items-center justify-center gap-1.5 rounded-full border border-[#183E33]/30 hover:border-[#183E33] hover:bg-[#183E33]/5 text-[#183E33] px-3 py-2.5 text-xs font-medium tracking-wide whitespace-nowrap transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#183E33]"
                    >
                      <MessageCircle size={14} aria-hidden="true" />
                      <span>WhatsApp</span>
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
};

export default MedicineCatalogue;
