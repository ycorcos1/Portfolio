// src/components/Course.js
import React from "react";

export default function Course({ name, image, topics }) {
  return (
    <div className="rounded-xl2 border border-white/10 bg-white/[0.03] overflow-hidden hover:bg-white/[0.06] transition">
      <div className="p-4">
        <img
          src={image}
          alt={name}
          className="h-28 w-full object-contain mx-auto"
        />
      </div>
      <div className="px-5 pb-5">
        <span className="text-[10px] tracking-widest uppercase text-text/60">
          Course
        </span>
        <h3 className="mt-1 text-base font-semibold">{name}</h3>
        <p className="mt-2 text-sm text-text/80 leading-relaxed">{topics}</p>
      </div>
    </div>
  );
}
