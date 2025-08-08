import API from './api';

export const getAllFranchisor = () => API.get('/franchisor');
export const getFranchisorById = (id) => API.get(`/franchisor/${id}`);
export const createFranchisor = (data) => API.post('/franchisor', data);
export const updateFranchisor = (id, data) => API.put(`/franchisor/${id}`, data);
export const deleteFranchisor = (id) => API.delete(`/franchisor/${id}`);

export const getUnverifiedFranchisor = () => API.get('/franchisor');
export const approveFranchisor = (id) => API.put(`/franchisor/approve/${id}`);
export const rejectFranchisor = (id) => API.put(`/franchisor/reject/${id}`);