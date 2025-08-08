import axios from '../utils/axios';

export const getAllAgreement = () => axios.get('/agreement');
export const createAgreement = (data) => axios.post('/agreement/create', data);
export const approveAgreement = (id) => axios.put(`/agreement/${id}/approve`);
export const rejectAgreement = (id) => axios.put(`/agreement/${id}/reject`);