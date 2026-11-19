import { Link, useNavigate } from 'react-router-dom';
import { Trash2, ArrowRight } from 'lucide-react';
import { useCart } from '../context/CartContext';

const Cart = () => {
  const { cartItems, removeFromCart, updateQuantity } = useCart();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-primary pt-32 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-text-main mb-8">Shopping Cart</h1>
        
        {cartItems.length === 0 ? (
          <div className="bg-white p-12 rounded-2xl shadow-sm border border-gray-100 text-center max-w-2xl mx-auto">
            <h2 className="text-2xl font-bold text-text-main mb-4">Your cart is empty</h2>
            <p className="text-text-muted mb-8">Direct orders are available for select products. Add products to your cart to proceed.</p>
            <Link to="/products" className="inline-block bg-accent text-white font-bold py-3 px-8 rounded-lg hover:bg-accent/90 transition-colors">
              Browse Products
            </Link>
          </div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-4">
              {cartItems.map((item) => (
                <div key={item.product.id} className="bg-white p-4 sm:p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col sm:flex-row gap-4 items-center">
                  <div className="w-24 h-24 bg-primary-dark rounded flex items-center justify-center shrink-0">
                    {item.product.image ? (
                      <img src={item.product.image} alt={item.product.name} className="max-w-full max-h-full object-contain mix-blend-multiply" />
                    ) : (
                      <span className="font-bold text-accent text-xl">{item.product.name.charAt(0)}</span>
                    )}
                  </div>
                  
                  <div className="flex-grow text-center sm:text-left">
                    <h3 className="font-bold text-lg text-text-main">{item.product.name}</h3>
                    <p className="text-sm text-text-muted mb-2">{item.product.strength} | {item.product.packSize}</p>
                    <div className="text-xs inline-block bg-primary px-2 py-1 rounded text-text-muted">
                      MOQ: {item.product.moq}
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4 mt-4 sm:mt-0">
                    <div className="flex flex-col items-center">
                      <label className="text-xs text-text-muted mb-1">Qty</label>
                      <input 
                        type="number" 
                        min="1"
                        value={item.quantity}
                        onChange={(e) => updateQuantity(item.product.id, parseInt(e.target.value) || 1)}
                        className="w-16 p-2 border border-gray-200 rounded text-center font-medium"
                      />
                    </div>
                    <button 
                      onClick={() => removeFromCart(item.product.id)} 
                      className="text-red-500 hover:bg-red-50 p-3 rounded-full transition-colors mt-5"
                      title="Remove from Cart"
                    >
                      <Trash2 size={20} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="lg:col-span-1">
              <div className="bg-white p-6 rounded-2xl shadow-lg border border-primary-dark sticky top-24">
                <h2 className="text-xl font-bold mb-6 border-b border-gray-100 pb-4">Order Summary</h2>
                
                <div className="space-y-3 mb-6 text-text-muted">
                  <div className="flex justify-between">
                    <span>Items</span>
                    <span className="font-medium text-text-main">{cartItems.length}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Pricing</span>
                    <span>Revealed during checkout</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Shipping</span>
                    <span>Calculated on request</span>
                  </div>
                </div>
                
                <div className="bg-primary p-4 rounded-lg mb-6 text-sm text-text-main">
                  <span className="font-bold">Note:</span> Final quotation including bulk discounts and shipping costs will be provided via WhatsApp after order submission.
                </div>
                
                <button 
                  onClick={() => navigate('/checkout')}
                  className="w-full bg-accent hover:bg-accent/90 text-white font-bold py-4 rounded-xl transition-colors flex justify-center items-center gap-2"
                >
                  Proceed to Checkout <ArrowRight size={20} />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;
