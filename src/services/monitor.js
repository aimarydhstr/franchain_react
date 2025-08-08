import axios from '../utils/axios';

export const getMonitor = () => axios.get('/monitor/realTimeStats');