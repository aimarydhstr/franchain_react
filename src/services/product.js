import axios from '../utils/axios';

export const getAllProduct = () => axios.get('/product/');
export const getInactiveProduct = () => axios.get('/product/inactive');
export const createProduct = (data) => axios.post('/product/create', data);
export const updateProduct = (id, data) => axios.put(`/product/update/${id}`, data);
export const softDeleteProduct = (id) => axios.delete(`/product/delete/${id}`);
export const restoreProduct = (id) => axios.put(`/product/restore/${id}`);
