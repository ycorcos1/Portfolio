// src/pages/About.js
import React, { useEffect } from "react";
import { motion } from "framer-motion";
import { Abstract } from "../assets/data/Abstract";
import { CertificateList } from "../assets/data/CertificateList";
import degreePDF from "../assets/images/etc/degree.pdf";

import { CourseList } from "../assets/data/CourseList";
import Course from "../components/Course";

import { LanguageList } from "../assets/data/LanguageList";
import Language from "../components/Language";

import { IDEList } from "../assets/data/IDEList";
import IDE from "../components/IDE";

export default function About() {
  useEffect(() => window.scrollTo({ top: 0 }), []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <div className="pb-24">
      {/* Header */}
      <section className="mx-auto max-w-6xl px-4 pt-16 md:pt-24">
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="font-display text-4xl md:text-5xl font-bold tracking-tight"
        >
          About Me
        </motion.h1>

        {/* Summary */}
        <div className="mt-6 grid gap-8 md:grid-cols-[1.5fr,1fr]">
          <div className="space-y-4 text-text/90 leading-relaxed">
            {Abstract.map((p, i) => (
              <p key={i}>{p}</p>
            ))}

            <a
              href={degreePDF}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-brand hover:underline"
            >
              Click to verify degree
              <svg width="16" height="16" fill="none" viewBox="0 0 24 24">
                <path
                  d="M7 17L17 7M7 7h10v10"
                  stroke="currentColor"
                  strokeWidth="2"
                />
              </svg>
            </a>
          </div>

          {/* Cert card */}
          <div className="rounded-xl2 border border-white/10 bg-white/[0.03] p-6">
            <h2 className="text-sm font-medium text-text/70 uppercase tracking-wider">
              Certifications
            </h2>

            <div className="mt-4 space-y-6">
              {/* Completed */}
              {CertificateList.some((c) => c.status === "completed") && (
                <>
                  <h3 className="text-xs font-medium text-text/60 uppercase tracking-wider">
                    Completed
                  </h3>
                  <ul className="space-y-4">
                    {CertificateList.filter(
                      (c) => c.status === "completed"
                    ).map((c) => (
                      <li
                        key={c.name}
                        className="rounded-xl2 border border-white/10 bg-white/[0.02] p-4"
                      >
                        <div className="flex items-center gap-4">
                          <img
                            src={c.badge}
                            alt={c.name}
                            className="w-20 h-20 object-contain shrink-0"
                          />
                          <div className="flex-1">
                            <div className="text-sm font-semibold text-white">
                              {c.name}
                            </div>
                            <div className="text-xs text-text/70">
                              {c.issuer}
                              {c.issued ? ` • ${c.issued}` : ""}
                            </div>
                            {c.verifyUrl && (
                              <a
                                href={c.verifyUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="mt-3 inline-block rounded-xl2 border border-white/15 px-3 py-1.5 text-xs text-text hover:bg-white/5"
                              >
                                Click to validate
                              </a>
                            )}
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                </>
              )}

              {/* Divider (only if both sections exist) */}
              {CertificateList.some((c) => c.status === "completed") &&
                CertificateList.some((c) => c.status === "in-progress") && (
                  <div className="h-px bg-white/10 my-2" />
                )}

              {/* In Progress */}
              {CertificateList.some((c) => c.status === "in-progress") && (
                <>
                  <h3 className="text-xs font-medium text-text/60 uppercase tracking-wider">
                    In Progress
                  </h3>
                  <ul className="space-y-4">
                    {CertificateList.filter(
                      (c) => c.status === "in-progress"
                    ).map((c) => (
                      <li
                        key={c.name}
                        className="rounded-xl2 border border-white/10 bg-white/[0.02] p-4"
                      >
                        <div className="flex items-center gap-4">
                          <img
                            src={c.badge}
                            alt={`${c.name} (in progress)`}
                            className="w-20 h-20 object-contain shrink-0"
                          />
                          <div className="flex-1">
                            <div className="text-sm font-semibold text-white">
                              {c.name}
                            </div>
                            <div className="text-xs text-text/70">
                              {c.issuer}
                            </div>
                            <span
                              className="mt-3 inline-block rounded-xl2 border border-white/15 px-3 py-1.5 text-xs text-text/80"
                              title="In progress"
                            >
                              In progress {c.planned ? `(${c.planned})` : ""}
                            </span>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Languages */}
      <section className="mx-auto max-w-6xl px-4 mt-16">
        <h2 className="text-xl font-semibold text-white mb-6">Languages</h2>
        <ol className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
          {LanguageList.map((lang) => (
            <Language key={lang.name} {...lang} />
          ))}
        </ol>
      </section>

      {/* Tools / Frameworks */}
      <section className="mx-auto max-w-6xl px-4 mt-12">
        <h2 className="text-xl font-semibold text-white mb-6">
          IDEs, Environments, Libraries & Frameworks
        </h2>
        <ol className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
          {IDEList.map((t) => (
            <IDE key={t.name} {...t} />
          ))}
        </ol>
      </section>

      {/* Relevant Courses */}
      <section className="mx-auto max-w-6xl px-4 mt-16">
        <h2 className="text-xl font-semibold text-white mb-6">
          Relevant Courses
        </h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {CourseList.map((c) => (
            <Course key={c.name} {...c} />
          ))}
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
