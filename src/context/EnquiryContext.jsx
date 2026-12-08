import { createContext, useContext, useState, useEffect } from 'react';

const EnquiryContext = createContext();

export const useEnquiry = () => useContext(EnquiryContext);

export const EnquiryProvider = ({ children }) => {
  const [enquiryItems, setEnquiryItems] = useState(() => {
    const saved = localStorage.getItem('elixir_enquiry');
    return saved ? JSON.parse(saved) : [];
  });

  const [isEnquiryModalOpen, setIsEnquiryModalOpen] = useState(false);
  const [modalProduct, setModalProduct] = useState(null);
  const [modalAmount, setModalAmount] = useState('');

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

  const openEnquiryModal = (product = null, quantity = null) => {
    if (product) {
      const qty = quantity || product.moq || 1;
      addToEnquiry(product, qty);
      setModalProduct(product);
      setModalAmount(`${qty} units`);
    } else {
      setModalProduct(null);
      setModalAmount('');
    }
    setIsEnquiryModalOpen(true);
  };

  const closeEnquiryModal = () => {
    setIsEnquiryModalOpen(false);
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
    <EnquiryContext.Provider
      value={{
        enquiryItems,
        addToEnquiry,
        removeFromEnquiry,
        updateEnquiryQuantity,
        clearEnquiry,
        isEnquiryModalOpen,
        modalProduct,
        modalAmount,
        openEnquiryModal,
        closeEnquiryModal,
      }}
    >
      {children}
    </EnquiryContext.Provider>
  );
};
