import type { ProjectileInput, Vector2 } from '../types/physics';
import { calculateProjectile } from '../physics/projectileMotion';

export function prepareProjectileTrajectory(input: ProjectileInput): Vector2[] {
  return calculateProjectile(input).trajectory;
}
