import type { Metadata } from 'next';

import { UsersTable } from '~/components/examples/users/table';

export const metadata: Metadata = {
  title: 'Users',
};

export default function Home() {
  return (
    <main>
      <UsersTable />
    </main>
  );
}
