import { Group, Stack } from '@mantine/core';

import { LogoutButton } from '~/components/(auth)/logout/button';
import { Session } from '~/components/(protected)/session';
import { UserMenu } from '~/components/(protected)/user-menu';

export default function Page() {
  return (
    <Stack align="center">
      <Group>
        <UserMenu />
      </Group>

      <Session />

      <Group>
        <LogoutButton />
      </Group>
    </Stack>
  );
}
