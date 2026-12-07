import React, { useEffect, useRef, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import {
  NavigationContainer,
  createNavigationContainerRef,
} from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import * as Linking from 'expo-linking';
import { SafeAreaView } from 'react-native-safe-area-context';

import { restoreSession } from '../../features/auth/authSlice';
import { parseMealLink } from '../../features/share/linkUtils';
import {
  clearPendingMealId,
  setPendingMealId,
} from '../../features/share/pendingLinkSlice';
import { LoadingView } from '../../shared/components';
import { theme } from '../../shared/theme';
import { useAppDispatch, useAppSelector } from '../hooks';
import { AuthStack } from './AuthStack';
import { MainTabs } from './MainTabs';
import { linking } from './linking';
import type { RootStackParamList } from './types';

const RootStack = createNativeStackNavigator<RootStackParamList>();
const navigationRef = createNavigationContainerRef<RootStackParamList>();

/**
 * Root navigator handling session restoration, Auth/Main switching,
 * and deep-link auth gating via pendingLinkSlice.
 */
export function RootNavigator() {
  const dispatch = useAppDispatch();
  const status = useAppSelector((state) => state.auth.status);
  const pendingMealId = useAppSelector((state) => state.pendingLink.mealId);
  const [isNavReady, setIsNavReady] = useState(false);
  const hasCheckedInitialUrl = useRef(false);

  useEffect(() => {
    dispatch(restoreSession());
  }, [dispatch]);

  useEffect(() => {
    if (status !== 'signedOut' || hasCheckedInitialUrl.current) {
      return;
    }
    hasCheckedInitialUrl.current = true;

    Linking.getInitialURL()
      .then((initialUrl) => {
        const mealId = parseMealLink(initialUrl);
        if (mealId) {
          dispatch(setPendingMealId(mealId));
        }
      })
      .catch(() => {
        // Ignore malformed initial URLs
      });
  }, [dispatch, status]);

  useEffect(() => {
    const subscription = Linking.addEventListener('url', ({ url }) => {
      if (status !== 'signedIn') {
        const mealId = parseMealLink(url);
        if (mealId) {
          dispatch(setPendingMealId(mealId));
        }
      }
    });

    return () => {
      subscription.remove();
    };
  }, [dispatch, status]);

  useEffect(() => {
    if (
      status === 'signedIn' &&
      isNavReady &&
      pendingMealId &&
      navigationRef.isReady()
    ) {
      navigationRef.navigate('Main', {
        screen: 'HomeTab',
        params: {
          screen: 'Details',
          params: { mealId: pendingMealId },
        },
      });
      dispatch(clearPendingMealId());
    }
  }, [dispatch, isNavReady, pendingMealId, status]);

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
    <NavigationContainer
      ref={navigationRef}
      linking={linking}
      onReady={() => setIsNavReady(true)}
    >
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
