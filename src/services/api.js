import axios from 'axios';

const role = localStorage.getItem('role');
const API = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:3000/api/' + role,
  headers: {
    'Content-Type': 'application/json',
  },
});

API.interceptors.request.use(config => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default API;