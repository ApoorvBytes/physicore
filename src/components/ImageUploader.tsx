type ImageUploaderProps = {
  onImageSelected: (file: File) => void;
};

export function ImageUploader({ onImageSelected }: ImageUploaderProps) {
  return (
    <section className="panel">
      <h2>Upload an image</h2>
      <label htmlFor="question-image">Problem image</label>
      <input
        id="question-image"
        type="file"
        accept="image/*"
        onChange={(event) => {
          const file = event.target.files?.[0];
          if (file) onImageSelected(file);
        }}
      />
    </section>
  );
}
