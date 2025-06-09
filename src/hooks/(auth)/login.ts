'use client';

import { useMutation } from '@tanstack/react-query';
import { signIn } from 'next-auth/react';
import { useRouter } from 'next/navigation';

import { toast } from '~/components/core/toast';
import { Login } from '~/schemas/(auth)/login';

export function useLogin() {
  const router = useRouter();

  const { mutate, isPending } = useMutation({
    mutationFn: async (payload: Login) => {
      const redirectTo = '/dashboard';

      const { code, error } = await signIn('login', {
        ...payload,
        redirect: false,
        redirectTo,
      });

      if (code && error) {
        toast.error({
          message: code,
        });
      } else {
        toast.success({
          message: 'Login successful!',
        });

        router.push(redirectTo);
      }
    },
  });

  return {
    login: mutate,
    isPending,
  };
}
