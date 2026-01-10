import axios from 'axios';

export const instance = axios.create();

export const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || '/api/v1',
});
