// src/pages/ExpandedExperience.js
import React, { useEffect } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import { ExpandedExperienceList } from "../assets/data/ExpandedExperienceList";
import Section from "../components/Section";

export default function ExpandedExperience() {
  const { slug } = useParams();
  const nav = useNavigate();
  const data = ExpandedExperienceList[slug];

  useEffect(() => window.scrollTo({ top: 0 }), []);

  // If slug doesn't exist, send back to timeline
  useEffect(() => {
    if (!data) nav("/test", { replace: true });
  }, [data, nav]);
  if (!data) return null;

  const website = data.external?.website;
  const repo = data.external?.repo;
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <section className="mx-auto max-w-4xl px-4 pt-16 md:pt-24 pb-24">
      <div className="flex items-center justify-between gap-4">
        <Link to="/experience" className="text-text/70 hover:text-white">
          ← Back to Experience
        </Link>

        {/* External links (only shown if present) */}
        <div className="flex items-center gap-2">
          {website ? (
            <a
              href={website}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl2 border border-white/15 px-3 py-1.5 text-sm text-text hover:bg-white/5"
            >
              Visit site
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                <path
                  d="M7 17L17 7M8 7h9v9"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
          ) : null}
          {repo ? (
            <a
              href={repo}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl2 border border-white/15 px-3 py-1.5 text-sm text-text hover:bg-white/5"
            >
              View repo
            </a>
          ) : null}
        </div>
      </div>

      <h1 className="mt-4 font-display text-3xl md:text-4xl font-bold tracking-tight">
        {data.title}
      </h1>

      <p className="mt-1 text-text/60">{data.company}</p>
      <p className="mt-0 text-text/60">{data.dates}</p>
      <p className="mt-0 text-text/60">{data.location}</p>

      <div className="mt-5 rounded-xl2 border border-white/10 bg-white/[0.03] p-6">
        {data.summary ? <p className="text-text/90">{data.summary}</p> : null}

        {Array.isArray(data.sections) &&
          data.sections.map((s, i) => <Section key={i} section={s} />)}

        {Array.isArray(data.stack) && data.stack.length ? (
          <div className="mt-6">
            <div className="text-sm font-semibold tracking-wider uppercase text-text/60">
              Tech &amp; Tools
            </div>
            <div className="mt-2 flex flex-wrap gap-2">
              {data.stack.map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-text/80"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        ) : null}
      </div>
      <button
        onClick={scrollToTop}
        className="fixed bottom-6 right-6 rounded-full bg-brand text-bg px-4 py-3 text-sm font-semibold shadow-soft hover:brightness-110 focus-visible:shadow-glow"
        aria-label="Back to top"
      >
        Back to Top
      </button>
    </section>
  );
}
