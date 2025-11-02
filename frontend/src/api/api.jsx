import axios from 'axios';

// Read environment variable at build time
const API_URL = import.meta.env.VITE_API_URL || 'https://freelancer-marketplace-j90r.onrender.com/api';

const API = axios.create({
  baseURL: API_URL
});

// Add request interceptor
API.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
}, (error) => Promise.reject(error));

export default API;
