import { Profile } from '~/schemas/(auth)/profile';
import { ResponseType } from '~/types/core/response';
import { request } from '~/utils/core/request';
import { generateUrl } from '~/utils/core/uri';

export async function getProfile(
  accessToken: string,
): Promise<ResponseType<Profile>> {
  return await request(generateUrl('/auth/me'), {
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  });
}
