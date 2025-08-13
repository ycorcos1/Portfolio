// src/components/SkillsBand.js
import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { skills } from "../assets/data/Skills"; // <-- ensure lowercase path matches file

function Chip({ children, emphasis = "core" }) {
  const base = "rounded-xl2 px-4 py-2 text-sm transition shadow-soft/0";
  const coreStyle =
    "border border-white/12 bg-white/[0.06] text-text hover:bg-white/[0.10] hover:border-white/20";
  const supportingStyle =
    "border border-white/[0.08] bg-white/[0.03] text-text/80 hover:bg-white/[0.06] hover:text-text";
  return (
    <div
      className={`${base} ${emphasis === "core" ? coreStyle : supportingStyle}`}
    >
      {children}
    </div>
  );
}

export default function SkillsBand() {
  const [showMore, setShowMore] = useState(false); // default open; set to false to collapse by default

  // Build categorized supporting lists, excluding anything in featured, and de-duping
  const supportingByCategory = useMemo(() => {
    const featured = new Set(skills.featured);
    const result = {};
    Object.entries(skills.categories).forEach(([cat, list]) => {
      const dedup = Array.from(new Set(list)).filter((s) => !featured.has(s));
      if (dedup.length) result[cat] = dedup;
    });
    return result;
  }, []);

  return (
    <section className="border-t border-white/5 bg-white/[0.02]">
      <div className="mx-auto max-w-6xl px-4 py-10 space-y-10">
        {/* Featured / Core */}
        <div>
          <h3 className="mb-4 text-sm font-semibold tracking-wider uppercase text-text/60">
            Core Skills
          </h3>
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.25 }}
            className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3"
          >
            {skills.featured.map((s) => (
              <Chip key={s} emphasis="core">
                {s}
              </Chip>
            ))}
          </motion.div>
        </div>

        {/* Supporting (categorized) */}
        <div>
          <div className="mb-3 flex items-center justify-between">
            <h3 className="text-sm font-semibold tracking-wider uppercase text-text/60">
              Supporting (QA • Project Management • Design • Platforms)
            </h3>
            <button
              onClick={() => setShowMore((v) => !v)}
              className="text-sm text-text/70 hover:text-white px-2 py-1 rounded-lg hover:bg-white/5 focus-visible:shadow-glow"
            >
              {showMore ? "Hide More" : "Show More"}
            </button>
          </div>

          <motion.div
            initial={false}
            animate={{
              height: showMore ? "auto" : 0,
              opacity: showMore ? 1 : 0,
            }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden space-y-8"
          >
            {Object.entries(supportingByCategory).map(([cat, list]) => (
              <div key={cat}>
                <div className="mb-2 text-xs font-semibold tracking-widest text-text/50 uppercase">
                  {cat}
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                  {list.map((s) => (
                    <Chip key={s} emphasis="supporting">
                      {s}
                    </Chip>
                  ))}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
