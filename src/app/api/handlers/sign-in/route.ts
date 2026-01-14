import { NextResponse, type NextRequest } from 'next/server';

import { setAuthCookie } from '~/lib/auth';

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api/v1';

export async function POST(request: NextRequest) {
  const body = await request.json();

  const response = await fetch(`${API_URL}/auth/login`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(body),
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
