export type PreprocessingOptions = {
  maxWidth?: number;
  enhanceContrast?: boolean;
};

/**
 * Placeholder for optional OCR preprocessing.
 * Future work can resize or enhance an image before calling recognizeText.
 */
export function preprocessImage(
  image: Blob,
  _options: PreprocessingOptions = {},
): Promise<Blob> {
  return Promise.resolve(image);
}
