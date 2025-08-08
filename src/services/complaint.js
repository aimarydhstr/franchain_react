import axios from '../utils/axios';

export const getAllComplaint = () => axios.get('/complaint');
export const getListComplaint = () => axios.get('/complaint/list');
export const createComplaint = (data) => axios.post('/complaint/create', data);
export const verifyComplaint = (id, data) => axios.put(`/complaint/verify/${id}`, data);