import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useAppDispatch } from '../../../app/hooks';
import type { AuthStackParamList } from '../../../app/navigation/types';
import { Button, ScreenHeader } from '../../../shared/components';
import { theme } from '../../../shared/theme';
import { signInSuccess } from '../authSlice';

type LoginNavigationProp = NativeStackNavigationProp<AuthStackParamList, 'Login'>;

/**
 * Placeholder Login screen for verifying auth navigation flow.
 */
export function LoginScreen() {
  const navigation = useNavigation<LoginNavigationProp>();
  const dispatch = useAppDispatch();

  const handleDemoSignIn = () => {
    dispatch(
      signInSuccess({
        id: 1,
        firstName: 'Emily',
        lastName: 'Johnson',
        username: 'emilys',
        email: 'emily.johnson@x.dummyjson.com',
      }),
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScreenHeader title="Rasa" subtitle="Cook something new today" />
      <View style={styles.card}>
        <Text style={styles.heading}>Login Placeholder</Text>
        <Text style={styles.body}>
          Auth form and DummyJSON integration will be built in the next phase.
        </Text>
        <Button label="Demo Sign In" onPress={handleDemoSignIn} />
        <Button
          label="Go to Register"
          variant="outline"
          onPress={() => navigation.navigate('Register')}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
    padding: theme.spacing.lg,
    gap: theme.spacing.lg,
  },
  card: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radii.lg,
    padding: theme.spacing.lg,
    gap: theme.spacing.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
    ...theme.shadows.card,
  },
  heading: {
    ...theme.typography.heading,
    color: theme.colors.textPrimary,
  },
  body: {
    ...theme.typography.body,
    color: theme.colors.textSecondary,
  },
});
