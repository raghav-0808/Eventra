import axios from 'axios';
import { clientEnv } from '../config/env.js';
import { tokenStorage } from '../utils/tokenStorage.js';

let onUnauthorizedCallback = null;

export const setUnauthorizedHandler = (handler) => {
  onUnauthorizedCallback = typeof handler === 'function' ? handler : null;
};

export const httpClient = axios.create({
  baseURL: clientEnv.apiBaseUrl,
  timeout: 12000,
  headers: {
    'Content-Type': 'application/json',
  },
});

httpClient.interceptors.request.use((config) => {
  const token = tokenStorage.get();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

httpClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status;
    const requestUrl = String(error.config?.url ?? '');
    const isAuthCredentialRequest =
      requestUrl.includes('/auth/login') || requestUrl.includes('/auth/register');

    if (status === 401 && !isAuthCredentialRequest && tokenStorage.get()) {
      tokenStorage.clear();
      onUnauthorizedCallback?.();
    }

    return Promise.reject(error);
  }
);

export const extractApiError = (error, fallbackMessage = 'Something went wrong. Please try again.') => {
  if (axios.isAxiosError(error)) {
    const responseData = error.response?.data;
    if (responseData?.message) {
      return {
        status: error.response?.status ?? 0,
        message: responseData.message,
        details: responseData.details ?? null,
      };
    }

    if (error.code === 'ECONNABORTED') {
      return {
        status: 0,
        message: 'Request timed out. Please check your connection and try again.',
        details: null,
      };
    }

    if (!error.response) {
      return {
        status: 0,
        message: 'Cannot reach the Eventra server. Ensure the backend API is running.',
        details: null,
      };
    }
  }

  return {
    status: 0,
    message: error?.message || fallbackMessage,
    details: null,
  };
};
