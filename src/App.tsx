import { useState } from 'react';
import { InputPanel } from './components/InputPanel';
import { ImageUploader } from './components/ImageUploader';
import { OCRReview } from './components/OCRReview';
import { SolutionPanel } from './components/SolutionPanel';
import { SimulationPanel } from './components/SimulationPanel';
import { GraphPanel } from './components/GraphPanel';
import { recognizeText } from './ocr/textRecognition';
import { preprocessImage } from './ocr/imagePreprocessing';
import { solvePhysicsQuestion } from './physics/solver';
import type { ProjectileResult } from './types/physics';
import type { SolverResult } from './types/question';

export default function App() {
  const [typedQuestion, setTypedQuestion] = useState('');
  const [ocrText, setOcrText] = useState('');
  const [ocrProgress, setOcrProgress] = useState(0);
  const [isProcessing, setIsProcessing] = useState(false);
  const [result, setResult] = useState<SolverResult | null>(null);
  const [projectileResult, setProjectileResult] = useState<ProjectileResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  function solve(text: string, source: 'typed' | 'ocr') {
    setError(null);
    try {
      const solution = solvePhysicsQuestion({ text, source });
      setResult(solution);
      setProjectileResult(solution.data as ProjectileResult);
    } catch (caughtError) {
      setResult(null);
      setProjectileResult(null);
      setError(caughtError instanceof Error ? caughtError.message : 'Unable to solve the problem.');
    }
  }

  async function handleImageSelected(file: File) {
    setError(null);
    setIsProcessing(true);
    setOcrProgress(0);
    try {
      const preparedImage = await preprocessImage(file);
      const text = await recognizeText(preparedImage, setOcrProgress);
      setOcrText(text);
    } catch (caughtError) {
      setError(caughtError instanceof Error ? caughtError.message : 'Unable to read the image.');
    } finally {
      setIsProcessing(false);
    }
  }

  return (
    <main className="app-shell">
      <header>
        <p className="eyebrow">Physics problem assistant</p>
        <h1>PhysiCore</h1>
      </header>

      <div className="workspace">
        <div className="input-column">
          <InputPanel
            value={typedQuestion}
            onChange={setTypedQuestion}
            onSubmit={() => solve(typedQuestion, 'typed')}
          />
          <ImageUploader onImageSelected={handleImageSelected} />
          <OCRReview
            text={ocrText}
            progress={ocrProgress}
            isProcessing={isProcessing}
            onChange={setOcrText}
            onSubmit={() => solve(ocrText, 'ocr')}
          />
        </div>

        <div className="output-column">
          <SolutionPanel result={result} error={error} />
          <SimulationPanel result={projectileResult} />
          <GraphPanel result={projectileResult} />
        </div>
      </div>
    </main>
  );
}
