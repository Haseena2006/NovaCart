
import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use((config) => {
  const token = sessionStorage.getItem('novacart_token');

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (
      error.response?.status === 401 &&
      sessionStorage.getItem('novacart_token')
    ) {
      sessionStorage.removeItem('novacart_token');
      sessionStorage.removeItem('novacart_user');
      window.dispatchEvent(new Event('novacart:unauthorized'));
    }

    return Promise.reject(error);
  },
);

export default api;
