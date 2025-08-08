import axios from '../utils/axios';

export const getAllBpsk = () => axios.get('/bpsk');
export const createBpsk = (data) => axios.post('/bpsk', data);