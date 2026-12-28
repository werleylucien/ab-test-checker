import { useState } from "react";
import { checkGroup, compare, type Group } from "../lib/stats";
import { describe, percent, points } from "../lib/verdict";
import { fromHash, toHash } from "../lib/share";
import { NumberField, toNumber } from "./NumberField";
import { RangeChart } from "./RangeChart";
import { ShareButton } from "./ShareButton";

export type ResultInput = { visitorsA: string; conversionsA: string; visitorsB: string; conversionsB: string };

const SAMPLE: ResultInput = { visitorsA: "5,000", conversionsA: "200", visitorsB: "5,000", conversionsB: "250" };

export function ResultChecker() {
  const [input, setInput] = useState(() => fromHash(window.location.hash));
  const field = (name: keyof ResultInput, label: string) => (
    <NumberField label={label} value={input[name]} onChange={(value) => setInput({ ...input, [name]: value })} />
  );

  const a: Group = { visitors: toNumber(input.visitorsA), conversions: toNumber(input.conversionsA) };
  const b: Group = { visitors: toNumber(input.visitorsB), conversions: toNumber(input.conversionsB) };
  const complete = Object.values(input).every((value) => value.trim());
  const problems = [
    ["A", checkGroup(a)],
    ["B", checkGroup(b)],
  ].filter(([, problem]) => problem);

  return (
    <section className="panel" aria-labelledby="check">
      <h2 id="check">Check a result</h2>
      <div className="versions">
        <fieldset>
          <legend>Version A</legend>
          {field("visitorsA", "Visitors")}
          {field("conversionsA", "Conversions")}
        </fieldset>
        <fieldset>
          <legend>Version B</legend>
          {field("visitorsB", "Visitors")}
          {field("conversionsB", "Conversions")}
        </fieldset>
      </div>
      <button type="button" onClick={() => setInput(SAMPLE)}>
        Load sample numbers
      </button>
      <div aria-live="polite">
        {complete &&
          problems.map(([version, problem]) => (
            <p className="error" key={version}>
              Version {version}: {problem}
            </p>
          ))}
        {complete && problems.length === 0 && (
          <>
            <Result a={a} b={b} />
            <ShareButton hash={toHash(input)} />
          </>
        )}
      </div>
    </section>
  );
}

function Result({ a, b }: { a: Group; b: Group }) {
  const result = compare(a, b);
  const { title, detail } = describe(result);
  return (
    <div className="result">
      <h3>{title}</h3>
      <p>{detail}</p>
      <p>
        A converted {percent(result.rateA)} and B converted {percent(result.rateB)}, a difference of{" "}
        {points(result.difference)} percentage points.
      </p>
      {result.enoughData && (
        <>
          <RangeChart low={result.low} value={result.difference} high={result.high} />
          <p>
            The data fits a true difference between {points(result.low)} and {points(result.high)} points. Is even the
            low end worth acting on?
          </p>
          <p className="hint">
            p = {result.pValue < 0.001 ? "less than 0.001" : result.pValue.toFixed(3)}, z = {result.z.toFixed(2)}, 95%
            confidence
          </p>
        </>
      )}
      <p className="hint">
        Decide how many visitors you need before starting. Checking daily and stopping at the first win often picks a
        false winner.
      </p>
    </div>
  );
}
