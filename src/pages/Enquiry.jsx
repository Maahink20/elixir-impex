import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Trash2, Send } from 'lucide-react';
import { useEnquiry } from '../context/EnquiryContext';
import { generateWhatsAppLink } from '../utils/whatsapp';

const Enquiry = () => {
  const { enquiryItems, removeFromEnquiry, updateEnquiryQuantity, clearEnquiry } = useEnquiry();
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    whatsapp: '',
    country: '',
    businessType: 'Distributor',
    message: ''
  });
  
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name) newErrors.name = 'Name is required';
    if (!formData.company) newErrors.company = 'Company is required';
    if (!formData.whatsapp) newErrors.whatsapp = 'WhatsApp number is required';
    if (!formData.country) newErrors.country = 'Country is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      if (enquiryItems.length === 0) {
        alert("Please add products to your enquiry first.");
        return;
      }
      const link = generateWhatsAppLink('enquiry', formData, enquiryItems);
      window.open(link, '_blank');
      clearEnquiry();
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: null });
    }
  };

  return (
    <div className="min-h-screen bg-primary pt-32 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-text-main mb-8">Request a Quote</h1>
        
        <div className="grid lg:grid-cols-2 gap-12">
          
          {/* Left: Enquiry Items */}
          <div>
            <h2 className="text-xl font-bold mb-4">Enquiry Items ({enquiryItems.length})</h2>
            
            {enquiryItems.length === 0 ? (
              <div className="bg-white p-8 rounded-xl border border-gray-100 text-center">
                <p className="text-text-muted mb-4">Your enquiry list is empty.</p>
                <Link to="/products" className="text-accent font-bold hover:underline">Browse Products</Link>
              </div>
            ) : (
              <div className="space-y-4">
                {enquiryItems.map((item) => (
                  <div key={item.product.id} className="bg-white p-4 rounded-xl border border-gray-100 flex gap-4 items-center shadow-sm">
                    <div className="w-16 h-16 bg-primary-dark rounded flex items-center justify-center shrink-0">
                      {item.product.image ? (
                        <img src={item.product.image} alt={item.product.name} className="max-w-full max-h-full object-contain mix-blend-multiply" />
                      ) : (
                        <span className="font-bold text-accent">{item.product.name.charAt(0)}</span>
                      )}
                    </div>
                    
                    <div className="flex-grow">
                      <h3 className="font-bold text-text-main">{item.product.name}</h3>
                      <p className="text-sm text-text-muted">{item.product.strength} | {item.product.packSize}</p>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      <input 
                        type="number" 
                        min="1"
                        value={item.quantity}
                        onChange={(e) => updateEnquiryQuantity(item.product.id, parseInt(e.target.value) || 1)}
                        className="w-16 p-1 border border-gray-200 rounded text-center"
                      />
                      <button onClick={() => removeFromEnquiry(item.product.id)} className="text-red-500 hover:bg-red-50 p-2 rounded transition-colors">
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
          
          {/* Right: Enquiry Form */}
          <div>
            <div className="bg-white p-8 rounded-2xl shadow-lg border border-primary-dark">
              <h2 className="text-xl font-bold mb-6">Your Details</h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-text-main mb-1">Full Name *</label>
                    <input type="text" name="name" value={formData.name} onChange={handleChange} className={`w-full p-3 rounded-lg border ${errors.name ? 'border-red-500' : 'border-gray-200'} focus:outline-none focus:border-accent`} />
                    {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-text-main mb-1">Company *</label>
                    <input type="text" name="company" value={formData.company} onChange={handleChange} className={`w-full p-3 rounded-lg border ${errors.company ? 'border-red-500' : 'border-gray-200'} focus:outline-none focus:border-accent`} />
                    {errors.company && <p className="text-red-500 text-xs mt-1">{errors.company}</p>}
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-text-main mb-1">Email</label>
                    <input type="email" name="email" value={formData.email} onChange={handleChange} className="w-full p-3 rounded-lg border border-gray-200 focus:outline-none focus:border-accent" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-text-main mb-1">WhatsApp *</label>
                    <input type="tel" name="whatsapp" value={formData.whatsapp} onChange={handleChange} placeholder="+1234567890" className={`w-full p-3 rounded-lg border ${errors.whatsapp ? 'border-red-500' : 'border-gray-200'} focus:outline-none focus:border-accent`} />
                    {errors.whatsapp && <p className="text-red-500 text-xs mt-1">{errors.whatsapp}</p>}
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-text-main mb-1">Country *</label>
                    <input type="text" name="country" value={formData.country} onChange={handleChange} className={`w-full p-3 rounded-lg border ${errors.country ? 'border-red-500' : 'border-gray-200'} focus:outline-none focus:border-accent`} />
                    {errors.country && <p className="text-red-500 text-xs mt-1">{errors.country}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-text-main mb-1">Business Type</label>
                    <select name="businessType" value={formData.businessType} onChange={handleChange} className="w-full p-3 rounded-lg border border-gray-200 focus:outline-none focus:border-accent bg-white">
                      <option value="Distributor">Distributor</option>
                      <option value="Wholesaler">Wholesaler</option>
                      <option value="Pharmacy">Pharmacy</option>
                      <option value="Hospital/Clinic">Hospital / Clinic</option>
                      <option value="Importer">Importer</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-text-main mb-1">Additional Requirements</label>
                  <textarea name="message" value={formData.message} onChange={handleChange} rows="4" className="w-full p-3 rounded-lg border border-gray-200 focus:outline-none focus:border-accent"></textarea>
                </div>
                
                <button type="submit" disabled={enquiryItems.length === 0} className="w-full bg-accent hover:bg-accent/90 disabled:opacity-50 text-white font-bold py-4 rounded-xl transition-colors flex justify-center items-center gap-2 mt-4">
                  <Send size={20} /> Submit Enquiry via WhatsApp
                </button>
              </form>
            </div>
          </div>
          
        </div>
      </div>
    </div>
  );
};

export default Enquiry;
