type InputPanelProps = {
  value: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
  disabled?: boolean;
};

export function InputPanel({
  value,
  onChange,
  onSubmit,
  disabled = false,
}: InputPanelProps) {
  return (
    <section className="panel">
      <h2>Typed question</h2>
      <label htmlFor="physics-question">Physics question</label>
      <textarea
        id="physics-question"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Example: A projectile is launched at 20 m/s at an angle of 45 degrees."
        rows={5}
      />
      <button type="button" onClick={onSubmit} disabled={disabled || !value.trim()}>
        Solve problem
      </button>
    </section>
  );
}
