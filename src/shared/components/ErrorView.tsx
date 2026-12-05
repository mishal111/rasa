import React from 'react';
import { StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';
import { Feather } from '@expo/vector-icons';

import { theme } from '../theme';
import { Button } from './Button';

export interface ErrorViewProps {
  message?: string;
  onRetry?: () => void;
  retryLabel?: string;
  style?: StyleProp<ViewStyle>;
}

/**
 * Error state view displaying a Feather alert icon, message, and optional retry button.
 */
export function ErrorView({
  message = 'Something went wrong. Please try again.',
  onRetry,
  retryLabel = 'Retry',
  style,
}: ErrorViewProps) {
  return (
    <View style={[styles.container, style]}>
      <View style={styles.iconCircle}>
        <Feather name="alert-circle" size={28} color={theme.colors.danger} />
      </View>
      <Text style={styles.message}>{message}</Text>
      {onRetry ? <Button label={retryLabel} onPress={onRetry} /> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: theme.spacing.xl,
    gap: theme.spacing.md,
  },
  iconCircle: {
    width: theme.minTouchTarget + theme.spacing.md,
    height: theme.minTouchTarget + theme.spacing.md,
    borderRadius: theme.radii.pill,
    backgroundColor: theme.colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  message: {
    ...theme.typography.body,
    color: theme.colors.textPrimary,
    textAlign: 'center',
  },
});
