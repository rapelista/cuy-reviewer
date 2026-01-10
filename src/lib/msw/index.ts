'use client';

import { http, HttpResponse } from 'msw';
import { setupWorker } from 'msw/browser';

import { delay } from '../utils';

import USERS_DATA from './data/users.json';

const USERS = USERS_DATA.filter(({ gender }) =>
  ['Male', 'Female'].includes(gender),
);

const handlers = [
  http.get('/api/v1/users', async ({ request }) => {
    await delay(500);
    const url = new URL(request.url);

    const page = parseInt(url.searchParams.get('page') || '1');
    const limit = parseInt(url.searchParams.get('limit') || '10');
    const search = url.searchParams.get('search') || '';
    const gender = url.searchParams.get('gender') || '';

    let filteredData = USERS;

    if (gender && (gender === 'Male' || gender === 'Female')) {
      filteredData = filteredData.filter((user) => user.gender === gender);
    }

    if (search) {
      const searchLower = search.toLowerCase();

      filteredData = filteredData.filter(
        (user) =>
          user.name.toLowerCase().includes(searchLower) ||
          user.email.toLowerCase().includes(searchLower) ||
          user.ip_address.toLowerCase().includes(searchLower),
      );
    }

    const totalData = filteredData.length;
    const totalPage = Math.ceil(totalData / limit);
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;

    const paginatedData = filteredData.slice(startIndex, endIndex);

    const data = paginatedData.map((user) => ({
      id: user.id,
      name: user.name,
      email: user.email,
      gender: user.gender,
      ipAddress: user.ip_address,
    }));

    return HttpResponse.json({
      data,
      meta: {
        page,
        totalPage,
        totalData,
      },
    });
  }),
];

export const mswServer = setupWorker(...handlers);
