import api from './api';

// GET all categories
export const getAllCategories = async () => {
  const response = await api.get('/api/admin/categories');
  return response.data;
};

// ADD category
export const addCategory = async (data) => {
  const response = await api.post('/api/admin/categories/add', data);
  return response.data;
};

// UPDATE category
export const updateCategory = async ({ id, data }) => {
  const response = await api.put(`/api/admin/categories/${id}`, data);
  return response.data;
};

// DELETE category
export const deleteCategory = async (id) => {
  const response = await api.delete(`/api/admin/categories/${id}`);
  return response.data;
};
