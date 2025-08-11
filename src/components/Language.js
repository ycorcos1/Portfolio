// src/components/IDE.js
import React from "react";

export default function Language({ name, image, years }) {
  return (
    <li className="rounded-xl2 border border-white/10 bg-white/[0.03] p-4 flex items-center gap-3 hover:bg-white/[0.06] transition">
      <img
        src={image}
        alt={name}
        className="h-10 w-10 rounded-lg object-contain"
      />
      <div className="flex-1">
        <div className="text-sm font-medium">{name}</div>
        <div className="text-xs text-text/70">{years}</div>
      </div>
    </li>
  );
}
