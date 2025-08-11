import { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import   Navbar from './components/Navbar'; 
import ProductList from './pages/ProductList';
import ProductDetail from './pages/ProductDetail';
import AddProduct from './pages/AddProduct';
import EditProduct from './pages/EditProduct';
import CategoriesPage from './pages/CategoriesPage';
import { getCategories } from './api/dummyApi';

function App() {
  const [categories, setCategories] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');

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

  return (
    <div className="flex flex-col h-screen bg-white">
      <Navbar/>
      <div className="flex flex-1 overflow-hidden">
        <Sidebar categories={categories} />
        <main className="flex-1 overflow-y-auto p-6 bg-gray-50">


          <Routes>
            <Route path="/" element={<ProductList searchTerm={searchTerm} />} />
            <Route path="/category/:categorySlug" element={<ProductList searchTerm={searchTerm} />} />
            <Route path="/categories" element={<CategoriesPage />} />
            <Route path="/product/:id" element={<ProductDetail />} />
            <Route path="/add-product" element={<AddProduct />} />
            <Route path="/edit-product/:id" element={<EditProduct />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}

export default App;
