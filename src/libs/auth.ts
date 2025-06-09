import NextAuth from 'next-auth';

import { authConfig } from '~/configs/auth';

export const {
  auth,
  handlers,
  signIn,
  signOut,
  unstable_update: update,
} = NextAuth(authConfig);
