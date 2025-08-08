import axios from '../utils/axios';

export const getAllUser = () => axios.get('/user');
export const getListUser = () => axios.get('/user/list');
export const createUser = (data) => axios.post('/user', data);
export const activateUser = (id) => axios.put(`/user/active/${id}`, { status: 'aktif' });
export const updateUser = (id, data) => axios.put(`/user/${id}`, data);
export const softDeleteUser = (id) => axios.put(`/user/nonactive/${id}`, { status: 'tidak aktif' });