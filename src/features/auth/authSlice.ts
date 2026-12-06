import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

export type AuthStatus = 'checking' | 'signedOut' | 'signedIn';

export interface AuthUser {
  id: number;
  firstName: string;
  lastName: string;
  username: string;
  email: string;
}

export interface AuthState {
  status: AuthStatus;
  user: AuthUser | null;
}

const initialState: AuthState = {
  status: 'checking',
  user: null,
};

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
});

export const { setAuthChecking, signInSuccess, signOut } = authSlice.actions;
export default authSlice.reducer;
