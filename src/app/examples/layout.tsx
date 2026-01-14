import type { Metadata } from 'next';

import { Providers } from './-components/providers';

export const metadata: Metadata = {
  title: {
    default: 'Example',
    template: 'Example - %s',
  },
};

export default function Layout({ children }: React.PropsWithChildren) {
  return <Providers>{children}</Providers>;
}
