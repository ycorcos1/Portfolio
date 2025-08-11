// src/components/Project.js
import React from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

export default function Project({ id, name, image }) {
  const navigate = useNavigate();
  return (
    <motion.button
      onClick={() => navigate(`/projects/${id}`)}
      whileHover={{ y: -4 }}
      whileTap={{ scale: 0.98 }}
      className="text-left w-full rounded-xl2 border border-white/10 bg-white/[0.03] overflow-hidden shadow-soft/0 hover:shadow-soft transition"
    >
      <div className="aspect-[16/10] w-full bg-black/20">
        <img
          src={image}
          alt={name}
          className="h-full w-full object-cover"
          loading="lazy"
        />
      </div>
      <div className="p-4">
        <h3 className="text-base font-semibold">{name}</h3>
      </div>
    </motion.button>
  );
}
