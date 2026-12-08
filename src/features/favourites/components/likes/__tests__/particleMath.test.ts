import { LIKE_ANIMATION_CONFIG } from '../animationConfig';
import {
  createFloatingHeartConfig,
  getBurstParticleVectors,
  getRandomTiltDeg,
} from '../particleMath';

describe('getBurstParticleVectors', () => {
  it('returns evenly spaced radial vectors around a full circle', () => {
    const vectors = getBurstParticleVectors(8, 28);

    expect(vectors).toHaveLength(8);
    expect(vectors[0].dx).toBeCloseTo(28);
    expect(vectors[0].dy).toBeCloseTo(0);
    expect(vectors[2].dx).toBeCloseTo(0);
    expect(vectors[2].dy).toBeCloseTo(28);
    expect(vectors[4].dx).toBeCloseTo(-28);
    expect(vectors[4].dy).toBeCloseTo(0);
  });

  it('returns an empty array when count is zero or negative', () => {
    expect(getBurstParticleVectors(0, 28)).toEqual([]);
    expect(getBurstParticleVectors(-3, 28)).toEqual([]);
  });
});

describe('createFloatingHeartConfig', () => {
  it('keeps riseDistance, driftX, rotateDeg, and tintIndex within configured bounds', () => {
    const minConfig = createFloatingHeartConfig(() => 0);
    expect(minConfig.riseDistance).toBe(LIKE_ANIMATION_CONFIG.floatingRiseMin);
    expect(minConfig.driftX).toBe(-LIKE_ANIMATION_CONFIG.floatingDriftMax);
    expect(minConfig.rotateDeg).toBe(-LIKE_ANIMATION_CONFIG.floatingRotateMaxDeg);
    expect(minConfig.tintIndex).toBe(0);

    const maxConfig = createFloatingHeartConfig(() => 0.9999);
    expect(maxConfig.riseDistance).toBeGreaterThanOrEqual(
      LIKE_ANIMATION_CONFIG.floatingRiseMin,
    );
    expect(maxConfig.riseDistance).toBeLessThanOrEqual(
      LIKE_ANIMATION_CONFIG.floatingRiseMax,
    );
    expect(maxConfig.driftX).toBeLessThanOrEqual(LIKE_ANIMATION_CONFIG.floatingDriftMax);
    expect(maxConfig.rotateDeg).toBeLessThanOrEqual(
      LIKE_ANIMATION_CONFIG.floatingRotateMaxDeg,
    );
    expect(maxConfig.tintIndex).toBe(LIKE_ANIMATION_CONFIG.floatingHeartTints.length - 1);
  });
});

describe('getRandomTiltDeg', () => {
  it('returns angles inside [-maxDeg, +maxDeg]', () => {
    expect(getRandomTiltDeg(14, () => 0)).toBe(-14);
    expect(getRandomTiltDeg(14, () => 0.5)).toBe(0);
    expect(getRandomTiltDeg(14, () => 1)).toBe(14);
  });
});
