import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, Filter, X } from 'lucide-react';
import { productService } from '../services/productService';
import { categoryService } from '../services/categoryService';
import ProductCard from '../components/ProductCard';

const Products = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') || '';
  
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const cats = await categoryService.getAllCategories();
        setCategories(cats);
        
        let prods;
        if (searchTerm) {
          prods = await productService.searchProducts(searchTerm);
        } else {
          prods = await productService.getAllProducts();
        }
        
        if (selectedCategory) {
          const cat = cats.find(c => c.slug === selectedCategory);
          prods = prods.filter(
            (p) =>
              p.catalogueGroup === selectedCategory ||
              (cat && p.categoryId === cat.id)
          );
        }
        
        setProducts(prods);
      } catch (error) {
        console.error('Failed to fetch data', error);
      } finally {
        setLoading(false);
      }
    };
    
    fetchData();
  }, [searchTerm, selectedCategory]);

  const handleCategoryChange = (slug) => {
    setSelectedCategory(slug);
    if (slug) {
      setSearchParams({ category: slug });
    } else {
      setSearchParams({});
    }
  };

  return (
    <div className="min-h-screen bg-primary pb-20">
      {/* Header */}
      <div className="bg-secondary text-white pt-32 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold mb-4">Product Catalogue</h1>
          <p className="text-secondary-light max-w-2xl">
            Browse our comprehensive range of high-quality pharmaceutical products. Request a quote for bulk B2B orders.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Sidebar / Filters */}
          <div className="lg:w-1/4">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 sticky top-24">
              <div className="mb-6">
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2"><Search size={18} /> Search</h3>
                <div className="relative">
                  <input 
                    type="text" 
                    placeholder="Search medicines..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full bg-primary pl-10 pr-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all"
                  />
                  <Search size={16} className="absolute left-3 top-3 text-gray-400" />
                  {searchTerm && (
                    <button onClick={() => setSearchTerm('')} className="absolute right-3 top-3 text-gray-400 hover:text-text-main">
                      <X size={16} />
                    </button>
                  )}
                </div>
              </div>

              <div>
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2"><Filter size={18} /> Categories</h3>
                <ul className="space-y-2">
                  <li>
                    <button 
                      onClick={() => handleCategoryChange('')}
                      className={`w-full text-left px-3 py-2 rounded-lg transition-colors ${!selectedCategory ? 'bg-accent/10 text-accent font-bold' : 'hover:bg-primary-dark text-text-muted hover:text-text-main'}`}
                    >
                      All Products
                    </button>
                  </li>
                  {categories.map(cat => (
                    <li key={cat.id}>
                      <button 
                        onClick={() => handleCategoryChange(cat.slug)}
                        className={`w-full text-left px-3 py-2 rounded-lg transition-colors ${selectedCategory === cat.slug ? 'bg-accent/10 text-accent font-bold' : 'hover:bg-primary-dark text-text-muted hover:text-text-main'}`}
                      >
                        {cat.name}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
          
          {/* Product Grid */}
          <div className="lg:w-3/4">
            {loading ? (
              <div className="flex justify-center items-center h-64">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-accent"></div>
              </div>
            ) : products.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {products.map(product => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="bg-white p-12 rounded-xl text-center border border-gray-100">
                <div className="inline-block bg-primary p-4 rounded-full mb-4">
                  <Search size={32} className="text-gray-400" />
                </div>
                <h3 className="text-xl font-bold text-text-main mb-2">No products found</h3>
                <p className="text-text-muted mb-6">We couldn't find any products matching your current filters.</p>
                <button 
                  onClick={() => { setSearchTerm(''); handleCategoryChange(''); }}
                  className="bg-accent text-white px-6 py-2 rounded-lg font-medium hover:bg-accent/90 transition-colors"
                >
                  Clear Filters
                </button>
              </div>
            )}
          </div>
          
        </div>
      </div>
    </div>
  );
};

export default Products;
