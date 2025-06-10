import { toast } from '~/components/core/toast';
import type { RouteMatcher } from '~/types/core/uri';
import { ApiError } from '~/utils/shared/errors';

export function errorsToToast(error: ApiError) {
  error.errors.forEach((error) => {
    toast.error({
      title: 'Gagal!',
      message: error.detail,
    });
  });
}

export function matchRoute(url: string, routes: RouteMatcher[]): boolean {
  return routes.some(({ pathname, exact }) => {
    if (exact) {
      return url === pathname;
    } else {
      return url.startsWith(pathname);
    }
  });
}
