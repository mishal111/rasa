import React from 'react';
import { Pressable, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import { Feather } from '@expo/vector-icons';

import { theme } from '../theme';

export interface FavouriteButtonProps {
  isFavourite: boolean;
  onPress: () => void;
  accessibilityLabel?: string;
  size?: number;
  style?: StyleProp<ViewStyle>;
}

/**
 * Reusable favourite toggle button with a 48dp minimum touch target.
 */
export function FavouriteButton({
  isFavourite,
  onPress,
  accessibilityLabel,
  size = 18,
  style,
}: FavouriteButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected: isFavourite }}
      accessibilityLabel={
        accessibilityLabel ?? (isFavourite ? 'Remove from favourites' : 'Save to favourites')
      }
      hitSlop={theme.spacing.xs}
      onPress={(event) => {
        event.stopPropagation();
        onPress();
      }}
      style={({ pressed }) => [styles.button, pressed && styles.pressed, style]}
    >
      <View style={[styles.badge, isFavourite ? styles.badgeActive : styles.badgeInactive]}>
        <Feather
          name="heart"
          size={size}
          color={isFavourite ? theme.colors.textOnPrimary : theme.colors.textSecondary}
        />
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minWidth: theme.minTouchTarget,
    minHeight: theme.minTouchTarget,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pressed: {
    opacity: 0.8,
  },
  badge: {
    width: theme.spacing.xl + theme.spacing.sm,
    height: theme.spacing.xl + theme.spacing.sm,
    borderRadius: theme.radii.pill,
    alignItems: 'center',
    justifyContent: 'center',
    ...theme.shadows.card,
  },
  badgeActive: {
    backgroundColor: theme.colors.favourite,
  },
  badgeInactive: {
    backgroundColor: theme.colors.surface,
  },
});
