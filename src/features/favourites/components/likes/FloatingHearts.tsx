import React, { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Feather } from '@expo/vector-icons';
import Animated, {
  Extrapolation,
  interpolate,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withSequence,
  withSpring,
  withTiming,
} from 'react-native-reanimated';

import { theme } from '../../../../shared/theme';
import { LIKE_ANIMATION_CONFIG } from './animationConfig';
import { createFloatingHeartConfig } from './particleMath';

export interface FloatingHeartsHandle {
  spawnAt: (x: number, y: number) => void;
}

interface FloatingSlotRef {
  trigger: (x: number, y: number) => void;
}

const FloatingHeartSlot = forwardRef<FloatingSlotRef, { reducedMotion: boolean }>(
  function FloatingHeartSlot({ reducedMotion }, ref) {
    const progress = useSharedValue(0);
    const startX = useSharedValue(0);
    const startY = useSharedValue(0);
    const riseDistance = useSharedValue<number>(LIKE_ANIMATION_CONFIG.floatingRiseMin);
    const driftX = useSharedValue(0);
    const rotateDeg = useSharedValue(0);
    const tintIndex = useSharedValue(0);

    useImperativeHandle(ref, () => ({
      trigger: (x: number, y: number) => {
        if (reducedMotion) {
          return;
        }
        const config = createFloatingHeartConfig();
        startX.set(x - LIKE_ANIMATION_CONFIG.floatingHeartSize / 2);
        startY.set(y - LIKE_ANIMATION_CONFIG.floatingHeartSize / 2);
        riseDistance.set(config.riseDistance);
        driftX.set(config.driftX);
        rotateDeg.set(config.rotateDeg);
        tintIndex.set(config.tintIndex);
        progress.set(0);
        progress.set(
          withTiming(1, { duration: LIKE_ANIMATION_CONFIG.floatingDurationMs }),
        );
      },
    }));

    const animatedStyle = useAnimatedStyle(() => {
      if (reducedMotion || progress.value === 0 || progress.value === 1) {
        return {
          opacity: 0,
          transform: [{ translateX: 0 }, { translateY: 0 }, { scale: 0 }],
        };
      }

      const translateX =
        startX.value +
        interpolate(progress.value, [0, 1], [0, driftX.value], Extrapolation.CLAMP);
      const translateY =
        startY.value -
        interpolate(progress.value, [0, 1], [0, riseDistance.value], Extrapolation.CLAMP);
      const scale = interpolate(
        progress.value,
        [0, 1],
        [
          LIKE_ANIMATION_CONFIG.floatingScaleStart,
          LIKE_ANIMATION_CONFIG.floatingScaleEnd,
        ],
        Extrapolation.CLAMP,
      );
      const opacity = interpolate(
        progress.value,
        [0, 0.15, 0.7, 1],
        [0, 1, 0.85, 0],
        Extrapolation.CLAMP,
      );
      const rotate = `${interpolate(
        progress.value,
        [0, 1],
        [0, rotateDeg.value],
        Extrapolation.CLAMP,
      )}deg`;

      return {
        opacity,
        transform: [{ translateX }, { translateY }, { scale }, { rotate }],
      };
    });

    const tintStyle0 = useAnimatedStyle(() => ({
      opacity: tintIndex.value === 0 ? 1 : 0,
    }));
    const tintStyle1 = useAnimatedStyle(() => ({
      opacity: tintIndex.value === 1 ? 1 : 0,
    }));
    const tintStyle2 = useAnimatedStyle(() => ({
      opacity: tintIndex.value === 2 ? 1 : 0,
    }));

    const tintStyles = [tintStyle0, tintStyle1, tintStyle2];

    return (
      <Animated.View pointerEvents="none" style={[styles.slot, animatedStyle]}>
        {LIKE_ANIMATION_CONFIG.floatingHeartTints.map((tintColor, index) => (
          <Animated.View key={`tint-${index}`} style={[styles.tintLayer, tintStyles[index]]}>
            <Feather
              name="heart"
              size={LIKE_ANIMATION_CONFIG.floatingHeartSize}
              color={tintColor}
            />
          </Animated.View>
        ))}
      </Animated.View>
    );
  },
);

const SLOT_INDICES = Array.from(
  { length: LIKE_ANIMATION_CONFIG.floatingPoolSize },
  (_, index) => index,
);

/**
 * Fixed 6-slot TikTok-style floating hearts pool that recycles slots on rapid taps
 * with zero unbounded allocations or per-frame state updates.
 */
export const FloatingHearts = forwardRef<FloatingHeartsHandle>(
  function FloatingHearts(_props, ref) {
    const reducedMotion = useReducedMotion();
    const slotRefs = useRef<(FloatingSlotRef | null)[]>([]);
    const nextSlotIndexRef = useRef(0);

    useImperativeHandle(ref, () => ({
      spawnAt: (x: number, y: number) => {
        if (reducedMotion) {
          return;
        }
        const index = nextSlotIndexRef.current % LIKE_ANIMATION_CONFIG.floatingPoolSize;
        nextSlotIndexRef.current += 1;
        slotRefs.current[index]?.trigger(x, y);
      },
    }));

    return (
      <View pointerEvents="none" style={[StyleSheet.absoluteFill, styles.poolContainer]}>
        {SLOT_INDICES.map((slotIndex) => (
          <FloatingHeartSlot
            key={slotIndex}
            reducedMotion={reducedMotion}
            ref={(instance) => {
              slotRefs.current[slotIndex] = instance;
            }}
          />
        ))}
      </View>
    );
  },
);

export interface LikeCounterPillProps {
  isLiked: boolean;
}

/**
 * Pops with a spring scale bounce when the meal's own liked state (0 or 1) changes.
 */
export function LikeCounterPill({ isLiked }: LikeCounterPillProps) {
  const reducedMotion = useReducedMotion();
  const prevLikedRef = useRef(isLiked);
  const scale = useSharedValue(1);

  useEffect(() => {
    if (prevLikedRef.current === isLiked) {
      return;
    }
    prevLikedRef.current = isLiked;

    if (reducedMotion) {
      return;
    }

    scale.set(
      withSequence(
        withSpring(
          LIKE_ANIMATION_CONFIG.counterPopScale,
          LIKE_ANIMATION_CONFIG.heartSpringBounce,
        ),
        withSpring(1, LIKE_ANIMATION_CONFIG.heartSpringSettle),
      ),
    );
  }, [isLiked, reducedMotion, scale]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const count = isLiked ? 1 : 0;

  return (
    <Animated.View style={[styles.counterPill, isLiked && styles.counterPillLiked, animatedStyle]}>
      <Text style={[styles.counterText, isLiked && styles.counterTextLiked]}>
        {count} {count === 1 ? 'like' : 'likes'}
      </Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  poolContainer: {
    overflow: 'hidden',
  },
  slot: {
    position: 'absolute',
    width: LIKE_ANIMATION_CONFIG.floatingHeartSize,
    height: LIKE_ANIMATION_CONFIG.floatingHeartSize,
  },
  tintLayer: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
  },
  counterPill: {
    backgroundColor: theme.colors.surfaceAlt,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.xs,
    borderRadius: theme.radii.pill,
  },
  counterPillLiked: {
    backgroundColor: theme.colors.primarySoft,
  },
  counterText: {
    ...theme.typography.caption,
    fontWeight: '600',
    color: theme.colors.textSecondary,
  },
  counterTextLiked: {
    color: theme.colors.primary,
  },
});
