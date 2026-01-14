import type { NextRequest } from 'next/server';

import { redirect } from 'next/navigation';

import { setAuthCookie } from '~/lib/auth';

export async function GET(request: NextRequest) {
  const code = request.nextUrl.searchParams.get('code');

  if (code === null) {
    redirect('/');
  }

  const url = new URL(process.env.AUTH_GITEA_URL + '/login/oauth/access_token');

  const response = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      code,
      grant_type: 'authorization_code',
      client_id: process.env.AUTH_GITEA_CLIENT_ID,
      client_secret: process.env.AUTH_GITEA_CLIENT_SECRET,
      redirect_uri: process.env.AUTH_URL + '/api/auth/callback',
    }),
  });

  if (!response.ok) {
    redirect('/');
  }

  if (!response.headers.get('Content-Type')?.startsWith('application/json')) {
    redirect('/');
  }

  type Response = {
    access_token: string;
    refresh_token: string;
  };

  const json: Response = await response.json();

  await setAuthCookie({
    data: {
      accessToken: json.access_token,
      refreshToken: json.refresh_token,
    },
  });

  redirect('/');
}
