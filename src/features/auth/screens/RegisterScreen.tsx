import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { SafeAreaView } from 'react-native-safe-area-context';

import type { AuthStackParamList } from '../../../app/navigation/types';
import { Button, ScreenHeader } from '../../../shared/components';
import { theme } from '../../../shared/theme';

type RegisterNavigationProp = NativeStackNavigationProp<AuthStackParamList, 'Register'>;

/**
 * Placeholder Register screen for verifying auth stack navigation.
 */
export function RegisterScreen() {
  const navigation = useNavigation<RegisterNavigationProp>();

  return (
    <SafeAreaView style={styles.container}>
      <ScreenHeader title="Create Account" subtitle="Join Rasa" />
      <View style={styles.card}>
        <Text style={styles.heading}>Register Placeholder</Text>
        <Text style={styles.body}>
          Registration form with Zod validation will be built in the next phase.
        </Text>
        <Button label="Back to Login" variant="outline" onPress={() => navigation.goBack()} />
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
