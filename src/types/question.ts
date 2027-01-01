export type QuestionSource = 'typed' | 'ocr';

export type PhysicsQuestion = {
  text: string;
  source: QuestionSource;
};

export type SolverResult = {
  topic: 'projectile-motion';
  text: string;
  data: unknown;
};
