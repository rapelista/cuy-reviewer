'use client';

import { MantineProvider } from '@mantine/core';
import { Notifications } from '@mantine/notifications';
import { QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { getSession } from 'next-auth/react';

import { theme } from '~/libs/mantine';
import { getQueryClient } from '~/libs/query';
import { ParamsType } from '~/types/core/uri';
import { request } from '~/utils/core/request';
import { generateUrl } from '~/utils/core/uri';

export interface ProvidersProps extends React.PropsWithChildren {
  withQueryDevtools?: boolean;
}

export function Providers({
  children,
  withQueryDevtools = true,
}: ProvidersProps) {
  const client = getQueryClient();

  client.setDefaultOptions({
    queries: {
      staleTime: 1_000 * 60 * 10,

      queryFn: async ({ queryKey, client }) => {
        const [context, params] = queryKey as [string, ParamsType];

        const auth = await client.ensureQueryData({
          queryKey: ['auth'],
          queryFn: () => getSession(),
        });

        return await request(generateUrl(context, params), {
          withAuth: false,
          credentials: 'omit',
          headers: {
            Authorization: `Bearer ${auth?.tokens.accessToken}`,
          },
        });
      },
    },
  });

  return (
    <MantineProvider theme={theme}>
      <QueryClientProvider client={client}>
        {children}

        {withQueryDevtools && <ReactQueryDevtools initialIsOpen={false} />}
      </QueryClientProvider>

      <Notifications />
    </MantineProvider>
  );
}
