import React, { useEffect, useRef, useState } from "react";

export default function CopyButton({ value, label }) {
  const [status, setStatus] = useState("");
  const fallback = useRef(null);

  useEffect(() => {
    if (status === "manual") fallback.current?.select();
    if (status !== "copied") return;
    const timer = setTimeout(() => setStatus(""), 2500);
    return () => clearTimeout(timer);
  }, [status]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setStatus("copied");
    } catch {
      setStatus("manual");
      fallback.current?.select();
    }
  }

  return (
    <div className="copy-control">
      <button className="action" type="button" onClick={copy}>
        <svg
          aria-hidden="true"
          width="16"
          height="16"
          viewBox="0 0 20 20"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
        >
          <rect x="7" y="7" width="11" height="11" rx="2" />
          <path d="M4 13a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2" />
        </svg>
        <span aria-live="polite">{status === "copied" ? "Copied!" : label}</span>
      </button>
      {status === "manual" && (
        <label>
          Copy manually
          <input readOnly ref={fallback} value={value} onFocus={(e) => e.target.select()} />
        </label>
      )}
    </div>
  );
}
