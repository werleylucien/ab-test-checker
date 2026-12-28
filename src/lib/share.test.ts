import { expect, it } from "vitest";
import { fromHash, toHash } from "./share";

it("restores shared numbers", () => {
  const input = { visitorsA: "5,000", conversionsA: "200", visitorsB: "5000", conversionsB: "250" };
  expect(fromHash(toHash(input))).toEqual(input);
});

it("leaves missing values empty", () => {
  expect(fromHash("")).toEqual({ visitorsA: "", conversionsA: "", visitorsB: "", conversionsB: "" });
});
