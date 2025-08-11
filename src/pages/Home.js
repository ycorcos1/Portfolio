// src/pages/Home.js
import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import profileImg from "../assets/YahavCorcos_CoverPhoto.jpg"; // replace with your actual image file name

export default function Home() {
  useEffect(() => window.scrollTo({ top: 0 }), []);

  const skills = [
    "React",
    "Node.js",
    "TypeScript",
    "Java",
    "SQL",
    "AWS (S3 • CF • R53)",
    "PostgreSQL",
    "Terraform",
  ];

  return (
    <section className="relative">
      {/* Hero */}
      <div className="mx-auto max-w-6xl px-4 pt-16 pb-24 md:pt-24 md:pb-28 flex flex-col-reverse md:flex-row items-center gap-8">
        {/* Left Side - Text Content */}
        <div className="flex-1 text-left">
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="font-display text-5xl md:text-6xl font-bold tracking-tight"
          >
            Yahav Corcos
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.4 }}
            className="mt-4 text-lg text-text/80 max-w-2xl"
          >
            Full-Stack Software Developer focused on clean architecture, API
            design, and cloud-native deployment.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.4 }}
            className="mt-8 flex flex-col sm:flex-row items-start gap-3"
          >
            <Link
              to="/projects"
              className="inline-flex items-center rounded-xl2 bg-brand text-bg font-semibold px-5 py-3 hover:brightness-110 focus-visible:outline-none focus-visible:shadow-glow transition"
            >
              View Projects
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center rounded-xl2 border border-white/15 px-5 py-3 text-text hover:bg-white/5 transition"
            >
              Contact Me
            </Link>
          </motion.div>
        </div>

        {/* Right Side - Profile Image */}
        <motion.img
          src={profileImg}
          alt="Yahav Corcos"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4 }}
          className="hidden md:block w-64 h-64 rounded-full object-cover border-2 border-white/10 shadow-lg"
        />
      </div>

      {/* Skills Band */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.35 }}
        className="border-t border-white/5 bg-white/[0.02]"
      >
        <div className="mx-auto max-w-6xl px-4 py-8 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
          {skills.map((s) => (
            <div
              key={s}
              className="rounded-xl2 border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-text/90 hover:bg-white/[0.06] hover:border-white/15 transition shadow-soft/0 hover:shadow-soft"
            >
              {s}
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
