export type GraphSeries = {
  x: number[];
  y: number[];
};

export function generateLinearGraph(
  xStart: number,
  xEnd: number,
  points: number,
  calculateY: (x: number) => number,
): GraphSeries {
  if (points < 2 || xEnd <= xStart) {
    throw new Error('Graph points must be at least 2 and xEnd must exceed xStart.');
  }

  const x = Array.from({ length: points }, (_, index) =>
    xStart + ((xEnd - xStart) * index) / (points - 1),
  );
  const y = x.map(calculateY);

  if (y.some((value) => !Number.isFinite(value))) {
    throw new Error('Graph contains a non-finite value.');
  }

  return { x, y };
}
