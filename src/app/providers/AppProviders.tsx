import React, { type ReactNode } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';

import { LoadingView } from '../../shared/components';
import { persistor, store } from '../store';

export interface AppProvidersProps {
  children: ReactNode;
}

/**
 * Wraps the application in Redux Provider, redux-persist PersistGate, and SafeAreaProvider.
 */
export function AppProviders({ children }: AppProvidersProps) {
  return (
    <SafeAreaProvider>
      <Provider store={store}>
        <PersistGate loading={<LoadingView message="Restoring saved recipes..." />} persistor={persistor}>
          {children}
        </PersistGate>
      </Provider>
    </SafeAreaProvider>
  );
}
