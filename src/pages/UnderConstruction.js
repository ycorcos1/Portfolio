// src/pages/UnderConstruction.js
import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export default function UnderConstruction() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-bg text-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="max-w-lg"
      >
        {/* Emoji or icon */}
        <div className="text-6xl mb-4">🚧</div>

        {/* Main title */}
        <h1 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-white">
          Page Under Construction
        </h1>

        {/* Subtitle */}
        <p className="mt-3 text-text/80">
          This section is currently being built. Check back soon for updated
          experience details, project highlights, and more!
        </p>

        {/* Action buttons */}
        <div className="mt-6 flex flex-col sm:flex-row sm:justify-center gap-3">
          <Link
            to="/"
            className="rounded-xl2 bg-brand px-5 py-2 font-semibold text-bg hover:brightness-110 focus-visible:shadow-glow transition"
          >
            Back to Home
          </Link>
          <Link
            to="/projects"
            className="rounded-xl2 border border-white/10 px-5 py-2 font-semibold text-white hover:bg-white/[0.05] transition"
          >
            View Projects
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
