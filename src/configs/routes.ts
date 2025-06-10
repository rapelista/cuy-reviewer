import type { RouteMatcher } from '~/types/core/uri';

export const protectedRoutes: RouteMatcher[] = [
  { pathname: '/dashboard', exact: false },
];

export const notProtectedRoutes: RouteMatcher[] = [
  { pathname: '/login', exact: false },
];
