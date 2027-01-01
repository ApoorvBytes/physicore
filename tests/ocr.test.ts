import { beforeEach, describe, expect, it, vi } from 'vitest';

const terminate = vi.fn();
const recognize = vi.fn();
const setParameters = vi.fn();

vi.mock('tesseract.js', () => ({
  createWorker: vi.fn(async () => ({
    recognize,
    setParameters,
    terminate,
  })),
}));

import { recognizeText } from '../src/ocr/textRecognition';

describe('recognizeText', () => {
  beforeEach(() => {
    recognize.mockReset();
    setParameters.mockReset();
    terminate.mockReset();
  });

  it('returns trimmed recognized text', async () => {
    recognize.mockResolvedValue({ data: { text: '  Projectile at 20 m/s  \n' } });

    await expect(recognizeText('question.png')).resolves.toBe('Projectile at 20 m/s');
    expect(terminate).toHaveBeenCalledOnce();
  });

  it('rejects when no image is provided', async () => {
    await expect(recognizeText('')).rejects.toThrow('An image is required for OCR.');
  });

  it('wraps recognition errors', async () => {
    recognize.mockRejectedValue(new Error('engine unavailable'));

    await expect(recognizeText('question.png')).rejects.toThrow(
      'Unable to extract text: engine unavailable',
    );
  });
});
