'use client';

import { useMutation } from '@tanstack/react-query';
import { signOut } from 'next-auth/react';
import { useRouter } from 'next/navigation';

export function useLogout() {
  const router = useRouter();

  const { mutate, isPending } = useMutation({
    mutationFn: async () => {
      await signOut({
        redirectTo: '/login',
      });
    },
    onSettled: () => {
      router.push('/login');
    },
  });

  return {
    logout: mutate,
    isPending,
  };
}
