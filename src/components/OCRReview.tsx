type OCRReviewProps = {
  text: string;
  progress: number;
  isProcessing: boolean;
  onChange: (text: string) => void;
  onSubmit: () => void;
};

export function OCRReview({
  text,
  progress,
  isProcessing,
  onChange,
  onSubmit,
}: OCRReviewProps) {
  return (
    <section className="panel">
      <h2>OCR review</h2>
      {isProcessing && <p>Recognizing text: {Math.round(progress * 100)}%</p>}
      <label htmlFor="ocr-text">Extracted text</label>
      <textarea
        id="ocr-text"
        value={text}
        onChange={(event) => onChange(event.target.value)}
        rows={5}
        placeholder="Upload an image to extract text."
      />
      <button type="button" onClick={onSubmit} disabled={isProcessing || !text.trim()}>
        Use OCR text
      </button>
    </section>
  );
}
