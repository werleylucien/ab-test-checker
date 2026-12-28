import { useState } from "react";

export function ShareButton({ hash }: { hash: string }) {
  const [status, setStatus] = useState({ hash: "", text: "" });
  const copy = async () => {
    const url = new URL(hash, window.location.href).href;
    try {
      await navigator.clipboard.writeText(url);
      setStatus({ hash, text: "Copied. The link contains these numbers." });
    } catch {
      setStatus({ hash, text: "Couldn't copy the link." });
    }
  };
  return (
    <div className="row">
      <button type="button" className="primary" onClick={copy}>
        Copy link to this result
      </button>
      <span role="status" className="hint">
        {status.hash === hash && status.text}
      </span>
    </div>
  );
}
