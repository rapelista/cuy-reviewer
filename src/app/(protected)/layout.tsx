import { AppShell } from '~/components/(protected)/app-shell';

export default function Layout({ children }: React.PropsWithChildren) {
  return <AppShell>{children}</AppShell>;
}
