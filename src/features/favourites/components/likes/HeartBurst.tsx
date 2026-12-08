import React from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, {
  Extrapolation,
  interpolate,
  useAnimatedStyle,
  type SharedValue,
} from 'react-native-reanimated';

import { theme } from '../../../../shared/theme';
import { LIKE_ANIMATION_CONFIG } from './animationConfig';
import { getBurstParticleVectors } from './particleMath';

const BURST_VECTORS = getBurstParticleVectors(
  LIKE_ANIMATION_CONFIG.burstParticleCount,
  LIKE_ANIMATION_CONFIG.burstRadius,
);

interface BurstParticleProps {
  progress: SharedValue<number>;
  dx: number;
  dy: number;
  reducedMotion: boolean;
}

function BurstParticle({ progress, dx, dy, reducedMotion }: BurstParticleProps) {
  const animatedStyle = useAnimatedStyle(() => {
    if (reducedMotion || progress.value === 0) {
      return {
        opacity: 0,
        transform: [{ translateX: 0 }, { translateY: 0 }, { scale: 0 }],
      };
    }

    const translateX = interpolate(progress.value, [0, 1], [0, dx], Extrapolation.CLAMP);
    const translateY = interpolate(progress.value, [0, 1], [0, dy], Extrapolation.CLAMP);
    const scale = interpolate(progress.value, [0, 0.3, 1], [0.4, 1, 0.15], Extrapolation.CLAMP);
    const opacity = interpolate(progress.value, [0, 0.2, 0.8, 1], [0, 1, 0.85, 0], Extrapolation.CLAMP);

    return {
      opacity,
      transform: [{ translateX }, { translateY }, { scale }],
    };
  });

  return <Animated.View pointerEvents="none" style={[styles.particle, animatedStyle]} />;
}

export interface HeartBurstProps {
  progress: SharedValue<number>;
  reducedMotion: boolean;
}

/**
 * Fixed 8-particle radial burst driven by a single shared progress value (0 to 1).
 */
export function HeartBurst({ progress, reducedMotion }: HeartBurstProps) {
  return (
    <View pointerEvents="none" style={[StyleSheet.absoluteFill, styles.container]}>
      {BURST_VECTORS.map((vector, index) => (
        <BurstParticle
          key={index}
          progress={progress}
          dx={vector.dx}
          dy={vector.dy}
          reducedMotion={reducedMotion}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  particle: {
    position: 'absolute',
    width: LIKE_ANIMATION_CONFIG.burstParticleSize,
    height: LIKE_ANIMATION_CONFIG.burstParticleSize,
    borderRadius: theme.radii.pill,
    backgroundColor: theme.colors.primary,
  },
});
