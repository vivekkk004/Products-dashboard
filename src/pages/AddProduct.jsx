import ProductForm from '../components/ProductForm';
import { addProduct } from '../api/dummyApi';

const AddProduct = () => {
  const handleAddProduct = async (productData) => {
    const response = await addProduct(JSON.stringify(productData));
    return response.data;
  };

  return (
    <div className="container mx-auto">
      <ProductForm onSubmit={handleAddProduct} />
    </div>
  );
};

export default AddProduct;