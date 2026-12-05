import React from 'react';
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  type PressableProps,
  type StyleProp,
  type ViewStyle,
} from 'react-native';

import { theme } from '../theme';

export type ButtonVariant = 'primary' | 'outline' | 'text';
export type ButtonTone = 'primary' | 'danger';

export interface ButtonProps extends Omit<PressableProps, 'style'> {
  label: string;
  variant?: ButtonVariant;
  tone?: ButtonTone;
  loading?: boolean;
  style?: StyleProp<ViewStyle>;
}

/**
 * Reusable button supporting primary, outline, and text variants with a loading state
 * and a guaranteed 48dp minimum touch target.
 */
export function Button({
  label,
  variant = 'primary',
  tone = 'primary',
  loading = false,
  disabled = false,
  style,
  ...rest
}: ButtonProps) {
  const isDisabled = disabled || loading;
  const accentColor = tone === 'danger' ? theme.colors.danger : theme.colors.primary;

  const containerVariantStyle: ViewStyle =
    variant === 'primary'
      ? { backgroundColor: accentColor }
      : variant === 'outline'
        ? {
            backgroundColor: 'transparent',
            borderWidth: 1.5,
            borderColor: accentColor,
          }
        : {
            backgroundColor: 'transparent',
          };

  const labelColor = variant === 'primary' ? theme.colors.textOnPrimary : accentColor;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: isDisabled, busy: loading }}
      disabled={isDisabled}
      style={({ pressed }) => [
        styles.base,
        containerVariantStyle,
        pressed && !isDisabled && styles.pressed,
        isDisabled && styles.disabled,
        style,
      ]}
      {...rest}
    >
      {loading ? (
        <ActivityIndicator size="small" color={labelColor} />
      ) : (
        <Text style={[styles.label, { color: labelColor }]}>{label}</Text>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    minHeight: theme.minTouchTarget,
    minWidth: theme.minTouchTarget,
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.sm,
    borderRadius: theme.radii.md,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },
  label: {
    ...theme.typography.button,
  },
  pressed: {
    opacity: 0.82,
  },
  disabled: {
    opacity: 0.5,
  },
});
