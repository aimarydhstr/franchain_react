import axios from '../utils/axios';

export const getComplaintRule = () => axios.get('/complaint-rule/');
export const createComplaintRule = (data) => axios.post('/complaint-rule/create', data);
export const updateComplaintRule = (id, data) => axios.put(`/complaint-rule/update/${id}`, data);