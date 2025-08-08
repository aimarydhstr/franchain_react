import axios from '../utils/axios';

export const getDashboard = () => axios.get('/dashboard');