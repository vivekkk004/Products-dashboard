import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import ProductForm from '../components/ProductForm';
import { updateProduct, getProductById } from '../api/dummyApi';

const EditProduct = () => {
 
  const { id } = useParams();
  
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);


  useEffect(() => {
    const fetchProductForEdit = async () => {
      setLoading(true);
      try {
        const response = await getProductById(id);
        setProduct(response.data);
      } catch (err) {
        console.error("Failed to fetch product for editing", err);
        setError("Could not load product data.");
      } finally {
        setLoading(false);
      }
    };
    fetchProductForEdit();
  }, [id]);

  const handleUpdateProduct = async (productData) => {
   
    const response = await updateProduct(id, JSON.stringify(productData));
    return response.data;
  };
  
  if (loading) return <p className="text-center p-8">Loading product data...</p>;
  if (error) return <p className="text-center text-red-500 p-8">{error}</p>
  
  return (
    <div className="container mx-auto">

      <ProductForm 
        onSubmit={handleUpdateProduct} 
        initialData={product} 
        isEdit={true} 
      />
    </div>
  );
};

export default EditProduct;
