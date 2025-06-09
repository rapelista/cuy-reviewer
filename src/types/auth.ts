import 'next-auth/jwt';

import type { DefaultSession } from 'next-auth';

import type { Profile } from '~/schemas/(auth)/profile';
import type { Tokens } from '~/schemas/(auth)/tokens';

declare module 'next-auth' {
  interface Session extends DefaultSession {
    tokens: Tokens;
    profile: Profile;
  }

  interface User {
    tokens: Tokens;
    profile: Profile;
  }
}

declare module 'next-auth/jwt' {
  interface JWT {
    tokens: Tokens;
    profile: Profile;
  }
}
