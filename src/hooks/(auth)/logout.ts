'use client';

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { signOut } from 'next-auth/react';
import { useRouter } from 'next/navigation';

export function useLogout() {
  const router = useRouter();
  const client = useQueryClient();

  const { mutate, isPending } = useMutation({
    mutationFn: async () => {
      await signOut({
        redirectTo: '/login',
      });
    },
    onSettled: () => {
      client.removeQueries();

      router.push('/login');
    },
  });

  return {
    logout: mutate,
    isPending,
  };
}
