import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { categoryService } from '../services/categoryService';

const Categories = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const data = await categoryService.getAllCategories();
        setCategories(data);
      } catch (error) {
        console.error('Error fetching categories:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchCategories();
  }, []);

  return (
    <div className="min-h-screen bg-primary pb-20">
      <div className="bg-secondary text-white pt-36 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold mb-4">Therapeutic Categories</h1>
          <p className="text-lg text-secondary-light max-w-2xl mx-auto">
            Explore our diverse range of pharmaceutical products categorized for your convenience.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-accent"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {categories.map((cat) => (
              <Link 
                key={cat.id} 
                to={`/products?category=${cat.slug}`}
                className="group bg-white rounded-2xl p-8 border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300"
              >
                <div className="h-16 w-16 bg-primary-dark rounded-xl flex items-center justify-center mb-6 group-hover:bg-accent group-hover:text-white transition-colors duration-300">
                  <span className="text-2xl font-bold">{cat.name.charAt(0)}</span>
                </div>
                <h2 className="text-2xl font-bold text-text-main mb-3 group-hover:text-accent transition-colors">{cat.name}</h2>
                <p className="text-text-muted leading-relaxed">
                  {cat.description}
                </p>
                <div className="mt-6 text-accent font-bold flex items-center gap-2">
                  View Products <span className="group-hover:translate-x-2 transition-transform">&rarr;</span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Categories;
