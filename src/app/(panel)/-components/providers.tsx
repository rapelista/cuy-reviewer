'use client';

import { QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';

import { AuthProvider } from '~/lib/auth/context';
import { getQueryClient } from '~/lib/query';

const queryClient = getQueryClient();

export function Providers({
  accessToken,
  refreshToken,
  children,
}: React.PropsWithChildren<{
  accessToken: string;
  refreshToken: string;
}>) {
  return (
    <AuthProvider accessToken={accessToken} refreshToken={refreshToken}>
      <QueryClientProvider client={queryClient}>
        {children}

        <ReactQueryDevtools buttonPosition="bottom-right" />
      </QueryClientProvider>
    </AuthProvider>
  );
}
