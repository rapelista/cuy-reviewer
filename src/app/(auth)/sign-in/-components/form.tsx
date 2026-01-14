'use client';

import { useRouter } from 'next/navigation';

import { Button } from '~/components/ui/button';

interface SignInButtonProps {
  url: string;
  clientId: string;
}

export function SignInButton({ url, clientId }: SignInButtonProps) {
  const router = useRouter();

  const handleSignIn = () => {
    const newUrl = new URL(url + '/login/oauth/authorize');
    const redirectUri = window.location.origin + '/api/auth/callback';

    newUrl.searchParams.set('redirect_uri', redirectUri);
    newUrl.searchParams.set('client_id', clientId);
    newUrl.searchParams.set('response_type', 'code');

    router.push(newUrl.toString());
  };

  return <Button onClick={handleSignIn}>Sign in</Button>;
}
