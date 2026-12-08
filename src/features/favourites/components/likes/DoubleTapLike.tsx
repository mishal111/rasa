import React, { type ReactNode } from 'react';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, {
  runOnJS,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withDelay,
  withSequence,
  withSpring,
  withTiming,
} from 'react-native-reanimated';

import { theme } from '../../../../shared/theme';
import { LIKE_ANIMATION_CONFIG } from './animationConfig';
import { getRandomTiltDeg } from './particleMath';
import { triggerLightHaptic } from './useLikeAnimation';

export interface DoubleTapLikeProps {
  children: ReactNode;
  onLike: () => void;
  onSingleTap?: () => void;
  onDoubleTapAt?: (x: number, y: number) => void;
  style?: StyleProp<ViewStyle>;
}

/**
 * Instagram-style double-tap wrapper built with react-native-gesture-handler.
 * Composes exclusive double-tap and single-tap gestures and displays a central
 * spring-animated white heart overlay on double-tap.
 */
export function DoubleTapLike({
  children,
  onLike,
  onSingleTap,
  onDoubleTapAt,
  style,
}: DoubleTapLikeProps) {
  const reducedMotion = useReducedMotion();
  const heartScale = useSharedValue(0);
  const heartOpacity = useSharedValue(0);
  const heartTranslateY = useSharedValue(0);
  const heartRotateDeg = useSharedValue(0);

  const handleDoubleTapJS = (x: number, y: number) => {
    onLike();
    onDoubleTapAt?.(x, y);
    void triggerLightHaptic();
  };

  const handleSingleTapJS = () => {
    onSingleTap?.();
  };

  const triggerOverlayHeart = () => {
    if (reducedMotion) {
      heartScale.set(1);
      heartTranslateY.set(0);
      heartRotateDeg.set(0);
      heartOpacity.set(
        withSequence(
          withTiming(1, { duration: LIKE_ANIMATION_CONFIG.heartPressDownDurationMs }),
          withDelay(
            LIKE_ANIMATION_CONFIG.doubleTapHoldMs,
            withTiming(0, { duration: LIKE_ANIMATION_CONFIG.doubleTapFadeMs }),
          ),
        ),
      );
      return;
    }

    heartRotateDeg.set(getRandomTiltDeg(LIKE_ANIMATION_CONFIG.doubleTapTiltMaxDeg));
    heartTranslateY.set(0);
    heartScale.set(0);
    heartOpacity.set(1);

    heartScale.set(
      withSequence(
        withSpring(
          LIKE_ANIMATION_CONFIG.doubleTapScalePeak,
          LIKE_ANIMATION_CONFIG.doubleTapSpring,
        ),
        withSpring(1, LIKE_ANIMATION_CONFIG.heartSpringSettle),
      ),
    );

    heartTranslateY.set(
      withDelay(
        LIKE_ANIMATION_CONFIG.doubleTapHoldMs,
        withTiming(LIKE_ANIMATION_CONFIG.doubleTapFloatY, {
          duration: LIKE_ANIMATION_CONFIG.doubleTapFadeMs,
        }),
      ),
    );

    heartOpacity.set(
      withDelay(
        LIKE_ANIMATION_CONFIG.doubleTapHoldMs,
        withTiming(0, {
          duration: LIKE_ANIMATION_CONFIG.doubleTapFadeMs,
        }),
      ),
    );
  };

  const doubleTapGesture = Gesture.Tap()
    .numberOfTaps(2)
    .onEnd((event, success) => {
      if (!success) {
        return;
      }
      runOnJS(triggerOverlayHeart)();
      runOnJS(handleDoubleTapJS)(event.x, event.y);
    });

  const singleTapGesture = Gesture.Tap()
    .numberOfTaps(1)
    .onEnd((_event, success) => {
      if (!success) {
        return;
      }
      runOnJS(handleSingleTapJS)();
    });

  const composedGesture = onSingleTap
    ? Gesture.Exclusive(doubleTapGesture, singleTapGesture)
    : doubleTapGesture;

  const overlayAnimatedStyle = useAnimatedStyle(() => ({
    opacity: heartOpacity.value,
    transform: [
      { translateY: heartTranslateY.value },
      { scale: heartScale.value },
      { rotate: `${heartRotateDeg.value}deg` },
    ],
  }));

  return (
    <GestureDetector gesture={composedGesture}>
      <View style={[styles.container, style]}>
        {children}
        <View pointerEvents="none" style={[StyleSheet.absoluteFill, styles.overlayCenter]}>
          <Animated.View style={[styles.heartShadow, overlayAnimatedStyle]}>
            <Feather
              name="heart"
              size={LIKE_ANIMATION_CONFIG.doubleTapHeartSize}
              color={theme.colors.textOnPrimary}
            />
          </Animated.View>
        </View>
      </View>
    </GestureDetector>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'relative',
  },
  overlayCenter: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  heartShadow: {
    ...theme.shadows.card,
  },
});
