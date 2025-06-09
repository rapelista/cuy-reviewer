'use server';

import type { Login } from '~/schemas/(auth)/login';
import type { Tokens } from '~/schemas/(auth)/tokens';
import type { ResponseType } from '~/types/core/response';
import { request } from '~/utils/core/request';
import { generateUrl } from '~/utils/core/uri';

export async function login(payload: Login): Promise<ResponseType<Tokens>> {
  return request(generateUrl('/auth/login'), {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}
