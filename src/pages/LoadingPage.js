import React from "react";
export default function LoadingPage() {
  return (
    <div role="status" className="loading-mark">
      <span className="sr-only">Loading page</span>
      <svg
        width="68"
        height="48"
        viewBox="0 0 46 32"
        fill="none"
        stroke="currentColor"
        strokeWidth="5"
        aria-hidden="true"
      >
        <path d="M3 4 13 17 23 4M13 16V29" />
        <path stroke="var(--blue)" d="M43 8a12 12 0 1 0 0 16" />
      </svg>
    </div>
  );
}
