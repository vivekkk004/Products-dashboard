import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getCategories } from '../api/dummyApi';

const CategoriesPage = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchAllCategories = async () => {
      try {
        setLoading(true);
        const res = await getCategories();
        setCategories(res.data || []);
      } catch (err) {
        setError('Failed to load categories.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchAllCategories();
  }, []);

  if (loading) return <p className="text-center text-lg">Loading categories...</p>;
  if (error) return <p className="text-center text-red-500">{error}</p>;

  return (
    <div className="container mx-auto">
      <h2 className="text-3xl font-bold mb-6">Product Categories</h2>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      
        {categories.map((category) => (
        
          <Link
            to={`/category/${category}`}
            key={category}
            className="block p-6 bg-white border border-gray-200 rounded-lg shadow-md hover:bg-gray-100 hover:shadow-lg transition-all"
          >
            <h5 className="text-xl font-bold tracking-tight text-gray-900 capitalize">
              {category.replace('-', ' ')} 
            </h5>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default CategoriesPage;