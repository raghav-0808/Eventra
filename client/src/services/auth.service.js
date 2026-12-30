import { httpClient } from './http.js';

export const authService = {
  async register(payload) {
    const { data } = await httpClient.post('/auth/register', payload);
    return data?.data;
  },

  async login(credentials) {
    const { data } = await httpClient.post('/auth/login', credentials);
    return data?.data;
  },

  async getCurrentUser() {
    const { data } = await httpClient.get('/auth/me');
    return data?.data?.user;
  },

  async updateProfile(updates) {
    const { data } = await httpClient.patch('/auth/me', updates);
    return data?.data?.user;
  },

  async requestPasswordReset(email) {
    const { data } = await httpClient.post('/auth/forgot-password', { email });
    return data;
  },
};
