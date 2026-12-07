import React from 'react';
import { Pressable, StyleSheet, type StyleProp, type ViewStyle } from 'react-native';
import { Feather } from '@expo/vector-icons';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withSpring,
} from 'react-native-reanimated';

import { theme } from '../theme';

export interface FavouriteButtonProps {
  isFavourite: boolean;
  onPress: () => void;
  accessibilityLabel?: string;
  size?: number;
  style?: StyleProp<ViewStyle>;
}

const SPRING_UP_CONFIG = {
  damping: 10,
  stiffness: 320,
  mass: 0.7,
};

const SPRING_SETTLE_CONFIG = {
  damping: 12,
  stiffness: 260,
  mass: 0.8,
};

/**
 * Reusable Reanimated favourite toggle button. Scales up to 1.3x with a spring
 * on press and settles back to 1, with a 48dp minimum touch target.
 */
export function FavouriteButton({
  isFavourite,
  onPress,
  accessibilityLabel,
  size = 18,
  style,
}: FavouriteButtonProps) {
  const scale = useSharedValue(1);

  const animatedBadgeStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePress = () => {
    scale.set(
      withSequence(
        withSpring(1.3, SPRING_UP_CONFIG),
        withSpring(1, SPRING_SETTLE_CONFIG),
      ),
    );
    onPress();
  };

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected: isFavourite }}
      accessibilityLabel={
        accessibilityLabel ?? (isFavourite ? 'Remove from favourites' : 'Add to favourites')
      }
      hitSlop={theme.spacing.xs}
      onPress={(event) => {
        event.stopPropagation();
        handlePress();
      }}
      style={({ pressed }) => [styles.button, pressed && styles.pressed, style]}
    >
      <Animated.View
        style={[
          styles.badge,
          isFavourite ? styles.badgeActive : styles.badgeInactive,
          animatedBadgeStyle,
        ]}
      >
        <Feather
          name="heart"
          size={size}
          color={isFavourite ? theme.colors.textOnPrimary : theme.colors.textSecondary}
        />
      </Animated.View>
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
    opacity: 0.88,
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
    backgroundColor: theme.colors.primary,
  },
  badgeInactive: {
    backgroundColor: theme.colors.surface,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
});
