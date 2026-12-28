type Props = { label: string; value: string; onChange: (value: string) => void; hint?: string };

export function NumberField({ label, value, onChange, hint }: Props) {
  return (
    <label className="field">
      <span>{label}</span>
      <input inputMode="decimal" autoComplete="off" value={value} onChange={(event) => onChange(event.target.value)} />
      {hint && <small className="hint">{hint}</small>}
    </label>
  );
}

/** "5,000" becomes 5000. Anything that isn't a plain number becomes NaN. */
export function toNumber(value: string): number {
  const text = value.trim().replace(/,(?=\d{3}(\D|$))/g, "");
  return /^\d*\.?\d+$/.test(text) ? Number(text) : NaN;
}
