import { points } from "../lib/verdict";

/** The likely range of the difference, against a line at zero. */
export function RangeChart({ low, value, high }: { low: number; value: number; high: number }) {
  const reach = Math.max(Math.abs(low), Math.abs(high)) * 1.15 || 1;
  const x = (n: number) => 200 + (n / reach) * 190;
  return (
    <svg
      className="range"
      viewBox="0 0 400 84"
      role="img"
      aria-label={`Difference ${points(value)} points, likely range ${points(low)} to ${points(high)}. Zero means no difference.`}
    >
      <line x1="200" x2="200" y1="8" y2="58" className="zero" />
      <line x1={x(low)} x2={x(high)} y1="33" y2="33" className="bar" />
      <circle cx={x(value)} cy="33" r="8" className="dot" />
      <text x="10" y="78">
        A better
      </text>
      <text x="200" y="78" textAnchor="middle">
        No difference
      </text>
      <text x="390" y="78" textAnchor="end">
        B better
      </text>
    </svg>
  );
}
