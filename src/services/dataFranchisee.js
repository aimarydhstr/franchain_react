import axios from '../utils/axios';

export const getFranchisee = () => axios.get('/franchisee');
export const getDataFranchisee = (id) => axios.get('/franchisee/view/' + id);