import axios from 'axios';

const role = localStorage.getItem('role');
const API = axios.create({
  baseURL: process.env.REACT_APP_API_URL || `http://localhost:3000/api/${role}`
});

// Tambahkan token jika ada
API.interceptors.request.use(config => {
  const token = localStorage.getItem('token');

  // Hanya atur Content-Type jika belum diatur
  if (!config.headers['Content-Type'] && !(config.data instanceof FormData)) {
    config.headers['Content-Type'] = 'application/json';
  }

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export default API;
