// src/pages/Experience.js
import React, { useEffect } from "react";
import { motion } from "framer-motion";
import resumePDF from "../assets/images/etc/CorcosYahav_Resume.pdf";
import { ExperienceList } from "../assets/data/ExperienceList";
import RoleCard from "../components/RoleCard";

export default function Experience() {
  useEffect(() => window.scrollTo({ top: 0 }), []);
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <div className="pb-24">
      <section className="mx-auto max-w-6xl px-4 pt-16 md:pt-24 pb-24">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div>
            <motion.h1
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
              className="font-display text-4xl md:text-5xl font-bold tracking-tight"
            >
              Experience
            </motion.h1>
            <p className="mt-3 text-text/80 max-w-2xl">
              A concise, professional timeline highlighting key contributions
              across engineering, QA, and project leadership.
            </p>
          </div>
{/* Disabled for now
          <a
            href={resumePDF}
            download
            className="inline-flex items-center gap-2 self-start rounded-xl2 bg-brand px-4 py-2 font-semibold text-bg hover:brightness-110 focus-visible:shadow-glow transition"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path
                d="M12 3v12m0 0l-4-4m4 4l4-4M4 21h16"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            Download Resume (PDF)
          </a>
*/}
        </div>

        <div className="mt-10 relative">
          <div className="absolute left-[6px] top-0 bottom-0 w-px bg-white/10 md:left-[10px]" />
          <ul className="space-y-6">
            {ExperienceList.map((r, i) => (
              <RoleCard key={i} role={r} i={i} />
            ))}
          </ul>
        </div>
      </section>

      {/* Back to top */}
      <button
        onClick={scrollToTop}
        className="fixed bottom-6 right-6 rounded-full bg-brand text-bg px-4 py-3 text-sm font-semibold shadow-soft hover:brightness-110 focus-visible:shadow-glow"
        aria-label="Back to top"
      >
        Back to Top
      </button>
    </div>
  );
}
