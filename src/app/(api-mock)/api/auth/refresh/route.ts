import { NextResponse } from 'next/server';
import { z } from 'zod';

import { getTokens } from '../../functions';

export async function POST(request: Request) {
  const body = await request.json();

  const { error } = z
    .object({
      refreshToken: z
        .string()
        .nonempty('Refresh token is required')
        .default(''),
    })
    .safeParse(body);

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

  return NextResponse.json({
    data: getTokens(),
  });
}
