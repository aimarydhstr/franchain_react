import API from '../utils/axios';

export const getProfile = () => API.get('/profile');
export const createProfile = (data) => API.post('/profile/create', data);
export const updateProfile = (data) => API.put('/profile/update', data);