export const projectileMotionFormulas = {
  horizontalPosition: 'x(t) = v₀ cos(θ)t',
  verticalPosition: 'y(t) = h₀ + v₀ sin(θ)t - 1/2 gt²',
  flightTime: 't = (v₀ sin(θ) + sqrt((v₀ sin(θ))² + 2gh₀)) / g',
  range: 'R = v₀ cos(θ)t',
  maximumHeight: 'H = h₀ + (v₀ sin(θ))² / (2g)',
} as const;
