import React, { useState } from 'react';
import {
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
  type StyleProp,
  type TextInputProps,
  type ViewStyle,
} from 'react-native';
import { Feather } from '@expo/vector-icons';

import { theme } from '../theme';

export interface TextFieldProps extends TextInputProps {
  label: string;
  error?: string;
  isPassword?: boolean;
  containerStyle?: StyleProp<ViewStyle>;
}

/**
 * Labeled form input with inline validation error display and an optional
 * password visibility toggle using Feather icons.
 */
export function TextField({
  label,
  error,
  isPassword = false,
  containerStyle,
  secureTextEntry,
  ...rest
}: TextFieldProps) {
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const shouldHideText = isPassword ? !isPasswordVisible : Boolean(secureTextEntry);

  return (
    <View style={[styles.container, containerStyle]}>
      <Text style={styles.label}>{label}</Text>
      <View style={[styles.inputWrapper, Boolean(error) && styles.inputWrapperError]}>
        <TextInput
          placeholderTextColor={theme.colors.textSecondary}
          secureTextEntry={shouldHideText}
          style={[styles.input, isPassword && styles.inputWithToggle]}
          {...rest}
        />
        {isPassword ? (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={isPasswordVisible ? 'Hide password' : 'Show password'}
            hitSlop={theme.spacing.xs}
            onPress={() => setIsPasswordVisible((prev) => !prev)}
            style={styles.toggleButton}
          >
            <Feather
              name={isPasswordVisible ? 'eye-off' : 'eye'}
              size={20}
              color={theme.colors.textSecondary}
            />
          </Pressable>
        ) : null}
      </View>
      {error ? <Text style={styles.errorText}>{error}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: theme.spacing.xs,
  },
  label: {
    ...theme.typography.caption,
    fontWeight: '600',
    color: theme.colors.textPrimary,
  },
  inputWrapper: {
    minHeight: theme.minTouchTarget,
    backgroundColor: theme.colors.surface,
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: theme.radii.md,
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: theme.spacing.md,
    paddingRight: theme.spacing.xs,
  },
  inputWrapperError: {
    borderColor: theme.colors.danger,
  },
  input: {
    flex: 1,
    ...theme.typography.body,
    color: theme.colors.textPrimary,
    paddingVertical: theme.spacing.sm,
  },
  inputWithToggle: {
    paddingRight: theme.spacing.xs,
  },
  toggleButton: {
    minWidth: theme.minTouchTarget,
    minHeight: theme.minTouchTarget,
    alignItems: 'center',
    justifyContent: 'center',
  },
  errorText: {
    ...theme.typography.caption,
    color: theme.colors.danger,
  },
});
