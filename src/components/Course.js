// src/components/Course.js
import React from "react";

export default function Course({ name, topics }) {
  // Accept either a string (split by ;) or a pre-made array
  const items = Array.isArray(topics)
    ? topics
    : String(topics)
        .split(";")
        .map((s) => s.trim())
        .filter(Boolean);

  return (
    <article className="group rounded-xl2 border border-white/10 bg-white/[0.03] p-5 hover:bg-white/[0.05] transition">
      <div className="text-[10px] tracking-[0.18em] uppercase text-text/55">
        Course
      </div>
      <h3 className="mt-1 text-base font-semibold text-white">{name}</h3>

      <ul className="mt-2 space-y-1.5 text-sm leading-6 text-text/85">
        {items.map((t, i) => (
          <li key={i} className="pl-4 relative">
            <span className="absolute left-0 top-[0.6em] h-1 w-1 rounded-full bg-text/50" />
            {t}
          </li>
        ))}
      </ul>
    </article>
  );
}
