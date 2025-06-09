import { type NextAuthConfig } from 'next-auth';
import CredentialsProvider from 'next-auth/providers/credentials';

import { loginSchema } from '~/schemas/(auth)/login';
import { delay } from '~/utils/core/misc';
import { AuthError } from '~/utils/shared/errors';

const loginProvider = CredentialsProvider({
  id: 'login',
  name: 'Login',

  credentials: {
    email: {},
    password: {},
  },

  authorize: async (credentials) => {
    try {
      await delay();

      const payload = loginSchema.parse(credentials);

      if (payload.email !== 'admin@gamatecha.com') {
        throw new AuthError('Invalid email');
      }

      return {
        id: '1',
        name: 'John Doe',
        email: payload.email,
      };
    } catch (error) {
      if (error instanceof AuthError) {
        throw error;
      }

      throw new AuthError('Login failed!');
    }
  },
});

export const authConfig = {
  providers: [loginProvider],

  cookies: {
    sessionToken: {
      name: '__auth.boilerplate-frontend',
    },
  },

  pages: {
    signIn: '/login',
    error: '/login',
  },
} satisfies NextAuthConfig;
