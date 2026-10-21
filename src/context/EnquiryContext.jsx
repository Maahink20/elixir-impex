import { createContext, useContext, useState, useEffect } from 'react';

const EnquiryContext = createContext();

export const useEnquiry = () => useContext(EnquiryContext);

export const EnquiryProvider = ({ children }) => {
  const [enquiryItems, setEnquiryItems] = useState(() => {
    const saved = localStorage.getItem('elixir_enquiry');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('elixir_enquiry', JSON.stringify(enquiryItems));
  }, [enquiryItems]);

  const addToEnquiry = (product, quantity) => {
    setEnquiryItems(prev => {
      const existing = prev.find(item => item.product.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.product.id === product.id ? { ...item, quantity: item.quantity + quantity } : item
        );
      }
      return [...prev, { product, quantity }];
    });
  };

  const removeFromEnquiry = (productId) => {
    setEnquiryItems(prev => prev.filter(item => item.product.id !== productId));
  };

  const updateEnquiryQuantity = (productId, quantity) => {
    if (quantity <= 0) return removeFromEnquiry(productId);
    setEnquiryItems(prev => prev.map(item => 
      item.product.id === productId ? { ...item, quantity } : item
    ));
  };

  const clearEnquiry = () => setEnquiryItems([]);

  return (
    <EnquiryContext.Provider value={{ enquiryItems, addToEnquiry, removeFromEnquiry, updateEnquiryQuantity, clearEnquiry }}>
      {children}
    </EnquiryContext.Provider>
  );
};
