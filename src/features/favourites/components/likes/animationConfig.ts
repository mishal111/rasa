import { theme } from '../../../../shared/theme';

export const LIKE_ANIMATION_CONFIG = {
  // AnimatedHeartButton
  heartScaleDown: 0.8,
  heartScalePeak: 1.4,
  heartScaleRest: 1,
  heartUnlikeScaleMin: 0.85,
  heartShakeOffset: 5,
  heartPressDownDurationMs: 80,
  heartColorDurationMs: 220,
  heartUnlikeDurationMs: 120,
  heartShakeStepDurationMs: 55,
  heartSpringBounce: {
    damping: 8,
    stiffness: 340,
    mass: 0.7,
  },
  heartSpringSettle: {
    damping: 12,
    stiffness: 260,
    mass: 0.8,
  },

  // HeartBurst (fixed 8-particle pool)
  burstParticleCount: 8,
  burstDurationMs: 450,
  burstRadius: 28,
  burstParticleSize: 7,

  // DoubleTapLike overlay heart
  doubleTapHeartSize: 72,
  doubleTapScalePeak: 1.3,
  doubleTapHoldMs: 250,
  doubleTapFadeMs: 280,
  doubleTapFloatY: -28,
  doubleTapTiltMaxDeg: 14,
  doubleTapSpring: {
    damping: 10,
    stiffness: 300,
    mass: 0.75,
  },

  // FloatingHearts (fixed 6-slot pool)
  floatingPoolSize: 6,
  floatingDurationMs: 900,
  floatingRiseMin: 140,
  floatingRiseMax: 220,
  floatingDriftMax: 42,
  floatingRotateMaxDeg: 18,
  floatingScaleStart: 0.6,
  floatingScaleEnd: 1.1,
  floatingHeartSize: 28,
  floatingHeartTints: [
    theme.colors.primary,
    theme.colors.primaryDark,
    theme.colors.danger,
  ] as const,

  // Like counter pop & Tab bar bounce
  counterPopScale: 1.25,
  tabBounceScale: 1.25,
  tabBounceSpring: {
    damping: 9,
    stiffness: 320,
    mass: 0.7,
  },
} as const;
