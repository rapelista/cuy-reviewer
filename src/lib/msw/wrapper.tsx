'use client';

import { useEffect, useState } from 'react';

export function MSWClientWrapper({ children }: React.PropsWithChildren) {
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    if (
      process.env.NODE_ENV === 'development' &&
      typeof window !== 'undefined'
    ) {
      import('~/lib/msw').then(({ mswServer }) => {
        mswServer.start().then(() => setIsReady(true));
      });
    }
  }, []);

  if (isReady === false) {
    return <p>Loading MSW Worker...</p>;
  }

  return children;
}
