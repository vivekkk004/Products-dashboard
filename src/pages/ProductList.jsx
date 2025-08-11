
import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { getProducts, searchProducts, getProductsByCategory, getCategories } from '../api/dummyApi';
import { BsSearch } from 'react-icons/bs';

const ProductList = () => {

  const { categorySlug } = useParams();
  const navigate = useNavigate();
  
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  

  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState(searchTerm);
    const [currentPage, setCurrentPage] = useState(1);
  const [totalProducts, setTotalProducts] = useState(0);
  const productsPerPage = 10;
  const totalPages = Math.ceil(totalProducts / productsPerPage);

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedSearchTerm(searchTerm), 500);
    return () => clearTimeout(timer);
  }, [searchTerm]);

  
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await getCategories();
        setCategories(res.data || []);
      } catch (err) {
        console.error("Failed to fetch categories:", err);
      }
    };
    fetchCategories();
  }, []);

  
  useEffect(() => {
    setCurrentPage(1);
  }, [categorySlug, debouncedSearchTerm]);

  // Main data fetching logic
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      setError(null);
      try {
        let response;
        const skip = (currentPage - 1) * productsPerPage;
        if (categorySlug) {
          response = await getProductsByCategory(categorySlug);
        } else if (debouncedSearchTerm) {
          response = await searchProducts(debouncedSearchTerm);
        } else {
          response = await getProducts(productsPerPage, skip);
        }
        setProducts(response.data.products || []); 
        setTotalProducts(response.data.total || 0);
      } catch (err) {
        setError('Failed to fetch products.');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [categorySlug, debouncedSearchTerm, currentPage, productsPerPage]);

  const handleCategoryChange = (e) => {
    const selectedCategory = e.target.value;
    navigate(selectedCategory ? `/category/${selectedCategory}` : '/');
  };
  const handleNextPage = () => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1);
  };
  const handlePreviousPage = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
  };
  
  if (loading && products.length === 0) return <p className="text-center text-lg p-8">Loading products...</p>;
  if (error) return <p className="text-center text-red-500 p-8">{error}</p>;


  return (
    <div className="container mx-auto">
     
      <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">

        <h2 className="text-3xl font-bold capitalize w-full md:w-auto">
          {categorySlug ? categorySlug.replace(/-/g, ' ') : 'All Products'}
        </h2>

        <div className="flex items-center space-x-2 w-full md:w-auto">
          <select
            onChange={handleCategoryChange}
            value={categorySlug || ''}
            className="w-full md:w-36 p-2.5 bg-white border border-gray-300 rounded-lg text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">All Categories</option>
            {categories.map((cat) => (
              <option key={cat.slug || cat} value={cat.slug || cat}>
                {cat.name || cat}
              </option>
            ))}
          </select>
          <div className="relative w-full md:w-72">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <BsSearch className="text-gray-400" />
            </div>
            <input
              type="text"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-gray-800"
            />
          </div>
        </div>
      </div>
      
      {/* Product Table */}
      <div className="bg-white shadow-md rounded-lg overflow-x-auto">
        <table className="min-w-full leading-normal">
          <thead>
            <tr className="bg-gray-100 text-left text-gray-600 uppercase text-sm">
              <th className="py-2 px-4">Image</th>
              <th className="py-2  px-4">Title</th>
              <th className="py-2 px-4">Category</th>
              <th className="py-2 px-4">Price</th>
              <th className="py-2 px-4">Rating</th>
              <th className="py-2 px-4">Stock</th>
            </tr>
          </thead>
          <tbody>
            {products.length > 0 ? (
              products.map((product) => (
                <tr key={product.id} className="border-b border-gray-200 hover:bg-gray-50">
                  <td className="py-2 px-4">
                    <Link to={`/product/${product.id}`}>
                      <img src={product.thumbnail} alt={product.title} className="w-20 h-20  object-cover rounded-md" />
                    </Link>
                  </td>
                  <td className="py-2 px-4 text-sm font-semibold align-middle">
                    <Link to={`/product/${product.id}`} className="hover:text-blue-600">{product.title}</Link>
                  </td>
                  <td className="py-2 px-4 text-sm capitalize align-middle">{product.category}</td>
                  <td className="py-2 px-4 text-sm font-bold align-middle">${product.price}</td>
                  <td className="py-2 px-4 text-sm text-yellow-500 align-middle">⭐ {product.rating}</td>
                  <td className="py-2 px-4 text-sm align-middle">{product.stock}</td>
                </tr>
              ))
            ) : (
              <tr><td colSpan="6" className="text-center py-10 text-gray-500">No products found.</td></tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination Footer */}
      {totalPages > 1 && (
        <div className="flex justify-between items-center mt-8">
          <button
            onClick={handlePreviousPage}
            disabled={currentPage === 1}
            className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-6 rounded-lg shadow-md disabled:opacity-50 disabled:cursor-not-allowed transition-all"
          >
            Previous
          </button>
          <div className="text-gray-700">
            Page <span className="font-semibold">{currentPage}</span> of <span className="font-semibold">{totalPages}</span>
          </div>
          <button
            onClick={handleNextPage}
            disabled={currentPage >= totalPages}
            className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-6 rounded-lg shadow-md disabled:opacity-50 disabled:cursor-not-allowed transition-all"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
};

export default ProductList;