import axios from '../utils/axios';

export const getAllAuditScore = () => axios.get('/audit-score');