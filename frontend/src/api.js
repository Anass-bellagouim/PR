import axios from 'axios';

export const authApi = axios.create({ baseURL: import.meta.env.VITE_AUTH_API });
export const roomApi = axios.create({ baseURL: import.meta.env.VITE_ROOM_API });
export const clientApi = axios.create({ baseURL: import.meta.env.VITE_CLIENT_API });
export const reservationApi = axios.create({ baseURL: import.meta.env.VITE_RESERVATION_API });

const withAuth = (config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
};

[roomApi, clientApi, reservationApi, authApi].forEach((api) => {
  api.interceptors.request.use(withAuth);
});
