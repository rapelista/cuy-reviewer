import { faker } from '@faker-js/faker';
import { NextResponse } from 'next/server';

import { loginSchema } from '~/schemas/(auth)/login';

export async function POST(request: Request) {
  const body = await request.json();

  const { error, data } = loginSchema.safeParse(body);

  if (error) {
    return NextResponse.json(
      {
        timestamp: new Date().toISOString(),
        type: 'client_error',
        errors: error.issues.map((issue) => ({
          attr: issue.path.join(', '),
          code: issue.code,
          detail: issue.message,
        })),
      },
      {
        status: 400,
      },
    );
  }

  const { email, password } = data;

  if (email !== 'admin@gamatecha.com' || password !== 'admin@123') {
    return NextResponse.json(
      {
        timestamp: new Date().toISOString(),
        type: 'client_error',
        errors: [
          {
            attr: 'email, password',
            code: 'invalid_credentials',
            detail: 'Invalid email or password',
          },
        ],
      },
      { status: 401 },
    );
  }

  return NextResponse.json({
    data: {
      accessToken: faker.internet.jwt(),
      refreshToken: faker.internet.jwt(),
    },
  });
}
