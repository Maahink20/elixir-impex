import { mockProducts } from '../data/mockProducts';

export const productService = {
  getAllProducts: async () => {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 300));
    return mockProducts;
  },

  getProductById: async (id) => {
    await new Promise(resolve => setTimeout(resolve, 300));
    const product = mockProducts.find(p => p.id === id);
    if (!product) throw new Error('Product not found');
    return product;
  },

  getProductsByCategory: async (categoryId) => {
    await new Promise(resolve => setTimeout(resolve, 300));
    return mockProducts.filter(p => p.categoryId === categoryId);
  },

  searchProducts: async (query) => {
    await new Promise(resolve => setTimeout(resolve, 300));
    const lowercaseQuery = query.toLowerCase();
    return mockProducts.filter(p => 
      p.name.toLowerCase().includes(lowercaseQuery) || 
      p.genericName.toLowerCase().includes(lowercaseQuery) ||
      p.categoryName.toLowerCase().includes(lowercaseQuery) ||
      p.description.toLowerCase().includes(lowercaseQuery)
    );
  }
};
