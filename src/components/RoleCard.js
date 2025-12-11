// src/components/RoleCard.js
import React from "react";
import Tag from "./Tag";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

function RoleCard({ role, i }) {
  return (
    <motion.li
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.28, delay: i * 0.04 }}
      className="relative pl-6 md:pl-8"
    >
      <span className="absolute left-0 md:left-1 top-3 h-3 w-3 rounded-full bg-brand ring-4 ring-brand/20" />
      <div className="rounded-xl2 border border-white/10 bg-white/[0.03] p-5 md:p-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
          <div>
            <h3 className="text-lg font-semibold text-white">{role.title}</h3>
            <p className="text-text/80">{role.company}</p>
          </div>
          <div className="text-sm text-text/60 text-right">
            <div>{role.dates}</div>
            <div>{role.location}</div>
          </div>
        </div>
        <ul className="mt-4 list-disc list-outside pl-5 md:pl-6 space-y-2 text-text/90 marker:text-text/50">
          {role.highlights.map((h, idx) => (
            <li key={idx} className="leading-relaxed">
              {h}
            </li>
          ))}
        </ul>

        {/* Bottom row: tags on the left, link on the right */}
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <div className="flex flex-wrap gap-2">
            {role.tags.map((t) => (
              <Tag key={t}>{t}</Tag>
            ))}
          </div>

          {role.expanded && (
            <Link
              to={`/experience/${role.slug ?? i}`}
              className="ml-auto whitespace-nowrap text-brand hover:underline text-sm font-medium flex items-center gap-1"
            >
              More details →
            </Link>
          )}
        </div>
      </div>
    </motion.li>
  );
}

export default RoleCard;
