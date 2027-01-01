import { describe, expect, it } from 'vitest';
import {
  isFiniteResult,
  validateAngleDegrees,
  validateProjectileInput,
} from '../src/physics/validation';

describe('projectile validation', () => {
  it('accepts valid projectile inputs', () => {
    expect(() =>
      validateProjectileInput({
        initialVelocity: 20,
        launchAngleDegrees: 45,
        initialHeight: 2,
      }),
    ).not.toThrow();
  });

  it('rejects angles outside the supported range', () => {
    expect(() => validateAngleDegrees(91)).toThrow(
      'Launch angle must be between 0 and 90 degrees.',
    );
  });

  it('detects finite and non-finite calculation values', () => {
    expect(isFiniteResult([1, 2.5, 3])).toBe(true);
    expect(isFiniteResult([1, Number.NaN])).toBe(false);
  });
});
