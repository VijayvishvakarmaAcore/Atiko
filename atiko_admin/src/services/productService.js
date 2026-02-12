import api from './api';

// GET all products
export const getAllProducts = async () => {
  const response = await api.get('/api/admin/products');
  return response.data;
};

// ADD product
export const addProduct = async (data) => {
  const response = await api.post('/api/admin/products/add', data);
  return response.data;
};

// UPDATE product
export const updateProduct = async ({ id, data }) => {
  const response = await api.put(`/api/admin/products/${id}`, data);
  return response.data;
};

// DELETE product
export const deleteProduct = async (id) => {
  const response = await api.delete(`/api/admin/products/${id}`);
  return response.data;
};

// LOW STOCK products
export const getLowStockProducts = async (limit = 5) => {
  const response = await api.get(`/api/admin/products/low-stock?limit=${limit}`);
  return response.data;
};
