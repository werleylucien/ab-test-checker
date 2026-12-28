import { useState } from "react";
import { sampleSize } from "../lib/stats";
import { percent } from "../lib/verdict";
import { NumberField, toNumber } from "./NumberField";

export function TestPlanner() {
  const [rate, setRate] = useState("");
  const [lift, setLift] = useState("");
  const [base, rise] = [toNumber(rate) / 100, toNumber(lift) / 100];
  const valid = base > 0 && rise > 0 && base + rise < 1;

  return (
    <section className="panel" aria-labelledby="plan">
      <h2 id="plan">Plan a test</h2>
      <NumberField label="Conversion rate today (%)" value={rate} onChange={setRate} hint="For example, 4" />
      <NumberField
        label="Smallest rise worth finding (percentage points)"
        value={lift}
        onChange={setLift}
        hint="For example, 1 means going from 4% to 5%"
      />
      <div aria-live="polite">
        {rate.trim() && lift.trim() && !valid && (
          <p className="error">Both numbers must be above zero, and together they must stay below 100%.</p>
        )}
        {valid && (
          <div className="result">
            <h3>{sampleSize(base, rise).toLocaleString("en-US")} visitors per version</h3>
            <p>
              That gives an 80% chance of spotting a real rise from {percent(base)} to {percent(base + rise)}.
            </p>
            <p className="hint">Smaller changes need far more visitors: half the rise takes about four times as many.</p>
          </div>
        )}
      </div>
    </section>
  );
}
