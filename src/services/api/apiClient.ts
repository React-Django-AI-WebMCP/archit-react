import axios from 'axios';
import { env } from '@/config/env';
import { logger } from '@/services/logger';

const AUTH_TOKEN_KEY = 'auth_token';

export const apiClient = axios.create({
  baseURL: env.VITE_API_BASE_URL,
  timeout: 20000,
  headers: {
    'Content-Type': 'application/json',
  },
});

apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem(AUTH_TOKEN_KEY);
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status;
    const url = error.config?.url;
    logger.error('API error', { status, url, message: error.message });
    // TODO: 401 refresh — trigger token refresh and retry when implemented
    return Promise.reject(error);
  }
);
