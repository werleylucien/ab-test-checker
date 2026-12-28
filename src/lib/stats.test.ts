import { describe, expect, it } from "vitest";
import { checkGroup, compare, sampleSize, twoSidedP } from "./stats";

const a = { visitors: 5000, conversions: 200 };
const b = { visitors: 5000, conversions: 250 };

describe("compare", () => {
  it("matches a worked example", () => {
    const result = compare(a, b);
    expect(result.z).toBeCloseTo(2.4119, 4);
    expect(result.pValue).toBeCloseTo(0.015869, 6);
    expect(result.low).toBeCloseTo(0.0018762, 7);
    expect(result.high).toBeCloseTo(0.0181238, 7);
  });
  it("only flips the sign when the versions are swapped", () => {
    const [one, two] = [compare(a, b), compare(b, a)];
    expect(two.z).toBeCloseTo(-one.z, 12);
    expect(two.pValue).toBeCloseTo(one.pValue, 12);
    expect(two.low).toBeCloseTo(-one.high, 12);
  });
  it("gives p = 1 for equal rates", () => {
    expect(compare(a, a).pValue).toBeCloseTo(1, 6);
  });
  it("flags too little data, including all or no conversions", () => {
    expect(compare({ visitors: 50, conversions: 1 }, { visitors: 50, conversions: 6 }).enoughData).toBe(false);
    expect(compare({ visitors: 500, conversions: 0 }, { visitors: 500, conversions: 0 }).enoughData).toBe(false);
    expect(compare({ visitors: 500, conversions: 500 }, { visitors: 500, conversions: 500 }).enoughData).toBe(false);
    expect(compare(a, b).enoughData).toBe(true);
  });
});

it("matches known normal curve values", () => {
  expect(twoSidedP(1.959964)).toBeCloseTo(0.05, 6);
  expect(twoSidedP(-2.575829)).toBeCloseTo(0.01, 6);
});

it("plans a sample size", () => {
  expect(sampleSize(0.04, 0.01)).toBe(6743);
});

describe("checkGroup", () => {
  it.each([
    [0, 0],
    [10.5, 1],
    [-5, 0],
    [100, -1],
    [100, 1.5],
    [100, 101],
    [NaN, 1],
  ])("rejects %s visitors with %s conversions", (visitors, conversions) => {
    expect(checkGroup({ visitors, conversions })).not.toBeNull();
  });
  it("accepts valid numbers", () => {
    expect(checkGroup(a)).toBeNull();
  });
});
