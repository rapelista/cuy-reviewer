import axios from 'axios';

import { authStore } from '../auth/store';

export const instance = axios.create();

export const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || '/api/v1',
});

export const gitea = axios.create({
  baseURL: '/api/gitea',
});

gitea.interceptors.request.use((config) => {
  const authToken = authStore.getState().accessToken;
  const headers = config.headers ?? {};

  if (authToken) {
    headers['Authorization'] = `Bearer ${authToken}`;
  }

  return {
    ...config,
    headers,
  };
});
