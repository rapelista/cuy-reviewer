import type { AuthStore, AuthStoreState, createAuthStore } from './store';

import { createContext, useContext } from 'react';
import { useStore } from 'zustand';

import { authStore } from './store';

export type AuthStoreApi = ReturnType<typeof createAuthStore>;

export const AuthContext = createContext<AuthStoreApi | null>(null);

export function AuthProvider({
  children,
  ...initialState
}: React.PropsWithChildren<AuthStoreState>) {
  if (initialState.accessToken || initialState.refreshToken) {
    authStore.setState({
      accessToken: initialState.accessToken,
      refreshToken: initialState.refreshToken,
    });
  }

  return (
    <AuthContext.Provider value={authStore}>{children}</AuthContext.Provider>
  );
}

export function useAuth<T>(selector: (store: AuthStore) => T) {
  const store = useContext(AuthContext);

  if (store === null) {
    throw new Error('useAuth must be used within an AuthProvider');
  }

  return useStore(store, selector);
}
