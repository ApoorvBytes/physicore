# Architecture

## Source areas

- `components/`: React interface panels.
- `ocr/`: Image preprocessing and Tesseract recognition. OCR has no physics reasoning.
- `physics/`: Formulas, validation, and problem solvers.
- `visualization/`: Data preparation for simulations and graphs.
- `types/`: Shared interfaces for questions and physics models.

## Data flow

Typed questions and OCR-reviewed questions enter `solvePhysicsQuestion`. The solver validates the problem, routes it to the supported topic solver, and returns a typed `SolverResult`.

Projectile calculations are deterministic and do not use external AI or language-model APIs.
