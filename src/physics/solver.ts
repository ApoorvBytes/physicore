import type { PhysicsQuestion, SolverResult } from '../types/question';
import type { ProjectileInput } from '../types/physics';
import { calculateProjectile } from './projectileMotion';
import { validateProjectileInput } from './validation';

export function solveProjectileQuestion(
  input: ProjectileInput,
  question = 'Projectile motion problem',
): SolverResult {
  validateProjectileInput(input);
  const result = calculateProjectile(input);

  return {
    topic: 'projectile-motion',
    text: `${question}\nInitial velocity: ${input.initialVelocity} m/s\nLaunch angle: ${input.launchAngleDegrees} deg`,
    data: result,
  };
}

export function solvePhysicsQuestion(question: PhysicsQuestion): SolverResult {
  const text = question.text.toLowerCase();
  const velocityMatch = text.match(/(?:speed|velocity)\s*(?:of)?\s*(\d+(?:\.\d+)?)\s*(?:m\/s|m s-1)?/);
  const angleMatch = text.match(/(?:angle)\s*(?:of)?\s*(\d+(?:\.\d+)?)\s*(?:degrees?|deg)?/);
  const heightMatch = text.match(/(?:height)\s*(?:of)?\s*(\d+(?:\.\d+)?)\s*(?:m|meters?)?/);

  if (!/projectile|trajectory|launched|thrown|range/.test(text)) {
    throw new Error('Unsupported physics problem. Projectile motion is the supported topic.');
  }

  if (!velocityMatch || !angleMatch) {
    throw new Error('Provide an initial speed and launch angle, for example: "A projectile launched at 20 m/s at an angle of 45 degrees".');
  }

  return solveProjectileQuestion(
    {
      initialVelocity: Number(velocityMatch[1]),
      launchAngleDegrees: Number(angleMatch[1]),
      initialHeight: heightMatch ? Number(heightMatch[1]) : 0,
    },
    question.text,
  );
}
