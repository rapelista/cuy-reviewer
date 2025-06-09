import { Center, Code, Group, Stack } from '@mantine/core';

import { LogoutButton } from '~/components/(auth)/logout/button';
import { auth } from '~/libs/auth';

export default async function Page() {
  const session = await auth();

  return (
    <Center h="100svh">
      <Stack align="center">
        <Code block maw={500} miw={500}>
          {JSON.stringify(session, null, 2)}
        </Code>

        <Group>
          <LogoutButton />
        </Group>
      </Stack>
    </Center>
  );
}
