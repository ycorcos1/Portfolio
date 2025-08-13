// src/components/Project.js
import React from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

function Cover({ cover, fallbackImage, name }) {
  const base = "relative aspect-[16/10] w-full overflow-hidden rounded-t-xl2";
  // If cover is an image import/string
  if (typeof cover === "string") {
    return (
      <div className={`${base} bg-black/20`}>
        <img
          src={cover}
          alt={`${name} cover`}
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/0 to-transparent opacity-0 group-hover:opacity-100 transition" />
      </div>
    );
  }
  // If cover is an object (image/color/emoji support)
  if (cover && typeof cover === "object") {
    if (cover.type === "image") {
      return (
        <div className={`${base} bg-black/20`}>
          <img
            src={cover.value}
            alt={`${name} cover`}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/0 to-transparent opacity-0 group-hover:opacity-100 transition" />
        </div>
      );
    }
    if (cover.type === "color") {
      return (
        <div className={base} style={{ background: cover.value || "#000" }} />
      );
    }
    if (cover.type === "emoji") {
      return (
        <div
          className={`${base} grid place-items-center`}
          style={{ background: "linear-gradient(135deg,#0f172a,#0b1220)" }}
        >
          <span className="text-6xl">{cover.value}</span>
        </div>
      );
    }
  }
  // Fallbacks
  if (fallbackImage) {
    return (
      <div className={`${base} bg-black/20`}>
        <img
          src={fallbackImage}
          alt={`${name} cover`}
          className="h-full w-full object-cover"
        />
      </div>
    );
  }
  return <div className={`${base}`} style={{ background: "#000" }} />;
}

export default function Project({ id, name, cover, image, skills }) {
  const navigate = useNavigate();
  const chips = (skills || "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean)
    .slice(0, 3);

  return (
    <motion.button
      onClick={() => navigate(`/projects/${id}`)}
      whileHover={{ y: -4 }}
      whileTap={{ scale: 0.98 }}
      className="group text-left w-full rounded-xl2 border border-white/10 bg-white/[0.03] overflow-hidden shadow-soft/0 hover:shadow-soft transition"
    >
      <Cover cover={cover} fallbackImage={image} name={name} />
      <div className="p-4">
        <h3 className="text-base font-semibold mb-2">{name}</h3>
        <div className="flex flex-wrap gap-2">
          {chips.map((c) => (
            <span
              key={c}
              className="text-[11px] rounded-full border border-white/10 bg-white/[0.04] px-2 py-0.5 text-text/80"
            >
              {c}
            </span>
          ))}
        </div>
      </div>
    </motion.button>
  );
}
