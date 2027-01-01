import type { ProjectileResult } from '../types/physics';

type SimulationPanelProps = {
  result: ProjectileResult | null;
};

export function SimulationPanel({ result }: SimulationPanelProps) {
  return (
    <section className="panel">
      <h2>Projectile simulation</h2>
      {result ? (
        <p>
          Flight time: {result.flightTime.toFixed(2)} s · Range: {result.range.toFixed(2)} m ·
          Maximum height: {result.maximumHeight.toFixed(2)} m
        </p>
      ) : (
        <p>Trajectory data will appear after a projectile problem is solved.</p>
      )}
    </section>
  );
}
