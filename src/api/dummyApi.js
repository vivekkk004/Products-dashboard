
import axios from 'axios';

const API_URL = 'https://dummyjson.com';

const api = axios.create({
  baseURL: API_URL,
});

export const getProducts = (limit = 10, skip = 0) => {
  return api.get(`/products?limit=${limit}&skip=${skip}`);
};

export const searchProducts = (query) => {
    return api.get(`/products/search?q=${query}`);
}

export const getProductById = (id) => api.get(`/products/${id}`);


export const getCategories = () => api.get('/products/categories');

export const getProductsByCategory = (categorySlug) => api.get(`/products/category/${categorySlug}`);

export const addProduct = (productData) => api.post('/products/add', productData);

export const updateProduct = (id, productData) => api.put(`/products/${id}`, productData);