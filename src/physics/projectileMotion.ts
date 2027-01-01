import type { ProjectileInput, ProjectileResult, Vector2 } from '../types/physics';

export function calculateProjectile(input: ProjectileInput): ProjectileResult {
  const gravity = input.gravity ?? 9.81;
  const height = input.initialHeight ?? 0;
  const angleRadians = (input.launchAngleDegrees * Math.PI) / 180;
  const velocityX = input.initialVelocity * Math.cos(angleRadians);
  const velocityY = input.initialVelocity * Math.sin(angleRadians);

  if (!Number.isFinite(gravity) || gravity <= 0) {
    throw new Error('Gravity must be a positive finite number.');
  }

  const flightTime =
    (velocityY + Math.sqrt(velocityY * velocityY + 2 * gravity * height)) / gravity;
  const range = velocityX * flightTime;
  const maximumHeight = height + (velocityY * velocityY) / (2 * gravity);

  const pointCount = 50;
  const trajectory: Vector2[] = Array.from({ length: pointCount + 1 }, (_, index) => {
    const time = (flightTime * index) / pointCount;
    return {
      x: velocityX * time,
      y: Math.max(0, height + velocityY * time - 0.5 * gravity * time * time),
    };
  });

  return { flightTime, range, maximumHeight, trajectory };
}
