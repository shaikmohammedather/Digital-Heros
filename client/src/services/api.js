import axios from 'axios';

const api = axios.create({
  // In dev, Vite proxies /api to the backend.
  // In prod, set VITE_API_URL to your Render backend URL.
  baseURL: import.meta.env.VITE_API_URL || '',
  headers: { 'Content-Type': 'application/json' },
  timeout: 15000,
});

export const shortenUrl = async (originalUrl) => {
  const response = await api.post('/api/shorten', { originalUrl });
  return response.data;
};

export const getStats = async (shortCode) => {
  const response = await api.get(`/api/stats/${shortCode}`);
  return response.data;
};

export default api;
