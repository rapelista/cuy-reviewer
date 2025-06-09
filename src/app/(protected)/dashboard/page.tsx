import { Center, Group, Stack } from '@mantine/core';
import Link from 'next/link';

import { LogoutButton } from '~/components/(auth)/logout/button';
import { Session } from '~/components/(protected)/session';
import { UserMenu } from '~/components/(protected)/user-menu';

export default function Page() {
  return (
    <Center h="100svh">
      <Stack align="center">
        <Group>
          <UserMenu />
        </Group>

        <Session />

        <Group>
          <Link href="/dashboard/users">Users</Link>

          <LogoutButton />
        </Group>
      </Stack>
    </Center>
  );
}
