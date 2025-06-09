'use client';

import { Code } from '@mantine/core';

import { useAuth } from '~/hooks/(protected)/auth';

export function Session() {
  const { auth } = useAuth();

  return (
    <Code block maw={500} miw={500}>
      {JSON.stringify(auth, null, 2)}
    </Code>
  );
}
