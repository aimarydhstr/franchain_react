import axios from '../utils/axios';

export const getAllMediation = () => axios.get('/mediation');
export const getListMediation = () => axios.get('/mediation/list');
export const createMediation = (data) => axios.post('/mediation/create', data);
export const completeMediation = (id, data) => axios.put(`/mediation/${id}/complete`, data);
export const rejectMediation = (id, data) => axios.put(`/mediation/${id}/reject`, data);