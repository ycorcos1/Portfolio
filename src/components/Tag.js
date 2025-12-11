// src/components/Tag.js
import React from "react";

function Tag({ children }) {
  return (
    <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-text/80">
      {children}
    </span>
  );
}
export default Tag;
