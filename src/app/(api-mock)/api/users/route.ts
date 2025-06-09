import { NextResponse } from 'next/server';

export async function GET(request: Request) {
  /**
   * get authorization header
   */
  const accessToken = request.headers
    .get('Authorization')
    ?.replace('Bearer ', '');

  if (!accessToken || accessToken.includes('undefined')) {
    return NextResponse.json(
      {
        type: 'client_error',
        errors: [
          {
            detail: 'Authorization header is missing',
            code: 'unauthorized',
            attr: null,
          },
        ],
        timestamp: new Date().toISOString(),
      },
      {
        status: 401,
      },
    );
  }

  return NextResponse.json({
    data: [],
  });
}
