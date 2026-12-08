import { useEffect, useRef } from 'react';
import * as Haptics from 'expo-haptics';
import {
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withSequence,
  withSpring,
  withTiming,
} from 'react-native-reanimated';

import { LIKE_ANIMATION_CONFIG } from './animationConfig';

/**
 * Triggers a light haptic impact, ignoring failures on unsupported devices/environments.
 */
export async function triggerLightHaptic(): Promise<void> {
  try {
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  } catch {
    // Safely ignore when haptics hardware or native module is unavailable
  }
}

export interface UseLikeAnimationOptions {
  isLiked: boolean;
}

/**
 * Coordinates the UI-thread shared values for the heart button scale, shake,
 * color crossfade, and 8-particle burst while respecting reduced motion.
 */
export function useLikeAnimation({ isLiked }: UseLikeAnimationOptions) {
  const reducedMotion = useReducedMotion();
  const prevLikedRef = useRef(isLiked);

  const scale = useSharedValue<number>(LIKE_ANIMATION_CONFIG.heartScaleRest);
  const translateX = useSharedValue(0);
  const colorProgress = useSharedValue(isLiked ? 1 : 0);
  const burstProgress = useSharedValue(0);

  useEffect(() => {
    const wasLiked = prevLikedRef.current;
    prevLikedRef.current = isLiked;

    if (wasLiked === isLiked) {
      return;
    }

    colorProgress.set(
      withTiming(isLiked ? 1 : 0, {
        duration: LIKE_ANIMATION_CONFIG.heartColorDurationMs,
      }),
    );

    if (reducedMotion) {
      burstProgress.set(0);
      scale.set(LIKE_ANIMATION_CONFIG.heartScaleRest);
      translateX.set(0);
      return;
    }

    if (isLiked) {
      void triggerLightHaptic();
      translateX.set(0);
      scale.set(
        withSequence(
          withTiming(LIKE_ANIMATION_CONFIG.heartScaleDown, {
            duration: LIKE_ANIMATION_CONFIG.heartPressDownDurationMs,
          }),
          withSpring(
            LIKE_ANIMATION_CONFIG.heartScalePeak,
            LIKE_ANIMATION_CONFIG.heartSpringBounce,
          ),
          withSpring(
            LIKE_ANIMATION_CONFIG.heartScaleRest,
            LIKE_ANIMATION_CONFIG.heartSpringSettle,
          ),
        ),
      );
      burstProgress.set(0);
      burstProgress.set(
        withTiming(1, { duration: LIKE_ANIMATION_CONFIG.burstDurationMs }),
      );
    } else {
      burstProgress.set(0);
      scale.set(
        withSequence(
          withTiming(LIKE_ANIMATION_CONFIG.heartUnlikeScaleMin, {
            duration: LIKE_ANIMATION_CONFIG.heartUnlikeDurationMs,
          }),
          withSpring(
            LIKE_ANIMATION_CONFIG.heartScaleRest,
            LIKE_ANIMATION_CONFIG.heartSpringSettle,
          ),
        ),
      );
      translateX.set(
        withSequence(
          withTiming(-LIKE_ANIMATION_CONFIG.heartShakeOffset, {
            duration: LIKE_ANIMATION_CONFIG.heartShakeStepDurationMs,
          }),
          withTiming(LIKE_ANIMATION_CONFIG.heartShakeOffset, {
            duration: LIKE_ANIMATION_CONFIG.heartShakeStepDurationMs,
          }),
          withTiming(-LIKE_ANIMATION_CONFIG.heartShakeOffset / 2, {
            duration: LIKE_ANIMATION_CONFIG.heartShakeStepDurationMs,
          }),
          withTiming(0, {
            duration: LIKE_ANIMATION_CONFIG.heartShakeStepDurationMs,
          }),
        ),
      );
    }
  }, [burstProgress, colorProgress, isLiked, reducedMotion, scale, translateX]);

  const heartAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }, { translateX: translateX.value }],
  }));

  return {
    colorProgress,
    burstProgress,
    heartAnimatedStyle,
    reducedMotion,
  };
}
