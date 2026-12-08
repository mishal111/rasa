import { LIKE_ANIMATION_CONFIG } from './animationConfig';

export interface BurstParticleVector {
  angleRad: number;
  dx: number;
  dy: number;
}

export interface FloatingHeartConfig {
  riseDistance: number;
  driftX: number;
  rotateDeg: number;
  tintIndex: number;
}

/**
 * Computes evenly spaced radial displacement vectors for the heart burst particle pool.
 */
export function getBurstParticleVectors(
  count: number = LIKE_ANIMATION_CONFIG.burstParticleCount,
  radius: number = LIKE_ANIMATION_CONFIG.burstRadius,
): BurstParticleVector[] {
  if (count <= 0) {
    return [];
  }

  return Array.from({ length: count }, (_, index) => {
    const angleRad = (index / count) * Math.PI * 2;
    return {
      angleRad,
      dx: Math.cos(angleRad) * radius,
      dy: Math.sin(angleRad) * radius,
    };
  });
}

/**
 * Generates randomized rise distance, horizontal drift, slight tilt, and theme tint index
 * for a single floating heart slot.
 */
export function createFloatingHeartConfig(
  randomFn: () => number = Math.random,
): FloatingHeartConfig {
  const {
    floatingRiseMin,
    floatingRiseMax,
    floatingDriftMax,
    floatingRotateMaxDeg,
    floatingHeartTints,
  } = LIKE_ANIMATION_CONFIG;

  const riseRange = floatingRiseMax - floatingRiseMin;
  const riseDistance = floatingRiseMin + randomFn() * riseRange;
  const driftX = (randomFn() * 2 - 1) * floatingDriftMax;
  const rotateDeg = (randomFn() * 2 - 1) * floatingRotateMaxDeg;
  const tintIndex = Math.min(
    floatingHeartTints.length - 1,
    Math.floor(randomFn() * floatingHeartTints.length),
  );

  return {
    riseDistance,
    driftX,
    rotateDeg,
    tintIndex,
  };
}

/**
 * Picks a random tilt angle in degrees within [-maxDeg, +maxDeg].
 */
export function getRandomTiltDeg(
  maxDeg: number = LIKE_ANIMATION_CONFIG.doubleTapTiltMaxDeg,
  randomFn: () => number = Math.random,
): number {
  return (randomFn() * 2 - 1) * maxDeg;
}
