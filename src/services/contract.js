import axios from '../utils/axios';

export const getAllContract = () => axios.get('/contract');
export const createContract = (data) => axios.post('/contract/create', data);
export const approveContract = (id, data) => axios.put(`/contract/approve/${id}`, data);
export const rejectContract = (id, data) => axios.put(`/contract/reject/${id}`, data);