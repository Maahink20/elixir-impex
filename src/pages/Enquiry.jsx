import { useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Trash2 } from 'lucide-react';
import { useEnquiry } from '../context/EnquiryContext';
import { mockProducts } from '../data/mockProducts';
import EnquiryForm from '../components/EnquiryForm';

const Enquiry = () => {
  const [searchParams] = useSearchParams();
  const productParam = searchParams.get('product');
  const { enquiryItems, removeFromEnquiry, updateEnquiryQuantity, clearEnquiry } = useEnquiry();

  const preselectedProduct = useMemo(
    () => (productParam ? mockProducts.find((p) => p.id === productParam) || null : null),
    [productParam]
  );

  const defaultAmount = useMemo(() => {
    if (preselectedProduct?.moq) return `${preselectedProduct.moq} units`;
    if (enquiryItems.length > 0) {
      const total = enquiryItems.reduce((sum, item) => sum + (Number(item.quantity) || 1), 0);
      return `${total} units`;
    }
    return '';
  }, [preselectedProduct, enquiryItems]);

  return (
    <div className="min-h-screen bg-[#EEEDE7] text-[#183E33] border-b border-[#183E33]/20 py-14 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        
        {/* Editorial Page Header */}
        <div className="border-b border-[#183E33]/20 pb-8 mb-10">
          <span className="text-[11px] sm:text-xs uppercase tracking-[0.22em] text-[#183E33]/75 font-semibold block">
            EXPORT DESK & QUOTATIONS
          </span>
          <h1
            id="enquiry-page-heading"
            className="font-serif text-4xl sm:text-5xl text-[#183E33] font-normal tracking-[-0.015em] mt-2.5"
          >
            Request a Quote
          </h1>
          <p className="text-sm sm:text-[15px] text-[#183E33]/75 max-w-xl mt-3 leading-relaxed">
            Share your formulation quantity and delivery destination below for direct WHO-GMP export pricing and regulatory documentation.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          
          {/* Left Column: Selected Medicines List */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center justify-between border-b border-[#183E33]/20 pb-3">
              <h2 className="font-serif text-2xl text-[#183E33] font-normal">
                Enquiry Items ({enquiryItems.length})
              </h2>
              {enquiryItems.length > 0 && (
                <button
                  type="button"
                  onClick={clearEnquiry}
                  className="text-xs uppercase tracking-[0.14em] text-[#183E33]/75 hover:text-[#183E33] underline underline-offset-4 cursor-pointer"
                >
                  Clear All
                </button>
              )}
            </div>

            {enquiryItems.length === 0 ? (
              <div className="p-8 border border-[#183E33]/20 bg-[#F3F2EC]/60 text-center">
                <p className="text-sm text-[#183E33]/75 mb-4">
                  No specific SKUs queued yet — you can specify any medicine name directly in the enquiry form or browse our catalogue.
                </p>
                <Link
                  to="/products"
                  className="inline-flex items-center justify-center rounded-full border border-[#183E33]/35 hover:border-[#183E33] px-6 py-2.5 text-xs uppercase tracking-[0.12em] font-medium text-[#183E33] transition-colors"
                >
                  Browse Catalogue →
                </Link>
              </div>
            ) : (
              <div className="bg-[#183E33]/20 border border-[#183E33]/20 space-y-px">
                {enquiryItems.map((item) => (
                  <div
                    key={item.product.id}
                    className="bg-[#EEEDE7] p-4 sm:p-5 flex gap-4 items-center"
                  >
                    <div className="w-16 h-16 bg-[#EDEAE4] shrink-0 overflow-hidden">
                      {item.product.image ? (
                        <img
                          src={item.product.image}
                          alt={item.product.name}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center font-serif text-xl text-[#183E33]">
                          {item.product.name.charAt(0)}
                        </div>
                      )}
                    </div>

                    <div className="flex-grow min-w-0">
                      <h3 className="font-serif text-lg text-[#183E33] truncate">
                        {item.product.name}
                      </h3>
                      <p className="text-xs text-[#183E33]/75 mt-0.5 truncate">
                        {item.product.strength} • {item.product.packSize}
                      </p>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <label htmlFor={`qty-${item.product.id}`} className="sr-only">
                        Quantity for {item.product.name}
                      </label>
                      <input
                        id={`qty-${item.product.id}`}
                        type="number"
                        min="1"
                        value={item.quantity}
                        onChange={(e) =>
                          updateEnquiryQuantity(item.product.id, parseInt(e.target.value, 10) || 1)
                        }
                        className="w-20 p-2 min-h-[40px] border border-[#183E33]/25 bg-[#F7F6F2] text-center text-sm text-[#183E33]"
                      />
                      <button
                        type="button"
                        onClick={() => removeFromEnquiry(item.product.id)}
                        aria-label={`Remove ${item.product.name} from enquiry`}
                        className="min-h-[40px] min-w-[40px] inline-flex items-center justify-center text-[#9E2A2B] hover:bg-[#9E2A2B]/10 transition-colors cursor-pointer"
                      >
                        <Trash2 size={16} aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Right Column: Accessible 5-Field Enquiry Form */}
          <div className="lg:col-span-7 border border-[#183E33]/20 bg-[#EEEDE7] p-6 sm:p-8 lg:p-10">
            <h2 className="font-serif text-2xl sm:text-3xl text-[#183E33] font-normal mb-6">
              Enquiry Details
            </h2>
            <EnquiryForm
              headingId="enquiry-page-heading"
              selectedProduct={preselectedProduct}
              initialAmount={defaultAmount}
              enquiryItems={enquiryItems}
            />
          </div>

        </div>
      </div>
    </div>
  );
};

export default Enquiry;
