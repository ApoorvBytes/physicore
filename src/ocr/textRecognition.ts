import { createWorker } from 'tesseract.js';

export type OCRProgress = (progress: number) => void;

export async function recognizeText(
  image: Blob | string,
  onProgress?: OCRProgress,
): Promise<string> {
  if (!image) {
    throw new Error('An image is required for OCR.');
  }

  const worker = await createWorker('eng', undefined, {
    logger: (message) => {
      if (onProgress && typeof message.progress === 'number') {
        onProgress(message.progress);
      }
    },
  });
  try {
    await worker.setParameters({ preserve_interword_spaces: '1' });
    const result = await worker.recognize(image);
    return result.data.text.trim();
  } catch (error) {
    const message = error instanceof Error ? error.message : 'OCR recognition failed.';
    throw new Error(`Unable to extract text: ${message}`);
  } finally {
    await worker.terminate();
  }
}
