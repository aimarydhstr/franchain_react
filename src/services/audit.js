import axios from '../utils/axios';

export const getAllAudit = () => axios.get('/audit');