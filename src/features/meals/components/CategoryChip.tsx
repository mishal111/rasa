import React from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';

import { theme } from '../../../shared/theme';

export interface CategoryChipProps {
  label: string;
  selected: boolean;
  onPress: () => void;
}

/**
 * Selectable category pill chip with 48dp minimum touch height.
 */
export function CategoryChip({ label, selected, onPress }: CategoryChipProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected }}
      onPress={onPress}
      style={({ pressed }) => [
        styles.chip,
        selected ? styles.chipSelected : styles.chipUnselected,
        pressed && styles.pressed,
      ]}
    >
      <Text style={[styles.label, selected ? styles.labelSelected : styles.labelUnselected]}>
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: {
    minHeight: theme.minTouchTarget,
    minWidth: theme.minTouchTarget,
    paddingHorizontal: theme.spacing.lg,
    borderRadius: theme.radii.pill,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chipSelected: {
    backgroundColor: theme.colors.primary,
    borderColor: theme.colors.primary,
  },
  chipUnselected: {
    backgroundColor: theme.colors.surface,
    borderColor: theme.colors.border,
  },
  label: {
    ...theme.typography.caption,
    fontWeight: '600',
  },
  labelSelected: {
    color: theme.colors.textOnPrimary,
  },
  labelUnselected: {
    color: theme.colors.textPrimary,
  },
  pressed: {
    opacity: 0.82,
  },
});
