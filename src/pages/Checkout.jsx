import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CheckCircle2, ArrowRight, ArrowLeft } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { generateWhatsAppLink } from '../utils/whatsapp';

const Checkout = () => {
  const { cartItems, clearCart } = useCart();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    whatsapp: '',
    country: '',
    address: '',
    businessType: 'Distributor'
  });
  
  const [errors, setErrors] = useState({});

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-primary pt-32 flex items-center justify-center">
        <div className="bg-white p-12 rounded-2xl shadow-lg border border-gray-100 text-center max-w-md">
          <h2 className="text-2xl font-bold text-text-main mb-4">Cart is empty</h2>
          <p className="text-text-muted mb-8">Please add items to your cart before checking out.</p>
          <button onClick={() => navigate('/products')} className="bg-accent text-white py-3 px-6 rounded-lg font-bold">
            Back to Products
          </button>
        </div>
      </div>
    );
  }

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: null });
    }
  };

  const validateStep1 = () => {
    const newErrors = {};
    if (!formData.name) newErrors.name = 'Required';
    if (!formData.company) newErrors.company = 'Required';
    if (!formData.whatsapp) newErrors.whatsapp = 'Required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateStep3 = () => {
    const newErrors = {};
    if (!formData.country) newErrors.country = 'Required';
    if (!formData.address) newErrors.address = 'Required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const nextStep = () => {
    if (step === 1 && !validateStep1()) return;
    if (step === 3 && !validateStep3()) return;
    setStep(s => Math.min(s + 1, 4));
  };

  const prevStep = () => setStep(s => Math.max(s - 1, 1));

  const handleSubmit = () => {
    const link = generateWhatsAppLink('order', formData, cartItems);
    window.open(link, '_blank');
    clearCart();
    navigate('/');
  };

  const renderStepIndicator = () => (
    <div className="flex justify-between mb-12 relative">
      <div className="absolute top-1/2 left-0 right-0 h-1 bg-gray-200 -z-10 -translate-y-1/2"></div>
      <div className="absolute top-1/2 left-0 h-1 bg-accent -z-10 -translate-y-1/2 transition-all duration-300" style={{ width: `${((step - 1) / 3) * 100}%` }}></div>
      
      {[1, 2, 3, 4].map(num => (
        <div key={num} className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm ${step >= num ? 'bg-accent text-white' : 'bg-white text-gray-400 border-2 border-gray-200'}`}>
          {step > num ? <CheckCircle2 size={20} /> : num}
        </div>
      ))}
    </div>
  );

  return (
    <div className="min-h-screen bg-primary pt-32 pb-12">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-text-main mb-8 text-center">Secure Checkout</h1>
        
        {renderStepIndicator()}
        
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 mb-8 min-h-[400px]">
          {step === 1 && (
            <div className="animate-fade-in">
              <h2 className="text-2xl font-bold mb-6">1. Customer Details</h2>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-1">Full Name *</label>
                    <input type="text" name="name" value={formData.name} onChange={handleChange} className={`w-full p-3 rounded-lg border ${errors.name ? 'border-red-500' : 'border-gray-200'} focus:border-accent`} />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Company *</label>
                    <input type="text" name="company" value={formData.company} onChange={handleChange} className={`w-full p-3 rounded-lg border ${errors.company ? 'border-red-500' : 'border-gray-200'} focus:border-accent`} />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-1">Email</label>
                    <input type="email" name="email" value={formData.email} onChange={handleChange} className="w-full p-3 rounded-lg border border-gray-200 focus:border-accent" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">WhatsApp *</label>
                    <input type="tel" name="whatsapp" value={formData.whatsapp} onChange={handleChange} className={`w-full p-3 rounded-lg border ${errors.whatsapp ? 'border-red-500' : 'border-gray-200'} focus:border-accent`} />
                  </div>
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="animate-fade-in">
              <h2 className="text-2xl font-bold mb-6">2. Order Products</h2>
              <div className="space-y-4 max-h-[300px] overflow-y-auto pr-2">
                {cartItems.map((item, idx) => (
                  <div key={idx} className="flex gap-4 p-4 border border-gray-100 rounded-lg">
                    <div className="w-16 h-16 bg-primary-dark rounded flex-shrink-0 flex justify-center items-center">
                      <span className="font-bold text-accent">{item.product.name.charAt(0)}</span>
                    </div>
                    <div>
                      <div className="font-bold">{item.product.name}</div>
                      <div className="text-sm text-text-muted">{item.product.strength} | {item.product.packSize}</div>
                      <div className="font-bold text-accent mt-1">Qty: {item.quantity}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="animate-fade-in">
              <h2 className="text-2xl font-bold mb-6">3. Shipping Information</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Country *</label>
                  <input type="text" name="country" value={formData.country} onChange={handleChange} className={`w-full p-3 rounded-lg border ${errors.country ? 'border-red-500' : 'border-gray-200'} focus:border-accent`} />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Full Address *</label>
                  <textarea name="address" value={formData.address} onChange={handleChange} rows="3" className={`w-full p-3 rounded-lg border ${errors.address ? 'border-red-500' : 'border-gray-200'} focus:border-accent`}></textarea>
                </div>
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="animate-fade-in">
              <h2 className="text-2xl font-bold mb-6">4. Order Review</h2>
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h3 className="font-bold text-text-muted mb-2 uppercase text-sm">Customer Details</h3>
                  <div className="bg-primary p-4 rounded-lg text-sm">
                    <p><strong>{formData.name}</strong> ({formData.company})</p>
                    <p>{formData.whatsapp}</p>
                    <p>{formData.email}</p>
                  </div>
                  
                  <h3 className="font-bold text-text-muted mb-2 uppercase text-sm mt-6">Shipping Address</h3>
                  <div className="bg-primary p-4 rounded-lg text-sm">
                    <p>{formData.address}</p>
                    <p><strong>{formData.country}</strong></p>
                  </div>
                </div>
                <div>
                  <h3 className="font-bold text-text-muted mb-2 uppercase text-sm">Order Items ({cartItems.length})</h3>
                  <div className="bg-primary p-4 rounded-lg text-sm max-h-[200px] overflow-y-auto space-y-2">
                    {cartItems.map((item, idx) => (
                      <div key={idx} className="flex justify-between border-b border-gray-200 pb-2 last:border-0 last:pb-0">
                        <span>{item.quantity}x {item.product.name}</span>
                        <span className="text-text-muted">{item.product.strength}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              
              <div className="mt-8 bg-accent/10 text-accent p-4 rounded-lg text-center font-medium">
                By submitting this order, a WhatsApp message will be generated to our team for final quotation and processing.
              </div>
            </div>
          )}
        </div>
        
        <div className="flex justify-between">
          <button 
            onClick={prevStep}
            disabled={step === 1}
            className={`flex items-center gap-2 font-bold py-3 px-6 rounded-lg transition-colors ${step === 1 ? 'opacity-0 pointer-events-none' : 'bg-white text-text-main hover:bg-gray-50 border border-gray-200'}`}
          >
            <ArrowLeft size={20} /> Back
          </button>
          
          {step < 4 ? (
            <button onClick={nextStep} className="flex items-center gap-2 bg-accent text-white font-bold py-3 px-8 rounded-lg hover:bg-accent/90 transition-colors">
              Next Step <ArrowRight size={20} />
            </button>
          ) : (
            <button onClick={handleSubmit} className="flex items-center gap-2 bg-[#25D366] text-white font-bold py-3 px-8 rounded-lg hover:bg-[#128C7E] transition-colors shadow-lg">
              Submit via WhatsApp <ArrowRight size={20} />
            </button>
          )}
        </div>
        
      </div>
    </div>
  );
};

export default Checkout;
