export type Group = { visitors: number; conversions: number };

export type Comparison = {
  rateA: number;
  rateB: number;
  /** B minus A, as a fraction (0.01 is one percentage point). */
  difference: number;
  /** 95% interval for the difference. */
  low: number;
  high: number;
  z: number;
  pValue: number;
  /** False when there is too little data for this method. */
  enoughData: boolean;
};

const Z_95 = 1.959963984540054; // two-sided 95% confidence
const Z_POWER_80 = 0.8416212335729143;
const MIN_EXPECTED = 10;

/** Chance of a value at least this far from zero, either way, under a standard normal curve. */
export function twoSidedP(z: number): number {
  // Complementary error function: Numerical Recipes approximation, relative error below 1.2e-7.
  const x = Math.abs(z) / Math.SQRT2;
  const t = 1 / (1 + x / 2);
  const terms = [
    -1.26551223, 1.00002368, 0.37409196, 0.09678418, -0.18628806, 0.27886807, -1.13520398, 1.48851587, -0.82215223,
    0.17087277,
  ];
  const sum = terms.reduceRight((total, term) => term + t * total, 0);
  return Math.min(1, t * Math.exp(-x * x + sum));
}

/** Two-sided, two-proportion z-test. Expects groups that passed checkGroup. */
export function compare(a: Group, b: Group): Comparison {
  const rateA = a.conversions / a.visitors;
  const rateB = b.conversions / b.visitors;
  const difference = rateB - rateA;

  // The test assumes both share one rate, so it pools them.
  const pooled = (a.conversions + b.conversions) / (a.visitors + b.visitors);
  const testError = Math.sqrt(pooled * (1 - pooled) * (1 / a.visitors + 1 / b.visitors));
  const z = testError === 0 ? 0 : difference / testError;

  // The interval doesn't assume that, so it uses each group's own rate.
  const margin = Z_95 * Math.sqrt((rateA * (1 - rateA)) / a.visitors + (rateB * (1 - rateB)) / b.visitors);

  const smallest = Math.min(a.visitors, b.visitors);
  return {
    rateA,
    rateB,
    difference,
    low: difference - margin,
    high: difference + margin,
    z,
    pValue: twoSidedP(z),
    enoughData: smallest * Math.min(pooled, 1 - pooled) >= MIN_EXPECTED,
  };
}

/** Visitors needed in each version to detect a rise from `rate` to `rate + lift` (95% confidence, 80% power). */
export function sampleSize(rate: number, lift: number): number {
  const target = rate + lift;
  const variance = rate * (1 - rate) + target * (1 - target);
  return Math.ceil(((Z_95 + Z_POWER_80) ** 2 * variance) / lift ** 2);
}

/** Returns what is wrong with a group's numbers, or null. */
export function checkGroup({ visitors, conversions }: Group): string | null {
  if (!Number.isSafeInteger(visitors) || visitors < 1) return "Visitors must be a whole number above zero.";
  if (!Number.isSafeInteger(conversions) || conversions < 0) return "Conversions must be a whole number, zero or more.";
  if (conversions > visitors) return "Conversions can't be higher than visitors.";
  return null;
}
