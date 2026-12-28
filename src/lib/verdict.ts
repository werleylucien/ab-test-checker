import type { Comparison } from "./stats";

export type Verdict = { title: string; detail: string };

export const percent = (rate: number) => `${(rate * 100).toFixed(2)}%`;

export const points = (difference: number) => {
  const value = (difference * 100).toFixed(2).replace("-0.00", "0.00");
  return difference > 0 && value !== "0.00" ? `+${value}` : value;
};

export function describe(result: Comparison): Verdict {
  if (!result.enoughData) {
    return {
      title: "Not enough data to judge",
      detail: "There are too few conversions, or too few people who didn't convert, for this method to be reliable.",
    };
  }
  if (result.pValue >= 0.05) {
    return {
      title: "No clear winner yet",
      detail: "A gap this size could easily be chance. That doesn't prove the versions perform the same.",
    };
  }
  const [winner, loser] = result.difference > 0 ? ["B", "A"] : ["A", "B"];
  return {
    title: `${winner} did better than ${loser}`,
    detail: "A gap this large would be unusual if the two versions performed the same.",
  };
}
