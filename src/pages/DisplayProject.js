// src/pages/DisplayProject.js
import React, { useEffect, useMemo } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ProjectList } from "../components/ProjectList";

function parseSkills(s) {
  return s
    ?.split(",")
    .map((x) => x.trim())
    .filter(Boolean);
}

export default function DisplayProject() {
  useEffect(() => window.scrollTo({ top: 0 }), []);
  const { slug } = useParams();
  const navigate = useNavigate();
  const project = useMemo(
    () => ProjectList.find((p) => p.slug === slug),
    [slug]
  );

  if (!project) {
    navigate("/projects");
    return null;
  }

  const skills = parseSkills(project.skills);

  return (
    <div className="pb-24">
      <section className="mx-auto max-w-5xl px-4 pt-16 md:pt-24">
        <button
          onClick={() => navigate("/projects")}
          className="text-sm text-text/80 hover:text-white"
        >
          ← Back to Projects
        </button>

        <h1 className="mt-3 font-display text-3xl md:text-4xl font-bold tracking-tight">
          {project.name}
        </h1>

        {/* Media */}
        <div className="mt-6 overflow-hidden rounded-xl2 border border-white/10 bg-white/[0.03]">
          <img
            src={project.image}
            alt={project.name}
            className="w-full h-auto object-cover"
          />
        </div>

        {/* Links */}
        <div className="mt-5 flex flex-wrap gap-3">
          {project.sourcecode && (
            <a
              href={project.sourcecode}
              target="_blank"
              rel="noreferrer"
              className="rounded-xl2 bg-brand text-bg px-4 py-2 text-sm font-semibold hover:brightness-110"
            >
              View Source
            </a>
          )}
          {project.sourcecode2 && (
            <a
              href={project.sourcecode2}
              target="_blank"
              rel="noreferrer"
              className="rounded-xl2 border border-white/15 px-4 py-2 text-sm text-text hover:bg-white/5"
            >
              {project.sourcecode2_name || "Additional Source"}
            </a>
          )}
          {project.website && (
            <a
              href={project.website}
              target="_blank"
              rel="noreferrer"
              className="rounded-xl2 border border-white/15 px-4 py-2 text-sm text-text hover:bg-white/5"
            >
              Live Site
            </a>
          )}
        </div>

        {/* Stack badges */}
        {skills?.length > 0 && (
          <div className="mt-6 flex flex-wrap gap-2">
            {skills.map((s) => (
              <span
                key={s}
                className="inline-flex items-center rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs text-text/90"
              >
                {s}
              </span>
            ))}
          </div>
        )}

        {/* Description */}
        <div className="mt-6 text-text/90 leading-relaxed">
          <p>{project.description}</p>
        </div>
      </section>
    </div>
  );
}
