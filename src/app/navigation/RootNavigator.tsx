import React, { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import * as SecureStore from 'expo-secure-store';
import { SafeAreaView } from 'react-native-safe-area-context';

import { signOut } from '../../features/auth/authSlice';
import { LoadingView } from '../../shared/components';
import { theme } from '../../shared/theme';
import { useAppDispatch, useAppSelector } from '../hooks';
import { AuthStack } from './AuthStack';
import { MainTabs } from './MainTabs';
import type { RootStackParamList } from './types';

const RootStack = createNativeStackNavigator<RootStackParamList>();

const ACCESS_TOKEN_KEY = 'rasa_access_token';

/**
 * Root navigator handling splash loading while checking auth state and switching
 * between the Auth stack and Main tabs.
 */
export function RootNavigator() {
  const dispatch = useAppDispatch();
  const status = useAppSelector((state) => state.auth.status);

  useEffect(() => {
    let isMounted = true;

    async function checkStoredSession() {
      try {
        const token = await SecureStore.getItemAsync(ACCESS_TOKEN_KEY);
        if (!token && isMounted) {
          dispatch(signOut());
        } else if (isMounted) {
          // Session hydration via DummyJSON /auth/me will be wired in the Auth phase.
          dispatch(signOut());
        }
      } catch {
        if (isMounted) {
          dispatch(signOut());
        }
      }
    }

    checkStoredSession();

    return () => {
      isMounted = false;
    };
  }, [dispatch]);

  if (status === 'checking') {
    return (
      <SafeAreaView style={styles.splashContainer}>
        <View style={styles.brandBlock}>
          <Text style={styles.brandTitle}>Rasa</Text>
          <Text style={styles.brandTagline}>Cook something new today</Text>
        </View>
        <LoadingView message="Checking session..." style={styles.loader} />
      </SafeAreaView>
    );
  }

  return (
    <NavigationContainer>
      <RootStack.Navigator screenOptions={{ headerShown: false }}>
        {status === 'signedIn' ? (
          <RootStack.Screen name="Main" component={MainTabs} />
        ) : (
          <RootStack.Screen name="Auth" component={AuthStack} />
        )}
      </RootStack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  splashContainer: {
    flex: 1,
    backgroundColor: theme.colors.background,
    justifyContent: 'center',
    alignItems: 'center',
    padding: theme.spacing.xl,
  },
  brandBlock: {
    alignItems: 'center',
    gap: theme.spacing.xs,
    marginBottom: theme.spacing.lg,
  },
  brandTitle: {
    ...theme.typography.display,
    color: theme.colors.primary,
  },
  brandTagline: {
    ...theme.typography.body,
    color: theme.colors.textSecondary,
  },
  loader: {
    flex: 0,
  },
});
