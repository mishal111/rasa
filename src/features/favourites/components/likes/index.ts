export {
  AnimatedHeartButton,
  type AnimatedHeartButtonProps,
} from './AnimatedHeartButton';
export { LIKE_ANIMATION_CONFIG } from './animationConfig';
export { DoubleTapLike, type DoubleTapLikeProps } from './DoubleTapLike';
export {
  FloatingHearts,
  LikeCounterPill,
  type FloatingHeartsHandle,
  type LikeCounterPillProps,
} from './FloatingHearts';
export { HeartBurst, type HeartBurstProps } from './HeartBurst';
export {
  createFloatingHeartConfig,
  getBurstParticleVectors,
  getRandomTiltDeg,
  type BurstParticleVector,
  type FloatingHeartConfig,
} from './particleMath';
export { triggerLightHaptic, useLikeAnimation } from './useLikeAnimation';
