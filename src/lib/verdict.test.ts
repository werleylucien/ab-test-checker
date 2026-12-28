import { expect, it } from "vitest";
import { compare } from "./stats";
import { describe as explain, points } from "./verdict";

const group = (conversions: number, visitors = 5000) => ({ visitors, conversions });

it("names the better version", () => {
  expect(explain(compare(group(200), group(250))).title).toBe("B did better than A");
  expect(explain(compare(group(250), group(200))).title).toBe("A did better than B");
});

it("doesn't pick a winner from noise or thin data", () => {
  expect(explain(compare(group(200), group(210))).title).toBe("No clear winner yet");
  expect(explain(compare(group(1, 40), group(9, 40))).title).toBe("Not enough data to judge");
});

it("formats percentage points", () => {
  expect([0.01, -0.0123, 0, -0.000001].map(points)).toEqual(["+1.00", "-1.23", "0.00", "0.00"]);
});
