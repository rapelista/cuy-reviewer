'use client';

import { useQuery } from '@tanstack/react-query';

export default function Page() {
  useQuery({
    queryKey: [['gitea', 'repos/search', { q: 'portal-humas' }]],
  });

  return null;
}
