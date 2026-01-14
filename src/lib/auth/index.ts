import { cookies } from 'next/headers';
import { cache } from 'react';

import { authConfig } from '~/configs/auth';

export const getAuthCookie = cache(async <
  T = object,
>(): Promise<T | undefined> => {
  const allCookies = await cookies();
  const cookie = allCookies.get(authConfig.cookie.name);

  if (!cookie) {
    return undefined;
  }

  try {
    const decodedData = atob(cookie.value);

    return JSON.parse(decodedData) as T;
  } catch {
    return undefined;
  }
});

export async function setAuthCookie<T>(data: T): Promise<void> {
  const allCookies = await cookies();
  const encodedData = btoa(JSON.stringify(data));

  allCookies.set(authConfig.cookie.name, encodedData);
}

export async function clearAuthCookie(): Promise<void> {
  const allCookies = await cookies();

  allCookies.delete(authConfig.cookie.name);
}
