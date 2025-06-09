import 'next-auth/jwt';

import type { DefaultSession } from 'next-auth';

import type { Tokens } from '~/schemas/(auth)/tokens';

declare module 'next-auth' {
  interface Session extends DefaultSession {
    tokens: Tokens;
  }

  interface User {
    tokens: Tokens;
  }
}

declare module 'next-auth/jwt' {
  interface JWT {
    tokens: Tokens;
  }
}
