import AsyncStorage from '@react-native-async-storage/async-storage';
import { combineReducers, configureStore } from '@reduxjs/toolkit';
import {
  FLUSH,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
  REHYDRATE,
  persistReducer,
  persistStore,
} from 'redux-persist';

import { authApi } from '../features/auth/api/authApi';
import authReducer from '../features/auth/authSlice';
import favouritesReducer from '../features/favourites/favouritesSlice';
import { mealsApi } from '../features/meals/api/mealsApi';
import pendingLinkReducer from '../features/share/pendingLinkSlice';

const rootReducer = combineReducers({
  auth: authReducer,
  favourites: favouritesReducer,
  pendingLink: pendingLinkReducer,
  [authApi.reducerPath]: authApi.reducer,
  [mealsApi.reducerPath]: mealsApi.reducer,
});

const persistConfig = {
  key: 'root',
  version: 2,
  storage: AsyncStorage,
  whitelist: ['favourites'],
  migrate: async (state: unknown) => {
    if (
      typeof state === 'object' &&
      state !== null &&
      'favourites' in state
    ) {
      const persisted = state as {
        favourites?: { items?: unknown; order?: unknown };
      };
      const favs = persisted.favourites;
      if (
        !favs ||
        Array.isArray(favs.items) ||
        typeof favs.items !== 'object' ||
        favs.items === null ||
        !Array.isArray(favs.order)
      ) {
        return {
          ...persisted,
          favourites: { items: {}, order: [] },
        } as never;
      }
    }
    return state as never;
  },
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }).concat(authApi.middleware, mealsApi.middleware),
});

export const persistor = persistStore(store);

export type RootState = ReturnType<typeof rootReducer>;
export type AppDispatch = typeof store.dispatch;
