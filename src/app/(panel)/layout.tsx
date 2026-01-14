import { redirect } from 'next/navigation';

import { getAuthCookie } from '~/lib/auth';
import type { Response } from '~/types/response';
import type { Token } from '~/types/token';

import { Providers } from './-components/providers';

export default async function Layout({ children }: React.PropsWithChildren) {
  const authCookie = await getAuthCookie<Response<Token>>();

  if (authCookie === undefined) {
    redirect('/sign-in');
  }

  return <Providers {...authCookie.data}>{children}</Providers>;
}
