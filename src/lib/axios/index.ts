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

// import { authStore } from '~/lib/auth/store';
// import { ApiError } from '~/lib/errors/api-error';
// import type { Response } from '~/types/response';
// import type { Token } from '~/types/token';
// import type { AxiosError } from 'axios';

// let isRefreshing = false;
// let failedQueue: Array<{
//   resolve: (value?: unknown) => void;
//   reject: (reason?: unknown) => void;
// }> = [];

// const processQueue = (
//   error: AxiosError | null,
//   token: string | null = null,
// ) => {
//   failedQueue.forEach((prom) => {
//     if (error) {
//       prom.reject(error);
//     } else {
//       prom.resolve(token);
//     }
//   });

//   failedQueue = [];
// };

// api.interceptors.request.use((config) => {
//   const authToken = authStore.getState().accessToken;
//   const headers = config.headers ?? {};

//   if (authToken) {
//     headers['Authorization'] = `Bearer ${authToken}`;
//   }

//   return {
//     ...config,
//     headers,
//   };
// });

// api.interceptors.response.use(
//   (response) => response,
//   (error) => {
//     const originalRequest = error.config;

//     if (error.response?.status === 401 && !originalRequest._retry) {
//       if (isRefreshing) {
//         return new Promise(function (resolve, reject) {
//           failedQueue.push({ resolve, reject });
//         })
//           .then((token) => {
//             originalRequest.headers['Authorization'] = 'Bearer ' + token;

//             return axios(originalRequest);
//           })
//           .catch((err) => {
//             return Promise.reject(err);
//           });
//       }
//       originalRequest._retry = true;
//       isRefreshing = true;

//       return new Promise(function (resolve, reject) {
//         axios
//           .post<Response<Token>>('/api/handlers/refresh-token', null, {
//             withCredentials: true,
//           })
//           .then(({ data }) => {
//             authStore.setState(data.data);
//             const { accessToken } = data.data;
//             const authorization = `Bearer ${accessToken}`;

//             api.defaults.headers.common['Authorization'] = authorization;
//             originalRequest.headers['Authorization'] = authorization;
//             processQueue(null, accessToken);
//             resolve(axios(originalRequest));
//           })
//           .catch((err) => {
//             processQueue(err, null);
//             reject(err);
//             handleLogout();
//           })
//           .then(() => {
//             isRefreshing = false;
//           });
//       });
//     }

//     const apiError = ApiError.fromAxiosError(error);

//     return Promise.reject(apiError);
//   },
// );

// async function handleLogout() {
//   authStore.setState({
//     accessToken: null,
//     refreshToken: null,
//   });

//   await axios.post('/api/handlers/sign-out');

//   window.location.href = '/examples/auth/sign-in?code=session_expired';
// }
