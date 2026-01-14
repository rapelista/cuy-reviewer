import { NextResponse } from 'next/server';

import { getAuthCookie, setAuthCookie } from '~/lib/auth';
import type { Response } from '~/types/response';
import type { Token } from '~/types/token';

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api/v1';

export async function POST() {
  const authCookie = await getAuthCookie<Response<Token>>();

  if (authCookie === undefined) {
    return NextResponse.json(
      {
        data: null,
      },
      {
        status: 401,
      },
    );
  }

  const response = await fetch(`${API_URL}/auth/refresh-token`, {
    method: 'POST',
    body: JSON.stringify({
      refreshToken: authCookie.data.refreshToken,
    }),
    headers: {
      'Content-Type': 'application/json',
    },
  });

  if (
    response.ok &&
    response.headers.get('Content-Type')?.includes('application/json')
  ) {
    const data = await response.json();

    await setAuthCookie(data);

    return NextResponse.json(data);
  }

  return response;
}
