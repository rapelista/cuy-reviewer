import { Center, Code } from '@mantine/core';

import { auth } from '~/libs/auth';

export default async function Page() {
  const session = await auth();

  return (
    <Center h="100svh">
      <Code block miw={500}>
        {JSON.stringify(session, null, 2)}
      </Code>
    </Center>
  );
}
