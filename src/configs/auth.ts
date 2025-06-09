import { type NextAuthConfig } from 'next-auth';
import CredentialsProvider from 'next-auth/providers/credentials';
import { ZodError } from 'zod';

import { loginSchema } from '~/schemas/(auth)/login';
import { login } from '~/services/(auth)/login';
import { delay } from '~/utils/core/misc';
import { ApiError, AuthError } from '~/utils/shared/errors';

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
      const tokens = await login(payload);

      return {
        id: '1',
        name: 'John Doe',
        email: payload.email,
        tokens: tokens.data,
      };
    } catch (error) {
      if (error instanceof AuthError) {
        throw error;
      }

      if (error instanceof ZodError) {
        const message = error.issues.map((issue) => issue.message).join(', ');

        throw new AuthError(message);
      }

      if (error instanceof ApiError) {
        const message = error.errors.map((error) => error.detail).join(', ');

        throw new AuthError(message);
      }

      throw new AuthError('Login failed with unknown reason!');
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

  logger: {
    error: (error) => {
      if (error instanceof AuthError) {
        // eslint-disable-next-line no-console
        console.error('[AuthError]', error.code);
      } else {
        // eslint-disable-next-line no-console
        console.error('[AuthUnknownError]', error);
      }
    },
  },
} satisfies NextAuthConfig;
