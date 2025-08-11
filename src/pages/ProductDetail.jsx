
import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getProductById } from '../api/dummyApi';
import { BsStarFill } from 'react-icons/bs'; 

const ProductDetail = () => {
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { id } = useParams();

  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await getProductById(id);
        setProduct(response.data);
      } catch (err) {
        setError('Failed to fetch product details.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  if (loading) return <p className="text-center p-12 text-xl text-gray-600 font-medium">Loading Product...</p>;
  if (error) return <p className="text-center text-red-600 p-12 text-lg font-semibold bg-red-50 rounded-xl border border-red-200 mx-4">{error}</p>;
  if (!product) return <p className="text-center p-12 text-lg text-gray-600 bg-gray-50 rounded-xl border border-gray-200 mx-4">Product not found.</p>;

  return (
    <div className="container mx-auto px-4 py-8">
     
      <div className="bg-white p-8 md:p-12 rounded-3xl shadow-xl border border-gray-100 max-w-6xl mx-auto">
        

        <div className="flex flex-col lg:flex-row gap-12">

          
          <div className="lg:w-1/2">
            <div className="relative overflow-hidden rounded-2xl shadow-lg bg-gradient-to-br from-gray-50 to-gray-100">
              <img 
                src={product.thumbnail} 
                alt={product.title} 
                className="w-full h-96 lg:h-full object-cover transition-transform duration-500 hover:scale-105" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-transparent"></div>
            </div>
         
          </div>

          <div className="lg:w-1/2 flex flex-col space-y-6">
            
          
            <div className="flex items-start">
              <span className="bg-gradient-to-r from-blue-100 to-blue-50 text-blue-800 text-sm font-bold px-4 py-2 rounded-full border border-blue-200 shadow-sm capitalize">
                {product.category}
              </span>
            </div>

            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
              {product.title}
            </h1>
            
          
            <p className="text-gray-600 text-lg leading-relaxed">
              {product.description}
            </p>
            
        
            <div className="flex items-center space-x-6 py-4 border-t border-b border-gray-100">
              <div className="flex items-center space-x-2">
                <div className="flex items-center space-x-1">
                  <BsStarFill className="w-5 h-5 text-amber-500" />
                  <span className="text-gray-800 font-bold text-lg">{product.rating}</span>
                </div>
                <span className="text-gray-400 text-sm">rating</span>
              </div>
              
              <div className="w-px h-6 bg-gray-300"></div>
              
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                <span className="text-black-700 font-semibold">{product.stock} in stock</span>
              </div>
            </div>
            
          
            <div className="flex items-baseline space-x-4">
              <span className="text-5xl font-bold text-gray-900">
                ${product.price}
              </span>
              {product.discountPercentage > 0 && (
                <div className="flex flex-col">
                  
                  
                </div>
              )}
            </div>

           
            <div className="flex flex-col sm:flex-row gap-4 pt-8">
              <Link 
                to={`/edit-product/${product.id}`} 
                className="flex-1 text-center bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-bold py-4 px-8 rounded-xl transition-all duration-300 transform hover:scale-[1.02] shadow-lg hover:shadow-xl"
              >
                Edit Product
              </Link>
              <Link 
                to="/" 
                className="flex-1 text-center bg-gradient-to-r from-gray-100 to-gray-200 hover:from-gray-200 hover:to-gray-300 text-gray-800 font-bold py-4 px-8 rounded-xl transition-all duration-300 transform hover:scale-[1.02] shadow-md hover:shadow-lg border border-gray-300"
              >
                Back to List
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;