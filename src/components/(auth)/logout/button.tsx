'use client';

import { Button } from '@mantine/core';

import { useLogout } from '~/hooks/(auth)/logout';

export function LogoutButton() {
  const { logout, isPending } = useLogout();

  return (
    <Button color="red" loading={isPending} onClick={() => logout()}>
      Logout
    </Button>
  );
}
