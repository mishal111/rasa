import { createAsyncThunk, createSlice, type PayloadAction } from '@reduxjs/toolkit';

import { mealsApi } from '../meals/api/mealsApi';
import { authApi } from './api/authApi';
import { clearToken, getToken, saveToken } from './tokenStorage';

export type AuthStatus = 'checking' | 'signedOut' | 'signedIn';

export interface AuthUser {
  id: number;
  firstName: string;
  lastName: string;
  username: string;
  email: string;
  image?: string;
}

export interface AuthState {
  status: AuthStatus;
  user: AuthUser | null;
}

const initialState: AuthState = {
  status: 'checking',
  user: null,
};

/**
 * Restores an existing session from secure storage by validating the token
 * against DummyJSON's /auth/me endpoint.
 */
export const restoreSession = createAsyncThunk<AuthUser | null>(
  'auth/restoreSession',
  async (_, { dispatch }) => {
    try {
      const token = await getToken();
      if (!token) {
        return null;
      }

      const currentUser = await dispatch(
        authApi.endpoints.getCurrentUser.initiate(token, { forceRefetch: true }),
      ).unwrap();

      return {
        id: currentUser.id,
        firstName: currentUser.firstName,
        lastName: currentUser.lastName,
        username: currentUser.username,
        email: currentUser.email,
        image: currentUser.image,
      };
    } catch {
      await clearToken();
      return null;
    }
  },
);

/**
 * Persists the access token in secure storage and updates Redux auth state.
 */
export const completeLogin = createAsyncThunk<AuthUser, { accessToken: string; user: AuthUser }>(
  'auth/completeLogin',
  async ({ accessToken, user }) => {
    await saveToken(accessToken);
    return user;
  },
);

/**
 * Clears secure token storage, resets auth state, and clears RTK Query caches.
 */
export const logoutUser = createAsyncThunk<void>('auth/logoutUser', async (_, { dispatch }) => {
  await clearToken();
  dispatch(authApi.util.resetApiState());
  dispatch(mealsApi.util.resetApiState());
});

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setAuthChecking: (state) => {
      state.status = 'checking';
    },
    signInSuccess: (state, action: PayloadAction<AuthUser>) => {
      state.status = 'signedIn';
      state.user = action.payload;
    },
    signOut: (state) => {
      state.status = 'signedOut';
      state.user = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(restoreSession.pending, (state) => {
        state.status = 'checking';
      })
      .addCase(restoreSession.fulfilled, (state, action) => {
        if (action.payload) {
          state.status = 'signedIn';
          state.user = action.payload;
        } else {
          state.status = 'signedOut';
          state.user = null;
        }
      })
      .addCase(restoreSession.rejected, (state) => {
        state.status = 'signedOut';
        state.user = null;
      })
      .addCase(completeLogin.fulfilled, (state, action) => {
        state.status = 'signedIn';
        state.user = action.payload;
      })
      .addCase(logoutUser.fulfilled, (state) => {
        state.status = 'signedOut';
        state.user = null;
      });
  },
});

export const { setAuthChecking, signInSuccess, signOut } = authSlice.actions;
export default authSlice.reducer;
