import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useAppDispatch, useAppSelector } from '../../../app/hooks';
import { Button, ScreenHeader } from '../../../shared/components';
import { theme } from '../../../shared/theme';
import { signOut } from '../../auth/authSlice';

/**
 * Placeholder Profile screen showing signed-in user info and a Sign Out button.
 */
export function ProfileScreen() {
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.auth.user);

  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      <ScreenHeader title="Profile" subtitle="Your Rasa account" />
      <View style={styles.card}>
        <Text style={styles.heading}>
          {user ? `${user.firstName} ${user.lastName}` : 'Guest User'}
        </Text>
        <Text style={styles.body}>
          {user ? `@${user.username} • ${user.email}` : 'Not signed in'}
        </Text>
        <Button
          label="Sign Out"
          variant="outline"
          tone="danger"
          onPress={() => dispatch(signOut())}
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
