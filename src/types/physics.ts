export type Vector2 = {
  x: number;
  y: number;
};

export type ProjectileInput = {
  initialVelocity: number;
  launchAngleDegrees: number;
  initialHeight?: number;
  gravity?: number;
};

export type ProjectileResult = {
  flightTime: number;
  range: number;
  maximumHeight: number;
  trajectory: Vector2[];
};

export type PhysicsTopic = 'projectile-motion';
