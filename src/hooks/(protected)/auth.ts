'use client';

import { useQuery } from '@tanstack/react-query';
import { getSession } from 'next-auth/react';

export function useAuth() {
  const { data, isLoading, isFetching } = useQuery({
    queryKey: ['auth'],
    queryFn: () => getSession(),
  });

  return {
    auth: data,
    isLoading,
    isFetching,
  };
}
