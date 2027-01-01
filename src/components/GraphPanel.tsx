import type { ProjectileResult } from '../types/physics';

type GraphPanelProps = {
  result: ProjectileResult | null;
};

export function GraphPanel({ result }: GraphPanelProps) {
  return (
    <section className="panel">
      <h2>Trajectory graph</h2>
      {result ? (
        <div className="trajectory-preview" aria-label="Projectile trajectory points">
          {result.trajectory.filter((_, index) => index % 10 === 0).map((point, index) => (
            <span key={index}>{point.x.toFixed(1)}, {point.y.toFixed(1)}</span>
          ))}
        </div>
      ) : (
        <p>Graph data is prepared using uPlot in a later implementation step.</p>
      )}
    </section>
  );
}
