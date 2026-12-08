import { Link } from 'react-router-dom';
import { ShoppingCart, FileText, ArrowRight } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useEnquiry } from '../context/EnquiryContext';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const { openEnquiryModal } = useEnquiry();
  return (
    <div className="group bg-white rounded-xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col h-full">
      <div className="relative aspect-[4/3] bg-primary-dark overflow-hidden flex items-center justify-center p-4">
        {/* Placeholder for Product Image */}
        <div className="absolute inset-0 flex items-center justify-center opacity-20 transition-opacity duration-300">
           <span className="text-4xl font-bold text-accent">{product.name.charAt(0)}</span>
        </div>
        
        {product.image && (
          <img 
            src={product.image} 
            alt={product.name} 
            className="object-contain max-h-full max-w-full z-10 transition-transform duration-500 group-hover:scale-110 mix-blend-multiply"
          />
        )}
        
        {/* Hover Actions Overlay */}
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20 flex flex-col items-center justify-center gap-3">
          <Link to={`/product/${product.id}`} className="bg-white text-text-main hover:text-accent font-bold py-2 px-4 rounded-lg flex items-center gap-2 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 w-3/4 justify-center">
            View Details <ArrowRight size={16} />
          </Link>
          <button
            type="button"
            onClick={() => openEnquiryModal(product, product.moq || 1)}
            className="bg-accent text-white hover:bg-accent/90 font-bold py-2 px-4 rounded-lg flex items-center gap-2 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 delay-75 w-3/4 justify-center cursor-pointer"
          >
            <FileText size={16} aria-hidden="true" /> Request Quote
          </button>
        </div>
      </div>
      
      <div className="p-5 flex flex-col flex-grow">
        <div className="text-xs font-bold text-accent mb-1 uppercase tracking-wider">{product.categoryName}</div>
        <h3 className="font-bold text-lg text-text-main mb-1 line-clamp-1" title={product.name}>{product.name}</h3>
        <p className="text-sm text-text-muted mb-3 line-clamp-1" title={product.genericName}>{product.genericName}</p>
        
        <div className="mt-auto grid grid-cols-2 gap-2 text-sm text-text-muted mb-4 border-t border-gray-100 pt-3">
          <div><span className="font-semibold block text-text-main">Strength</span> {product.strength}</div>
          <div><span className="font-semibold block text-text-main">Pack Size</span> {product.packSize}</div>
        </div>
        
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => openEnquiryModal(product, product.moq || 1)}
            className="flex-1 bg-primary text-text-main hover:bg-primary-dark font-medium py-2 rounded text-center transition-colors border border-gray-200 cursor-pointer"
          >
            Enquire
          </button>
          <button
            onClick={() => addToCart(product, 1)}
            className="flex-none bg-accent hover:bg-accent/90 text-white p-2 rounded transition-colors"
            title="Add to Cart for direct order"
          >
            <ShoppingCart size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
