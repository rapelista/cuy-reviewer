import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: {
    default: 'Example',
    template: 'Example - %s',
  },
};

export default function Layout({ children }: React.PropsWithChildren) {
  return children;
}
