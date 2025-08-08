import axios from '../utils/axios';

export const getAllFranchisee = () => axios.get('/franchisee');
export const createFranchisee = data => axios.post('/franchisee/create', data);
export const updateFranchisee = (id, data) => axios.put(`/franchisee/update/${id}`, data);
export const disableFranchisee = id => axios.put(`/franchisee/disable/${id}`);