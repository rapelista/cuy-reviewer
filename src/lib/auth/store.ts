import { createStore } from 'zustand/vanilla';

export type AuthStoreState = {
  accessToken: string | null;
  refreshToken: string | null;
};

export type AuthStoreActions = {
  setAccessToken: (token: string | null) => void;
  clearAccessToken: () => void;

  setRefreshToken: (token: string | null) => void;
  clearRefreshToken: () => void;

  clearAll: () => void;
};

export type AuthStore = AuthStoreState & AuthStoreActions;

export const defaultInitState: AuthStoreState = {
  accessToken: null,
  refreshToken: null,
};

export const createAuthStore = (
  initState: AuthStoreState = defaultInitState,
) => {
  return createStore<AuthStore>()((set) => ({
    ...initState,

    setAccessToken: (token: string | null) => {
      set(() => ({ accessToken: token }));
    },

    clearAccessToken: () => {
      set(() => ({ accessToken: null }));
    },

    setRefreshToken: (token: string | null) => {
      set(() => ({ refreshToken: token }));
    },

    clearRefreshToken: () => {
      set(() => ({ refreshToken: null }));
    },

    clearAll: () => {
      set(() => ({
        accessToken: null,
        refreshToken: null,
      }));
    },
  }));
};

export const authStore = createAuthStore();
