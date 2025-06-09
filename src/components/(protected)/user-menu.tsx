'use client';

import { Avatar, Box, Group, Text } from '@mantine/core';

import { useAuth } from '~/hooks/(protected)/auth';

export function UserMenu() {
  const { auth } = useAuth();

  return (
    <Group>
      <Avatar />
      <Box>
        <Text fw={600}>{auth?.profile.fullName || '-'}</Text>
      </Box>
    </Group>
  );
}
