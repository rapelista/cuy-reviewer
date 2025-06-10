import { NextResponse } from 'next/server';

import { notProtectedRoutes, protectedRoutes } from '~/configs/routes';
import { auth } from '~/libs/auth';
import { matchRoute } from '~/utils/shared/functions';

export default auth(({ auth, nextUrl }) => {
  const url = nextUrl.pathname;

  if (!auth) {
    if (matchRoute(url, protectedRoutes)) {
      const redirectUrl = new URL('/login', nextUrl);
      const redirectTo = url + nextUrl.search;

      redirectUrl.searchParams.set('redirectTo', redirectTo);

      return NextResponse.redirect(redirectUrl);
    }
  }

  if (auth) {
    if (matchRoute(url, notProtectedRoutes)) {
      const redirectUrl = new URL('/dashboard', nextUrl);

      return NextResponse.redirect(redirectUrl);
    }
  }

  return NextResponse.next();
});

export const config = {
  matcher: ['/dashboard', '/users', '/login'],
};
