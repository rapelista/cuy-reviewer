'use client';

import {
  AppShell as AppShell$1,
  Burger,
  Button,
  Group,
  Title,
} from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import Link from 'next/link';

interface AppShellProps extends React.PropsWithChildren {}

export function AppShell({ children }: AppShellProps) {
  const [opened, { toggle }] = useDisclosure();

  return (
    <AppShell$1
      header={{ height: 60 }}
      navbar={{
        width: 300,
        breakpoint: 'sm',
        collapsed: { desktop: true, mobile: !opened },
      }}
      padding="md"
    >
      <AppShell$1.Header>
        <Group h="100%" px="md">
          <Burger hiddenFrom="sm" opened={opened} size="sm" onClick={toggle} />

          <Group justify="space-between" style={{ flex: 1 }}>
            <Title order={4}>GMT</Title>

            <Group gap={0} ml="xl" visibleFrom="sm">
              <Button
                component={Link}
                h={40}
                href="/dashboard"
                size="md"
                variant="transparent"
              >
                Dashboard
              </Button>

              <Button
                component={Link}
                h={40}
                href="/users"
                size="md"
                variant="transparent"
              >
                Users
              </Button>
            </Group>
          </Group>
        </Group>
      </AppShell$1.Header>

      <AppShell$1.Navbar>
        <Button
          component={Link}
          data-freeze="true"
          href="/dashboard"
          justify="start"
          radius={0}
          variant="subtle"
        >
          Dashboard
        </Button>

        <Button
          component={Link}
          data-freeze="true"
          href="/users"
          justify="start"
          radius={0}
          variant="subtle"
        >
          Users
        </Button>
      </AppShell$1.Navbar>

      <AppShell$1.Main>{children}</AppShell$1.Main>
    </AppShell$1>
  );
}
