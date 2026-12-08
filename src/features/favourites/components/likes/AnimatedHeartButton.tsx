import React from 'react';
import { Pressable, StyleSheet, type StyleProp, type ViewStyle } from 'react-native';
import { Feather } from '@expo/vector-icons';
import Animated, {
  interpolate,
  interpolateColor,
  useAnimatedStyle,
} from 'react-native-reanimated';

import { theme } from '../../../../shared/theme';
import { HeartBurst } from './HeartBurst';
import { useLikeAnimation } from './useLikeAnimation';

export interface AnimatedHeartButtonProps {
  isLiked: boolean;
  onToggle: () => void;
  accessibilityLabel?: string;
  size?: number;
  style?: StyleProp<ViewStyle>;
}

/**
 * Animated heart toggle button with UI-thread spring bounce, color crossfade,
 * 8-particle radial burst on like, and subtle shake on unlike.
 */
export function AnimatedHeartButton({
  isLiked,
  onToggle,
  accessibilityLabel,
  size = 18,
  style,
}: AnimatedHeartButtonProps) {
  const { colorProgress, burstProgress, heartAnimatedStyle, reducedMotion } =
    useLikeAnimation({ isLiked });

  const badgeColorStyle = useAnimatedStyle(() => ({
    backgroundColor: interpolateColor(
      colorProgress.value,
      [0, 1],
      [theme.colors.surface, theme.colors.primary],
    ),
    borderColor: interpolateColor(
      colorProgress.value,
      [0, 1],
      [theme.colors.border, theme.colors.primary],
    ),
  }));

  const inactiveIconStyle = useAnimatedStyle(() => ({
    opacity: interpolate(colorProgress.value, [0, 1], [1, 0]),
  }));

  const activeIconStyle = useAnimatedStyle(() => ({
    opacity: interpolate(colorProgress.value, [0, 1], [0, 1]),
  }));

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected: isLiked }}
      accessibilityLabel={
        accessibilityLabel ?? (isLiked ? 'Remove from favourites' : 'Add to favourites')
      }
      hitSlop={theme.spacing.xs}
      onPress={(event) => {
        event.stopPropagation();
        onToggle();
      }}
      style={({ pressed }) => [styles.button, pressed && styles.pressed, style]}
    >
      <HeartBurst progress={burstProgress} reducedMotion={reducedMotion} />

      <Animated.View style={[styles.badge, badgeColorStyle, heartAnimatedStyle]}>
        <Animated.View style={[styles.iconLayer, inactiveIconStyle]}>
          <Feather name="heart" size={size} color={theme.colors.textSecondary} />
        </Animated.View>
        <Animated.View style={[styles.iconLayer, activeIconStyle]}>
          <Feather name="heart" size={size} color={theme.colors.textOnPrimary} />
        </Animated.View>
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
    opacity: 0.9,
  },
  badge: {
    width: theme.spacing.xl + theme.spacing.sm,
    height: theme.spacing.xl + theme.spacing.sm,
    borderRadius: theme.radii.pill,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    ...theme.shadows.card,
  },
  iconLayer: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
