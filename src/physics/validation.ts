export function validatePositiveNumber(value: number, label: string): void {
  if (!Number.isFinite(value) || value < 0) {
    throw new Error(`${label} must be a finite non-negative number.`);
  }
}

export function validateAngleDegrees(angle: number): void {
  if (!Number.isFinite(angle) || angle < 0 || angle > 90) {
    throw new Error('Launch angle must be between 0 and 90 degrees.');
  }
}

export function validateProjectileInput(input: {
  initialVelocity: number;
  launchAngleDegrees: number;
  initialHeight?: number;
  gravity?: number;
}): void {
  validatePositiveNumber(input.initialVelocity, 'Initial velocity');
  validateAngleDegrees(input.launchAngleDegrees);
  validatePositiveNumber(input.initialHeight ?? 0, 'Initial height');

  if (input.initialVelocity === 0) {
    throw new Error('Initial velocity must be greater than zero.');
  }

  if (input.gravity !== undefined) {
    validatePositiveNumber(input.gravity, 'Gravity');
    if (input.gravity === 0) {
      throw new Error('Gravity must be greater than zero.');
    }
  }
}

export function isFiniteResult(values: number[]): boolean {
  return values.every((value) => Number.isFinite(value));
}
