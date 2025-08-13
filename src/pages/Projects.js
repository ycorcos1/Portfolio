// src/pages/Projects.js
import React, { useEffect } from "react";
import Project from "../components/Project";
import { ProjectList } from "../assets/data/ProjectList";
import { ClassProjectsList } from "../assets/data/ClassProjectsList";

export default function Projects() {
  useEffect(() => window.scrollTo({ top: 0 }), []);
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <div className="pb-24">
      <section className="mx-auto max-w-6xl px-4 pt-16 md:pt-24">
        <h1 className="font-display text-4xl md:text-5xl font-bold tracking-tight">
          Projects
        </h1>

        {/* Grid */}
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {ProjectList.map((p) => (
            <Project
              key={p.slug}
              id={p.slug}
              name={p.name}
              cover={p.cover} // NEW
              image={p.image} // fallback while migrating
              skills={p.skills}
            />
          ))}
        </div>

        {/* Class projects links */}
        <div className="mt-16">
          <h2 className="text-xl font-semibold text-white mb-4">
            Class Projects Source Codes
          </h2>
          <div className="flex flex-wrap gap-3">
            {ClassProjectsList.map((c) => (
              <a
                key={c.name}
                href={c.sourcecode}
                target="_blank"
                rel="noreferrer"
                className="rounded-xl2 border border-white/15 px-4 py-2 text-sm text-text hover:bg-white/5"
              >
                {c.name}
              </a>
            ))}
          </div>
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
