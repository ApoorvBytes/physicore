import { describe, expect, it } from 'vitest';
import { calculateProjectile } from '../src/physics/projectileMotion';

describe('calculateProjectile', () => {
  it('calculates a 45-degree launch from ground level', () => {
    const result = calculateProjectile({
      initialVelocity: 20,
      launchAngleDegrees: 45,
    });

    expect(result.flightTime).toBeCloseTo(2.88, 1);
    expect(result.range).toBeCloseTo(40.77, 1);
    expect(result.maximumHeight).toBeCloseTo(10.19, 1);
    expect(result.trajectory).toHaveLength(51);
  });

  it('rejects invalid gravity', () => {
    expect(() =>
      calculateProjectile({
        initialVelocity: 10,
        launchAngleDegrees: 30,
        gravity: 0,
      }),
    ).toThrow('Gravity must be a positive finite number.');
  });
});
