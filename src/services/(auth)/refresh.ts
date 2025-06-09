import type { Tokens } from '~/schemas/(auth)/tokens';
import type { ResponseType } from '~/types/core/response';
import { generateUrl } from '~/utils/core/uri';

export async function refresh(
  refreshToken: string,
): Promise<ResponseType<Tokens>> {
  const response = await fetch(generateUrl('/auth/refresh'), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ refreshToken }),
  });

  if (!response.ok) {
    throw new Error(`Failed to refresh token: ${response.statusText}`);
  }

  return await response.json();
}
