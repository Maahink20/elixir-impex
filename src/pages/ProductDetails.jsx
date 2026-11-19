import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ShoppingCart, FileText, CheckCircle2, AlertCircle } from 'lucide-react';
import { productService } from '../services/productService';
import { useCart } from '../context/CartContext';
import { useEnquiry } from '../context/EnquiryContext';

const ProductDetails = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [error, setError] = useState(null);
  
  const { addToCart } = useCart();
  const { addToEnquiry } = useEnquiry();

  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);
      try {
        const data = await productService.getProductById(id);
        setProduct(data);
        setError(null);
      } catch (err) {
        setError('Product not found.');
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  const handleEnquire = () => {
    addToEnquiry(product, quantity);
    alert('Added to Enquiry List');
  };

  const handleAddToCart = () => {
    addToCart(product, quantity);
    alert('Added to Cart');
  };

  if (loading) return (
    <div className="min-h-screen flex justify-center items-center bg-primary">
      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-accent"></div>
    </div>
  );
  
  if (error || !product) return (
    <div className="min-h-screen flex justify-center items-center bg-primary text-2xl font-bold text-text-muted">{error}</div>
  );

  return (
    <div className="min-h-screen bg-primary pt-32 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <div className="text-sm text-text-muted mb-8">
          <Link to="/" className="hover:text-accent">Home</Link> &gt; 
          <Link to={`/products?category=${product.categoryId}`} className="hover:text-accent mx-1">{product.categoryName}</Link> &gt; 
          <span className="text-text-main font-medium mx-1">{product.name}</span>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="grid md:grid-cols-2">
            
            {/* Image Gallery */}
            <div className="bg-primary-dark p-8 flex items-center justify-center min-h-[400px]">
              {product.image ? (
                <img src={product.image} alt={product.name} className="max-w-full h-auto object-contain mix-blend-multiply" />
              ) : (
                <div className="text-8xl font-bold text-accent opacity-20">{product.name.charAt(0)}</div>
              )}
            </div>

            {/* Product Info */}
            <div className="p-8 lg:p-12">
              <div className="inline-block bg-accent/10 text-accent px-3 py-1 rounded text-sm font-bold uppercase tracking-wider mb-4">
                {product.categoryName}
              </div>
              <h1 className="text-3xl md:text-4xl font-bold text-text-main mb-2">{product.name}</h1>
              <h2 className="text-xl text-text-muted mb-6">{product.genericName}</h2>
              
              <div className="space-y-4 mb-8">
                <div className="flex justify-between border-b border-gray-100 pb-2">
                  <span className="text-text-muted">Strength</span>
                  <span className="font-semibold text-text-main">{product.strength}</span>
                </div>
                <div className="flex justify-between border-b border-gray-100 pb-2">
                  <span className="text-text-muted">Pack Size</span>
                  <span className="font-semibold text-text-main">{product.packSize}</span>
                </div>
                <div className="flex justify-between border-b border-gray-100 pb-2">
                  <span className="text-text-muted">Dosage Form</span>
                  <span className="font-semibold text-text-main">{product.dosageForm}</span>
                </div>
                <div className="flex justify-between border-b border-gray-100 pb-2">
                  <span className="text-text-muted">Availability</span>
                  <span className="font-semibold flex items-center gap-1 text-accent">
                    <CheckCircle2 size={16} /> {product.availability}
                  </span>
                </div>
              </div>

              <div className="mb-8">
                <p className="text-text-muted leading-relaxed">
                  {product.description}
                </p>
              </div>

              {/* Actions */}
              <div className="space-y-4">
                <div className="flex items-center gap-4 mb-6">
                  <label className="font-bold text-text-main">Quantity:</label>
                  <input 
                    type="number" 
                    min="1"
                    value={quantity}
                    onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                    className="w-20 p-2 border border-gray-200 rounded text-center"
                  />
                </div>
                
                <div className="flex flex-col sm:flex-row gap-4">
                  <button onClick={handleEnquire} className="flex-1 bg-secondary hover:bg-secondary/90 text-white font-bold py-4 px-6 rounded-xl flex items-center justify-center gap-2 transition-colors">
                    <FileText size={20} /> Request Quote (B2B)
                  </button>
                  <button onClick={handleAddToCart} className="flex-1 bg-accent hover:bg-accent/90 text-white font-bold py-4 px-6 rounded-xl flex items-center justify-center gap-2 transition-colors">
                    <ShoppingCart size={20} /> Order Now
                  </button>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
