import React from "react";
import { useSearchParams } from "react-router-dom";
import Project from "../components/Project";
import { ProjectList } from "../assets/data/ProjectList";
import { ClassProjectsList } from "../assets/data/ClassProjectsList";
import { categories, featured } from "../assets/data/Showcase";

const selected = featured.map((p) => p.slug);
const ordered = [
  ...selected.map((slug) => ProjectList.find((p) => p.slug === slug)).filter(Boolean),
  ...ProjectList.filter((p) => !selected.includes(p.slug)),
];

export default function Projects() {
  const [params, setParams] = useSearchParams();
  const query = params.get("q") || "";
  const category = Object.keys(categories).find((c) => c === params.get("area")) || "All";
  const term = query.toLowerCase().trim();
  function update(key, value) {
    const next = new URLSearchParams(params);
    if (!value || value === "All") next.delete(key);
    else next.set(key, value);
    setParams(next, { replace: true });
  }
  const matches = ordered.filter((p) => {
    const inArea =
      category === "All"
        ? term || !categories.Archive.includes(p.slug)
        : categories[category].includes(p.slug);
    return inArea && [p.name, p.description, p.skills].join(" ").toLowerCase().includes(term);
  });

  return (
    <section className="wrap page">
      <div className="section-row">
        <h1>Projects</h1>
        <input
          className="filter"
          value={query}
          type="search"
          aria-label="Search projects"
          placeholder="Search by project or technology"
          onChange={(e) => update("q", e.target.value)}
        />
      </div>
      <div className="filters" role="group" aria-label="Project category">
        {["All", ...Object.keys(categories)].map((c) => (
          <button
            key={c}
            type="button"
            aria-pressed={category === c}
            onClick={() => update("area", c)}
          >
            {c}
          </button>
        ))}
      </div>
      <p className="count" role="status">
        {matches.length} {matches.length === 1 ? "project" : "projects"}
        {category === "All" && !term ? " · Older work is in Archive" : ""}
      </p>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {matches.map((p) => (
          <Project key={p.slug} project={p} search={params.toString()} />
        ))}
      </div>
      {!matches.length && (
        <button className="action" onClick={() => setParams({})}>
          Clear search and filters
        </button>
      )}
      {category === "Archive" && !term && (
        <div className="mt-12">
          <h2>Coursework</h2>
          {ClassProjectsList.map((c) => (
            <a
              key={c.name}
              className="text-link block mt-4"
              href={c.sourcecode}
              target="_blank"
              rel="noreferrer"
            >
              {c.name} ↗
            </a>
          ))}
        </div>
      )}
    </section>
  );
}
