'use client';

import { useQuery } from '@tanstack/react-query';

import type { ListResponse } from '~/types/response';

type User = {
  id: number;
  name: string;
};

export function UsersTable() {
  const { data } = useQuery<ListResponse<User>>({
    queryKey: [['api', 'users']],
  });

  const users = data?.data;

  return (
    <main>
      {users?.map((user) => {
        return <div key={user.id}>{user.name}</div>;
      })}
    </main>
  );
}
