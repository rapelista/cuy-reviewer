'use client';

import { useQuery } from '@tanstack/react-query';

export default function Home() {
  useQuery({
    queryKey: [['api', 'users']],
  });

  return (
    <main>
      <div>Hello world!</div>
    </main>
  );
}
