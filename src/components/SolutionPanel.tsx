import type { SolverResult } from '../types/question';

type SolutionPanelProps = {
  result: SolverResult | null;
  error: string | null;
};

export function SolutionPanel({ result, error }: SolutionPanelProps) {
  return (
    <section className="panel solution-panel">
      <h2>Solution</h2>
      {error && <p className="error" role="alert">{error}</p>}
      {!result && !error && <p>Enter or extract a physics problem to begin.</p>}
      {result && (
        <div>
          <p>{result.text}</p>
          <pre>{JSON.stringify(result.data, null, 2)}</pre>
        </div>
      )}
    </section>
  );
}
