'use client';

import { http, HttpResponse } from 'msw';
import { setupWorker } from 'msw/browser';

const handlers = [
  http.get('/api/v1/users', () => {
    return HttpResponse.json({
      data: [],
    });
  }),
];

export const mswServer = setupWorker(...handlers);
