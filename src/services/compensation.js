import API from './api';

export const getAllCompensation = () => API.get('/compensation/');
export const getListCompensation = () => API.get('/compensation/list');
export const createCompensation = (id, data) => API.put(`/compensation/create/${id}`, data);
export const updateCompensationStatus = (id, status) => API.put(`/compensation/${id}/status`, { status });  