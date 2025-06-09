import type { NextAuthConfig } from 'next-auth';
import type { JWT } from 'next-auth/jwt';

import { jwtDecode, type JwtPayload as Jwt } from 'jwt-decode';
import CredentialsProvider from 'next-auth/providers/credentials';
import { ZodError } from 'zod';

import { loginSchema } from '~/schemas/(auth)/login';
import { login } from '~/services/(auth)/login';
import { getProfile } from '~/services/(auth)/profile';
import { refresh } from '~/services/(auth)/refresh';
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
      const profile = await getProfile(tokens.data.accessToken);

      return {
        tokens: tokens.data,
        profile: profile.data,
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

  callbacks: {
    jwt: async ({ token, account, user }) => {
      if (account && user) {
        return {
          ...token,
          tokens: user.tokens,
          profile: user.profile,
        };
      }

      const now = Math.floor(Date.now() / 1000);
      const accessToken = jwtDecode<Required<Jwt>>(token.tokens.accessToken);
      const expiresAt = accessToken.exp;

      if (now < expiresAt) {
        return token;
      }

      try {
        return await refreshToken(token);
      } catch {
        return null;
      }
    },

    session: async ({ session, token }) => {
      session.tokens = token.tokens;
      session.profile = token.profile;

      return session;
    },
  },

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

async function refreshToken(token: JWT): Promise<JWT> {
  console.log('[Auth] Refreshing token...', token.tokens.refreshToken);

  const tokens = await refresh(token.tokens.refreshToken);

  return {
    ...token,
    tokens: {
      ...token.tokens,
      ...tokens.data,
    },
  };
}
