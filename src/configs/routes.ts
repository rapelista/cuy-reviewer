import type { RouteMatcher } from '~/types/core/uri';

export const protectedRoutes: RouteMatcher[] = [
  { pathname: '/dashboard', exact: true },
  { pathname: '/users', exact: true },
];

export const notProtectedRoutes: RouteMatcher[] = [
  { pathname: '/login', exact: true },
];
