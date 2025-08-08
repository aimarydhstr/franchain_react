import axios from '../utils/axios';

export const getAllTransaction = () => axios.get('/transaction');
export const createTransaction = (data) => axios.post('/transaction/create', data);
export const finishTransaction = (id) => axios.patch(`/transaction/complete/${id}`);
export const cancelTransaction = (id) => axios.patch(`/transaction/cancel/${id}`);
export const getTransactionHistory = () => axios.get('/transaction/history');