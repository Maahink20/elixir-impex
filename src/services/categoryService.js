import { mockCategories } from '../data/mockCategories';

export const categoryService = {
  getAllCategories: async () => {
    await new Promise(resolve => setTimeout(resolve, 200));
    return mockCategories;
  },
  
  getCategoryBySlug: async (slug) => {
    await new Promise(resolve => setTimeout(resolve, 200));
    const category = mockCategories.find(c => c.slug === slug);
    if (!category) throw new Error('Category not found');
    return category;
  }
};
