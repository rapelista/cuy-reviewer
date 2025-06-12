import type { Metadata } from 'next';

import { Center, SimpleGrid, Skeleton } from '@mantine/core';
import { Suspense } from 'react';

import { RegisterForm } from '~/components/(auth)/register/form';

export const metadata: Metadata = {
  title: 'Register',
};

export default function Page() {
  return (
    <Center h="100svh" w="100svw">
      <SimpleGrid cols={{ md: 2 }} h="100svh" mah={900} maw={1520} w="100svw">
        <Skeleton
          style={{
            borderTopRightRadius: 0,
            borderBottomLeftRadius: 0,
          }}
          visibleFrom="md"
        />

        <Center p="md">
          <Suspense>
            <RegisterForm />
          </Suspense>
        </Center>
      </SimpleGrid>
    </Center>
  );
}
