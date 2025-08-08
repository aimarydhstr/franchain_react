import axios from '../utils/axios';

export const uploadVerdict = (id, data) => axios.post(`/verdict/upload/${id}`, data);