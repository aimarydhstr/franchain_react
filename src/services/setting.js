import axios from '../utils/axios';

export const getSetting = () => axios.get('/setting');