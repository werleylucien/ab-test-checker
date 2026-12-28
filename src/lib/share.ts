import type { ResultInput } from "../components/ResultChecker";

const NAMES: Record<keyof ResultInput, string> = {
  visitorsA: "av",
  conversionsA: "ac",
  visitorsB: "bv",
  conversionsB: "bc",
};

const keys = Object.keys(NAMES) as (keyof ResultInput)[];

/** Numbers go after the #, which browsers never send to the server. */
export function toHash(input: ResultInput): string {
  return `#${new URLSearchParams(keys.map((key) => [NAMES[key], input[key].trim()]))}`;
}

export function fromHash(hash: string): ResultInput {
  const values = new URLSearchParams(hash.replace(/^#/, ""));
  return Object.fromEntries(keys.map((key) => [key, values.get(NAMES[key]) ?? ""])) as ResultInput;
}
